import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import sharp from 'sharp'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
const p=await browser.newPage({viewport:{width:360,height:720},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
const errors=[]
p.on('pageerror',e=>errors.push(e.message))
p.setDefaultTimeout(4500)
const tiles=[]
for(const [row,mode] of ['detail','rough'].entries()){
 await p.goto(process.argv[2]||pathToFileURL('notebook_game.html').href)
 await p.evaluate(mode=>{const select=document.querySelector('#penMode');select.value=mode;select.dispatchEvent(new Event('change'))},mode)
 await p.reload()
 await p.evaluate(()=>document.fonts.ready)
 assert.equal(await p.evaluate(()=>state.rough),row===1)
 const shot=async(i)=>{
   await p.waitForTimeout(380)
   tiles.push({input:await p.screenshot(),top:row*720,left:i*360})
 }
 await shot(0)
 await p.tap('#enter')
 await p.evaluate(()=>{Object.assign(state,{showSkin:true,equippedSkin:"guise7",equippedWeapon:"skyji",equippedTrail:"storm",horse:1,mount:true});state.ownedHorses.add("1");lobby()})
 await shot(1)
 await p.tap("#resetBtn");await p.tap("#books");await p.tap("#openScenes");await p.selectOption("#plateList",{index:10});await shot(2)
 await p.tap("#exitPlate");await p.evaluate(()=>document.getElementById('shelf').close())
 await p.tap('#store');await p.tap('[data-tab=weapons]');await shot(3)
 await p.tap('#gear');await shot(4)
 await p.evaluate(()=>{
   state.mode="rush";document.body.classList.remove("shopping","inventory");start()
   document.querySelectorAll("dialog[open]").forEach(d=>d.close())
   state.time=2
   const f=state.player
   Object.assign(f,{x:226,y:305,vx:405,vy:0,dashAngle:0,facing:1,dashTime:.24,power:1})
   rush.foes.forEach((v,i)=>Object.assign(v,{x:[90,140,292,236,153][i%5],y:[228,305,223,392,408][i%5]}))
   for(let i=0;i<3;i++){const v={...rush.foes[i],x:108+i*31,y:283+i*26};defeat(v,'han',0)}
   state.time+=1.3
   state.paused=true;resizeCanvas();render();requestAnimationFrame(()=>requestAnimationFrame(()=>render()))
 })
 await p.waitForTimeout(300);await p.evaluate(()=>render());await shot(5)
 if(row)await p.evaluate(()=>{for(const v of vignettes){const img=quoteArt(v[2]);if(region(v[2],null,img).sheet!==penSurface(img,false,true))throw Error("mixed story style")}})
}
assert.deepEqual(errors,[])
await sharp({create:{width:2160,height:1440,channels:3,background:"#faf7eb"}}).composite(tiles).png().toFile("test-style.png")
await sharp("test-style.png").resize(1332).png().toFile("test-style-sm.png")
console.log("styles OK")
}finally{await browser.close()}
