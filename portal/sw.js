/* Always takes the newest page from the internet; the saved copy is used only when offline.
   Task data is never stored here. */
const CACHE='work-portal-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','manifest.json','icon-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('work-portal-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const c=x.clone();e.waitUntil(caches.open(CACHE).then(k=>k.put(r.mode==='navigate'?'./':r,c)))}return x})
    .catch(async()=>await caches.match(r.mode==='navigate'?'./':r)||Response.error()));
});
