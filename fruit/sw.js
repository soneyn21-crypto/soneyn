// 냠냠디펜스 이전: 예전 서비스 워커를 스스로 지움 (fruitdef- 캐시만 삭제)
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith('fruitdef-')).map(k=>caches.delete(k)));await self.registration.unregister();const cs=await self.clients.matchAll({type:'window'});cs.forEach(c=>c.navigate('https://soneyn21-crypto.github.io/nyamnyam/'))})()));
