const cacheName = "heads-up-lv-v3";
const page = new URL("./index.html", self.location).href;
self.addEventListener("install", event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.add(new Request(page, {cache: 'reload'})).then(() => self.skipWaiting())));
});
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", event => {
  if (event.request.mode !== "navigate" || ![page, new URL("./", self.location).href].includes(event.request.url)) return;
  event.respondWith(caches.open(cacheName).then(cache => cache.match(page)));
});
