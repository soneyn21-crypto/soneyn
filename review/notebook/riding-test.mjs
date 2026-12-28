import {chromium} from "playwright-core"
import sharp from "sharp"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
const p=await b.newPage({viewport:{width:360,height:720},deviceScaleFactor:2,isMobile:true,hasTouch:true,reducedMotion:"reduce"})
const errors=[];p.on("pageerror",e=>errors.push(e.message))
await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
await p.tap("#enter");await p.tap("[data-mode=master]");
await p.evaluate(()=>{
 Object.assign(state,{showSkin:true,equippedSkin:"guise7",equippedWeapon:"skyji",mode:"rush",mount:true})
 state.ownedSkins.add("guise7");state.ownedWeapons.add("skyji")
 start();document.querySelectorAll("dialog[open]").forEach(d=>d.close())
 state.paused=true;state.time=2;resizeCanvas()
 Object.assign(state.player,{x:182,y:313,dashTime:0,facing:1,vx:0,vy:0})
 rush.foes.forEach((f,i)=>Object.assign(f,{x:[79,271,296,92,221][i%5],y:[197,210,390,432,476][i%5]}))
})
await p.waitForTimeout(350)
const tiles=[]
for(const [index,horse] of [0,1,3].entries()){
 await p.evaluate(i=>{state.ownedHorses.add(String(i));state.horse=i;render();if(!active("mount"))throw Error("not mounted")},horse)
 tiles.push({input:await p.screenshot(),left:index*720,top:0})
}
const strip=await sharp({create:{width:2160,height:1440,channels:3,background:"#faf7eb"}}).composite(tiles).png().toBuffer()
await sharp(strip).resize(1080).toFile("test-riding-full.png")
await sharp(strip).extract({left:0,top:633,width:2160,height:310}).resize(1440).toFile("test-riding-strip.png")
assert.deepEqual(errors,[])
}finally{await b.close()}
