// 자바스크립트 시간만 잰다: node jsprof.mjs [ground] [slash] [skin] [vol]
import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const [ground='hulao',cut='snow',skin='snowTiger',vol='1']=process.argv.slice(2)
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:1,hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1800);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.waitForTimeout(800)

const s=await p.context().newCDPSession(p)
await p.evaluate(async([ground,cut,skin,vol])=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(+vol);setTrial(false);Object.assign(state,{master:true,rough:false,showSkin:true,equippedSkin:skin,equippedWeapon:'moon',equippedSlash:cut,mount:false,xp:levelsXp?.(331)??state.xp})
 },[ground,cut,skin,vol]).catch(()=>0)
await p.evaluate(async([ground,cut,skin,vol])=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(+vol);setTrial(false);Object.assign(state,{master:true,rough:false,showSkin:true,equippedSkin:skin,equippedWeapon:'moon',equippedSlash:cut,mount:false})
 choose2(groundOf(ground));state.mode='rush';menu('rush');await new Promise(r=>setTimeout(r,400));document.querySelector('#overlayBtn').click();await new Promise(r=>setTimeout(r,1500));state.paused=true},[ground,cut,skin,vol])
await s.send('Profiler.enable');await s.send('Profiler.setSamplingInterval',{interval:200});
const run=()=>p.evaluate(async()=>{const P=state.player,u=[],d=[];let a=0,foes=0;state.paused=false
 for(let k=0;k<900;k++){P.hp=P.maxHp=1e6;if(k%26===0){P.dashTime=0;if(k%260===0){P.x=380;P.y=560}fireBlade(900*Math.cos(a),900*Math.sin(a),k%3?1:.2);a+=2.4}
  const t=performance.now();state.time+=1/60;update(1/120);update(1/120);const m=performance.now();render();const e=performance.now();u.push(m-t);d.push(e-m);foes=Math.max(foes,rush.foes.length);if(k%8===7){state.paused=true;await new Promise(requestAnimationFrame);state.paused=false}}
 state.paused=true;const q=(x,f)=>+[...x].sort((a,b)=>a-b)[Math.floor(x.length*f)].toFixed(2);return {적최대:foes,갱신:[q(u,.5),q(u,.95),q(u,.999)],그리기:[q(d,.5),q(d,.95),q(d,.999)]}})
console.log('첫 판',JSON.stringify(await run()));await s.send('Profiler.start');console.log('둘째',JSON.stringify(await run()));const {profile}=await s.send('Profiler.stop')
const id=new Map(profile.nodes.map(n=>[n.id,n])),self={},total={},par=new Map();for(const n of profile.nodes)for(const c of n.children||[])par.set(c,n.id)
profile.samples.forEach((q,i)=>{const dt=profile.timeDeltas[i];let first=true,seen=new Set();for(let n=q;n;n=par.get(n)){const f=id.get(n).callFrame,k=f.functionName||'('+f.lineNumber+':'+f.columnNumber+')';if(first){self[k]=(self[k]||0)+dt;first=false}if(!seen.has(k)){seen.add(k);total[k]=(total[k]||0)+dt}}})
const T=profile.timeDeltas.reduce((a,b)=>a+b,0),show=o=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,44).map(([k,v])=>(v/T*100).toFixed(1)+' '+k).join(' | ')
console.log('자기:',show(self));console.log('합계:',show(total));await b.close()
