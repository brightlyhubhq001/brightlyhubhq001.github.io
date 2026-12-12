// Network-first: customers always get the newest site; falls back to a saved copy when offline.
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('bgh-v4').then(c=>c.addAll(['./','index.html'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('bgh-v4').then(x=>x.put('index.html',c)).catch(()=>{});return r}).catch(()=>caches.match('index.html')));
});
