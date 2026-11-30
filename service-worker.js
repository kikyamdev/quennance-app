const RELEASE = "0119c0959f708b50";
const PRECACHE_FILES = ["_expo/static/js/web/index-8db47db4831e4d7564733ed55547dbe6.js","app-icons/apple-touch-icon.png","app-icons/icon-192.png","app-icons/icon-512.png","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Feather.ca4b48e04dc1ce10bfbddb262c8b835f.ttf","favicon.ico","index.html","manifest.webmanifest","offline.js"];
const base = self.registration.scope;
const entry = new URL('index.html', base).href;
const files = new Set(PRECACHE_FILES.map((file) => new URL(file, base).href));
const prefix = `quennance:${new URL(base).pathname}:`;
const cacheName = `${prefix}${RELEASE}`;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(
    [...files].map((url) => new Request(url, { cache: 'reload' })),
  )));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== cacheName) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  url.search = '';
  const resource = request.mode === 'navigate' && (url.href === base || url.href === entry)
    ? entry
    : request.url;

  if (files.has(resource)) {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      return await cache.match(resource) ?? fetch(request);
    })());
  }
});
