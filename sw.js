const C='bargolf-v5';const F=['./','index.html','manifest.json','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// the page itself: network first (so updates show right away), saved copy when offline. Icons etc: saved copy first.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const page=r.mode==='navigate'||r.url.endsWith('/')||r.url.includes('index.html');
 const net=()=>fetch(r).then(x=>{if(x.ok){const cp=x.clone();caches.open(C).then(c=>c.put(page?'index.html':r,cp))}return x});
 e.respondWith(page?net().catch(()=>caches.match('index.html')):caches.match(r,{ignoreSearch:true}).then(h=>h||net()))});
