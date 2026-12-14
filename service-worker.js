const CACHE="kya-banana-hai-v3";
self.addEventListener("install",e=>e.waitUntil((async()=>{
const c=await caches.open(CACHE);
await c.addAll(["./","./index.html","./manifest.json","./icon.svg"].map(u=>new Request(u,{cache:"reload"})));
await self.skipWaiting();
})()));
self.addEventListener("activate",e=>e.waitUntil(Promise.all([caches.delete("kya-banana-hai-v1"),caches.delete("kya-banana-hai-v2"),self.clients.claim()])));
self.addEventListener("fetch",e=>{
const r=e.request;
if(r.method!=="GET")return;
const local=r.url.startsWith(self.registration.scope);
if(!local&&!r.url.startsWith("https://www.gstatic.com/firebasejs/"))return;
e.respondWith((async()=>{
const c=await caches.open(CACHE);
const key=local&&r.mode==="navigate"?new URL("./",self.registration.scope).href:r;
try{
const res=await fetch(r,{cache:"no-cache"});
if(res.ok||res.type==="opaque")await c.put(key,res.clone()).catch(()=>{});
return res;
}catch(err){return (await c.match(key))||Response.error()}
})());
});


self.addEventListener('push',event=>{
 let payload;try{payload=event.data.json()}catch{return}
 const d=payload.data;if(!d?.title)return;
 event.waitUntil((async()=>{
  const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  for(const w of windows)if(w.url.startsWith(self.registration.scope))w.postMessage({kitchen:d});
  await self.registration.showNotification(d.title,{body:d.body,icon:'./icon.svg',data:{date:d.date},tag:d.tag})
 })())
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 const url=new URL('./',self.registration.scope);
 const date=event.notification.data?.date;
 if(/^\d{4}-\d\d-\d\d$/.test(date))url.searchParams.set('date',date);
 event.waitUntil((async()=>{
  for(const w of await self.clients.matchAll({type:'window'})){
   if(w.url.startsWith(self.registration.scope)){w.postMessage({openDate:date});await w.focus();return}
  }
  await self.clients.openWindow(url.href)
 })())
});
