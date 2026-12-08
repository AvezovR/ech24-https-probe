"use strict";
const endpoint="https://poz-preview-test.rustik-avezov.workers.dev/diagnostic/transport";
const sizes=[128,4096,16384,32768,65536,262144],run=document.querySelector("#run"),results=document.querySelector("#results"),summary=document.querySelector("#summary");
run.onclick=async()=>{run.disabled=true;results.replaceChildren();summary.textContent="";let passed=0;try{
for(const size of sizes){
 const item=document.createElement("article"),label=document.createElement("b"),status=document.createElement("p");label.textContent=size<1024?size+" байт":size/1024+" КиБ";status.textContent="Ожидание…";item.append(label,status);results.append(item);
 const start=performance.now();let headerMs=null;
 try{
  const response=await fetch(endpoint+"?bytes="+size,{mode:"cors",credentials:"omit",cache:"no-store",redirect:"error",signal:AbortSignal.timeout(12000),referrerPolicy:"no-referrer"});
  headerMs=Math.round(performance.now()-start);
  if(!response.ok){status.textContent="HTTP "+response.status+" · "+headerMs+" мс";await response.body?.cancel();continue;}
  const bytes=await response.arrayBuffer();
  const elapsed=Math.round(performance.now()-start);
  if(bytes.byteLength!==size){status.textContent="Неверный размер: "+bytes.byteLength+" / "+size+" байт";continue;}
  passed++;status.textContent="OK · "+elapsed+" мс · заголовки "+headerMs+" мс · получено "+bytes.byteLength+" байт";
 }catch(e){status.textContent=(headerMs===null?"Ответ не подтверждён":"Заголовки получены, тело не завершено")+" · "+e.name+" · "+Math.round(performance.now()-start)+" мс";}
}
summary.textContent="Успешно: "+passed+" из "+sizes.length+". "+(passed===sizes.length?"Передача всех тестовых объёмов подтверждена.":"Нужна дополнительная диагностика.");}finally{run.disabled=false;}};
