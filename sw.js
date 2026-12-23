// 한 번 받은 자료를 PC에 저장해 두 번째부터 바로 엽니다.
const C='kds-v1',HOME=new URL('./',self.location).href;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{const v=e.data&&e.data.v;if(!v)return;e.waitUntil(caches.open(C).then(async c=>{
  for(const r of await c.keys())if(r.url.includes('/data/')&&!r.url.endsWith('v='+v))await c.delete(r);
  const u=HOME+'data/units.js?v='+v;if(!await c.match(u))await c.add(u);if(!await c.match(HOME))await c.add(new Request(HOME,{cache:'no-cache'}))}))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(HOME))return;
  if(u.pathname.includes('/data/')&&u.search.startsWith('?v='))e.respondWith(caches.open(C).then(async c=>{const h=await c.match(u.href);if(h)return h;const r=await fetch(e.request);if(r.ok)c.put(u.href,r.clone());return r}));
  else if(e.request.mode==='navigate')e.respondWith(caches.open(C).then(async c=>{const net=fetch(HOME+'?t='+Date.now(),{cache:'no-store'}).then(r=>{if(r.ok)c.put(HOME,r.clone());return r});e.waitUntil(net.catch(()=>{}));const h=await c.match(HOME);if(!h)return net;
    return Promise.race([net.catch(()=>h),new Promise(r=>setTimeout(()=>r(h),2000))])}))});
