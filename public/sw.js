/* 7k Kid Offline Edition – Service Worker
   Goal: keep ~95% of app resources on-device; network only for optional sync.
*/
const CACHE_VERSION = '7k-offline-v1';
const PRECACHE = [
  '/',
  '/index.html',
  '/styles.css',
  '/manifest.json',
  '/app-logo.png',
  '/icon-192.png',
  '/icon-512.png',
  '/favicon-32.png',
  '/apple-touch-icon.png',
  '/countries-cities.js',
  '/competition-questions-seed.json',
  '/js/offline-db.js',
  '/js/offline-peer.js',
  '/js/offline-sync.js',
  '/js/offline-boot.js',
  '/offline.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

function isAPI(url) {
  return url.pathname.startsWith('/api/');
}

function isSocket(url) {
  return url.pathname.includes('socket') || url.pathname.includes('quiz-socket') || url.pathname.includes('scrabble-socket');
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);

  // Never cache opaque cross-origin sockets
  if (isSocket(url)) return;

  // API: network-first, fall back to offline queue response
  if (isAPI(url)) {
    event.respondWith(
      fetch(req.clone())
        .then((res) => {
          if (req.method === 'GET' && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_VERSION + '-api').then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(async () => {
          if (req.method === 'GET') {
            const cached = await caches.match(req);
            if (cached) return cached;
          }
          return new Response(
            JSON.stringify({
              ok: false,
              offline: true,
              error: 'You are offline. Changes are saved on this device and will sync when online or via nearby peer.'
            }),
            { status: 503, headers: { 'Content-Type': 'application/json' } }
          );
        })
    );
    return;
  }

  // Static assets: cache-first (95% local)
  if (req.method === 'GET') {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) {
          // Background refresh
          fetch(req).then((res) => {
            if (res && res.ok) {
              caches.open(CACHE_VERSION).then((c) => c.put(req, res.clone()));
            }
          }).catch(() => {});
          return cached;
        }
        return fetch(req)
          .then((res) => {
            if (res && res.ok && url.origin === self.location.origin) {
              const copy = res.clone();
              caches.open(CACHE_VERSION).then((c) => c.put(req, copy));
            }
            return res;
          })
          .catch(() => caches.match('/offline.html').then((r) => r || caches.match('/index.html')));
      })
    );
  }
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});
