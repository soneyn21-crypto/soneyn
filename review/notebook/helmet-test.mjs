import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
const p=await b.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true})
await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
await p.tap("#enter");await p.waitForTimeout(400)
await p.evaluate(()=>{
  Object.assign(state,{showSkin:false,stage:121,unlocked:121,equippedWeapon:'skyji',equippedSkin:SKINS[10].id,equippedArmor:"rune",mount:true,horse:1,cape:true,kit:{helm:"3"},upgrades:{skyji:5},xp:1900})
  state.ownedHorses.add("1");lobby()
})
await p.screenshot({path:"test-fit.png"})
await p.evaluate(()=>{
 const grid=document.createElement("canvas");grid.width=960;grid.height=1200
 const c=grid.getContext("2d")
 c.fillStyle="#faf7eb";c.fillRect(0,0,960,1200)
 for(let i=0;i<19;i++){
  c.save();c.translate(105+i%4*240,190+Math.floor(i/4)*240);c.scale(4,4)
  person(c,10,3,'skyji',0,0,undefined,'rune','bare','',undefined,false,0,i+1);c.restore()
 }
 document.body.replaceChildren(grid);grid.id="audit";grid.style="width:960px;position:fixed;left:0;top:0;height:1200px"
})
await p.setViewportSize({width:960,height:1200});await p.screenshot({path:"test-helmets.png"})
}finally{await b.close()}
