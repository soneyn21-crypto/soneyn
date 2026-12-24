// 놀이터 서비스 워커 (빌드 36e79ea18c)
const C='nolite-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png']).catch(()=>{})))});
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('nolite')&&k!==C).map(k=>caches.delete(k))))])));
const fixed=u=>/\/m\/([wpj][0-9a-f]{12}\.(webp|png|jpg)|[a-z_]+_[0-9a-f]{10}\.mp3)$/.test(u);   // 이름이 내용에 묶인 그림: 한 번 받으면 그대로 씀
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;const rel=u.pathname.slice(new URL(self.registration.scope).pathname.length);if(rel.includes('/')&&!rel.startsWith('m/'))return;
  if(fixed(u.pathname)){e.respondWith(caches.open(C).then(c=>c.match(r).then(h=>h||fetch(r,{cache:'no-cache'}).then(n=>{if(n.ok)c.put(r,n.clone());return n}))));return}
  // 그 밖(첫 화면, 소리 묶음, 이모지 판, 글꼴): 새것 먼저, 안 되면 저장본
  e.respondWith(fetch(r,{cache:'no-cache'}).then(n=>{if(n.ok){const k=n.clone();caches.open(C).then(c=>c.put(r,k))}return n}).catch(()=>caches.match(r).then(h=>h||caches.match('./'))))});
