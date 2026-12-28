import {DEMO} from './src/demo.ts'
if(DEMO){
  console.log('SKIP full-release test. Checking demo shop visibility instead.')
  await import('./launch-public.mjs')
  process.exit(0)
}
import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import fs from "node:fs"
import assert from "node:assert/strict"
const out="./codex_out/gongchaek_launch/"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true})
let p=await ctx.newPage()
const log=[],url=pathToFileURL("notebook_game.html").href+"?devshop=1"
function attach(){p.on("pageerror",e=>log.push(e.message));p.setDefaultTimeout(4500)}
attach()
const tap=async s=>{await p.locator(s).first().tap();await p.waitForTimeout(170)}
const shot=name=>p.screenshot({path:out+"shots/"+name+".png"})
const summary=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('notebook.duel.v1')).trialBook.orders.length)
try{
await p.goto(url)
await p.evaluate(()=>{state.unlocked=6;state.routes[state.difficulty]=6})
await tap('#enter');await tap('#resetBtn');await tap('#information summary');await p.locator('#information summary').scrollIntoViewIfNeeded();await shot('info')
assert.equal(await p.locator('#information a').count(),JSON.parse(fs.readFileSync('src/business_info.json')).email?3:2);await tap('#resume')
await tap('#store');await tap('[data-tab=special]')
for(const [tab,id] of [['장수 외형','axis'],['탈것','15'],['꾸미기','tide'],['화첩','pass']]){
await tap('[data-group="'+tab+'"]');await tap('[data-pay="'+id+'"]');await shot(id);await tap('dialog[open] [data-pay=close]')
}
await tap('[data-pay=draw]');await tap('[data-pay=approve]');await shot("draw-result");await tap('dialog[open] [data-pay=close]')
assert.equal(await summary(),1)
await tap('.shop-panel [data-pay=restore]');await tap('dialog[open] [data-pay=close]')
assert.equal(await summary(),1)
log.push('draw + restore OK')
await p.reload();assert.equal(await summary(),1);await p.close()
p=await ctx.newPage();attach();await p.goto(url);assert.equal(await summary(),1)
log.push('reload and new tab OK',await p.evaluate(()=>Object.keys(localStorage)))
await tap('#enter');await tap('#continue');if(await p.locator('#overlayBtn').isVisible())await tap('#overlayBtn')
if(await p.locator('#deviceOK').isVisible())await tap('#deviceOK')
await shot('combat')
let c=await ctx.newCDPSession(p)
await c.send('Emulation.setCPUThrottlingRate',{rate:4})
log.push(await p.evaluate(()=>new Promise(resolve=>{
 let last=performance.now(),start=last,tasks=0,n=0
 const o=new PerformanceObserver(a=>tasks+=a.getEntries().length);o.observe({entryTypes:['longtask']})
 const tick=()=>{n++;let elapsed=performance.now()-start;if(elapsed<8000)requestAnimationFrame(tick);else{o.disconnect();resolve({fps:n*1000/elapsed,tasks,elapsed,playing:document.body.classList.contains('playing')})}};requestAnimationFrame(tick)
})))
await c.send('Emulation.setCPUThrottlingRate',{rate:1})
await tap('#resetBtn');await tap('#saveExit');await p.reload();await tap('#bookmark');await shot('resume');log.push('resumed')
}catch(e){log.push(e.message.slice(0,450));await shot('failure')}finally{fs.writeFileSync(out+'functional.json',JSON.stringify(log,null,2));console.log(log);await b.close()}
