"use strict";
const cacheName="poz-gh02-shell-v1",root=new URL("./",self.location.href).href,files=["./","./index.html","./style.css","./app.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;const u=new URL(e.request.url);if(u.origin!==self.location.origin||!u.href.startsWith(root)||u.search||!["", "index.html","style.css","app.js"].includes(u.href.slice(root.length)))return;e.respondWith(caches.open(cacheName).then(async c=>(await c.match(e.request))||fetch(e.request)));});
