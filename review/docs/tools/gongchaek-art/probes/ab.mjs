// 두 판을 같은 난수, 같은 조작으로 나란히 재기: node ab.mjs <url> <ground> <cut> <weapon> [cpu배속]
import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const [url,ground='wuzhang',cut='snow',weapon='moon',rate='1']=process.argv.slice(2)
const b=await chromium.launch({executablePath:process.env.CHROME}),c=await b.newContext({viewport:{width:390,height:760},hasTouch:true}),p=await c.newPage()
p.on('pageerror',e=>console.log('ERR',e.message.slice(0,160)))
await p.addInitScript(()=>{let a=12345;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})
await p.goto(url);await p.waitForTimeout(1800);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.waitForTimeout(800)
const s=await c.newCDPSession(p)
await p.evaluate(async([ground,cut,weapon])=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(1);setTrial(false);state.ownedWeapons.add(weapon);Object.assign(state,{master:true,rough:false,showSkin:true,equippedSkin:'snowTiger',equippedWeapon:weapon,equippedSlash:cut,mount:false});choose2(groundOf(ground));state.mode='rush';menu('rush');await new Promise(r=>setTimeout(r,400));document.querySelector('#overlayBtn').click();await new Promise(r=>setTimeout(r,2500));state.paused=true},[ground,cut,weapon])
if(+rate>1)await s.send('Emulation.setCPUThrottlingRate',{rate:+rate})
const r=await p.evaluate(async()=>{const t=[];let a=0
 const step=()=>{const q=state.player;if(q)q.hp=q.maxHp=1e6;state.time+=1/60;state.hitstop=0;update(1/120);update(1/120)}
 // 한 장마다 갱신하고 그린 뒤 화면에 올리는 데까지 걸린 시간
 for(let k=0;k<720;k++){state.paused=false;const q=state.player;if(!q)break
  if(k%26===0){q.dashTime=0;if(k%260===0){q.x=190;q.y=300}fireBlade(900*Math.cos(a),900*Math.sin(a),k%3?1:.2);a+=2.4}
  step();const z=performance.now();render();state.paused=true;await new Promise(requestAnimationFrame);await new Promise(n=>{const m=new MessageChannel();m.port1.onmessage=n;m.port2.postMessage(0)});t.push(performance.now()-z)}
 return t})
const o=[...r].sort((x,y)=>x-y),q=f=>o[Math.floor(o.length*f)].toFixed(1)
console.log(url.slice(17,21),ground,cut,weapon,'장수',o.length,'평균',(r.reduce((x,y)=>x+y,0)/r.length).toFixed(1),'중간',q(.5),'90%',q(.9),'99%',q(.99),'최대',o.at(-1).toFixed(0));await b.close()
