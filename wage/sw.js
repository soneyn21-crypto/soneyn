// 시설 인건비 시세 조사기 서비스 워커 (wage/ 폴더 전용, 캐시 앞글자 wagecheck-)
const C='wagecheck-v10';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'}))).catch(()=>{})))});
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('wagecheck-')&&k!==C).map(k=>caches.delete(k))))])));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin!==location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
  // 항상 새것 먼저(업데이트 즉시 반영), 오프라인일 때만 저장본
  const key=r.mode==='navigate'?'./':r;
  e.respondWith(fetch(u.href,{cache:'no-store',credentials:'same-origin'}).then(n=>{if(n.ok){const k=n.clone();caches.open(C).then(c=>c.put(key,k))}return n}).catch(()=>caches.match(key).then(h=>h||caches.match('./'))))});
