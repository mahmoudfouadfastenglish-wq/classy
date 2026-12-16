// Classy service worker — v14 (2026-12-16).
// Network-first everywhere. Only same-origin, status-200, non-redirected responses
// are cached (Cloudflare answers *.html with a 308 to the clean path; a cached
// redirect served to a navigation is what breaks the app with ERR_FAILED).
// A cached copy is used only when the network fails, and a cached document is
// rebuilt before it is handed to a navigation.
const C = 'classy-v14-2026-12-16';
const F = ['./', './styles.css', './app-1.js', './app-2.js', './app-3.js', './app-4.js',
  './parent-report.js', './classy-dev.js', './classy-ui.js', './classy-me.js', './manifest.json', './icon.svg'];
const OFFLINE = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
  '<body style="margin:0;height:100vh;display:flex;align-items:center;justify-content:center;' +
  'font-family:system-ui,sans-serif;text-align:center"><p>لا يوجد اتصال بالإنترنت. افتح الصفحة تاني لما الشبكة ترجع.</p></body>';

function clean(r) {
  return !!r && r.status === 200 && r.ok === true && r.redirected !== true && r.type === 'basic';
}

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c => Promise.all(F.map(u =>
    fetch(new Request(u, { cache: 'reload' })).then(r => { if (clean(r)) return c.put(u, r); }).catch(() => {})
  ))).catch(() => {}));
});

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())
));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== location.origin) return;
  const canon = u.origin + u.pathname;
  const nav = req.mode === 'navigate' || req.destination === 'document';

  e.respondWith(fetch(req, { cache: 'no-store' }).then(r => {
    if (clean(r) && (!u.search || canon.endsWith('/noor.enc') || canon.endsWith('/noor-sync.js'))) {
      const copy = r.clone();
      caches.open(C).then(x => x.put(canon, copy)).catch(() => {});
    }
    if (nav && r.redirected) {
      return new Response(r.body, {
        status: r.status,
        statusText: r.statusText,
        headers: { 'Content-Type': r.headers.get('Content-Type') || 'text/html; charset=utf-8' }
      });
    }
    return r;
  }).catch(async () => {
    const m = (await caches.match(req)) || (await caches.match(canon));
    if (!m) return new Response(OFFLINE, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    if (nav) return new Response(m.body, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    return m;
  }));
});
