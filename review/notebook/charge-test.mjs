import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:360,height:760},isMobile:true,hasTouch:true,reducedMotion:"reduce"})
 const errors=[]
 p.on("pageerror",e=>errors.push(e.message))
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.tap("#enter")
 console.log(await p.evaluate(()=>{
   menu("solo");start();if(device.open)device.close()
   const hero=state.player,w=getStats().weapon
   Object.assign(hero,{x:190,y:300})
   const enemies=[65,90,135,230].map(d=>createFighter(false,190,300+d,500))
   state.drag.active=true
   holdAt(100);state.time+=1.2
   choosePressers(enemies)
   if(enemies.filter(e=>pressCharge(e,.14)>1).length!==2)throw Error("pressure cap")
   enemies[0].aiCd=.13
   if(pressCharge(enemies[0],.14)!==1)throw Error("warning")
   if(strength()!==1)throw Error("charge")
   Object.assign(state.enemy,{x:hero.x,y:hero.y-25,aiCd:1,aimX:0,aimY:1})
   launch(state.enemy,0,145)
   const was=hero.hp
   update(.008)
   if(hero.hp>=was)throw Error("expected incoming hit")
   if(strength()!==0||!state.drag.active)throw Error("interrupt")
   Object.assign(hero,{x:190,y:300})
   fireBlade(0,-150,strength())
   if(hero.charge||hero.vy>=0||bladeContact(hero,enemies[0],w))throw Error("counter")
   state.drag.active=false
   fireBlade(0,-150,1);updateFighter(hero,.008)
   const list=enemies.map(f=>bladeContact(hero,f,w))
   if(list.join()!=="true,true,false,false")throw Error("circle "+list)
   const foe=enemies[0],hit=resolveContact([hero,foe],[w,w],true)
   if(!hit||bladeContact(hero,foe,w))throw Error("duplicate")
   state.enemy=foe;effects(hit);state.hitstop=.6;render()
   return {list,r:hero.releaseRing.r}
 }))
 await p.waitForTimeout(75)
 await p.screenshot({path:"test-charge-impact.png"})
 assert.deepEqual(errors,[])
}finally{await b.close()}
