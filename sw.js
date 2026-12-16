// Online: fetch the newest files. Offline: use the saved copy.
const C='kim-v2',F=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kim-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,x)));return r}return caches.match(e.request,{ignoreSearch:true}).then(m=>m||r)}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
