// Hält die App-Dateien offline bereit (Daten selbst kommen aus Supabase bzw. dem lokalen Zwischenspeicher)
const CACHE='einkauf-v3';
const FILES=['./','index.html','manifest.json','icon-192.png','https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).catch(()=>{}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.hostname.endsWith('supabase.co'))return; // Datenbank nie aus dem Cache
  // Immer zuerst die aktuelle Version vom Server holen (am Browser-Cache vorbei), nur offline aus dem Speicher
  const fresh=u.origin===location.origin?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request);
  e.respondWith(fresh.then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
