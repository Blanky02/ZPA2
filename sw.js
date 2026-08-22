const CACHE_NAME = 'zyrardow-bus-v1';
const ASSETS_TO_CACHE = [
  '/index.html',
  '/css/style.css',
  '/js/app.js',
  '/js/data.js',
  '/manifest.json'
];

// Instalacja Service Worker – zapisanie plików w cache
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Pliki zapisane w cache');
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .then(() => self.skipWaiting())
  );
});

// Aktywacja – usuwanie starych cache
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== CACHE_NAME) {
            console.log('[SW] Usuwam stary cache:', name);
            return caches.delete(name);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Strategia: Cache First (zawsze najpierw cache, potem sieć)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }
        // Jeśli nie ma w cache, pobierz z sieci
        return fetch(event.request).catch(() => {
          // Fallback – jeśli offline i brak cache, zwróć prosty komunikat
          return new Response('Offline – brak dostępu do zasobu.', { status: 503 });
        });
      })
  );
});
