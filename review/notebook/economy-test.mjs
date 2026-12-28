// Run with isolated single-file full and demo builds. No battle input or network.
import assert from "node:assert/strict"
import {chromium} from "playwright-core"
import {readFileSync} from "node:fs"
const [full,demo]=process.argv.slice(2)
assert(full&&demo,"node economy-test.mjs FULL_HTML DEMO_HTML")
const products=JSON.parse(readFileSync("src/products.json","utf8")).filter(p=>p.pool)
const atFive=["ink","blue","double","red","tide"]
const atFifteen=["14","15","16","axis","rift"]
assert.deepEqual(products.map(p=>p.id).sort(),[...atFive,...atFifteen].sort())
const browser=await chromium.launch({executablePath:process.env.PW_EXECUTABLE_PATH})
try{
 for(const [path,isDemo] of [[full,false],[demo,true]]){
   const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,serviceWorkers:"block"})
   const errors=[]
   p.on("pageerror",e=>errors.push(e.message))
   p.setDefaultNavigationTimeout(90000)
   p.setDefaultTimeout(10000)
   await p.route("**/*",r=>r.request().isNavigationRequest()
    ?r.fulfill({path,contentType:"text/html;charset=utf-8"}):r.abort())
   await p.goto(isDemo?"http://localhost/?devshop=1":"https://notebook.invalid/?devshop=1")
   const tap=s=>p.tap(s)
   const wins=n=>p.evaluate(n=>{state.trialBook.bosses=n},n)
   // Fixtures model accumulated wins at the gate. No campaign completion is claimed.
   await p.evaluate(()=>{state.unlocked=6;state.routes[state.difficulty]=6})
   await wins(isDemo?15:4)
   await tap("#enter");await tap("#store")
   assert.equal(await p.locator("[data-pay=approve],[data-pay=restore]").count(),0)
   if(isDemo){
     assert.equal(await p.locator("[data-tab=special]").count(),0)
     for(const tab of ["skins","trails","horses"]){
       await tap('[data-tab="'+tab+'"]')
       assert.equal(await p.locator("[data-item=axis],[data-item=rift],[data-item=tide],[data-mount='14'],[data-mount='15'],[data-mount='16']").count(),0)
     }
     assert.equal(await p.evaluate(()=>state.trialBook.orders.length),0)
   }else{
     await tap("[data-tab=special]")
     for(const count of [4,5,14,15]){
       await wins(count)
       for(const group of new Set(products.map(p=>p.group))){
         await tap('[data-group="'+group+'"]')
         for(const item of products.filter(p=>p.group===group)){
           const earned=count>=(atFive.includes(item.id)?5:15)
           await tap('[data-pay="'+item.id+'"]')
           assert.equal(await p.locator("[data-pay=approve]").count(),0)
           const equip=p.locator('dialog[open] [data-pay=equip]')
           assert.equal(await equip.count(),Number(earned),item.id+" @ "+count)
           if(earned)await equip.tap()
           else await tap("dialog[open] [data-pay=close]")
         }
       }
       const totals=await p.evaluate(()=>[state.trialBook.orders.length,Boolean(state.trialBook.pending),state.trialBook.bosses,vouchers(),validBook(state.trialBook)])
       assert.deepEqual(totals,[0,false,count,Math.floor(count/5),true])
       console.log("Checked 10 cosmetics at",count,"wins")
     }
     assert.deepEqual(await p.evaluate(()=>[14,15,16].map(id=>JSON.stringify(mountStats(id))===JSON.stringify(mountStats(0)))),[true,true,true])
     await tap("#gear");await tap("[data-tab=weapons]");await tap("[data-fold=smith]");await tap("#passUpgrade")
     const read=()=>p.evaluate(()=>[state.trialBook.spent,vouchers(),state.upgrades.han,state.trialBook.style,state.ownedSkins.has("axis"),state.ownedSkins.has("rift"),state.ownedTrails.has("tide"),["14","15","16"].every(id=>state.ownedHorses.has(id)),state.trialBook.orders.length])
     const expected=[3,0,1,"double",true,true,true,true,0]
     assert.deepEqual(await read(),expected)
     await p.reload()
     assert.deepEqual(await read(),expected)
   }
   assert.deepEqual(errors,[])
   console.log(isDemo?"Demo restrictions OK":"Free upgrade and save reload OK")
   await p.close()
 }
}finally{await browser.close()}
