import {chromium} from 'playwright-core'
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']})
const out=[]
for(let k=0;k<3;k++){
const c=await b.newContext({viewport:{width:915,height:412},deviceScaleFactor:2})
const p=await c.newPage()
const cdp=await c.newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4})
await cdp.send('Network.enable');await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:40,downloadThroughput:12e6/8,uploadThroughput:3e6/8})
await p.addInitScript(()=>{window.__lt=0;new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lt+=e.duration}).observe({type:'longtask',buffered:true})})
const t0=Date.now();await p.goto('http://127.0.0.1:8827/play/',{waitUntil:'commit'})
await p.waitForFunction(()=>{const e=document.getElementById('loadProgress');return e&&e.max>1&&e.value>=e.max},null,{timeout:60000}).catch(()=>{})
const ready=Date.now()-t0
await p.waitForLoadState('load');const load=Date.now()-t0
await p.waitForTimeout(4000)
out.push([ready,load,Math.round(await p.evaluate(()=>window.__lt)),await p.evaluate(()=>window.bootLane?window.bootLane.waiting():-1)])
await c.close()}
console.log('ready/load/longtask/held',JSON.stringify(out))
await b.close()
