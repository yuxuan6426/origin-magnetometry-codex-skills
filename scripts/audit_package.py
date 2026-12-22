"""Recompute expected results from DAT rows and verify every saved table."""
import csv
import hashlib
import json
import math
from contextlib import closing
from pathlib import Path

from openpyxl import load_workbook


def require(condition, detail):
    """Keep verification active when Python is invoked with -O or -OO."""
    if not condition:
        raise ValueError(f'Validation failed: {detail}')


def source_records(raw):
    try:
        lines = raw.decode('utf-8-sig').splitlines()
    except UnicodeDecodeError:
        lines = raw.decode('gb18030').splitlines()
    marker = next((i for i, line in enumerate(lines) if line.strip().lower() == '[data]'), None)
    require(marker is not None, 'DAT [Data] marker')
    reader = csv.reader(lines[marker + 1:], strict=True)
    headers = [h.strip() for h in next(reader, [])]
    require(headers and len(headers) == len(set(headers)), 'DAT column names')
    rows, physical_lines = [], []
    # line_num counts physical lines consumed, including wrapped and blank lines.
    while True:
        first_line = marker + 2 + reader.line_num
        values = next(reader, None)
        if values is None:
            break
        if any(value.strip() for value in values):
            require(len(values) == len(headers), f'DAT line {first_line}: field count')
            rows.append(dict(zip(headers, values)))
            physical_lines.append(first_line)
    require(rows, 'DAT contains no records')
    return rows, physical_lines


def number(value):
    result = float(value.replace('D', 'E').replace('d', 'e'))
    require(math.isfinite(result), 'nonfinite number')
    return result


def audit(source, package):
    source, package = Path(source), Path(package)
    raw = source.read_bytes()
    rows, physical_lines = source_records(raw)
    manifest = json.loads((package / 'manifest.json').read_text(encoding='utf-8'))
    require(manifest['source_sha256'] == hashlib.sha256(raw).hexdigest(), 'DAT checksum')
    require(len(rows) == manifest['record_count'], 'DAT row count')
    mass = manifest['sample_mass_mg']
    require(mass is None or (type(mass) in (int, float) and math.isfinite(mass) and mass > 0), 'sample mass')
    maxima = {'csv': 0.0, 'per_curve.xlsx': 0.0, 'wide.xlsx': 0.0}
    headers = ['Temperature_K', 'Field_Oe', 'Moment_emu', 'Magnetization_emu_g']
    units = ['K', 'Oe', 'emu', 'emu/g']
    trace, expected_by_id = [], {}
    for i, curve in enumerate(manifest['curves'], 1):
        key = curve['id']
        require(key == f'C{i:03d}' and curve['csv'] == f'csv/{key}.csv', f'curve identity {key}')
        first, last = curve['first_record'], curve['last_record']
        require(type(first) is int and type(last) is int and first == len(trace) + 1 and
                first <= last <= len(rows), f'{key}: record interval')
        require(curve['first_physical_line'] == physical_lines[first - 1] and
                curve['last_physical_line'] == physical_lines[last - 1], f'{key}: physical lines')
        expected = []
        for position in range(first, last + 1):
            row = rows[position - 1]
            moment = number(row[curve['moment_source']])
            normalized = moment / mass * 1000 if mass is not None else None
            require(normalized is None or math.isfinite(normalized), f'{key}: normalization')
            expected.append([number(row['Temperature (K)']), number(row['Magnetic Field (Oe)']), moment, normalized])
            trace.append([key, str(len(expected)), str(position), str(physical_lines[position - 1])])
        with (package / curve['csv']).open(encoding='utf-8-sig', newline='') as stream:
            reader = csv.reader(stream, strict=True)
            require(next(reader, None) == headers, f'{key}: CSV labels')
            actual = [[number(v) if v else None for v in row] for row in reader]
        require(len(expected) == curve['points'] and actual == expected, f'{key}: CSV values or count')
        expected_by_id[key] = expected
    require(len(trace) == len(rows), 'record coverage')
    with (package / 'source_rows.csv').open(encoding='utf-8-sig', newline='') as stream:
        reader = csv.reader(stream, strict=True)
        require(next(reader, None) == ['curve_id', 'curve_row', 'source_record', 'source_physical_line'],
                'source_rows.csv labels')
        require(list(reader) == trace, 'source_rows.csv curve/position/line mapping')

    def check(actual, expected, kind):
        require(len(actual) == len(expected), f'{kind}: column count')
        for a, b in zip(actual, expected):
            if b is None:
                require(a is None, f'{kind}: expected empty cell')
            else:
                require(type(a) in (float, int) and math.isclose(a, b, rel_tol=2e-12, abs_tol=1e-12),
                        f'{kind}: expected {b}, got {a}')
                maxima[kind] = max(maxima[kind], abs(a - b))

    def sheet_rows(sheet, columns, unit_names, labels, size, kind):
        rows = sheet.iter_rows(values_only=True)
        for label_row in (columns, unit_names, labels):
            require(list(next(rows, ())) == label_row, f'{kind}: {sheet.title} labels or units')
        values = list(rows)
        require(len(values) == size, f'{kind}: {sheet.title} row count')
        return values

    with closing(load_workbook(package / 'per_curve.xlsx', data_only=True, read_only=True)) as per:
        require(set(per.sheetnames) == {'INDEX', *expected_by_id}, 'per_curve.xlsx: sheets')
        for curve in manifest['curves']:
            key = curve['id']
            expected = expected_by_id[key]
            actual = sheet_rows(per[key], headers, units, [curve['label']] * 4, len(expected), 'per_curve.xlsx')
            for a, b in zip(actual, expected):
                check(a, b, 'per_curve.xlsx')

    with closing(load_workbook(package / 'wide.xlsx', data_only=True, read_only=True)) as wide:
        categories = {c['category'] for c in manifest['curves']}
        require(set(wide.sheetnames) == {'INDEX', *categories}, 'wide.xlsx: sheets')
        for category in categories:
            curves = [c for c in manifest['curves'] if c['category'] == category]
            x_col = 0 if category == 'MT' else 1
            columns = [f"{c['id']}_{headers[k]}" for c in curves for k in (x_col, 2, 3)]
            unit_names = [units[x_col], *units[2:]] * len(curves)
            labels = [curve['label'] for curve in curves for _ in range(3)]
            size = max(len(expected_by_id[c['id']]) for c in curves)
            actual = sheet_rows(wide[category], columns, unit_names, labels, size, 'wide.xlsx')
            for i, row in enumerate(actual):
                require(len(row) == len(columns), 'wide.xlsx: column count')
                for j, curve in enumerate(curves):
                    values = expected_by_id[curve['id']]
                    expected = [values[i][x_col], *values[i][2:]] if i < len(values) else [None] * 3
                    check(row[j * 3:j * 3 + 3], expected, 'wide.xlsx')
    return {'status': 'passed', 'records': len(rows), 'curves': len(manifest['curves']),
            'max_absolute_error': maxima, 'source_sha256': manifest['source_sha256']}
