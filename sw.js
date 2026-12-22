const C='molham-v22';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['/molham-altarbawi/manifest.json','/molham-altarbawi/icon-192.png','/molham-altarbawi/icon-512.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
