const CACHE_NAME = "nexus-toolbox-pages-v3";
const BASE = new URL("./", self.location.href);
const APP_SHELL = [
  new URL("./", BASE).href,
  new URL("./index.html", BASE).href,
  new URL("./manifest.json", BASE).href,
  new URL("./assets/nexus-mark.svg", BASE).href,
  new URL("./src/main.js", BASE).href,
  new URL("./src/enhancements.js", BASE).href,
  new URL("./src/storage.js", BASE).href,
  new URL("./src/styles.css", BASE).href
];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
    if (response.ok) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
    }
    return response;
  }).catch(() => caches.match(new URL("./index.html", BASE).href))));
});