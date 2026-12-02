const C="nd-v2.14.0.t2";
self.addEventListener("install",e=>{self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request)));});
/* 푸시 알림 (서버 send-push가 {title, body, type}을 보냄). 아이폰은 푸시마다 알림을 반드시 띄워야 함 */
self.addEventListener("push",e=>{let d={};try{d=e.data.json();}catch(_){}
 e.waitUntil(self.registration.showNotification(d.title||"내신돌고래",{body:d.body||"",icon:"icon-192.png",badge:"icon-192.png",tag:d.type||"nd",renotify:true}));});
self.addEventListener("notificationclick",e=>{e.notification.close();
 e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{for(const c of cs){if("focus" in c)return c.focus();}return clients.openWindow("./");}));});
