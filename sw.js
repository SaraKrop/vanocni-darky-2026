const C='darky-2026-v11';
const FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(url.pathname.endsWith('version.json'))return; // vždy přímo ze sítě
 const same=url.origin===self.location.origin;
 e.respondWith(fetch(same?req.url:req,same?{cache:'no-cache',credentials:'same-origin'}:undefined).then(r=>{
   if(r.ok&&(same||url.hostname.includes('fonts.g'))){const cp=r.clone();const key=same&&req.mode==='navigate'?'./':req;caches.open(C).then(c=>c.put(key,cp))}
   return r})
 .catch(()=>caches.match(req,{ignoreSearch:true}).then(m=>m||caches.match('./'))))});
