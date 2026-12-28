// Minimal Service Worker enabling PWA "Add to Home Screen" standalone app experience
const CACHE_NAME = "overseas-engineer-pwa-v1";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  // Network-first passthrough so GitHub Pages updates appear immediately
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
