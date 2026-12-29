(function(root){
"use strict";
function validate(record,statuses){
 const name=String(record.name??"").trim(), owner=String(record.owner??"").trim(), date=String(record.date??""), value=Number(record.value), status=String(record.status??"");
 const parsed=new Date(date+"T00:00:00Z");
 if(!name||name.length>120||!owner||owner.length>80||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(parsed.getTime())||parsed.toISOString().slice(0,10)!==date||String(record.value).trim()===""||!Number.isFinite(value)||value<0||!statuses.includes(status))throw new Error("Enter valid record details.");
 return {name,owner,date,value,status};
}
function filter(records,query,status){let q=query.trim().toLowerCase();return records.filter(r=>(!status||r.status===status)&&[r.name,r.owner,r.date,r.status].some(v=>String(v).toLowerCase().includes(q)));}
function csvCell(value){let s=String(value??"");if(/^[\s]*[=+\-@\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
function csv(records){return [["Name","Owner","Date","Value","Status"],...records.map(r=>[r.name,r.owner,r.date,r.value,r.status])].map(row=>row.map(csvCell).join(",")).join("\r\n");}
const api={validate,filter,csv,csvCell};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.CommunityCore=api;
})(typeof globalThis!=="undefined"?globalThis:this);
