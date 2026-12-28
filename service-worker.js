const CACHE = 'mis-cecinas-v4';
const FILES = ['./', './index.html', './manifest.json', './logo_192x192.png', './logo_512x512.png', './apple-touch-icon.png', './favicon-32x32.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).catch(()=>{}));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
// Primero internet (para ver siempre la última versión); sin conexión, la copia guardada
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request, {cache: 'no-cache'}).then(res => {
      if (res.ok) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(event.request, copia)); }
      return res;
    }).catch(() => caches.match(event.request))
  );
});
