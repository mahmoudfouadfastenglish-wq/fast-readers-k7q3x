// Retired: this service worker only cleans up after itself.
self.addEventListener("install", e => { self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({type:"window"});
    clients.forEach(c => c.navigate(c.url));
  })());
});
self.addEventListener("fetch", e => {});
