// node stuck.mjs [무기,..] : 떼 속에 완충 기술을 쏘고, 실제 화면 시간으로 투사체가 제자리에 얼마나 붙들리는지 잰다
import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const ids=(process.argv[2]||'ganjang,myeonghong,hobaek,saingeom,sunsin').split(',')
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:390,height:760},hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack?.slice(0,300)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()})
for(const id of ids)console.log(await p.evaluate(async id=>{
 const rest=n=>new Promise(r=>setTimeout(r,n)),shut=()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close());shut();setTrial(false);openVolume(1)
 let q=8241;Math.random=()=>((q=Math.imul(q,1664525)+1013904223>>>0)/4294967296)
 Object.assign(state,{master:true,rough:false,mount:false,equippedWeapon:id,equippedSlash:'pen',difficulty:1,xp:9000});state.ownedWeapons.add(id);menu('rush');await rest(120);document.querySelector('#overlayBtn').click();await rest(400);shut();state.paused=true
 const go=n=>{for(let i=0;i<n;i++){state.paused=false;breathe=0;gates.half=0;state.player.hp=state.player.maxHp;update(1/120);state.time+=1/120}state.paused=true};go(500)
 let worst=0,sum=0,shots=0,frozen=0,frames=0,air=0,hits=0
 for(let n=0;n<14;n++){const P=state.player,live=rush.foes.filter(f=>f.hp>0);if(live.length<6){go(200);continue}
  // 적을 앞쪽에 모아 놓고 쏜다
  live.slice(0,12).forEach((f,i)=>{f.x=P.x+(P.x<190?1:-1)*(60+i%4*24);f.y=P.y-50+Math.floor(i/4)*50;f.x=Math.max(40,Math.min(340,f.x));f.maxHp=f.hp=99999})
  const a=P.x<190?0:Math.PI;fireBlade(150*Math.cos(a),1,1);shots++;const seen=new Map(),h0=rush.foes.reduce((n,f)=>n+f.hp,0)
  for(let i=0;i<220;i++){go(1);frames++;if(state.hitstop>0)frozen++;const list=[...waves.filter(w=>w.t>=0&&!w.spent),...casts.filter(c=>['gash','bird','ship'].includes(c.k)&&!c.spent)];air=Math.max(air,list.length)
   for(const w of list){const s=seen.get(w);if(s&&Math.hypot(s.x-w.x,s.y-w.y)<.05){s.still++;worst=Math.max(worst,s.still);sum++}else seen.set(w,{x:w.x,y:w.y,still:0})}}
  hits+=h0-rush.foes.reduce((n,f)=>n+f.hp,0);go(120)}
 // 마지막 적이 쓰러져 다음 파를 기다리는 동안, 그리고 다음 공격을 당기는 동안에도 끝까지 나는가
 const fly=()=>[...waves,...casts.filter(c=>['gash','bird','ship'].includes(c.k))],travel=(prep)=>{state.player.x=60;state.player.y=300;waves.length=0;clearQi();state.hitstop=0;fireBlade(150,1,1);go(40);prep();const live=fly().filter(w=>!(w.t<0)),at=live.map(w=>[w.x,w.y,w.t]);let left=0;for(let i=0;i<72;i++){go(1);if(i===8)at.forEach((a,j)=>a.d=Math.hypot(live[j].x-a[0],live[j].y-a[1]))}left=fly().filter(w=>w.spent===undefined).length;return live.length+'개 중 0.6초 뒤 남음 '+left+', 0.07초 이동 '+Math.round(at.reduce((n,a)=>n+a.d,0)/(at.length||1))}
 const gap=travel(()=>{rush.foes=[];rush.delay=9}),slow=(()=>{rush.delay=0;go(200);return travel(()=>{Object.assign(state.drag,{active:true,startX:200,startY:300,curX:150,curY:300})})})();state.drag.active=false
 return id.padEnd(11)+' 발사 '+shots+' · 가장 오래 멈춘 시간 '+(worst/120).toFixed(3)+'초 · 멈춘 칼날 합 '+(sum/120).toFixed(1)+'초 · 화면이 멈춘 비율 '+(frozen/frames*100).toFixed(0)+'% · 준 피해 '+Math.round(hits/shots)+' | 파 사이: '+gap+' | 당기는 중: '+slow
},id).catch(e=>'FAIL '+e.message.slice(0,300)))
await b.close()
