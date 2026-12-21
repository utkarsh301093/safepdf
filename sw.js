const CACHE_NAME = 'privatepdf-v1';

const LOCAL_ASSETS = [
  '/',
  '/index.html',
  '/compress.html',
  '/merge.html',
  '/css/style.css',
  '/js/app.js',
  '/js/compress.js',
  '/js/merge.js',
  '/manifest.json',
];

const CDN_ASSETS = [
  'https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
];

const FONT_URLS = [
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap',
];

// Install: cache all local + CDN assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      // Cache local assets
      await cache.addAll(LOCAL_ASSETS);
      // Cache CDN assets individually (don't fail install if one CDN is down)
      for (const url of [...CDN_ASSETS, ...FONT_URLS]) {
        try {
          await cache.add(url);
        } catch (e) {
          console.warn('Failed to cache:', url, e);
        }
      }
    })
  );
  self.skipWaiting();
});

// Activate: clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// Fetch: cache-first for known assets, network-first for everything else
self.addEventListener('fetch', (event) => {
  const { request } = event;

  // For Google Fonts CSS/woff2 requests — cache first with network fallback
  if (request.url.includes('fonts.googleapis.com') || request.url.includes('fonts.gstatic.com')) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          return response;
        });
      })
    );
    return;
  }

  // For CDN libraries — cache first
  if (request.url.includes('unpkg.com') || request.url.includes('cdnjs.cloudflare.com')) {
    event.respondWith(
      caches.match(request).then((cached) => cached || fetch(request).then((response) => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
        return response;
      }))
    );
    return;
  }

  // For local assets — cache first, fallback to network
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        // Cache successful local responses
        if (response.ok && request.url.startsWith(self.location.origin)) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
        }
        return response;
      });
    }).catch(() => {
      // If both cache and network fail, return offline page for navigation
      if (request.mode === 'navigate') {
        return caches.match('/index.html');
      }
    })
  );
});
