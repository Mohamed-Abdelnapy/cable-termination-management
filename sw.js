/* Minimal service worker: makes the site installable. No caching, so updates are always live. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(function () { return new Response('Offline', { status: 503 }); }));
  }
});
