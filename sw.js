// minimal service worker: installable, no offline cache, always network. Also shows the Task AI Assistant's phone alerts (build 51).
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{ e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>fetch(e.request))); });
self.addEventListener('push',e=>{
  let n={}; try{ n=e.data.json(); }catch{}
  e.waitUntil(self.registration.showNotification(n.title||'Daily Planner',{body:n.body||'Something is waiting in your Inbox.',icon:'images/icon-192.png'}));
});
self.addEventListener('notificationclick',e=>{ // open the planner at the Inbox, or bring it forward if it's already open
  e.notification.close();
  e.waitUntil((async()=>{
    const all=await self.clients.matchAll({type:'window',includeUncontrolled:true}), c=all.find(x=>!new URL(x.url).searchParams.has('board'));
    if(c){ await c.focus(); c.postMessage('inbox'); } else await self.clients.openWindow('./?go=inbox');
  })());
});
