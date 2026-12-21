// Keeps a copy of the whole site so it works offline. The build writes precache.js, which
// lists the files and a version that changes whenever any of them does.
importScripts('/precache.js');

const { version, urls } = self.PRECACHE;
const CACHE_PREFIX = 'safepdf-';
const CACHE_NAME = CACHE_PREFIX + version;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(urls.map((url) => new Request(url, { cache: 'no-cache' })))),
  );
  // No skipWaiting(): an update takes over once every tab is closed, so an open page never
  // mixes files from two versions.
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      const outdated = names.filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME);
      await Promise.all(outdated.map((name) => caches.delete(name)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.match(request, { ignoreSearch: true }))
      .then((cached) => cached ?? fetch(request)),
  );
});
