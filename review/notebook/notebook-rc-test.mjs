import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
import {writeFileSync} from 'node:fs'
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
const p=await b.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true})
const errors=[]
p.on("pageerror",e=>errors.push(e.message))
p.setDefaultTimeout(6000)
await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
await p.tap("#enter")
await p.evaluate(()=>{state.unlocked=651;state.xp=10050;state.attendance=6;state.idleSince=Date.now()-14*3600000;save()})
await p.reload()
await p.tap("#enter")
assert.equal(await p.evaluate(()=>getStats().level),101)
await p.waitForTimeout(540)
await p.screenshot({path:"test-route.png"})
await p.tap('#openBenefits')
await p.screenshot({path:"test-perks.png"})
assert.match(await p.innerText('#benefits'),/10분마다 금화 4/);await p.tap('#daily');await p.tap('#idle')
assert.deepEqual(await p.evaluate(()=>[state.coins,state.attendance]),[100+72*4,7])
await p.tap('#benefits form button')
for(const d of [0,2,3,1]){
 await p.tap('[data-route="'+d+'"]')
 assert.equal(await p.evaluate(()=>state.stage),d===0?650:1)
}
await p.tap("#store")
await p.tap("[data-tab=special]");await p.tap("[data-pay=first]")
await p.tap('dialog[open] [data-pay=close]')
await p.evaluate(()=>{state.xp=44900;state.stage=568;menu('solo');start();device.close()})
assert.equal(await p.evaluate(()=>getStats().level),300)
const data=await p.evaluate(()=>{
 const c=document.createElement('canvas');c.width=360;c.height=240
 const g=c.getContext('2d')
 const f=state.player
 Object.assign(f,{x:65,y:70,vx:500,vy:0,aimX:1,aimY:0,charge:1,shot:2,dashTime:.25,swing:.2})
 clearWarFX()
 const prop={x:84,y:70}
 const w=getStats().weapon
 graze(f,prop,w,true);graze(f,prop,w,true)
 f.x=221;f.beforeX=221;f.beforeY=70;graze(f,{x:240,y:70},w,false)
 spatter(145,170,-.2,true,true,.7,false)
 state.time+=.105
 paintScars(g)
 if(!g.getImageData(30,0,110,100).data.some(v=>v))throw Error('No blade scar')
 if(!g.getImageData(180,0,110,100).data.some(v=>v))throw Error('No stone scar')
 paintSpatter(g,false)
 g.globalCompositeOperation='destination-over';g.fillStyle='#faf7ed';g.fillRect(0,0,360,240)
 return c.toDataURL()
})
writeFileSync("test-scars.png",Buffer.from(data.split(',')[1],'base64'))
const frame=await p.evaluate(()=>{
 state.master=true;state.rough=false
 const f=state.player;Object.assign(f,{x:155,y:300,vx:500,vy:0,aimX:1,aimY:0,charge:.75,shot:5,dashTime:.24,swing:.2})
 clearWarFX();deploy("fence",192,304)
 graze(f,{x:192,y:304},getStats().weapon,true)
 spatter(180,286,-.3,true,true,.7,false)
 slash({x:172,y:289,hp:0},-.3,2);slash({x:232,y:275,hp:0},-.3,3)
 state.time+=.104;render()
 return document.querySelector("#gameCanvas").toDataURL()
})
writeFileSync("test-scar-arena.png",Buffer.from(frame.split(',')[1],'base64'))
assert.deepEqual(errors,[])
console.log("Rewards, level, routes, album, ink scars OK")
}finally{await b.close()}
