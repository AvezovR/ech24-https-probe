"use strict";
const cacheName="poz-gh02-shell-v2",root=new URL("./",self.location.href);
const shell=new URL("index.html",root).href;
const files=["index.html","style.css","app.js"].map(p=>new URL(p,root).href);
self.addEventListener("install",e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith("poz-gh02-shell-")&&key!==cacheName)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 const u=new URL(e.request.url);
 if(u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;
 const path=u.pathname.slice(root.pathname.length);
 // Navigation queries must not prevent use of the cached canonical shell.
 if(e.request.mode==="navigate"&&(path===""||path==="index.html")){
  e.respondWith((async()=>{const c=await caches.open(cacheName);return (await c.match(shell))||fetch(e.request);})());
  return;
 }
 if(!["style.css","app.js"].includes(path))return;
 e.respondWith((async()=>{const c=await caches.open(cacheName);return (await c.match(new URL(path,root).href))||fetch(e.request);})());
});
self.addEventListener("message",e=>{
 if(e.data?.type!=="GH02_CACHE_CHECK"||!e.ports[0])return;
 e.waitUntil((async()=>{try{const c=await caches.open(cacheName);const ok=(await Promise.all(files.map(p=>c.match(p)))).every(Boolean);e.ports[0].postMessage({ok,version:cacheName});}catch{e.ports[0].postMessage({ok:false,version:cacheName});}})());
});
