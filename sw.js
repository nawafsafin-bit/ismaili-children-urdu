// Service worker — network-first so the site always opens fresh;
// cache is only an offline fallback and can never block or blank a page.
var CACHE = 'ismaili-v5';
var SHELL = [
  './',
  'index.html',
  'ur/index.html',
  'styles.css',
  'app.js',
  'ur/app.js',
  'manifest.webmanifest',
  'favicon.svg'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE)
      .then(function (cache) { return cache.addAll(SHELL); })
      .catch(function () { /* shell precache is best-effort only */ })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') { return; }
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) { return; } // never intercept external
  event.respondWith(
    fetch(req).then(function (response) {
      // Cache successful same-origin responses for offline reading.
      if (response && response.ok) {
        var copy = response.clone();
        caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
      }
      return response;
    }).catch(function () {
      // Offline: serve the cached copy if we have one.
      return caches.match(req, { ignoreSearch: true }).then(function (cached) {
        if (cached) { return cached; }
        if (req.mode === 'navigate') {
          return caches.match('index.html');
        }
        return new Response('', { status: 504, statusText: 'offline' });
      });
    })
  );
});
