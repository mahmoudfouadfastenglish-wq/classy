const C='classy-v8-2026-12-10-0945',F=['./','./index.html','./manifest.json','./icon.svg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;const canon=u.origin+u.pathname;
e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{
if(r.ok&&(!u.search||canon.endsWith('/noor.enc')||canon.endsWith('/noor-sync.js'))){
const a=r.clone(),b=r.clone();
a.text().then(t=>{const ok=/\.(enc|js)$/.test(canon)||(t.indexOf('</html>')>-1&&t.length>200000);if(ok)caches.open(C).then(x=>x.put(canon,b)).catch(()=>{})}).catch(()=>{})}
return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match(canon))))});
