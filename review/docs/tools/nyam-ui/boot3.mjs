// 로딩 화면(#boot)이 사라지는 시간, load, load 뒤 긴 작업(가장 긴 것, 합계)을 잰다. CPU 4배 느리게.
import {chromium} from 'playwright-core'
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']})
const out=[]
for(let k=0;k<3;k++){
const c=await b.newContext({viewport:{width:915,height:412},deviceScaleFactor:2})
const p=await c.newPage()
const cdp=await c.newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4})
await p.addInitScript(()=>{window.__lt=[];new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lt.push([e.startTime,e.duration])}).observe({type:'longtask',buffered:true})})
const t0=Date.now();await p.goto('http://127.0.0.1:8827/play/',{waitUntil:'commit'})
await p.waitForFunction(()=>{const e=document.getElementById('boot');return document.body&&(!e||getComputedStyle(e).display==='none'||+getComputedStyle(e).opacity<.05)},null,{timeout:25000}).catch(()=>{})
const ready=Date.now()-t0
await p.waitForLoadState('load');await p.waitForTimeout(5000)
const r=await p.evaluate(()=>{const le=performance.getEntriesByType('navigation')[0].loadEventEnd;const a=window.__lt.filter(x=>x[0]>le);return [Math.round(le),Math.round(Math.max(0,...a.map(x=>x[1]))),Math.round(a.reduce((s,x)=>s+x[1],0)),Math.round(window.__lt.reduce((s,x)=>s+x[1],0))]})
out.push([ready,...r]);await c.close()}
console.log('ready, load, afterLoad maxLong, afterLoad sumLong, allLong');console.log(JSON.stringify(out))
await b.close()
