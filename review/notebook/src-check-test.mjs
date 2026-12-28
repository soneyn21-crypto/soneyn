import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
const p=await browser.newPage({viewport:{width:360,height:760},isMobile:true,hasTouch:true,reducedMotion:"reduce"})
p.setDefaultTimeout(4200)
const errors=[]
p.on("pageerror",e=>errors.push(e.message))
await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
await p.tap("#enter");await p.tap('[data-mode=master]')
await p.reload();await p.tap("#enter");assert(await p.evaluate(()=>state.master))
await p.tap("#gear")
await p.evaluate(async()=>{await document.fonts.ready;state.ownedSkins.add("awakened");state.equippedSkin="awakened";state.showSkin=true;renderShop()})
for(const width of [320,360,390,430]){
 await p.setViewportSize({width,height:760})
 const bad=await p.evaluate(()=>{
 const b=document.querySelector("#showSkin"),real=b.textContent,issues=[]
 for(const skin of SKINS){
  b.textContent="스킨 · "+skin.name
  if(b.scrollHeight>b.clientHeight||b.scrollWidth>b.clientWidth||b.offsetHeight>45)issues.push(skin.name)
 }
 b.textContent=real;return issues
 })
 assert.deepEqual(bad,[])
 if(width===360)await p.locator(".dress").screenshot({path:"test-style-button.png"})
}
await p.setViewportSize({width:360,height:760})
await p.evaluate(()=>{Object.assign(state,{mount:true,horse:1,equippedWeapon:"moon",cape:true,unlocked:180,kit:{helm:"3",gloves:"2"}});state.ownedHorses.add("1");renderShop()});await p.locator(".rack").screenshot({path:"test-equipped.png"})
await p.reload();await p.tap("#enter");await p.tap("#resetBtn");await p.tap("#books")
await p.selectOption("#events",{label:"41장 · 아두 구출"});await p.tap("#practice")
await p.evaluate(()=>{if(device.open)device.close()})
for(let i=0;i<3;i++){
 await p.waitForTimeout(170)
 await p.screenshot({path:"test-chase-"+i+".png"})
 const index=await p.evaluate(()=>{
  const [x,y]=target()
  breathe=0;interlude.hidden=true;Object.assign(state.player,{x,y,vx:0,vy:0,hp:500});state.hitstop=0;update(.001)
  return task.index
 })
 assert.equal(index,i+1)
}
await p.reload();await p.tap("#enter")
await p.evaluate(()=>{menu("solo");start();if(device.open)device.close();state.player.maxHp=state.player.hp=500})
await p.mouse.move(184,320);await p.mouse.down();await p.mouse.move(185,446,{steps:3})
await p.waitForFunction(()=>strength()===1)
await p.screenshot({path:"test-fully-drawn.png"})
await p.mouse.up()
await p.waitForFunction(()=>state.player.charge===1)
console.log(await p.evaluate(()=>{
 const p=createFighter(true,190,400,100)
 launch(p,160,0,560,getStats().weapon,0);const fast=powerFactor(p),speed=p.vx
 launch(p,160,0,560,getStats().weapon,1)
 const charged=powerFactor(p)
 if(Math.abs(charged/fast-1.65)>.001||speed!==p.vx)throw Error("power")
 launch(p,160,0);if(powerFactor(p)!==fast)throw Error("stale charge")
 return {fast,charged}
}))
assert.deepEqual(errors,[])
}finally{await browser.close()}
