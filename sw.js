'use strict';
// Scope each installation's cache to its exact directory. Never search/delete
// another application's caches, even when hosted on the same Pages origin.
const PREFIX='bp-journal:'+encodeURIComponent(self.registration.scope)+':';
const CACHE=PREFIX+'v1.0.2';
const FILES=['./','./index.html','./style.css','./core.js','./app.js','./manifest.webmanifest','./icon.svg','./icon.png'];
const URLS=FILES.map(file=>new URL(file,self.registration.scope).href);
const ALLOWED=new Set(URLS);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(URLS))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!ALLOWED.has(u.origin+u.pathname))return;e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(hit=>hit||fetch(e.request)));});
