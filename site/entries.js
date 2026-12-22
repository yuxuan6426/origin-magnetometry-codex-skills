window.ENTRIES = [
  {
    "id": "mass",
    "title": "复算 2 mg 样品的首点",
    "en": "Normalize the first data point",
    "path": "skills/origin-mpms-import/scripts/mpms_core.py",
    "anchor": "normalized = moment / mass_mg",
    "tags": [
      "磁矩",
      "归一化",
      "质量",
      "首点",
      "emu",
      "mpms",
      "normalize",
      "mg"
    ],
    "evidence": [
      "原始磁矩除以毫克质量，再乘 1000 得到 emu/g。合成样例首点为 2 × 10⁻⁵ emu。",
      "Divide moment by mass in mg and multiply by 1000. The first synthetic moment is 2 × 10⁻⁵ emu."
    ],
    "request": [
      "用样例给定的 2 mg 复算 C001 第 1 行，标明 DAT 原行和单位。",
      "Use the given 2 mg to recalculate C001 row 1. Cite its DAT line and units."
    ],
    "expected": [
      "第 5 行对应 0.01 emu/g，原始磁矩同时保留。",
      "Line 5 maps to 0.01 emu/g. Keep the original moment."
    ],
    "url": "https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/skills/origin-mpms-import/scripts/mpms_core.py#L228",
    "lookup": "python scripts/reuse.py show mass",
    "command": "python scripts/reuse.py show mass"
  },
  {
    "id": "line",
    "title": "核对采集顺序与源行号",
    "en": "Trace the physical source line",
    "path": "cases/synthetic/expected/source_rows.csv",
    "anchor": "C001,1,1,5",
    "tags": [
      "行号",
      "追踪",
      "源文件",
      "记录",
      "raw",
      "trace",
      "line",
      "physical"
    ],
    "evidence": [
      "C001 的第一条记录在 DAT 第 5 行。空行和引号中的换行也计入物理行。",
      "C001 starts at DAT line 5. Blank lines and line breaks in quoted fields count toward physical positions."
    ],
    "request": [
      "找出 C001 对应的 DAT 行号范围，确认点数和采集方向。",
      "Report the DAT lines for C001 and verify point count and direction."
    ],
    "expected": [
      "原始行 5 至 19，15 点升温。整份文件为 41 条记录、3 段。",
      "Lines 5–19 contain 15 warming points. The full file has 41 records in three segments."
    ],
    "command": "python skills/origin-mpms-import/scripts/prepare_mpms.py inspect cases/synthetic/input/measurement.dat",
    "url": "https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/cases/synthetic/expected/source_rows.csv#L2",
    "lookup": "python scripts/reuse.py show line"
  },
  {
    "id": "audit",
    "title": "核对逐段表、宽表与 CSV",
    "en": "Verify wide and per-curve exports",
    "path": "scripts/audit_package.py",
    "anchor": "def audit(",
    "tags": [
      "校验",
      "表格",
      "xlsx",
      "csv",
      "validation",
      "完整性"
    ],
    "evidence": [
      "从输入独立复算，与导出的 CSV、XLSX、单位和行号表逐项比对。",
      "Recalculate from the input and compare CSV and XLSX values, units and source rows."
    ],
    "request": [
      "在已安装 requirements.txt 的环境中运行转换测试，区分通过和未运行的步骤。",
      "Run conversion tests with requirements.txt installed. Distinguish passes from skipped stages."
    ],
    "expected": [
      "截断表格或篡改单位时核验必须失败。此命令不启动 Origin。",
      "Truncating a sheet or changing a unit must fail validation. This command does not start Origin."
    ],
    "command": "python -m unittest discover -s tests -v",
    "url": "https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/scripts/audit_package.py#L49",
    "lookup": "python scripts/reuse.py show audit"
  },
  {
    "id": "origin",
    "title": "确认 Origin 绘图的运行边界",
    "en": "Review the native Origin boundary",
    "path": "scripts/owned_origin_bridge.py",
    "anchor": "def verified_endpoint(",
    "tags": [
      "桌面",
      "原生",
      "opju",
      "绘图",
      "Origin",
      "session",
      "bridge"
    ],
    "evidence": [
      "适配器检查本次专属实例和回环端点，完整流程需安装 Origin。",
      "The adapter checks the job’s private instance and loopback endpoint. Native plotting requires Origin."
    ],
    "request": [
      "只读检查 OPJU 绘图与转换阶段的差异，指出什么证据才能证明原生交付。",
      "Inspect conversion and native plotting requirements without launching Origin. Identify evidence for native delivery."
    ],
    "expected": [
      "仅有 XLSX、CSV 或 OGS 不能证明 OPJU 已重开回读。",
      "Require OPJU reopen and readback evidence in addition to CSV, XLSX or OGS."
    ],
    "url": "https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/scripts/owned_origin_bridge.py#L45",
    "lookup": "python scripts/reuse.py show origin",
    "command": "python scripts/reuse.py show origin"
  }
];
