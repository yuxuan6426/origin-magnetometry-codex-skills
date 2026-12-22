# origin-magnetometry-codex-skills · Lookup and reuse

[简体中文](agent.md) · [README](../README.en.md) · [Pages](https://yuxuan6426.github.io/origin-magnetometry-codex-skills/?lang=en) · [JSON](../agent.json)

C001 uses lines 5–19 of the synthetic DAT. Temperature rises from 2 to 30 K at 1000 Oe. The case catalog supplies the sample mass.

Run these from the repository root. Lookup reads task metadata and the selected file. It does not run the example commands. Python 3.10+

```sh
python scripts/reuse.py list
python scripts/reuse.py search mass
python scripts/reuse.py show mass
```

Read one JSON object on success (exit 0). Empty search results are valid. Invalid input or unknown IDs return 2. Missing or stale sources return 1. Errors go to stderr. Cite `source.path` and `source.line` from your checkout.

## mass · Normalize the first data point

Use the given 2 mg to recalculate C001 row 1. Cite its DAT line and units.

```sh
python scripts/reuse.py show mass
```

Divide moment by mass in mg and multiply by 1000. The first synthetic moment is 2 × 10⁻⁵ emu. [`skills/origin-mpms-import/scripts/mpms_core.py`](https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/skills/origin-mpms-import/scripts/mpms_core.py#L228)

Line 5 maps to 0.01 emu/g. Keep the original moment.


## line · Trace the physical source line

Report the DAT lines for C001 and verify point count and direction.

```sh
python scripts/reuse.py show line
```

C001 starts at DAT line 5. Blank lines and line breaks in quoted fields count toward physical positions. [`cases/synthetic/expected/source_rows.csv`](https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/cases/synthetic/expected/source_rows.csv#L2)

Lines 5–19 contain 15 warming points. The full file has 41 records in three segments.

Verify at the root

```sh
python skills/origin-mpms-import/scripts/prepare_mpms.py inspect cases/synthetic/input/measurement.dat
```


## audit · Verify wide and per-curve exports

Run conversion tests with requirements.txt installed. Distinguish passes from skipped stages.

```sh
python scripts/reuse.py show audit
```

Recalculate from the input and compare CSV and XLSX values, units and source rows. [`scripts/audit_package.py`](https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/scripts/audit_package.py#L49)

Truncating a sheet or changing a unit must fail validation. This command does not start Origin.

Verify at the root

```sh
python -m unittest discover -s tests -v
```


## origin · Review the native Origin boundary

Inspect conversion and native plotting requirements without launching Origin. Identify evidence for native delivery.

```sh
python scripts/reuse.py show origin
```

The adapter checks the job’s private instance and loopback endpoint. Native plotting requires Origin. [`scripts/owned_origin_bridge.py`](https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/scripts/owned_origin_bridge.py#L45)

Require OPJU reopen and readback evidence in addition to CSV, XLSX or OGS.

## Scope and maintenance

Write into a new directory. Keep raw emu if mass is unknown. Leave existing Origin projects untouched. Conversion runs without Origin. Creating and reopening OPJU files and reading graphs back require the full repository and activated Origin on Windows. This example uses teaching data only.

Refresh delivery records after adding files, then run scripts/check_delivery.py and the tests.

Code is MIT. Teaching data and released case materials are CC BY 4.0. Credit yuxuan6426 and identify the case, source and edits.
