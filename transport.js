"use strict";
const $=id=>document.getElementById(id);
const base="https://poz-preview-test.rustik-avezov.workers.dev";
const out=$("result"),run=$("run"),copy=$("copy");
const sizes=[128,4096,16384,32768,65536,262144];
let rows=[];
function log(s){rows.push(s);out.textContent=rows.join("\n");}
async function probe(size,attempt){
 const controller=new AbortController(),started=performance.now();
 const timer=setTimeout(()=>controller.abort(),30000);
 try{
  const response=await fetch(base+"/diagnostic/transport?bytes="+size,{signal:controller.signal,cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer"});
  const headersMs=Math.round(performance.now()-started);
  const bytes=(await response.arrayBuffer()).byteLength;
  const total=Math.round(performance.now()-started);
  log((response.ok&&bytes===size?"PASS":"FAIL")+" | "+size+" B | "+attempt+" | HTTP "+response.status+" | заголовки "+headersMs+" ms | всего "+total+" ms | получено "+bytes+" B");
  return response.ok&&bytes===size;
 }catch(e){log("FAIL | "+size+" B | "+attempt+" | "+(controller.signal.aborted?"Timeout 30 s":"Network/TLS/CORS (не различены)")+" | "+Math.round(performance.now()-started)+" ms");return false;}
 finally{clearTimeout(timer);}
}
run.addEventListener("click",async()=>{
 run.disabled=true;copy.disabled=true;rows=[];out.textContent="";
 log("ПОЗ transport 2026-12-09-01 | "+new Date().toISOString());
 log("Среда: "+$("client").value+"; VPN: "+$("vpn").value+"; сеть: "+$("network").value);
 let ok=0,total=0;
 try{
  for(const size of [128,128,...sizes.slice(1),128]){
   total++;if(await probe(size,total))ok++;
  }
  log("ИТОГ: "+ok+"/"+total+" PASS. Причина сетевых ошибок не устанавливается браузером.");
 }finally{run.disabled=false;copy.disabled=false;}
});
copy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(rows.join("\n"));}catch{const range=document.createRange();range.selectNodeContents(out);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);}});
out.textContent="Готово. Выберите условия и нажмите «Запустить проверку».";
run.disabled=false;
