const CACHE = 'gu-courses-v8';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './catalog.js',
  './labs.js',
  './store-plans.js',
  './store-books.js',
  './countries.js',
  './series.js',
  './tracks.js',
  './certs.js',
  './premium/index.js',
  './premium/dev.js',
  './premium/cyber.js',
  './premium/net.js',
  './premium/data.js',
  './premium/design.js',
  './premium/marketing.js',
  './premium/ecommerce.js',
  './premium/office.js',
  './premium/business.js',
  './premium/biz.js',
  './premium/finance.js',
  './premium/media.js',
  './premium/lang.js',
  './premium/law.js',
  './premium/academic.js',

  './content/index.js',
  './content/python.js',
  './content/web.js',
  './content/mobile.js',
  './content/systems.js',
  './content/games.js',
  './content/databases.js',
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
