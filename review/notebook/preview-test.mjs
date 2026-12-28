import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 for(const width of [320,390]){
 const p=await b.newPage({viewport:{width,height:width===320?640:844},isMobile:true,hasTouch:true})
 const errors=[]
 p.on("pageerror",e=>errors.push(e.message))
 p.setDefaultTimeout(4000)
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.tap("#enter");await p.tap("#store")
 const snap=()=>p.evaluate(()=>[state.coins,state.stage,state.equippedSkin,state.equippedWeapon,[...state.ownedSkins],[...state.ownedParts],state.showSkin])
 const before=await snap()
 await p.tap(".shop-panel > .setPlay")
 for(const [i,name] of ["여포","관우","장비","조운"].entries()){
   await p.locator("#setPreview section button").nth(i).tap()
   await p.waitForTimeout(1030)
   await p.screenshot({path:"test-set"+width+"-"+i+".png"})
   assert.equal(await p.locator("#setPreview .setParts button").count(),4)
   assert.equal(await p.innerText("#setPreview [aria-pressed=true]"),name)
   assert(await p.evaluate(()=>{const d=document.querySelector("#setPreview");return d.scrollWidth<=d.clientWidth+1}))
 }
 await p.tap("#playSpeed");await p.waitForTimeout(1350)
 await p.screenshot({path:"test-set-end"+width+".png"})
 await p.tap("#again")
 await p.locator("#setPreview section button").first().tap()
 await p.locator(".setParts button").nth(1).tap()
 assert.match(await p.innerText("#checkout"),/봉익관/)
 await p.tap("#checkout .setPlay")
 await p.tap("#setPreview header button")
 await p.tap("#closeOrder")
 assert.deepEqual(await snap(),before)
 assert.deepEqual(errors,[])
 console.log(width,"preview OK")
 await p.close()
 }
}finally{await b.close()}
