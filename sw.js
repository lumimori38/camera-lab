self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const nav=e.request.mode==='navigate';e.respondWith(fetch(e.request,nav?{cache:'no-store'}:undefined).catch(()=>caches.match(e.request)))});
