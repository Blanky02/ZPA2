const CACHE_NAME = 'zyrardow-bus-mui-v2';
const ASSETS_TO_CACHE = [
  '/index.html',
  '/static/js/main.chunk.js',
  '/static/js/0.chunk.js',
  '/static/js/bundle.js',
  '/manifest.json',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
];

// Dodatkowe dane – cache'owanie danych rozkładów (symulacja offline)
const DATA_CACHE_NAME = 'zyrardow-bus-data-v2';

self.addEventListener('install', (event) => {
  event.waitUntil(
    Promise.all([
      caches.open(CACHE_NAME).then((cache) => {
        console.log('[SW] Pliki zapisane w cache');
        return cache.addAll(ASSETS_TO_CACHE);
      }),
      caches.open(DATA_CACHE_NAME).then((cache) => {
        // Tutaj można by zapisać dane z fetch, ale w praktyce dane są w bundle JS
        // Symulujemy zapisanie danych poprzez cache'owanie głównego JS
        return cache.addAll(['/static/js/main.chunk.js']);
      })
    ]).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== CACHE_NAME && name !== DATA_CACHE_NAME) {
            console.log('[SW] Usuwam stary cache:', name);
            return caches.delete(name);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }
        return fetch(event.request).catch(() => {
          return new Response('Offline – brak dostępu do zasobu.', { status: 503 });
        });
      })
  );
});
