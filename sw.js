// Service worker — Ismaili children's platform (Arabic default, Urdu in ur/)
// Cache-first for the app shell, network fallback for everything else.
var CACHE = 'ismaili-children-v1';
var SHELL = [
  'index.html',
  'ur/index.html',
  'styles.css',
  'app.js',
  'ur/app.js',
  'admin.html',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'favicon.svg'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(SHELL); })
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
  if (event.request.method !== 'GET') { return; }
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function (cached) {
      if (cached) { return cached; }
      return fetch(event.request).then(function (response) {
        return response;
      }).catch(function () {
        // Offline and not cached: fall back to the home page for navigation.
        if (event.request.mode === 'navigate') {
          return caches.match('index.html');
        }
        throw new Error('offline');
      });
    })
  );
});
