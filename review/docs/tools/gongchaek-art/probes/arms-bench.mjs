// node arms-bench.mjs [무기,...] [판수] : 같은 손으로 여러 무기를 실제 전투에 넣어 본다. 군중 처치, 장수 피해, 2권 처치, 받은 피해.
import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const ids=(process.argv[2]||'ganjang,myeonghong,hobaek,saingeom,sunsin,moon,yitian,skyji,serpent,qing').split(','),N=+(process.argv[3]||4),HAND=process.argv[4]||'mix'
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:390,height:760},hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack?.slice(0,300)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()})
const run=(id,seed,kind)=>p.evaluate(async([id,seed,kind,HAND])=>{
 const rest=n=>new Promise(r=>setTimeout(r,n)),shut=()=>{document.querySelectorAll('.nightSheet').forEach(d=>d.remove());document.querySelectorAll('dialog[open]').forEach(d=>d.close())}
 shut();setTrial(false);let q=seed;Math.random=()=>((q=Math.imul(q,1664525)+1013904223>>>0)/4294967296)
 Object.assign(state,{master:true,rough:false,mount:false,equippedWeapon:id,equippedSlash:'pen',equippedShield:'bare',difficulty:1,xp:44900,points:{might:60,life:40,guard:40},upgrades:{[id]:10}});state.ownedWeapons.add(id)
 if(kind==='night'){openVolume(2);nightGo(567);await rest(900);shut();await rest(300)}
 else{openVolume(1);if(kind==='boss'){const n=battles.findIndex((b,i)=>i>300&&page(i+1).officer&&!encounterMode(i+1)&&!page(i+1).crowd)+1;Object.assign(state,{stage:n,unlocked:651,routes:[651,651,651,651],difficulty:1})}menu(kind==='boss'?'solo':'rush');await rest(120);document.querySelector('#overlayBtn').click();await rest(350);shut()}
 breathe=0;interlude.hidden=true;state.paused=false;afterKO=undefined
 const st=getStats(),w=st.weapon;let dealt=0,taken=0,healed=0,kills=0,t=0,wait=0,beat=0,fell=0,seen=new Map();const T=40
 const all=()=>kind==='boss'?[state.enemy??rush.foes.find(f=>f.officer)].filter(Boolean):rush.foes
 let P=state.player,was=P.hp,guard=0;const boss=all()[0]
 while(t<T&&guard++<T*200){const h=1/120;state.paused=false;breathe=0;gates.half=0;if(choosingOrders())document.querySelector('.orderCard,[data-order],#orders button')?.click()
  if(kind==='boss'){for(const f of all()){f.maxHp=6e4;if(!seen.has(f))f.hp=6e4}}
  if(kind==='swarm'&&t>5)for(const f of rush.foes)if(f.hp>0){if(!f.pad){f.pad=1;f.maxHp=5000;f.hp=5000;seen.set(f,5000)}else if(f.hp<2500){f.hp=5000;seen.set(f,5000)}}
  P=state.player;P.hp=was=P.maxHp*.9;update(h);state.time+=h;if(!state.hitstop||state.hitstop<=0||1){t+=h;wait-=h}afterKO=undefined;if(state.player!==P){seen.clear();continue}
  const d=P.hp-was;if(d<0){if(-d>P.maxHp*.19)fell++;else taken-=d}else healed+=d
  const now=new Set(all());for(const f of now){const a=seen.get(f);if(kind==='boss'&&(f.hp<=0||f.x<30||f.x>350||f.y<30||f.y>550)){Object.assign(f,{hp:6e4,x:190,y:200,vx:0,vy:0});seen.set(f,6e4);continue}if(a!==undefined&&f.hp<a){if(kind!=='swarm'||t>5&&a-f.hp<2400)dealt+=a-Math.max(0,f.hp)}if(a>0&&f.hp<=0)kills++;seen.set(f,Math.max(0,f.hp));if(kind==='boss'&&f.hp<3e4){f.hp=6e4;seen.set(f,6e4)}}
  for(const [f,a] of seen)if(!now.has(f)){if(a>0){dealt+=kind==='swarm'?0:Math.min(a,st.atk*3);kills++}seen.delete(f)}
  if(P.dashTime<=0&&wait<=0){const f=all().filter(f=>f.hp>0).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y))[0]
   if(f){const full=HAND==='full'||HAND==='mix'&&beat%3===2,a=Math.atan2(f.y-P.y,f.x-P.x)+(Math.random()-.5)*.3;fireBlade(150*Math.cos(a),150*Math.sin(a),full?1:.12);beat++;wait=Math.max(.42,w.recovery+.2)+(HAND==='full'||HAND==='mix'&&beat%3===2?.62:0)}}
 }
 return {dealt:dealt/st.atk/T,raw:dealt/T,kills,taken:taken/T/st.hp*100,healed:healed/T/st.hp*100,fell,rec:w.recovery,atk:st.atk,reach:w.reach,left:rush.foes.length}
},[id,seed,kind,HAND])
for(const id of ids){const row=[id.padEnd(11)];for(const kind of ['swarm','boss']){let s={raw:0,kills:0,taken:0,healed:0,fell:0},r;for(let i=0;i<N;i++){r=await run(id,8241+i*977,kind);for(const k in s)s[k]+=r[k]/N}if(kind==='swarm')row.push('atk '+r.atk+' 간격 '+r.rec+' 길이 '+r.reach);row.push(kind+' 피해 '+s.raw.toFixed(0)+' 처치 '+s.kills.toFixed(1)+' 받음 '+s.taken.toFixed(1)+'% 회복 '+s.healed.toFixed(1)+(s.fell?' 낙 '+s.fell.toFixed(1):''))}console.log(row.join(' | '))}
await b.close()
