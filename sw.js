// Fast Readers service worker — v20.
// Navigation is network-first. Redirected responses and anything that is not a
// clean same-origin 200 are NEVER written to the cache (a cached 308/redirect
// served to a navigation is what breaks the app with ERR_FAILED).
const CACHE = "fast-readers-v20-nav-network-first";
const SHELL = "./";

self.addEventListener("install", e => {
  e.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

function cacheable(res) {
  return !!res && res.status === 200 && res.ok === true && res.redirected !== true && res.type === "basic";
}

function skipPath(url) {
  return /\.(mp3|wav|m4a|ogg)$/i.test(url.pathname) || /^\/(aud|audio)\//.test(url.pathname);
}

async function networkFirst(request) {
  try {
    const res = await fetch(request);
    if (cacheable(res)) {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(SHELL, copy)).catch(() => {});
    }
    return res;
  } catch (err) {
    const cached = await caches.match(SHELL, {ignoreSearch: true});
    if (cached) return cached;
    throw err;
  }
}

async function staleWhileRevalidate(request, url) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request, {ignoreSearch: true});
  const network = fetch(request).then(res => {
    if (cacheable(res) && !skipPath(url)) cache.put(request, res.clone()).catch(() => {});
    return res;
  }).catch(() => cached);
  return cached || network;
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === "navigate" || req.destination === "document") {
    e.respondWith(networkFirst(req));
    return;
  }
  e.respondWith(staleWhileRevalidate(req, url));
});
