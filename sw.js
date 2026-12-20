const CACHE='ee-ventures-v1';
const FILES=['./','./index.html','./style.css','./firebase-config.js','./manifest.json'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES).catch(function(){})).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',e=>{
  if(e.request.url.indexOf('firestore')>=0 || e.request.url.indexOf('googleapis')>=0 || e.request.url.indexOf('firebase')>=0){ return; }
  e.respondWith(fetch(e.request).catch(function(){return caches.match(e.request)}));
});