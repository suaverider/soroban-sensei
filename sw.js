/* Soroban Sensei stores its own offline trainer, lesson and icons. */
const CACHE_PREFIX = 'soroban-sensei-';
const CACHE = CACHE_PREFIX + 'v11';
const CORE = new Set([
  './',
  './index.html',
  './read-a-soroban.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './icon-180.png'
].map((path) => new URL(path, self.registration.scope).href));

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll([...CORE].map((url) => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const outdated = keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE);
    await Promise.all(outdated.map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  url.hash = '';
  if (!CORE.has(url.href)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(url.href)) || fetch(event.request);
  })());
});
