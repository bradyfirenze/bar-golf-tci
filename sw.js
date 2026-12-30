const C='bargolf-v10';const F=['./','index.html','manifest.json','apple-icon-2.png','icon-192-2.png','icon-512-2.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// the page: always ask the server first (skipping the browser's own cache) so a reload shows the newest version; saved copy only when offline
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const page=r.mode==='navigate'||r.url.endsWith('/')||r.url.includes('index.html');
 const net=()=>fetch(page?new Request(r.url,{cache:'no-store'}):r).then(x=>{if(x.ok){const cp=x.clone();caches.open(C).then(c=>c.put(page?'index.html':r,cp))}return x});
 e.respondWith(page?net().catch(()=>caches.match('index.html')):caches.match(r,{ignoreSearch:true}).then(h=>h||net()))});
