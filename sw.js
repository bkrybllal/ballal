// Keeps the app working offline. Same-origin files: cached, refreshed in the background.
// The sheet's publish link (data updates) is never cached here; the page keeps its own copy.
const CACHE='ballal-7397def1f1', FILES=["./", "d3.min.js", "data.json", "fonts/LICENSE-fonts.txt", "fonts/fonts.css", "fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2", "fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2", "fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2", "fonts/ibm-plex-sans-arabic-latin-400-normal.woff2", "fonts/ibm-plex-sans-arabic-latin-600-normal.woff2", "fonts/ibm-plex-sans-arabic-latin-700-normal.woff2", "fonts/noto-naskh-arabic-arabic-600-normal.woff2", "fonts/noto-naskh-arabic-arabic-700-normal.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "index.html", "manifest.json"];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(r=>{ if(r.ok) c.put(e.request,r.clone()); return r; }).catch(()=>hit);
    return hit||net;
  })));
});
