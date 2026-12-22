// EE VENTURES - Offline Mode v2
const CACHE = 'ee-v2';
const PAGES = [
  './',
  './index.html',
  './ee-shop.html',
  './xposits.html',
  './vencasts.html',
  './olebooks.html',
  './agrofarm.html',
  './cart.html',
  './style.css',
  './offline.html'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PAGES)).then(()=>self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => k!==CACHE ? caches.delete(k) : null))).then(()=>self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if(e.request.url.includes('firebase') || e.request.url.includes('cloudinary') || e.request.url.includes('googleapis')){
    return;
  }
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => {
      return caches.match(e.request).then(cached => {
        if(cached) return cached;
        if(e.request.mode === 'navigate'){
          return caches.match('./offline.html');
        }
      });
    })
  );
});