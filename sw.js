const cacheName='szm-cnc-v1';
const files=['Centr.html','app.webmanifest','icon192.png','icon512.png'];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET'||!files.some(f=>new URL(f,self.registration.scope).href===url.origin+url.pathname))return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    try{
      const response=await fetch(event.request);
      if(response.ok)await cache.put(url.pathname,response.clone());
      return response;
    }catch{
      return await cache.match(url.pathname)||Response.error();
    }
  })());
});
