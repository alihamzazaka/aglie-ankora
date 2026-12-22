// The offline service worker written into _site/sw.js by build.js.
// The main site and the /sprint-N/ previews share one origin, and so one CacheStorage. Each keeps its own
// caches, named after its scope, and replaces only those, so updating one never removes the other's offline files.
export function serviceWorker(version, files) {
  return `const PREFIX = 'ankora-' + self.registration.scope + '-';
const CACHE = PREFIX + ${JSON.stringify(version)};
const FILES = ${JSON.stringify(['./', ...files])};
const LEGACY = /^ankora-[0-9a-f]{12}$/;
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((keys) => Promise.all(keys
  .filter((k) => (k.startsWith(PREFIX) && k !== CACHE) || LEGACY.test(k)).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((hit) => hit || Response.error())));
});
`;
}
