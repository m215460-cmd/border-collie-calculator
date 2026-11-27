const CACHE='collie-calc-iphone-v3';
const FILES=['./','./index.html','./manifest.webmanifest','./mobile.css','./icon.svg','./assets/dog0.jpg','./assets/dog1.jpg','./assets/dog2.jpg','./assets/dog3.jpg','./assets/dog4.jpg','./assets/dog5.jpg','./assets/dog6.jpg','./assets/dog7.jpg','./assets/dog8.jpg','./assets/dog9.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return res;}).catch(()=>caches.match('./index.html')))));


