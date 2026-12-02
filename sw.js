// minimal service worker: installable, no offline cache, always network.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{ e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>fetch(e.request))); });
