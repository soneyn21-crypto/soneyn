// 적 처치 연출을 순서대로 찍는다: node kill.mjs [저장 앞글자]
import {b,p,ev,wait} from '../nyam-finale/nb.mjs'
const out=process.argv[2]||'/tmp/kill'
await ev(()=>{const s=player;s.board.fill(null);s.board[5]=makeUnit(dish('caprese'),1,1);selected=-1;s.cooks=1;render();stdTurn.start()});await wait(1500)
console.log(await ev(()=>{const s=player;const t=Object.keys(E).slice(0,3);for(let i=0;i<24;i++)spawn(s,t[i%3]);s.enemies.forEach((e,i)=>{e.d=e.d+8+i*3.1;e.hp=e.max=1e9});s.life=s.lives=99;return t.join()+' '+s.enemies.length+' '+playing}))
await wait(900)
await ev(()=>{const s=player,dead=s.enemies.filter((e,i)=>i%3===0).slice(0,6);for(const e of dead)e.hp=0;window.__t0=performance.now();s.enemies=s.enemies.filter(e=>e.hp>0);stdHitFeel.kills(s,dead)})
for(const ms of [30,90,160,240,330]){await p.waitForFunction(m=>performance.now()-window.__t0>=m,ms);await p.screenshot({path:out+ms+'.jpg',type:'jpeg',quality:88})}
await b.close()
