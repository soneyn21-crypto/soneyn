import {chromium} from 'playwright-core'
const b=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']})
const c=await b.newContext({viewport:{width:915,height:412},deviceScaleFactor:2})
const p=await c.newPage()
const cdp=await c.newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4})
const reqs=[];p.on('response',async r=>{try{const h=r.headers();reqs.push([r.url().replace('http://127.0.0.1:8827/play/',''),Number(h['content-length']||0)])}catch{}})
await p.addInitScript(()=>{window.__lt=[];new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lt.push([Math.round(e.startTime),Math.round(e.duration)])}).observe({type:'longtask',buffered:true})})
const t0=Date.now();await p.goto('http://127.0.0.1:8827/play/',{waitUntil:'load'});const tl=Date.now()-t0
await p.waitForTimeout(6000)
const lt=await p.evaluate(()=>window.__lt)
const nav=await p.evaluate(()=>{const n=performance.getEntriesByType('navigation')[0];return [Math.round(n.domContentLoadedEventEnd),Math.round(n.loadEventEnd)]})
const by={};for(const [u,s] of reqs){const e=(u.split('?')[0].match(/\.(\w+)$/)||[,'?'])[1];by[e]=by[e]||[0,0];by[e][0]++;by[e][1]+=s}
console.log('load ms',tl,'dcl/load',nav,'reqs',reqs.length)
console.log(Object.fromEntries(Object.entries(by).map(([k,v])=>[k,v[0]+' / '+Math.round(v[1]/1024)+'KB'])))
console.log('longtasks',lt.length,'total',lt.reduce((a,x)=>a+x[1],0),'top',lt.sort((a,b)=>b[1]-a[1]).slice(0,8))
console.log('biggest',reqs.sort((a,b)=>b[1]-a[1]).slice(0,14).map(x=>x[0].slice(0,50)+' '+Math.round(x[1]/1024)))
await b.close()
