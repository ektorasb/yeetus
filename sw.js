/* Offline helper for Yeetus.
   With a connection, the newest game is fetched and a copy is kept. Without one (or if it takes over 3 seconds), the copy is used.
   Other games on the same github.io address share this storage, so only caches named "yeetus-" may be deleted here. */
const CACHE = 'yeetus-1';
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-540.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('yeetus-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const page = e.request.mode === 'navigate', key = page ? './' : e.request;
  const fresh = fetch(page ? url.href : e.request, { cache: 'no-cache' }).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  const saved = () => caches.open(CACHE).then(c => c.match(key));
  const late = new Promise(done => setTimeout(done, 3000)).then(saved).then(hit => hit || fresh);
  e.respondWith(Promise.race([fresh.then(res => res.ok ? res : saved().then(hit => hit || res)), late])
    .catch(() => saved().then(hit => hit || Response.error())));
});
