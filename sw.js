const V='pl-live7',SHELL=['./','index.html','bg.jpg','icon-192.png','apple-touch-icon.png','favicon-32.png','icon-512.png','manifest.webmanifest','cats.json','dirs.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(u.origin===location.origin&&(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html'))){
  e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(ch=>ch.put(r,c))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));return}
 if(u.origin===location.origin){
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>{
   const net=fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(ch=>ch.put(r,c))}return x}).catch(()=>m);
   return m||net}).then(x=>x||caches.match('index.html')));
 }else if(u.hostname==='i.ytimg.com'){
  e.respondWith(caches.open(V+'-img').then(ch=>ch.match(r).then(m=>m||fetch(r).then(x=>{ch.put(r,x.clone());return x}).catch(()=>m))));
 }
});
