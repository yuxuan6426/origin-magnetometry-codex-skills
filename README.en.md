# Origin Magnetometry · Codex Skills

[中文](README.md) · [User guide](docs/en.md) · [Cases and validation](docs/validation.md) · [Provenance and licensing](docs/provenance.md)

Turn MPMS3 magnetometry DAT files into traceable Origin data and figures. Parse temperature, field and moment, preserve acquisition order, normalize by sample mass, export XLSX/CSV and LabTalk OGS, then use a dedicated Origin session to plot, save and reopen an OPJU, read values back, and export PNG/PDF.

Built for Codex users who need a reproducible experimental workflow. The repository includes a generated teaching example, two authorized real DAT files, results and validation entry points, and a pinned Origin MCP source snapshot.

![24 mg real case: multitemperature magnetization curves exported by Origin, with field in Oe and magnetization in emu/g](assets/real-24mg-multitemperature.png)

*Real measurements exported by OriginPro 2026. Each curve retains the measured field values from its own acquisition segment.*

[简体中文](README.md) · [Interactive guide](https://yuxuan6426.github.io/origin-magnetometry-codex-skills/?lang=en) · [Source lookup](docs/agent.en.md) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-en-dark.svg">
  <img src="docs/reuse/cover-en-light.svg" width="100%" alt="Magnetometry · The first warming point · 2 mg   /   2 K   /   0.01 emu/g">
</picture>

## From a moment reading to emu/g

Line 5 of the synthetic DAT records a moment at 2 K. Use the given mass of 2 mg to check the first point, trace the source line and compare both workbook layouts.

**Why keep both readings at 30 K?**　[Open the teaching dataset](https://yuxuan6426.github.io/origin-magnetometry-codex-skills/?lang=en#trace). Warming ends on line 19 at 0.150 emu/g. Cooling starts on line 20 at 0.165 emu/g. Switch segments, download the trace table and use [source_rows.csv](cases/synthetic/expected/source_rows.csv) to recover the input rows. The third segment sweeps the field at 5 K using the fixed-center DC moment.

### Ask an agent

> Use a checkout of https://github.com/yuxuan6426/origin-magnetometry-codex-skills. For a new clone use a permanent `D:/Projects/origin-magnetometry-codex-skills` or `~/Projects/origin-magnetometry-codex-skills`. Read AGENTS.md, preserve local changes and run `python scripts/reuse.py show mass` at the root. Use the given 2 mg to recalculate C001 row 1. Cite its DAT line and units. Cite the command and source lines. Identify anything unverified. Write into a new directory. Keep raw emu if mass is unknown. Leave existing Origin projects untouched.

Local lookup requires Python 3.10+ and works offline.

```sh
python scripts/reuse.py list
python scripts/reuse.py show mass
```

Line 5 maps to 0.01 emu/g. Keep the original moment. [Inspect source](https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/skills/origin-mpms-import/scripts/mpms_core.py#L228)

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [Tasks and checks](docs/agent.en.md)

## From DAT to a verifiable project

- **Preserve every record:** segment continuous measurement modes, temperature plateaus and sweeps, retain source row mappings, and flag partial sweeps or incomplete loops.
- **One numerical result:** XLSX, CSV and Origin share the converted values; both raw moment and mass-normalized values remain available.
- **Native deliverables:** editable OPJU projects, individual curves, grouped overviews, and PNG/PDF exports.
- **Check the reproduction:** audit exported values against an independent parse of the input; reopen the saved project and read it through MCP, recording the runtime and upstream version.

## Quick start

The complete plotting workflow needs **Windows and an installed, usable Origin/OriginPro license**. The first hardware-tested baseline is Python 3.13.9 / OriginPro 2026 (10.30018); bootstrap checks that Python version. Data conversion alone does not require Origin.

Run from the repository root:

```powershell
pwsh -NoProfile -File scripts/bootstrap.ps1
.\.venv\Scripts\python.exe scripts/doctor.py
.\.venv\Scripts\python.exe scripts/reproduce.py --case all --output runs/demo
```

`bootstrap.ps1` creates a repository-local environment and installs pinned dependencies and the bundled MCP snapshot. Use a new output directory for each run. The adapter creates and checks the Origin instance owned by that run before changing a project.

To inspect tables and segmentation first, run the conversion stage:

```powershell
.\.venv\Scripts\python.exe scripts/reproduce.py --case synthetic --conversion-only --output runs/tutorial
```

For your own input, provide the actual sample mass:

```powershell
.\.venv\Scripts\python.exe scripts/reproduce.py --input "my-measurement.dat" --mass-mg 2.5 --output runs/my-sample
```

Use `--raw` for raw emu output. See the [user guide](docs/en.md) for mass, moment columns, segments and experimental labels.

## Reproducible cases

- **`synthetic`** · Regenerable synthetic DAT · 2 mg<br>
  41 records in 3 segments. Learn the columns, segmentation and normalization.
- **`real-0p5mg`** · Authorized MPMS3 DAT · 0.5 mg<br>
  1,809 records in 27 segments. MT, loops and multitemperature one-way sweeps.
- **`real-24mg`** · Authorized MPMS3 DAT · 24 mg<br>
  4,242 records in 32 segments. VSM/DC, multiple temperatures and a partial sweep.

![Gallery of native Origin exports: MT, a 3 K loop and two multitemperature figures, displayed for three seconds each](assets/origin-results-gallery.gif)

*Gallery of native Origin exports: browse four actual hardware-run outputs, displayed for three seconds each. Rebuild it with the [rendering script](assets/render_gallery.py); the [source manifest](assets/gallery.sources.json) records original image hashes.*

![0.5 mg real case: warming MT curve, with temperature in K and magnetization in emu/g](assets/real-0p5mg-mt.png)

![0.5 mg real case: 3 K DC hysteresis loop, with field in Oe and magnetization in emu/g](assets/real-0p5mg-mh.png)

On 2026-11-18, the current entry point completed all three cases end to end in a separate environment on the same machine. It produced **5, 30 and 37** graphs with PNG/PDF exports and passed OPJU reopening and numerical readback. See [cases and validation](docs/validation.md) for tolerances, evidence and untested environments.

## Data flow

![Magnetometry data flow: DAT and mass enter Python parsing and segmentation; a traceable package is audited, then processed by a dedicated Origin instance into native projects and figures](assets/pipeline.en.png)

[SVG original](assets/pipeline.en.svg) · [Maintainable Mermaid source](docs/architecture.md)

Python processes data locally; Origin creates native figures locally. The MCP source in `third_party/origin-mcp` is pinned to [`ddab4420ccc7d17c056285b3b75191b1b81e48e5`](https://github.com/Ge-Shun/origin-mcp/commit/ddab4420ccc7d17c056285b3b75191b1b81e48e5).

## Use in Codex

`plugin.json` and `.agents/plugins/marketplace.json` package the workflow as a skills plugin. After installation, invoke `$origin-mpms-import` so Codex can locate the complete repository and run the workflow. See the [guide](docs/en.md#use-in-codex) for setup and checks. Environment readiness and successful task execution are recorded separately.

## License and applicability

Repository code is [MIT](LICENSE). Authorized DAT files and the tables, projects and figures generated for this repository use [CC BY 4.0](DATA-LICENSE). The MCP snapshot retains its upstream license and NOTICE; see [provenance](docs/provenance.md). Users obtain their own Origin/OriginPro license.

Automatic segmentation organizes continuous acquisition records. Users supply experimental labels such as orientation and ZFC/FC. Cleaning, fitting and physical conclusions require the relevant experimental evidence. Validation for other Origin versions, machines and hosts is listed in [the validation record](docs/validation.md).
