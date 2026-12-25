const CACHE_NAME = 'ebrarkaan-v12';
const ASSETS = [
  '/Ebrarimdaebrarim/',
  '/Ebrarimdaebrarim/index.html',
  '/Ebrarimdaebrarim/manifest.json',
  '/Ebrarimdaebrarim/icon-192.png',
  '/Ebrarimdaebrarim/icon-512.png'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(event.request);
        return cached || caches.match('/Ebrarimdaebrarim/index.html') || Response.error();
      })
  );
});
