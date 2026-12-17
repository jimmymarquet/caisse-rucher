const C='caisse-rucher-v10';
const FILES=['./','index.html','manifest.webmanifest','xlsx.full.min.js','icon-180.png','icon-192.png','icon-512.png','jspdf.umd.min.js','jspdf.plugin.autotable.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{ if(e.request.method!=='GET') return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin){ e.respondWith(caches.open(C).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{c.put(e.request,n.clone());return n}).catch(()=>r)))); return }
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(n=>{const cp=n.clone(); caches.open(C).then(c=>c.put(e.request,cp)); return n}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
