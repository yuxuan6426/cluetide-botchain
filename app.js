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
const ctData=window.PRODUCT_DATA;
const ctValid=(key,choices,otherwise)=>{
 const value=loc.searchParams.get(key);
 return choices.includes(value)?value:otherwise;
};
let ctKey=ctValid("case",Object.keys(ctData),"history"),
 ctRev=Number(ctValid("rev",["1","2","3"],"3")),
 ctLevel=ctValid("check",["integrity","chain"],"integrity"),
 ctView=ctValid("view",["safe","eoa"],"safe"),ctFile=null,ctSeq=0;
function ctSet(key,value){
 loc.searchParams.set(key,value);sync();
}
function ctChoices(attr,value,select){
 for(const button of document.querySelectorAll("["+attr+"]")){
   const v=button.getAttribute(attr);
   toggle(button,v===String(value));
   button.onclick=()=>{if(v!==String(value))select(v)};
 }
}
function ctEdition(){
 const v=ctData.history.versions[ctRev-1];
 const delivered=ctData.history.delivery;
 ctChoices("data-revision",ctRev,n=>{ctRev=Number(n);ctSet("rev",n);ctEdition()});
 msg("ct-name","versions/"+ctRev+"/artifact.html");
 msg("ct-size",v.bytes+t(" 字节"," bytes"));
 const stories=[
 [t("先定下发布承诺","The first commitment"),t("初稿约定，审核人确认一份具体文件，执行人只发布一次，并保留交付证据。","The first draft ties approval to a specific file, authorizes one publishing attempt and asks the team to retain the evidence.")],
 [t("新增交付回执","A receipt joins the page"),t("第二稿重写了标题，增加一段回执说明。审核人要求进一步说清，复核者拿到回执以后该查什么。","The second draft changes the headline and adds a receipt section. The reviewer asks how another person could verify delivery.")],
 [t("改一处，也要重新批准","Every edit needs fresh approval"),t("第 3 版补上重新审批的条件，把复核分成三步。先看原件和签名，再查授权，最后比较拿到的文件。","Revision 3 spells out reapproval and three checks. Inspect files and signatures, confirm authorization, then compare the delivery.")]
 ];
 msg("ct-title",stories[ctRev-1][0]);msg("ct-story",stories[ctRev-1][1]);
 const match=v.sha256===delivered.sha256;
 $("ct-state").parentElement.parentElement.dataset.match=String(match);
 msg("ct-state",match?t("与回执中的交付件相同","Matches the archived delivery"):t("存档交付的是第 3 版","The archive delivered revision 3"));
 msg("ct-short","SHA-256  "+v.sha256.slice(0,10)+"…"+v.sha256.slice(-8));
}
function ctCompare(){
 const input=ctFile,source=ctData[ctKey];
 const showDigest=!!input?.digest;
 $("ct-reset").hidden=!input;$("ct-hash-line").hidden=!showDigest;
 msg("ct-hash",showDigest?input.digest:"");
 let a=t("等待比对","Ready to compare"),b=t("选择一份文件，即可和此案例的三份原稿逐一比对。","Choose a file to compare against all three revisions in this case.");
 if(input?.error){
   a=t("未完成比对","Comparison unavailable");
   b=input.error==="size"?t("请选择不超过 32 KiB 的文件。","Choose a file up to 32 KiB."):t("无法读取文件。请在 HTTPS 页面重新选择。","Could not read the file. Try again on the HTTPS page.");
 }else if(input?.loading){
   a=t("正在本地比对…","Checking locally…");b="";
 }else if(showDigest){
   const hits=source.versions.filter(row=>row.sha256===input.digest&&row.bytes===input.size);
   a=hits.length?t("对应第 "+hits.map(r=>r.version).join("、")+" 版","Matches revision "+hits.map(r=>r.version).join(", ")):t("与三份原稿均不相同","No revision matches");
   const origin=input.sample?t("存档交付件","Archived delivery"):t("本地文件","Local file");
   const same=input.digest===source.delivery.sha256&&input.size===source.delivery.bytes;
   b=origin+" · "+input.size+t(" 字节。"," bytes. ")+(same?t("与存档交付件一致。","Matches the stored delivery. "):t("与存档交付件不同。","Differs from the stored delivery. "));
   if(ctKey==="changed")b+=t("该验收包已被拒绝。","The verifier rejected this bundle.");
 }
 msg("ct-match",a);msg("ct-match-note",b);
}
function ctClear(){
 ctSeq++;ctFile=null;$("ct-file").value="";ctCompare();
}
async function ctRead(file,sample=false){
 const seq=++ctSeq;
 ctFile={loading:true};ctCompare();
 try{
   if(file.size>32768)ctFile={error:"size"};
   else{
     const buffer=await file.arrayBuffer();
     const bytes=new Uint8Array(await crypto.subtle.digest("SHA-256",buffer));
     if(seq!==ctSeq)return;
     ctFile={sample,size:buffer.byteLength,digest:Array.from(bytes,v=>v.toString(16).padStart(2,"0")).join("")};
   }
 }catch{
   if(seq!==ctSeq)return;
   ctFile={error:"read"};
 }
 ctCompare();
}
function ctReceipt(){
 const row=ctData[ctKey],run=row[ctLevel];
 ctChoices("data-case",ctKey,k=>{ctKey=k;ctClear();ctSet("case",k);ctReceipt()});
 ctChoices("data-level",ctLevel,k=>{ctLevel=k;ctSet("check",k);ctReceipt()});
 const safe=ctKey==="safe",historyCase=ctKey==="history",bad=run.rc===1;
 const state=bad?t("交付件不一致","Delivery mismatch"):run.rc===2?t("还缺链上确认","Chain check pending"):t("包内证据一致","Bundle integrity verified");
 msg("ct-outcome",state);
 msg("ct-rc","exit "+run.rc);
 $("ct-outcome").dataset.code=String(run.rc);
 msg("ct-explain",bad?t("原稿 170 字节，交付件 171 字节。复核在此停止。请保留现场记录，联系交付方核查。","The original is 170 bytes. The delivered file has 171. Verification stops here. Keep the evidence and ask the publisher to reconcile it."):
  run.rc===2?t("命令要求确认链上授权，当前只检查了文件和回执。流水线应在此暂停。","The command requires chain confirmation. It checked the evidence offline, so the pipeline should pause here."):
  safe?t("回执签名可以离线核对。Safe 的反馈签名还要在记录的区块检查合约状态。","The receipt signature can be checked offline. The Safe feedback signature still needs contract state at the recorded block."):
  historyCase?t("存档里保存的是第 3 版。回执记录了当时的交付，今天的站点还需另查。","Revision 3 matches the archived delivery. The receipt records that observation. The current site needs a separate check."):
  t("个人账户的签名与交付件可以在离线环境核对。当前链上状态仍需单独确认。","The personal signature and stored delivery can be checked offline. Current authorization still needs a separate check."));
 const checks=$("ct-checks");checks.replaceChildren();
 function item(label,value){
   const line=add(checks,"div","","ct-point");
   add(line,"span",label);add(line,"strong",value);
 }
 const closed=t("未作结论","Undetermined");
 item(t("存档中的交付件","Stored delivery"),bad?t("多 1 字节","1 extra byte"):t("与第 3 版相同","Matches revision 3"));
 item(t("执行人回执签名","Receipt signature"),bad?closed:t("核验通过","Verified"));
 if(safe)item(t("Safe 反馈签名","Safe feedback"),t("需要合约状态","Needs chain state"));
 item(t("链上授权","Chain authorization"),bad?closed:t("未检查","Not checked"));
 item(t("当前目标文件","Live file"),bad?closed:t("未检查","Not checked"));
 msg("ct-command",run.cmd);
 $("ct-copy").onclick=()=>take(run.cmd);
 $("ct-report").onclick=()=>{
  const url=URL.createObjectURL(new Blob([JSON.stringify(run.result,null,2)+"\n"],{type:"application/json"}));
  const link=document.createElement("a");link.href=url;
  link.download="cluetide-"+ctKey+"-"+ctLevel+".json";link.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
 };
 const a=$("ct-bundle");a.href=row.file;a.download=row.file.split("/").at(-1);
 a.textContent=t("验收包","Evidence")+" ↓ ZIP";
 $("ct-profile").hidden=historyCase;
 msg("ct-profile-tip",historyCase?t("这份历史包使用内置的原始部署记录。","The historical verifier uses the embedded deployment record."):t("配置只适用于随仓演示。核验自己的项目时，请从独立可信的来源取得部署配置。","This profile is for the fixtures only. Obtain a trusted profile independently for your own deployment."));
 $("ct-try").onclick=()=>{
   const b=Uint8Array.from(atob(row.delivery.base64),x=>x.charCodeAt(0));
   $("ct-file").value="";
   ctRead(new Blob([b]),true);
 };
 ctCompare();
}
function ctDemo(){
 ctChoices("data-ui",ctView,v=>{ctView=v;ctSet("view",v);ctDemo()});
 const src="demo/"+ctView+".png";
 $("ct-screen").href=src;$("ct-expand").href=src;
 const img=$("ct-img");img.src=src;img.height=ctView==="safe"?2599:2451;
 img.alt=ctView==="safe"?t("本地演练中两位所有者批准第 2 版","Local run after two owners approved revision 2"):t("个人审核工作台的第二次提交和交付","Personal review of the second submission and delivery");
}
function product(){
 ctEdition();ctReceipt();ctDemo();
 $("ct-reset").onclick=ctClear;
 $("ct-file").onchange=e=>{
  const f=e.target.files?.[0];
  if(f)ctRead(f);
  e.target.value="";
 };
 $("ct-local").onclick=()=>take("python scripts/demo.py");
}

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
