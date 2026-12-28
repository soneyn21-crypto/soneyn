// 폰처럼 그래픽 처리 경로(가상 GPU)로 실제 루프를 돌리며 어디에 시간이 가는지 잰다: node gpu.mjs [ground] [cut] [cpu배속] [url]
import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const [ground='wuzhang',cut='snow',rate='3',url='http://127.0.0.1:9047/index.html',soft='']=process.argv.slice(2)
const b=await chromium.launch({executablePath:process.env.CHROME,args:soft?[]:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-gpu-rasterization','--enable-accelerated-2d-canvas']})
const c=await b.newContext({viewport:{width:412,height:801},deviceScaleFactor:2,hasTouch:true}),p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)))
await p.addInitScript(()=>{let a=12345;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})
await p.goto(url);await p.waitForTimeout(2200);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.waitForTimeout(800)
const s=await c.newCDPSession(p)
await p.evaluate(async([ground,cut])=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(1);setTrial(false);Object.assign(state,{master:true,rough:false,showSkin:true,equippedSkin:'snowTiger',equippedWeapon:'moon',equippedSlash:cut,mount:true,horse:0});choose2(groundOf(ground));state.mode='rush';menu('rush');await new Promise(r=>setTimeout(r,400));document.querySelector('#overlayBtn').click();await new Promise(r=>setTimeout(r,3500))},[ground,cut])
await s.send('Emulation.setCPUThrottlingRate',{rate:+rate})
const ev=[];s.on('Tracing.dataCollected',e=>ev.push(...e.value));await s.send('Tracing.start',{transferMode:'ReportEvents',traceConfig:{includedCategories:['devtools.timeline','disabled-by-default-devtools.timeline','gpu','viz','cc','blink','toplevel']}})
const r=await p.evaluate(async()=>{const t=[],w=[];let a=0,last=performance.now(),shot=0,n=0;const end=last+8000
 while(performance.now()<end){await new Promise(requestAnimationFrame);const q=performance.now();t.push(q-last);last=q;const P=state.player;if(!P)break;P.hp=P.maxHp=1e6;if(q-shot>430){shot=q;P.dashTime=0;fireBlade(900*Math.cos(a),900*Math.sin(a),n++%3?1:.2);a+=2.4}}
 return t.slice(4)})
const done=new Promise(r=>s.once('Tracing.tracingComplete',r));await s.send('Tracing.end');await done
const o=[...r].sort((x,y)=>x-y);console.log(ground,cut,'프레임',o.length,'중간',o[o.length>>1].toFixed(1),'90%',o[o.length*.9|0].toFixed(1),'99%',o[o.length*.99|0].toFixed(1),'최대',o.at(-1).toFixed(0))
const th={};for(const e of ev)if(e.ph==='M'&&e.name==='thread_name')th[e.pid+':'+e.tid]=e.args.name
const sum={};for(const e of ev)if(e.ph==='X'&&e.dur){const k=(th[e.pid+':'+e.tid]||'?').slice(0,18)+' | '+e.name,x=sum[k]??={n:0,d:0,m:0};x.n++;x.d+=e.dur/1000;x.m=Math.max(x.m,e.dur/1000)}
console.log(Object.entries(sum).sort((a,b)=>b[1].d-a[1].d).slice(0,60).map(([k,x])=>(x.d/o.length).toFixed(1)+'ms/장  '+(x.n/o.length).toFixed(1)+'번  최대'+x.m.toFixed(0)+'  '+k).join('\n'));console.log(await p.evaluate(()=>{const g=document.createElement('canvas').getContext('webgl');return g?g.getParameter(g.VERSION):'no gl'}));await b.close()
