"use strict";
const cfg=window.COMMUNITY_CONFIG,core=window.CommunityCore, $=id=>document.getElementById(id);
document.title=cfg.title;document.documentElement.style.setProperty("--accent",cfg.accent);
$("title").textContent=cfg.title;$("description").textContent=cfg.description;$("list-title").textContent=cfg.records;
for(const [id,value] of Object.entries(cfg.labels))$("label-"+id).textContent=value;
const key=cfg.slug+":records:v1";
const seed=()=>cfg.seed.map((r,i)=>({id:"demo-"+i,name:r[0],owner:r[1],date:r[2],value:r[3],status:r[4]}));
let records;
try{const saved=JSON.parse(localStorage.getItem(key));records=Array.isArray(saved)?saved.map(r=>({...core.validate(r,cfg.statuses),id:String(r.id)})):seed();}catch{records=seed();}
function save(){try{localStorage.setItem(key,JSON.stringify(records));}catch{$("notice").textContent="Storage unavailable. Changes last only for this session.";}}
function el(tag,text){let n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;}
function options(select,all=false){select.replaceChildren();if(all){let o=el("option","All statuses");o.value="";select.append(o);}cfg.statuses.forEach(s=>{let o=el("option",s);o.value=s;select.append(o);});}
options($("status"));options($("filter"),true);
[...Object.values(cfg.labels),"Status","Actions"].forEach(s=>$("head").append(el("th",s)));
function displayed(){return core.filter(records,$("query").value,$("filter").value);}
function render(){
 $("metrics").replaceChildren(); [["Total",records.length],...cfg.statuses.map(s=>[s,records.filter(r=>r.status===s).length])].forEach(([label,n])=>{let card=el("div");card.className="metric";card.append(el("strong",String(n)),el("span",label));$("metrics").append(card);});
 $("rows").replaceChildren();for(const r of displayed()){let row=el("tr");[r.name,r.owner,r.date,r.value.toLocaleString("en-US",{maximumFractionDigits:2})].forEach(v=>row.append(el("td",String(v))));let status=el("select");options(status);status.value=r.status;status.setAttribute("aria-label","Status for "+r.name);status.onchange=()=>{r.status=status.value;save();render();};let td=el("td");td.append(status);row.append(td);let del=el("button","Remove");del.onclick=()=>{if(confirm("Remove this demo record?")){records=records.filter(x=>x.id!==r.id);save();render();}};let action=el("td");action.append(del);row.append(action);$("rows").append(row);}
 if(!$("rows").childElementCount){let row=el("tr"),td=el("td","No matching records.");td.colSpan=6;row.append(td);$("rows").append(row);}
}
$("add").addEventListener("submit",e=>{e.preventDefault();try{const r=core.validate({name:$("name").value,owner:$("owner").value,date:$("date").value,value:$("value").value,status:$("status").value},cfg.statuses);const id=globalThis.crypto?.randomUUID?.()??Date.now()+"-"+Math.random();records.push({...r,id});$("notice").textContent="Record added.";save();e.target.reset();render();}catch(err){$("notice").textContent=err.message;}});
$("query").addEventListener("input",render);$("filter").addEventListener("change",render);
$("export").addEventListener("click",()=>{let url=URL.createObjectURL(new Blob([core.csv(displayed())],{type:"text/csv;charset=utf-8"}));let a=el("a");a.href=url;a.download=cfg.slug+".csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
render();
