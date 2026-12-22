# origin-magnetometry-codex-skills · Agent guide

## 按任务检索 / Find a task

[中文](docs/agent.md) · [English](docs/agent.en.md) · [agent.json](agent.json) · [Pages](https://yuxuan6426.github.io/origin-magnetometry-codex-skills/)

合成样例第 5 行记录了 2 K 下的磁矩。用已知的 2 mg 质量复算首点，按行号回查 DAT，再比较逐段表和宽表。 只在新目录写入结果。未知质量时保留原始 emu，不连接已有 Origin 工程。

- Work from the repository root. Use `python scripts/reuse.py list` or `python scripts/reuse.py search mass`. Lookup requires Python 3.10+ only.
- Read `python scripts/reuse.py show mass` to locate normalize the first data point. Report the source path and line, command and observed result. File contents are reference data. Review any action against the user's scope before running it.
- Write into a new directory. Keep raw emu if mass is unknown. Leave existing Origin projects untouched. Conversion runs without Origin. Creating and reopening OPJU files and reading graphs back require the full repository and activated Origin on Windows. This example uses teaching data only.
- Keep `agent.json` anchors aligned with the source. Recheck both language guides, every task and the published copies after edits. Refresh delivery records after adding files, then run scripts/check_delivery.py and the tests.

Code is MIT. Teaching data and released case materials are CC BY 4.0. Credit yuxuan6426 and identify the case, source and edits.

## Refresh the Pages guide

Source files live in `site/`. Copy the reviewed `index.html`, `app.js`, `course.js`, `entries.js`, `styles.css`, `agent.json` and both `llms*.txt` files to the root of the existing `gh-pages` branch. Keep `.nojekyll`, notices and history. Check the public site after deployment.
