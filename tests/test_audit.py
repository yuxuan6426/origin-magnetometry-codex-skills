"""Regression checks for independent MPMS validation, including optimized Python."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

from openpyxl import load_workbook

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'skills/origin-mpms-import/scripts'))
sys.path.insert(0, str(ROOT / 'scripts'))
from mpms_core import DataError, curve_values, parse_dat, segment
from mpms_export import export_dataset
from audit_package import audit


class AuditTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name)
        self.source = ROOT / 'cases/synthetic/input/measurement.dat'
        self.data = parse_dat(self.source)
        self.curves = segment(self.data)
        self.out = self.root / 'check'
        export_dataset(self.data, self.curves, 2, 'fixed', self.out)

    def test_wide_lost_row(self):
        path = self.out / 'wide.xlsx'
        workbook = load_workbook(path)
        sheet = workbook['MT']
        sheet.delete_rows(sheet.max_row)
        workbook.save(path)
        workbook.close()
        with self.assertRaisesRegex(ValueError, 'wide.xlsx'):
            audit(self.source, self.out)

    def test_unit_label_must_match(self):
        path = self.out / 'per_curve.xlsx'
        workbook = load_workbook(path)
        workbook['C001']['D2'] = 'emu'
        workbook.save(path)
        workbook.close()
        with self.assertRaisesRegex(ValueError, 'per_curve.xlsx'):
            audit(self.source, self.out)

    def test_wrong_curve_id_in_trace(self):
        path = self.out / 'source_rows.csv'
        path.write_bytes(path.read_bytes().replace(b'C001,1,1,5', b'C999,1,1,5', 1))
        with self.assertRaisesRegex(ValueError, 'source_rows'):
            audit(self.source, self.out)

    def test_corrupt_export_rejected_under_optimization(self):
        csv = self.out / 'csv/C001.csv'
        csv.write_bytes(csv.read_bytes().splitlines(keepends=True)[0])
        code = ('from audit_package import audit; import sys; audit(*sys.argv[1:])')
        run = subprocess.run([sys.executable, '-O', '-c', code, str(self.source), str(self.out)],
                             cwd=ROOT / 'scripts', capture_output=True)
        self.assertNotEqual(run.returncode, 0)
        self.assertIn(b'C001', run.stderr)

    def test_source_line_after_wrapped_comment_and_blank(self):
        source = self.root / 'test.dat'
        source.write_text('[Data]\n Temperature (K) ,Magnetic Field (Oe),Moment (emu),Comment\n'
                          '2,1000,2e-5,"line 1\nline 2"\n\n3,1000,3e-5,next\n', encoding='utf-8')
        data = parse_dat(source)
        self.assertEqual([r.physical_line for r in data.records], [3, 6])
        output = self.root / 'wrapped'
        export_dataset(data, segment(data), None, 'fixed', output)
        self.assertEqual(audit(source, output)['records'], 2)

    def test_no_nonfinite_values_or_imprecise_inputs(self):
        for value in (float('inf'), float('nan'), True):
            with self.subTest(tolerance=value), self.assertRaises(DataError):
                segment(self.data, field_tolerance=value)
        for value in (True, 5e-324):
            with self.subTest(mass=value), self.assertRaises(DataError):
                curve_values(self.curves[0], value, 'fixed')

    def test_malformed_csv_is_a_data_error(self):
        source = self.root / 'bad.dat'
        source.write_text('[Data]\nTemperature (K),Magnetic Field (Oe),Moment (emu)\n2,1000,"bad\n',
                          encoding='utf-8')
        with self.assertRaisesRegex(DataError, 'CSV'):
            parse_dat(source)

    def test_missing_manifest_entry(self):
        p = self.out / 'manifest.json'
        data = json.loads(p.read_text(encoding='utf-8'))
        data['curves'][0]['first_physical_line'] += 1
        p.write_text(json.dumps(data), encoding='utf-8')
        with self.assertRaisesRegex(ValueError, 'physical'):
            audit(self.source, self.out)


if __name__ == '__main__':
    unittest.main()
