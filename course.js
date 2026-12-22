window.COURSE = {
  "name": "MPMS / Codex",
  "home": "https://github.com/yuxuan6426/origin-magnetometry-codex-skills",
  "repo": "https://github.com/yuxuan6426/origin-magnetometry-codex-skills",
  "runtime": "Python 3.10+",
  "first": "mass",
  "drill": false,
  "docs": [
    "https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/docs/agent.md",
    "https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/docs/agent.en.md"
  ],
  "maintain": "https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/docs/validation.md",
  "title": [
    "从一行磁矩读数到质量磁化强度",
    "From a moment reading to emu/g"
  ],
  "kicker": [
    "MPMS3 · Codex 版",
    "MPMS3 · Codex edition"
  ],
  "lead": [
    "合成样例第 5 行记录了 2 K 下的磁矩。用已知的 2 mg 质量复算首点，按行号回查 DAT，再比较逐段表和宽表。",
    "Line 5 of the synthetic DAT records a moment at 2 K. Use the given mass of 2 mg to check the first point, trace the source line and compare both workbook layouts."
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
  "assets": [
    [
      "agent.json",
      "agent.json"
    ],
    [
      "llms.txt",
      "llms.txt"
    ],
    [
      "llms-full.txt",
      "llms-full.txt"
    ],
    [
      "AGENTS.md",
      "https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/AGENTS.md"
    ],
    [
      "DATA-LICENSE",
      "https://github.com/yuxuan6426/origin-magnetometry-codex-skills/blob/main/DATA-LICENSE"
    ],
    [
      "CC BY 4.0",
      "https://creativecommons.org/licenses/by/4.0/"
    ]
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
  }
};
// C001 from the synthetic teaching case. Display changes never alter a source DAT.
function demo(el,c,t,pair,add){
 const d=c.demoData;
 const row=Number(el.dataset.index||0);
 let mass=el.dataset.mass!=="raw";
 el.replaceChildren();
 add(el,"div",pair(d.caption),"caption");
 add(el,"h3",pair(d.title));
 const graph=add(el,"div","","scene");
 const input=add(el,"input","");
 input.type="range";input.min="0";input.max=String(d.rows.length-1);input.step="1";input.value=String(row);
 input.setAttribute("aria-label",t("查看升温段的采集点","Explore warming records"));
 const tabs=add(el,"div","","methods");
 const buttons=[add(tabs,"button","emu/g"),add(tabs,"button","emu")];
 const reading=add(el,"output","","reading");reading.setAttribute("aria-live","polite");
 const note=add(el,"p","");
 const jump=add(el,"a",t("查阅对应公式和出处 ↓","Trace this calculation ↓"),"plain");jump.href="#find";
 const ns="http://www.w3.org/2000/svg";
 function draw(){
   el.dataset.index=input.value;el.dataset.mass=mass?"mg":"raw";
   const point=d.rows[Number(input.value)];
   const svg=document.createElementNS(ns,"svg");
   svg.setAttribute("viewBox","0 0 320 160");
   svg.setAttribute("aria-hidden","true");
   function mark(tag,attrs,caption){
     const item=document.createElementNS(ns,tag);
     for(const [key,val] of Object.entries(attrs))item.setAttribute(key,val);
     if(caption)item.textContent=caption;
     svg.append(item);
   }
   const value=r=>mass?r.moment*1000/d.mass:r.moment;
   const ceiling=value(d.rows.at(-1));
   const x=r=>44+237*(r.temperature-d.rows[0].temperature)/(d.rows.at(-1).temperature-d.rows[0].temperature);
   const y=r=>124-92*value(r)/ceiling;
   const ink="var(--ink)",signal="var(--mark)";
   mark("path",{d:"M44 25V124H298",stroke:ink,fill:"none","stroke-width":1.5});
   mark("text",{x:9,y:17,fill:ink,"font-size":14},mass?"emu/g":"emu");
   mark("text",{x:38,y:146,fill:ink,"font-size":14},String(d.rows[0].temperature));
   mark("text",{x:264,y:146,fill:ink,"font-size":14},d.rows.at(-1).temperature+" K");
   mark("path",{d:"M44 "+y(point)+"H"+x(point)+"V124",stroke:signal,"stroke-dasharray":"3 4",fill:"none"});
   mark("polyline",{points:d.rows.map(r=>x(r)+","+y(r)).join(" "),stroke:ink,fill:"none","stroke-width":1.5});
   for(const r of d.rows)mark("circle",{cx:x(r),cy:y(r),r:2.6,fill:ink});
   mark("circle",{cx:x(point),cy:y(point),r:6,fill:"var(--bg)",stroke:signal,"stroke-width":3});
   graph.replaceChildren(svg);
   for(let i=0;i<2;i++)buttons[i].setAttribute("aria-pressed",String(mass===(i===0)));
   const current=mass?Number(value(point).toPrecision(6))+" emu/g":value(point).toExponential(2)+" emu";
   reading.textContent=point.temperature+" K  ·  "+current;
   input.setAttribute("aria-valuetext",reading.textContent);
   note.textContent=t("原文件第 "+point.line+" 行。","Source line "+point.line+". ")+(mass?
     point.moment.toExponential(2)+" emu × 1000 ÷ "+d.mass+" mg":
     t("显示原始磁矩，不做质量归一化。","Raw moment without mass normalization."));
   jump.onclick=()=>{
     const query=document.getElementById("lookup");
     query.value=mass?d.normalized:d.raw;
     query.dispatchEvent(new Event("input",{bubbles:true}));
   };
 }
 input.oninput=draw;
 buttons.forEach((b,i)=>b.onclick=()=>{mass=i===0;draw()});
 draw();
}
