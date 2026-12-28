import {DEMO} from './src/demo.ts'
import {chromium} from 'playwright-core'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const b=await chromium.launch({executablePath:process.env.PW_EXECUTABLE_PATH,channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)}),out='./codex_out/gongchaek_launch/'
try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,serviceWorkers:'block'})
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(10000);p.setDefaultNavigationTimeout(45000)
 await p.route('**/*',r=>r.request().isNavigationRequest()?r.fulfill({path:'dist/index.html',contentType:'text/html;charset=utf-8'}):/^\/(ink-\d+\.js|(art|plate)-[^/]+)$/.test(new URL(r.request().url()).pathname)?r.fulfill({path:'dist'+new URL(r.request().url()).pathname,contentType:'text/javascript'}):r.abort())
 await p.goto('https://notebook.invalid/?devshop=1')
 const tap=async s=>{await p.tap(s);await p.waitForTimeout(180)}
 if(DEMO){
   for(const url of ['https://notebook.invalid/?devshop=1','http://localhost/?devshop=1']){
     if(p.url()!==url)await p.goto(url)
     // Use an isolated post-chapter save state to inspect the shop without playing battles.
     await p.evaluate(()=>{state.unlocked=6;state.routes[state.difficulty]=6})
     await tap('#enter');await tap('#store')
     const tabs=await p.locator('.shop-tab').evaluateAll(nodes=>nodes.map(n=>n.dataset.tab))
     assert(tabs.includes('skins')&&tabs.includes('trails')&&tabs.includes('horses'))
     for(const tab of tabs){
       await tap('[data-tab="'+tab+'"]')
       assert.equal(await p.locator('[data-tab=special],[data-pay],.devStamp,[data-item=axis],[data-item=rift],[data-item=tide],[data-mount="14"],[data-mount="15"],[data-mount="16"]').count(),0)
       assert.doesNotMatch(await p.locator('.shop-panel').innerText(),/₩|[0-9]원|구매|주문|유료|결제/)
       const unlocks=()=>p.locator('.item-card[data-locked=true]').evaluateAll(nodes=>nodes.map(n=>Number(n.dataset.unlock)).sort((a,b)=>a-b))
       const next=await unlocks()
       assert(next.length<=3)
       if(await p.locator('.showLocked').count()){
         await tap('.showLocked')
         const all=await unlocks()
         assert(all.length>3)
         assert.deepEqual(all.slice(0,3),next)
         await tap('.showLocked')
         assert.deepEqual(await unlocks(),next)
       }
     }
     await tap('#gear')
     assert.match(await p.locator('.paperDoll strong').innerText(),/공격 \d+ · 방어 \d+/)
     assert.doesNotMatch(await p.locator('.shop-panel').innerText(),/전투력 [0-9]/)
     assert.deepEqual(await p.evaluate(()=>[state.trialBook.orders.length,Boolean(state.trialBook.pending)]),[0,false])
   }
   for(const page of ['terms','privacy'])assert.doesNotMatch(fs.readFileSync('dist/'+page+'.html','utf8'),/결제|구매|환불|purchase|payment|refund/i)
   assert.deepEqual(errors,[])
   fs.mkdirSync(out,{recursive:true})
   fs.writeFileSync(out+'public.json',JSON.stringify({demo:true,paidProducts:0,errors},null,2))
   console.log('Demo shop OK')
 }else{
 await p.evaluate(()=>{state.unlocked=6;state.routes[state.difficulty]=6})
 await tap('#enter');await tap('#store');await tap('[data-tab=special]')
 assert.equal(await p.locator('.devStamp,[data-pay=restore]').count(),0)
 const groups=await p.locator('[data-group]').allTextContents(),ids=[]
 for(const group of groups){
 await tap('[data-group="'+group+'"]')
 for(const id of await p.locator('.gift > button:first-child').evaluateAll(l=>l.map(x=>x.dataset.pay))){
 await tap('[data-pay="'+id+'"]')
 assert.equal(await p.locator('[data-pay=approve]').count(),0)
 const details=await p.locator('dialog[open]').last().innerText()
 assert.match(details,/미리보기/)
 assert.doesNotMatch(details,/₩|[0-9]원|모의 결제|유료 상점|테스트/)
 ids.push(id)
 if(id==='axis')await p.screenshot({path:out+'shots/preview-only.png'})
 await tap('dialog[open] [data-pay=close]')
 }}
 const expected=JSON.parse(fs.readFileSync("src/products.json")).map(x=>x.id)
 assert.equal(expected.length,13)
 assert.deepEqual([...ids].sort(),expected.sort())
 assert.deepEqual(await p.evaluate(()=>[state.trialBook.orders.length,Boolean(state.trialBook.pending)]),[0,false])
 for(const url of ['http://127.0.0.1/','http://localhost/']){
   await p.goto(url)
   await p.evaluate(()=>{state.unlocked=6;state.routes[state.difficulty]=6})
   await tap('#enter');await tap('#store');await tap('[data-tab=special]')
   await tap('[data-pay=first]')
   assert.equal(await p.locator('.devStamp,[data-pay=restore],[data-pay=approve]').count(),0)
   assert.match(await p.locator('dialog[open]').last().innerText(),/미리보기/)
   assert.deepEqual(await p.evaluate(()=>[state.trialBook.orders.length,Boolean(state.trialBook.pending)]),[0,false])
 }
 assert.deepEqual(errors,[])
 fs.mkdirSync('./codex_out/gongchaek_launch',{recursive:true})
fs.writeFileSync(out+'public.json',JSON.stringify({groups,ids,errors},null,2))
 console.log(ids.length)
 }
}finally{await b.close()}
