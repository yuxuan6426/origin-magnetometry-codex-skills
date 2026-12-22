window.COURSE = {
  "title": [
    "同样是 30 K，为什么有两个点？",
    "Why are there two readings at 30 K?"
  ],
  "kicker": [
    "MPMS3 · Codex 版",
    "MPMS3 · Codex edition"
  ],
  "lead": [
    "把 MPMS3 的原始 DAT 整理成可供 Origin 使用的分段表。逐点核对单位、磁场和采集顺序，下载带原始行号的核对表。",
    "Prepare MPMS3 data for Origin. Inspect acquisition order and units, then take home a table with the source line behind every point."
  ],
  "heading": [
    "查换算、行号和绘图前提",
    "Check units, records and plotting requirements"
  ],
  "search": [
    "选定一步即可读取源码位置。检索命令仅使用 Python 标准库，转换按 requirements.txt 安装表格依赖。",
    "Select a step for its source location. Lookup uses the Python standard library. Install requirements.txt for table conversion."
  ],
  "placeholder": [
    "例如 质量、行号、Origin",
    "Try mass, row or Origin"
  ],
  "sourceTitle": [
    "合成样例能验证什么",
    "What the teaching file verifies"
  ],
  "source": [
    "C001 的 15 个点取自合成 DAT 的第 5 至 19 行，温度从 2 K 升至 30 K，磁场为 1000 Oe。样例质量来自 cases/catalog.json。",
    "C001 uses lines 5–19 of the synthetic DAT. Temperature rises from 2 to 30 K at 1000 Oe. The case catalog supplies the sample mass."
  ],
  "rights": [
    "代码采用 MIT。教学数据与公开案例材料采用 CC BY 4.0，复用时注明 yuxuan6426、案例、来源和改动。",
    "Code is MIT. Teaching data and released case materials are CC BY 4.0. Credit yuxuan6426 and identify the case, source and edits."
  ],
  "limits": [
    "表格复算可脱离 Origin。生成、重开 OPJU 和回读曲线需要完整仓库及已激活的 Windows Origin。此页只演示教学数据。",
    "Conversion runs without Origin. Creating and reopening OPJU files and reading graphs back require the full repository and activated Origin on Windows. This example uses teaching data only."
  ],
  "guard": [
    "只在新目录写入结果。未知质量时保留原始 emu，不连接已有 Origin 工程。",
    "Write into a new directory. Keep raw emu if mass is unknown. Leave existing Origin projects untouched."
  ],
  "demoData": {
    "caption": [
      "合成示例 · C001 · 2 mg",
      "Synthetic · C001 · 2 mg"
    ],
    "title": [
      "拖动温度点，核对每一行",
      "Trace a point back to the DAT"
    ],
    "rows": [
      {
        "line": 5,
        "temperature": 2,
        "moment": 2e-05
      },
      {
        "line": 6,
        "temperature": 4,
        "moment": 4e-05
      },
      {
        "line": 7,
        "temperature": 6,
        "moment": 6.000000000000001e-05
      },
      {
        "line": 8,
        "temperature": 8,
        "moment": 8e-05
      },
      {
        "line": 9,
        "temperature": 10,
        "moment": 0.0001
      },
      {
        "line": 10,
        "temperature": 12,
        "moment": 0.00012000000000000002
      },
      {
        "line": 11,
        "temperature": 14,
        "moment": 0.00014000000000000001
      },
      {
        "line": 12,
        "temperature": 16,
        "moment": 0.00016
      },
      {
        "line": 13,
        "temperature": 18,
        "moment": 0.00018
      },
      {
        "line": 14,
        "temperature": 20,
        "moment": 0.0002
      },
      {
        "line": 15,
        "temperature": 22,
        "moment": 0.00022
      },
      {
        "line": 16,
        "temperature": 24,
        "moment": 0.00024000000000000003
      },
      {
        "line": 17,
        "temperature": 26,
        "moment": 0.00026000000000000003
      },
      {
        "line": 18,
        "temperature": 28,
        "moment": 0.00028000000000000003
      },
      {
        "line": 19,
        "temperature": 30,
        "moment": 0.00030000000000000003
      }
    ],
    "mass": 2,
    "normalized": "mass",
    "raw": "line"
  },
  "name": "MPMS3 · Origin",
  "repo": "https://github.com/yuxuan6426/origin-magnetometry-codex-skills",
  "drill": false,
  "first": "mass",
  "runtime": "Python 3.10+",
  "docs": [
    "https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/README.md",
    "https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/README.en.md"
  ],
  "maintain": "https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/docs/validation.md",
  "assets": [
    [
      "agent.json",
      "./agent.json"
    ],
    [
      "llms.txt",
      "./llms.txt"
    ],
    [
      "llms-full.txt",
      "./llms-full.txt"
    ]
  ]
};
window.PRODUCT_DATA = [
  [
    {
      "id": "C001",
      "number": 1,
      "record": 1,
      "line": 5,
      "raw": "0,2,1000,2e-05,,",
      "temp": 2.0,
      "field": 1000.0,
      "moment": "2e-05",
      "specific": "0.01",
      "column": "Moment (emu)"
    },
    {
      "id": "C001",
      "number": 2,
      "record": 2,
      "line": 6,
      "raw": "1,4,1000,4e-05,,",
      "temp": 4.0,
      "field": 1000.0,
      "moment": "4e-05",
      "specific": "0.02",
      "column": "Moment (emu)"
    },
    {
      "id": "C001",
      "number": 3,
      "record": 3,
      "line": 7,
      "raw": "2,6,1000,6.000000000000001e-05,,",
      "temp": 6.0,
      "field": 1000.0,
      "moment": "6.000000000000001e-05",
      "specific": "0.030000000000000006",
      "column": "Moment (emu)"
    },
    {
      "id": "C001",
      "number": 4,
      "record": 4,
      "line": 8,
      "raw": "3,8,1000,8e-05,,",
      "temp": 8.0,
      "field": 1000.0,
      "moment": "8e-05",
      "specific": "0.040000000000000001",
      "column": "Moment (emu)"
    },
    {
      "id": "C001",
      "number": 5,
      "record": 5,
      "line": 9,
      "raw": "4,10,1000,0.0001,,",
      "temp": 10.0,
      "field": 1000.0,
      "moment": "0.0001",
      "specific": "0.050000000000000003",
      "column": "Moment (emu)"
    },
    {
      "id": "C001",
      "number": 6,
      "record": 6,
      "line": 10,
      "raw": "5,12,1000,0.00012000000000000002,,",
      "temp": 12.0,
      "field": 1000.0,
      "moment": "0.00012000000000000002",
      "specific": "0.060000000000000012",
      "column": "Moment (emu)"
    },
    {
      "id": "C001",
      "number": 7,
      "record": 7,
      "line": 11,
      "raw": "6,14,1000,0.00014000000000000001,,",
      "temp": 14.0,
      "field": 1000.0,
      "moment": "0.00014000000000000001",
      "specific": "0.070000000000000007",
      "column": "Moment (emu)"
    },
    {
      "id": "C001",
      "number": 8,
      "record": 8,
      "line": 12,
      "raw": "7,16,1000,0.00016,,",
      "temp": 16.0,
      "field": 1000.0,
      "moment": "0.00016",
      "specific": "0.080000000000000002",
      "column": "Moment (emu)"
    },
    {
      "id": "C001",
      "number": 9,
      "record": 9,
      "line": 13,
      "raw": "8,18,1000,0.00018,,",
      "temp": 18.0,
      "field": 1000.0,
      "moment": "0.00018",
      "specific": "0.090000000000000011",
      "column": "Moment (emu)"
    },
    {
      "id": "C001",
      "number": 10,
      "record": 10,
      "line": 14,
      "raw": "9,20,1000,0.0002,,",
      "temp": 20.0,
      "field": 1000.0,
      "moment": "0.0002",
      "specific": "0.10000000000000001",
      "column": "Moment (emu)"
    },
    {
      "id": "C001",
      "number": 11,
      "record": 11,
      "line": 15,
      "raw": "10,22,1000,0.00022,,",
      "temp": 22.0,
      "field": 1000.0,
      "moment": "0.00022",
      "specific": "0.11",
      "column": "Moment (emu)"
    },
    {
      "id": "C001",
      "number": 12,
      "record": 12,
      "line": 16,
      "raw": "11,24,1000,0.00024000000000000003,,",
      "temp": 24.0,
      "field": 1000.0,
      "moment": "0.00024000000000000003",
      "specific": "0.12000000000000002",
      "column": "Moment (emu)"
    },
    {
      "id": "C001",
      "number": 13,
      "record": 13,
      "line": 17,
      "raw": "12,26,1000,0.00026000000000000003,,",
      "temp": 26.0,
      "field": 1000.0,
      "moment": "0.00026000000000000003",
      "specific": "0.13",
      "column": "Moment (emu)"
    },
    {
      "id": "C001",
      "number": 14,
      "record": 14,
      "line": 18,
      "raw": "13,28,1000,0.00028000000000000003,,",
      "temp": 28.0,
      "field": 1000.0,
      "moment": "0.00028000000000000003",
      "specific": "0.14000000000000001",
      "column": "Moment (emu)"
    },
    {
      "id": "C001",
      "number": 15,
      "record": 15,
      "line": 19,
      "raw": "14,30,1000,0.00030000000000000003,,",
      "temp": 30.0,
      "field": 1000.0,
      "moment": "0.00030000000000000003",
      "specific": "0.15000000000000002",
      "column": "Moment (emu)"
    }
  ],
  [
    {
      "id": "C002",
      "number": 1,
      "record": 16,
      "line": 20,
      "raw": "15,30,1000,0.00033,,",
      "temp": 30.0,
      "field": 1000.0,
      "moment": "0.00033",
      "specific": "0.16500000000000001",
      "column": "Moment (emu)"
    },
    {
      "id": "C002",
      "number": 2,
      "record": 17,
      "line": 21,
      "raw": "16,28,1000,0.000308,,",
      "temp": 28.0,
      "field": 1000.0,
      "moment": "0.000308",
      "specific": "0.154",
      "column": "Moment (emu)"
    },
    {
      "id": "C002",
      "number": 3,
      "record": 18,
      "line": 22,
      "raw": "17,26,1000,0.000286,,",
      "temp": 26.0,
      "field": 1000.0,
      "moment": "0.000286",
      "specific": "0.14300000000000002",
      "column": "Moment (emu)"
    },
    {
      "id": "C002",
      "number": 4,
      "record": 19,
      "line": 23,
      "raw": "18,24,1000,0.000264,,",
      "temp": 24.0,
      "field": 1000.0,
      "moment": "0.000264",
      "specific": "0.13200000000000001",
      "column": "Moment (emu)"
    },
    {
      "id": "C002",
      "number": 5,
      "record": 20,
      "line": 24,
      "raw": "19,22,1000,0.000242,,",
      "temp": 22.0,
      "field": 1000.0,
      "moment": "0.000242",
      "specific": "0.121",
      "column": "Moment (emu)"
    },
    {
      "id": "C002",
      "number": 6,
      "record": 21,
      "line": 25,
      "raw": "20,20,1000,0.00021999999999999998,,",
      "temp": 20.0,
      "field": 1000.0,
      "moment": "0.00021999999999999998",
      "specific": "0.10999999999999999",
      "column": "Moment (emu)"
    },
    {
      "id": "C002",
      "number": 7,
      "record": 22,
      "line": 26,
      "raw": "21,18,1000,0.000198,,",
      "temp": 18.0,
      "field": 1000.0,
      "moment": "0.000198",
      "specific": "0.098999999999999991",
      "column": "Moment (emu)"
    },
    {
      "id": "C002",
      "number": 8,
      "record": 23,
      "line": 27,
      "raw": "22,16,1000,0.000176,,",
      "temp": 16.0,
      "field": 1000.0,
      "moment": "0.000176",
      "specific": "0.087999999999999995",
      "column": "Moment (emu)"
    },
    {
      "id": "C002",
      "number": 9,
      "record": 24,
      "line": 28,
      "raw": "23,14,1000,0.000154,,",
      "temp": 14.0,
      "field": 1000.0,
      "moment": "0.000154",
      "specific": "0.076999999999999999",
      "column": "Moment (emu)"
    },
    {
      "id": "C002",
      "number": 10,
      "record": 25,
      "line": 29,
      "raw": "24,12,1000,0.000132,,",
      "temp": 12.0,
      "field": 1000.0,
      "moment": "0.000132",
      "specific": "0.066000000000000003",
      "column": "Moment (emu)"
    },
    {
      "id": "C002",
      "number": 11,
      "record": 26,
      "line": 30,
      "raw": "25,10,1000,0.00010999999999999999,,",
      "temp": 10.0,
      "field": 1000.0,
      "moment": "0.00010999999999999999",
      "specific": "0.054999999999999993",
      "column": "Moment (emu)"
    },
    {
      "id": "C002",
      "number": 12,
      "record": 27,
      "line": 31,
      "raw": "26,8,1000,8.8e-05,,",
      "temp": 8.0,
      "field": 1000.0,
      "moment": "8.8e-05",
      "specific": "0.043999999999999997",
      "column": "Moment (emu)"
    },
    {
      "id": "C002",
      "number": 13,
      "record": 28,
      "line": 32,
      "raw": "27,6,1000,6.6e-05,,",
      "temp": 6.0,
      "field": 1000.0,
      "moment": "6.6e-05",
      "specific": "0.033000000000000002",
      "column": "Moment (emu)"
    },
    {
      "id": "C002",
      "number": 14,
      "record": 29,
      "line": 33,
      "raw": "28,4,1000,4.4e-05,,",
      "temp": 4.0,
      "field": 1000.0,
      "moment": "4.4e-05",
      "specific": "0.021999999999999999",
      "column": "Moment (emu)"
    },
    {
      "id": "C002",
      "number": 15,
      "record": 30,
      "line": 34,
      "raw": "29,2,1000,2.2e-05,,",
      "temp": 2.0,
      "field": 1000.0,
      "moment": "2.2e-05",
      "specific": "0.010999999999999999",
      "column": "Moment (emu)"
    }
  ],
  [
    {
      "id": "C003",
      "number": 1,
      "record": 31,
      "line": 35,
      "raw": "100,5,0,,0.0001,0.0",
      "temp": 5.0,
      "field": 0.0,
      "moment": "0.0001",
      "specific": "0.050000000000000003",
      "column": "DC Moment Fixed Ctr (emu)"
    },
    {
      "id": "C003",
      "number": 2,
      "record": 32,
      "line": 36,
      "raw": "101,5,5000,,0.0006000000000000001,0.0005",
      "temp": 5.0,
      "field": 5000.0,
      "moment": "0.0006000000000000001",
      "specific": "0.30000000000000004",
      "column": "DC Moment Fixed Ctr (emu)"
    },
    {
      "id": "C003",
      "number": 3,
      "record": 33,
      "line": 37,
      "raw": "102,5,10000,,0.0011,0.001",
      "temp": 5.0,
      "field": 10000.0,
      "moment": "0.0011",
      "specific": "0.55000000000000004",
      "column": "DC Moment Fixed Ctr (emu)"
    },
    {
      "id": "C003",
      "number": 4,
      "record": 34,
      "line": 38,
      "raw": "103,5,5000,,0.0006000000000000001,0.0005",
      "temp": 5.0,
      "field": 5000.0,
      "moment": "0.0006000000000000001",
      "specific": "0.30000000000000004",
      "column": "DC Moment Fixed Ctr (emu)"
    },
    {
      "id": "C003",
      "number": 5,
      "record": 35,
      "line": 39,
      "raw": "104,5,0,,0.0001,0.0",
      "temp": 5.0,
      "field": 0.0,
      "moment": "0.0001",
      "specific": "0.050000000000000003",
      "column": "DC Moment Fixed Ctr (emu)"
    },
    {
      "id": "C003",
      "number": 6,
      "record": 36,
      "line": 40,
      "raw": "105,5,-5000,,-0.0006000000000000001,-0.0005",
      "temp": 5.0,
      "field": -5000.0,
      "moment": "-0.0006000000000000001",
      "specific": "-0.30000000000000004",
      "column": "DC Moment Fixed Ctr (emu)"
    },
    {
      "id": "C003",
      "number": 7,
      "record": 37,
      "line": 41,
      "raw": "106,5,-10000,,-0.0011,-0.001",
      "temp": 5.0,
      "field": -10000.0,
      "moment": "-0.0011",
      "specific": "-0.55000000000000004",
      "column": "DC Moment Fixed Ctr (emu)"
    },
    {
      "id": "C003",
      "number": 8,
      "record": 38,
      "line": 42,
      "raw": "107,5,-5000,,-0.0006000000000000001,-0.0005",
      "temp": 5.0,
      "field": -5000.0,
      "moment": "-0.0006000000000000001",
      "specific": "-0.30000000000000004",
      "column": "DC Moment Fixed Ctr (emu)"
    },
    {
      "id": "C003",
      "number": 9,
      "record": 39,
      "line": 43,
      "raw": "108,5,0,,-0.0001,0.0",
      "temp": 5.0,
      "field": 0.0,
      "moment": "-0.0001",
      "specific": "-0.050000000000000003",
      "column": "DC Moment Fixed Ctr (emu)"
    },
    {
      "id": "C003",
      "number": 10,
      "record": 40,
      "line": 44,
      "raw": "109,5,5000,,0.0004,0.0005",
      "temp": 5.0,
      "field": 5000.0,
      "moment": "0.0004",
      "specific": "0.20000000000000001",
      "column": "DC Moment Fixed Ctr (emu)"
    },
    {
      "id": "C003",
      "number": 11,
      "record": 41,
      "line": 45,
      "raw": "110,5,10000,,0.0009,0.001",
      "temp": 5.0,
      "field": 10000.0,
      "moment": "0.0009",
      "specific": "0.45000000000000001",
      "column": "DC Moment Fixed Ctr (emu)"
    }
  ]
];
