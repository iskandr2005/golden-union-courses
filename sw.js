const CACHE = 'gu-courses-20261211144922';
const ASSETS = [
  './',
  './index.html',
  './styles.css?v=20261211144922',
  './app.js?v=20261211144922',
  './catalog.js?v=20261211144922',
  './labs.js?v=20261211144922',
  './store-plans.js?v=20261211144922',
  './store-books.js?v=20261211144922',
  './countries.js?v=20261211144922',
  './series.js?v=20261211144922',
  './videos.js?v=20261211144922',
  './tracks.js?v=20261211144922',
  './certs.js?v=20261211144922',
  './license.js?v=20261211144922',
  './i18n.js?v=20261211144922',
  './auth.js?v=20261211144922',
  './firebase-config.js?v=20261211144922',
  './premium/index.js?v=20261211144922',

  './content/index.js?v=20261211144922',
  './content/python.js?v=20261211144922',
  './content/web.js?v=20261211144922',
  './content/mobile.js?v=20261211144922',
  './content/systems.js?v=20261211144922',
  './content/games.js?v=20261211144922',
  './content/databases.js?v=20261211144922',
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
    // no-store: صفحة HTML لازم تيجي من الشبكة، لأنها هي اللي شايلة ختم البناء
    // اللي بيحدد أي نسخة من ملفات التطبيق تتحمل.
    event.respondWith(
      fetch(req, { cache: 'no-store' }).then((res) => {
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
