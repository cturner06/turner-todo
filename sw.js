// minimal service worker so the app is installable; no offline caching yet
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>self.clients.claim());
self.addEventListener('fetch',e=>{ e.respondWith(fetch(e.request)); });
