const CACHE = 'gu-courses-20261210161254';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js?v=20261210161254',
  './catalog.js?v=20261210161254',
  './labs.js?v=20261210161254',
  './store-plans.js?v=20261210161254',
  './store-books.js?v=20261210161254',
  './countries.js?v=20261210161254',
  './series.js?v=20261210161254',
  './videos.js?v=20261210161254',
  './tracks.js?v=20261210161254',
  './certs.js?v=20261210161254',
  './license.js?v=20261210161254',
  './i18n.js?v=20261210161254',
  './auth.js?v=20261210161254',
  './firebase-config.js?v=20261210161254',
  './premium/index.js?v=20261210161254',

  './content/index.js?v=20261210161254',
  './content/python.js?v=20261210161254',
  './content/web.js?v=20261210161254',
  './content/mobile.js?v=20261210161254',
  './content/systems.js?v=20261210161254',
  './content/games.js?v=20261210161254',
  './content/databases.js?v=20261210161254',
  './certs/registry.json',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './fonts/plex-arabic-400.woff2',
  './fonts/plex-arabic-600.woff2',
  './fonts/plex-latin-400.woff2',
  './fonts/plex-latin-600.woff2'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put('./index.html', copy)).catch(() => {});
        return res;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }
  if (req.url.indexOf('/certs/registry.json') >= 0) {
    event.respondWith(fetch(req, { cache: 'no-store' }).catch(() => caches.match(req)));
    return;
  }
  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
      return res;
    }).catch(() => hit))
  );
});
