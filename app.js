"use strict";
const navText={zh:{switch:"EN",theme:"深色",light:"浅色"},en:{switch:"中文",theme:"Dark",light:"Light"}};
const c=window.COURSE, all=window.ENTRIES;
const $=id=>document.getElementById(id);
const loc=new URL(location.href);
let en=loc.searchParams.get("lang")==="en", dark=loc.searchParams.has("theme")?loc.searchParams.get("theme")==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const t=(zh,eng)=>en?eng:zh, pair=a=>a[Number(en)];
const msg=(id,text)=>$(id).textContent=text;
const add=(parent,tag,text,cls)=>{
 const el=document.createElement(tag);
 el.textContent=text;
 if(cls)el.className=cls;
 parent.appendChild(el);
 return el;
};
const toggle=(button,yes)=>button.setAttribute("aria-pressed",String(yes));
const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[\s·–—-]/gu,"");
let selected=all.find(x=>x.id===loc.searchParams.get("id"))||all.find(x=>x.id===c.first)||all[0],mode="question";
function sync(){
 loc.searchParams.set("lang",en?"en":"zh");
 loc.searchParams.set("theme",dark?"dark":"light");
 if(selected)loc.searchParams.set("id",selected.id);
 else loc.searchParams.delete("id");
 loc.hash=location.hash;
 if(location.protocol!=="file:")history.replaceState(null,"",loc);
}
function link(el,url,label){
 el.href=url;el.textContent=label;
}
function prompt(item,cmd){
 const intent=c.drill?(mode==="question"?
 t("只返回题面、题图路径、题号和题源。保留原条件，等我作答后再给提示或解答。","Return only the problem, figure paths, ID and source. Preserve the given conditions. Wait for my attempt before giving hints or solutions."):
 t("只解释选定的"+pair(c.views[mode])+"，标明题源及 answer.origin。","Explain only the requested view ("+pair(c.views[mode])+"). Cite the source and answer.origin.")):
 pair(item.request);
 return t("使用 "+c.repo+" 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 "+cmd+"。"+intent+"附上实测命令和出处。"+c.guard[0]+" 执行失败就报告原因。",
 "Use a local checkout of "+c.repo+". Read AGENTS.md and preserve existing changes. From the root run "+cmd+". "+intent+" Cite the command and sources. "+c.guard[1]+" Report any failure.");
}
function pick(){
 msg("confirmation","");
 const panel=$("selection"), methods=$("methods");
 panel.replaceChildren();methods.replaceChildren();
 const none=!selected;
 for(const id of ["copy","prompt-copy"])$(id).disabled=none;
 $("visit").hidden=none;
 if(none){
  add(panel,"b",t("没有找到匹配内容","No matching results"));
  msg("note",t("试试更短的关键词，或清除搜索框。","Shorten or clear the search term."));
  msg("example","—");msg("prompt","—");return;
 }
 const x=selected;
 add(panel,"span",x.id,"tag");
 add(panel,"b",t(x.title,x.en));
 add(panel,"p",c.drill?x.source.section+" · "+x.source.page:pair(x.evidence));
 if(c.drill){
  for(const view of ["question",...x.methods]){
   const b=add(methods,"button",pair(c.views[view]));
   toggle(b,view===mode);
   b.onclick=()=>{mode=view;pick();methods.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
  }
 }
 const cmd=c.drill?"node cli.mjs show "+x.id+(mode==="question"?"":" "+mode):x.command;
 const note=c.drill?(mode==="question"?t("先独立作答。此命令只取题面和出处。","Try it first. This command retrieves the prompt and source only."):t("这条命令包含所选解答。","This command includes the selected answer.")):pair(x.expected);
 msg("note",note);
 link($("visit"),c.drill?"../?q="+encodeURIComponent(x.id):x.url,c.drill?t("打开练习题 ↗","Open exercise ↗"):t("查看源文件 ↗","Inspect source ↗"));
 msg("example",cmd);msg("prompt",prompt(x,cmd));
}
function find(reset){
 const terms=$("lookup").value.trim().split(/\s+/u).map(norm).filter(Boolean);
 const matches=all.filter(x=>{
  const text=norm([x.id,x.title,x.en,...(x.tags||[]),x.chapter,x.source?.section,x.path].join("|"));
  return terms.every(k=>text.includes(k));
 });
 const exact=matches.find(x=>x.id.toLowerCase()===$("lookup").value.trim().toLowerCase());
 if(exact)selected=exact;
 else if(reset||!matches.includes(selected))selected=matches[0];
 if(reset)mode="question";
 msg("hits",matches.length+" / "+all.length);
 const block=$("items");
 block.replaceChildren();
 for(const x of matches){
  const b=add(block,"button","");
  add(b,"span",x.id,"tag");add(b,"span",t(x.title,x.en));
  toggle(b,x===selected);
  b.onclick=()=>{
   selected=x;mode="question";
   for(const other of block.children)toggle(other,other===b);
   pick();sync();
  };
 }
 const chosen=block.querySelector('[aria-pressed="true"]');
 if(chosen)block.scrollTop=Math.max(0,chosen.offsetTop-block.firstElementChild.offsetTop-50);
 pick();
}
const series=window.PRODUCT_DATA;
let cur=0,row=14,fig=0;
const pickReading=(idx,n)=>{cur=idx;row=n;showPoint()};
for(const el of document.querySelectorAll("[data-curve]")){
 el.onclick=()=>pickReading(+el.dataset.curve,el.dataset.curve==="0"?14:0);
}
$("point").oninput=e=>pickReading(cur,+e.target.value-1);
$("next").onclick=()=>pickReading(cur,Math.min(row+1,series[cur].length-1));
$("back").onclick=()=>pickReading(cur,Math.max(0,row-1));
$("raw-unit").onchange=showPoint;
$("copy-run").onclick=()=>take($("commands").textContent);
function plot(v,isRaw){
 const sweep=cur===2,editable=$("graph");
 const unit=isRaw?"emu":"emu/g";
 const digits=isRaw?6:3;
 const M=x=>+(isRaw?x.moment:x.specific);
 const compact=editable.clientWidth<400, W=compact?384:580,H=compact?280:314;
 const left=compact?54:65, right=W-25,up=38,low=H-46;
 const xmin=sweep?-10000:0,xmax=sweep?10000:30, mag=sweep?.6:.18;
 const X=x=>left+(x-xmin)/(xmax-xmin)*(right-left);
 const Y=m=>low-(m+(sweep?mag:0))*(low-up)/((sweep?2:1)*mag);
 const x=a=>X(sweep?a.field:a.temp),y=a=>Y(M(a)*(isRaw?500:1));
 const color="var(--accent)",quiet="var(--muted)",ink="var(--ink)",grid="var(--line)";
 const line=(x1,y1,x2,y2,stroke=grid,dash="")=>`<path stroke="${stroke}" d="M${x1} ${y1}L${x2} ${y2}" stroke-dasharray="${dash}"/>`;
 const label=(i,j,s,anchor="middle")=>`<text x="${i}" y="${j}" text-anchor="${anchor}" fill="${quiet}">${s}</text>`;
 let svg=label(5,20,isRaw?t("磁矩 / 10⁻³ emu","Moment / 10⁻³ emu"):t("质量磁化强度 / emu·g⁻¹","Specific magnetization / emu·g⁻¹"),"start");
 for(const n of (sweep?[-.6,-.3,0,.3,.6]:[0,.06,.12,.18])){
    svg+=line(left,Y(n),right,Y(n),n?grid:quiet)+label(left-9,Y(n)+5,n?(isRaw?n*2:n).toFixed(sweep?1:2):"0","end");
 }
 for(const n of (sweep?[-10000,-5000,0,5000,10000]:[0,6,12,18,24,30])){
    svg+=line(X(n),up,X(n),low,n?grid:quiet)+label(X(n),low+21,sweep?n/1000:n);
 }
 svg+=label((left+right)/2,H-2,sweep?t("磁场 / kOe","Field / kOe"):t("温度 / K","Temperature / K"));
 svg+=line(x(v),up,x(v),low,quiet,"3 4")+line(left,y(v),x(v),y(v),quiet,"3 4");
 const ids=sweep?[cur]:[1-cur,cur];
 for(const k of ids){
    const current=cur===k,path=series[k].map(a=>[x(a),y(a)].join(",")).join(" ");
    svg+=`<polyline points="${path}" stroke="${current?color:ink}" stroke-width="${current?2.8:1.9}" stroke-dasharray="${current?'none':'6 4'}" fill="none"/>`;
    series[k].forEach((a,i)=>{
      svg+=`<circle cx="${x(a)}" cy="${y(a)}" r="${current?3.6:2.8}" stroke="${current?color:ink}" fill="${current?color:'var(--paper)'}" data-k="${k}" data-i="${i}"><title>${a.id} · DAT L${a.line} · ${M(a).toFixed(digits)} ${unit}</title></circle>`;
    });
 }
 svg+=`<circle cx="${x(v)}" cy="${y(v)}" r="8" stroke="${color}" stroke-width="2.5" fill="var(--paper)" pointer-events="none"/><circle cx="${x(v)}" cy="${y(v)}" r="3.4" fill="${color}" pointer-events="none"/>`;
 editable.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('合成数据曲线','Synthetic data')} · ${v.id} · ${v.number} / ${series[cur].length}">${svg}</svg>`;
 editable.querySelectorAll("circle[data-i]").forEach(el=>el.onclick=()=>pickReading(+el.dataset.k,+el.dataset.i));
}
function showPoint(){
 const a=series[cur],v=a[row],raw=$("raw-unit").checked;
 for(const el of document.querySelectorAll("[data-curve]"))toggle(el,cur===+el.dataset.curve);
 const sw=cur===2, m=(+v.moment).toFixed(6),s=(+v.specific).toFixed(3);
 msg("fixed",sw?"5 K":"1,000 Oe");
 msg("legend",sw?t("按时间扫场，零场读数出现了三次。","Field sweep in time order. Three visits to zero."):
   (cur?t("实线降温 30 → 2 K · 虚线升温","Solid cooling 30 → 2 K · Dashed warming"):t("实线升温 2 → 30 K · 虚线降温","Solid warming 2 → 30 K · Dashed cooling")));
 $("point").max=a.length;$("point").value=row+1;
 $("back").disabled=row===0;$("next").disabled=row===a.length-1;
 msg("stamp",v.id+" · "+v.number+"/"+a.length+" · "+(sw?v.field+" Oe":v.temp+" K"));
 msg("value",raw?m+" emu":s+" emu/g");
 msg("line-title",t("第 "+v.line+" 行，"+["升温段","降温段","扫场段"][cur],"Line "+v.line+" · "+["Warming","Cooling","Field sweep"][cur]));
 const other=sw?null:series[1-cur].find(x=>x.temp===v.temp);
 msg("explain",sw?t("这里读取固定中心的 DC 磁矩列。磁场从 0 升到 10 kOe，再扫至 −10 kOe 后返回，按磁场大小排序会打乱路径。","The fixed-center DC column supplies this moment. The field rises to 10 kOe, falls to −10 kOe and returns. Sorting would lose the path."):
    t("在 "+v.temp+" K 时，这段读数为 "+s+" emu/g。另一段的读数在第 "+other.line+" 行，为 "+(+other.specific).toFixed(3)+" emu/g。","At "+v.temp+" K the value here is "+s+" emu/g. Line "+other.line+" records "+(+other.specific).toFixed(3)+" emu/g in the other direction."));
 msg("line-no","DAT L"+v.line+" · #"+v.record);
 msg("raw",v.raw);msg("col",v.column);
 msg("conditions",v.temp+" K · "+v.field+" Oe");
 msg("formula",m+" emu ÷ 0.002 g = "+s+" emu/g");
 link($("segment"),"cases/synthetic/expected/csv/"+v.id+".csv",v.id+".csv ↓");
 plot(v,raw);
}
$("export").onclick=()=>{
 const data=series[cur];
 const lines=["curve_id,curve_row,source_record,source_physical_line,Temperature_K,Field_Oe,Moment_emu,Magnetization_emu_g,source_column,mass_mg,credit,source,license,changes"];
 for(const v of data) lines.push([v.id,v.number,v.record,v.line,v.temp,v.field,v.moment,v.specific,v.column,2,"yuxuan6426 (2026)",c.repo+"/tree/main/cases/synthetic","https://creativecommons.org/licenses/by/4.0/","Joined normalized data with source rows"].join(","));
 const a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob(["\ufeff",lines.join("\r\n"),"\r\n"],{type:"text/csv;charset=utf-8"}));
 a.download=data[0].id+"-trace.csv";a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),3000);
};
for(const button of document.querySelectorAll("[data-figure]"))button.onclick=()=>{fig=+button.dataset.figure;setFigure()};
function setFigure(){
 for(const b of document.querySelectorAll("[data-figure]"))toggle(b,+b.dataset.figure===fig);
 const image=$("native");
 image.alt=fig?t("0.5 mg 样品的磁化强度与磁场关系","Magnetization vs field for the 0.5 mg sample"):t("24 mg 样品的多温度磁化曲线","Field sweeps at several temperatures for the 24 mg sample");
 image.src=$("full-fig").href="assets/real-"+(fig?"0p5mg-mh":"24mg-multitemperature")+".png";
 msg("caption",(fig?"0.5 mg · 1,809":"24 mg · 4,242")+t(" 条原始记录，图示其中一部分。"," source records. Selected data shown."));
 link($("real-link"),c.repo+"/tree/main/cases/real-"+(fig?"0p5mg":"24mg"),t("查看整组数据 ↗","Full dataset ↗"));
}
new ResizeObserver(()=>plot(series[cur][row],$("raw-unit").checked)).observe($("graph"));
function product(){showPoint();setFigure()}

function render(){
 document.documentElement.lang=en?"en":"zh-CN";
 document.documentElement.dataset.theme=dark?"dark":"light";
 document.title=c.name+" · "+pair(c.title);
 const nav=navText[en?"en":"zh"];
 msg("language",nav.switch);msg("theme",dark?nav.light:nav.theme);
 toggle($("theme"),dark);
 msg("runtime",c.runtime);
 msg("heading",pair(c.heading)); msg("introSearch",pair(c.search));
 $("lookup").placeholder=pair(c.placeholder);
 msg("source-title",pair(c.sourceTitle));msg("source",pair(c.source));
 msg("limits",pair(c.limits));msg("rights",pair(c.rights));
 link($("docs"),c.docs[Number(en)],t("使用手册 ↗","User guide ↗"));
 link($("maintain"),c.maintain,t("维护说明 ↗","Maintenance ↗"));
 $("assets").replaceChildren();
 for(const [name,url] of c.assets)link(add($("assets"),"a",name),url,name);
 for(const el of document.querySelectorAll("[data-label]")){
   el.setAttribute("aria-label",pair(el.dataset.label.split("|")));
 }
 if(typeof product==="function")product();
 find(false);
 document.body.dataset.ready="true";
}
let notification;
async function take(text){
 try{
   await navigator.clipboard.writeText(text);
   msg("notice",t("已复制","Copied"));
   $("notice").hidden=false;
   clearTimeout(notification);
   notification=setTimeout(()=>$("notice").hidden=true,2400);
 }catch{
   const manual=add(document.body,"dialog","","manual");
   const field=add(manual,"textarea",text);
   field.value=text;
   const done=add(manual,"button",t("完成","Done"));
   done.onclick=()=>manual.close();
   manual.onclose=()=>manual.remove();
   manual.showModal();field.focus();field.select();
 }
}
function chooseTask(id,scroll=true){
 $("lookup").value=id;find(true);sync();
 if(scroll)$("find").scrollIntoView();
}
for(const button of document.querySelectorAll("[data-task]"))button.onclick=()=>chooseTask(button.dataset.task);
for(const button of document.querySelectorAll("[data-prompt]"))button.onclick=()=>{
 const x=all.find(a=>a.id===button.dataset.prompt);
 if(!x)return;
 const command=c.drill?"node cli.mjs show "+x.id:x.command;
 const prev=mode;mode="question";
 const text=prompt(x,command);mode=prev;
 take(text);
};
$("lookup").oninput=()=>{find(true);sync()};
$("copy").onclick=()=>take($("example").textContent);
$("prompt-copy").onclick=()=>take($("prompt").textContent);
$("language").onclick=()=>{en=!en;render();sync()};
$("theme").onclick=()=>{dark=!dark;render();sync()};
render();
