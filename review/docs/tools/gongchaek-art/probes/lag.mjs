// 렉 재기: node lag.mjs [ground] [slash] [crowd|night]  진짜 루프를 돌리며 긴 프레임과 무거운 일을 잡는다
import {createRequire} from 'node:module';import fs from 'node:fs'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const [ground='hulao',cut='snow',skin='snowTiger',rate='4',vol='1']=process.argv.slice(2)
const b=await chromium.launch({executablePath:process.env.CHROME}),c=await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:3,hasTouch:true}),p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1800);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.waitForTimeout(800)
const s=await c.newCDPSession(p)
await p.evaluate(async([ground,cut,skin,vol])=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(+vol);setTrial(false);Object.assign(state,{master:true,rough:false,showSkin:true,equippedSkin:skin,equippedWeapon:'moon',equippedSlash:cut,mount:false})
 const g=groundOf(ground);choose2(g);state.mode='rush';menu('rush');await new Promise(r=>setTimeout(r,400));document.querySelector('#overlayBtn').click()},[ground,cut,skin,vol])
await p.waitForTimeout(1200);await s.send('Emulation.setCPUThrottlingRate',{rate:+rate})
await s.send('Profiler.enable');await s.send('Profiler.setSamplingInterval',{interval:500});await s.send('Profiler.start')
const ev=[];s.on('Tracing.dataCollected',e=>ev.push(...e.value));await s.send('Tracing.start',{transferMode:'ReportEvents',traceConfig:{includedCategories:['devtools.timeline','disabled-by-default-devtools.timeline','blink']}})
const r=await p.evaluate(async()=>{state.paused=false;const P=state.player,t=[];let a=0,last=performance.now(),end=last+12000,n=0,shot=0;const cv=document.querySelector('canvas')
 while(performance.now()<end){await new Promise(requestAnimationFrame);const q=performance.now();t.push(q-last);last=q;P.hp=P.maxHp=1e6;if(q-shot>420){shot=q;P.dashTime=0;fireBlade(900*Math.cos(a),900*Math.sin(a),n++%3?1:.2);a+=2.4}}
 return {t,foes:rush.foes.length,cv:[...document.querySelectorAll('canvas')].filter(c=>c.offsetParent).map(c=>c.id+' '+c.width+'x'+c.height).join()}})
const {profile}=await s.send('Profiler.stop');const done=new Promise(r=>s.once('Tracing.tracingComplete',r));await s.send('Tracing.end');await done
await p.screenshot({path:'/tmp/ui/lag.png'})
const t=r.t.slice(5).sort((x,y)=>x-y);console.log(ground,cut,'적',r.foes,'화판',r.cv,'프레임',t.length,'중간',t[t.length>>1].toFixed(0),'95%',t[t.length*.95|0].toFixed(0),'최대',t.at(-1).toFixed(0),'50ms넘음',t.filter(x=>x>50).length)
const self={},id=new Map(profile.nodes.map(n=>[n.id,n]));profile.samples.forEach((q,i)=>{const n=id.get(q),f=n.callFrame,k=f.functionName+' '+f.url.split('/').pop().slice(0,24)+':'+f.lineNumber+':'+f.columnNumber;self[k]=(self[k]||0)+profile.timeDeltas[i]/1000})
const tot=Object.values(self).reduce((a,b)=>a+b,0);console.log(Object.entries(self).sort((a,b)=>b[1]-a[1]).slice(0,32).map(([k,v])=>(v/tot*100).toFixed(1)+'% '+k).join('\n'))
const sum={};for(const e of ev)if(e.ph==='X'){const o=sum[e.name]??={n:0,d:0,m:0};o.n++;o.d+=e.dur/1000;o.m=Math.max(o.m,e.dur/1000)}
console.log(Object.entries(sum).sort((a,b)=>b[1].d-a[1].d).slice(0,16).map(([k,o])=>k+' '+o.n+'번 합'+o.d.toFixed(0)+'ms 최대'+o.m.toFixed(0)).join('\n'));await b.close()
