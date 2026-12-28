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
await s.send('Profiler.enable');await s.send('Profiler.setSamplingInterval',{interval:300});

await p.evaluate(()=>{const S=Storage.prototype.setItem;window.__st=[];Storage.prototype.setItem=function(k,v){const t=performance.now();const r=S.call(this,k,v);__st.push([k.slice(-14),v.length,performance.now()-t]);return r}})
await s.send('Profiler.start');const t0=await p.evaluate(()=>performance.now())
const out=await p.evaluate(async()=>{const P=()=>state.player,slow=[];let a=0;state.paused=false
 for(let k=0;k<1500;k++){const q=P();if(q){q.hp=q.maxHp=1e6;if(k%26===0){q.dashTime=0;if(k%260===0){q.x=380;q.y=560}fireBlade(900*Math.cos(a),900*Math.sin(a),k%3?1:.2);a+=2.4}}
  const t=performance.now();state.time+=1/60;update(1/120);update(1/120);const m=performance.now();const g=document.createElement;render();const e=performance.now();if(e-t>25)slow.push([k,+(m-t).toFixed(0),+(e-m).toFixed(0),t,e]);if(k%4===3){state.paused=true;await new Promise(requestAnimationFrame);state.paused=false}}
 state.paused=true;return {slow,st:__st,foes:rush.foes.length}})
const {profile}=await s.send('Profiler.stop');const id=new Map(profile.nodes.map(n=>[n.id,n])),par=new Map();for(const n of profile.nodes)for(const c of n.children||[])par.set(c,n.id)
let T=profile.startTime;const at=[];profile.samples.forEach((q,i)=>{T+=profile.timeDeltas[i];at.push([(T-profile.startTime)/1000+t0,q,profile.timeDeltas[i]/1000])})
console.log('느린 순간',out.slow.length,'저장',JSON.stringify(out.st.slice(0,6)),out.st.length)
for(const [k,u,d,t,e] of [...out.slow].sort((x,y)=>(y[4]-y[3])-(x[4]-x[3])).slice(0,14)){const m={};for(const [w,q,dt] of at)if(w>=t-1&&w<=e+1){const chain=[];for(let n=q;n&&chain.length<9;n=par.get(n)){const f=id.get(n).callFrame.functionName;if(f&&!/^\(|evaluate|render$|update$/.test(f))chain.push(f)}const c=chain.reverse().slice(0,7).join('>')||'기타';m[c]=(m[c]||0)+dt}
 console.log('#'+k,'갱신',u,'그리기',d,Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([c,v])=>v.toFixed(0)+'ms '+c).join('  ||  '))}
await b.close()
