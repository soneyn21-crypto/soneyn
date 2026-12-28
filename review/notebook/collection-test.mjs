import {chromium} from "playwright-core"
import assert from "node:assert/strict"
import {pathToFileURL} from "node:url"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true})
 p.setDefaultTimeout(5000)
 const errors=[]
 p.on("pageerror",e=>errors.push(e.message))
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.tap("#enter");await p.tap("#resetBtn");await p.tap("#books");await p.tap("#chronicle summary")
 assert.equal(await p.locator('#readChapter option').count(),120)
 await p.selectOption('#readChapter',{index:119});assert.match(await p.innerText("#lastLine"),/건업/)
 await p.tap("#turnChapter");assert.match(await p.innerText("#firstLine"),/복숭아/)
 await p.keyboard.press("Escape")
 await p.tap("#gear")
 const result=await p.evaluate(()=>{
   const base=getStats().power
   state.showSkin=true
   for(const [skin,n,armor,w] of collections){
     state.equippedSkin=skin;state.ownedSkins.add(skin);state.ownedWeapons.add(w);state.ownedParts.add("helm-"+n)
     if(activeSet())throw Error("premature unlock")
     state.ownedArmor.add(armor)
     if(!activeSet()||getStats().power!==base)throw Error("stat leak")
   }
   renderShop()
   return document.querySelector(".collection summary").textContent
 })
 assert.match(result,/16\/16/)
 await p.tap("#showGear");assert.equal(await p.evaluate(()=>!!activeSet()),false)
 await p.tap("#showSkin");assert.equal(await p.evaluate(()=>!!activeSet()),true)
 await p.tap("#home");await p.tap("#continue")
 await p.evaluate(()=>{
   if(state.paused)start()
   for(const [skin] of collections){
     state.equippedSkin=skin
     Object.assign(state.player,{shot:1,dashAngle:0,dashTime:.26})
     render()
   }
 })
 assert.deepEqual(errors,[])
 console.log(result,"all 120 chapters present")
}finally{await b.close()}
