const C='classy-v11-2026-12-14-1655',F=['./','./index.html','./styles.css','./app-1.js','./app-2.js','./app-3.js','./app-4.js','./parent-report.js','./classy-dev.js','./classy-ui.js','./manifest.json','./icon.svg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;const canon=u.origin+u.pathname;
e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{if(!u.search||canon.endsWith('/noor.enc')||canon.endsWith('/noor-sync.js')){try{const c=r.clone();caches.open(C).then(x=>x.put(canon,c))}catch(e){}}return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match(canon))))});
