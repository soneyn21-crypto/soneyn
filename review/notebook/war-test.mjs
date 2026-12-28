import {chromium} from "playwright-core"
import assert from "node:assert/strict"
import {pathToFileURL} from "node:url"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 const errors=[]
 p.on("pageerror",e=>errors.push(e.message))
 await p.addInitScript(()=>{window.buzzes=[];Object.defineProperty(navigator,"vibrate",{value:v=>window.buzzes.push(v)})})
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 const shot=name=>p.screenshot({path:"test-"+name+".png"})
 await p.click("#enter")
 await p.click("#store")
 await p.click("[data-tab=trails]")
 await p.waitForTimeout(500)
 await shot("dash1")
 await p.locator('[data-item=tide]').scrollIntoViewIfNeeded()
 await p.waitForTimeout(260)
 await shot("dash2")
 await p.click("[data-mode=rush]")
 await p.click("#overlayBtn")
 await p.waitForTimeout(480)
 await p.evaluate(()=>{
   state.equippedTrail="scarlet"
   Object.assign(state.player,{y:322,vy:-410,dashTime:.21,dashAngle:-Math.PI/2,power:1})
   state.time+=.12;render()
   state.paused=true
 })
 await shot("dashfight")
 await p.evaluate(()=>{
   state.paused=false
   Object.assign(state.player,{x:190,y:416,vx:0,vy:0})
   for(const key of plans.values())state.seenDevices.add("plan-"+key.key)
   for(const name of ["ink","pit","fold","fire","stream","drum","fence"])state.seenDevices.add(name)
   for(const f of rush.foes)Object.assign(f,{x:190,y:390,hp:1})
   launch(state.player,0,-160)
   update(.001)
   for(let i=0;i<3;i++){
     state.hitstop=0; rushStep(1.11)
     for(const f of rush.foes)f.hp=0
     update(.01)
     if(draft.open)throw Error("early card")
   }
   rushStep(1.11);render();state.paused=true
 })
 await shot("warleader")
 const result=await p.evaluate(()=>{
   state.paused=false
   const f=rush.foes.find(f=>f.officer)
   const name=f.officer.name
   state.hitstop=0;state.player.clashCd=0
   for(const t of rush.foes)if(t!==f)Object.assign(t,{x:85,y:120,vx:0,vy:0})
   f.hp=1
   Object.assign(f,{x:190,y:295,vx:0,vy:0})
   Object.assign(state.player,{x:190,y:332})
   launch(state.player,0,-160)
   update(.001)
   return [name,state.tickets,rush.foes.length]
 })
 assert(result[0].length>0);assert.deepEqual(result.slice(1),[1,13])
 assert(await p.evaluate(()=>window.buzzes.length>0))
 await p.evaluate(()=>{
   state.hitstop=0
   for(const f of rush.foes)f.hp=0
   update(.01)
 })
 assert(await p.isVisible("#orders"))
 const keys=await p.locator("[data-order]").evaluateAll(bs=>bs.map(el=>el.dataset.order))
 assert.equal(new Set(keys).size,3)
 await p.waitForTimeout(500)
 await shot("orders")
 assert.equal(await p.evaluate(()=>{for(let i=0;i<120;i++)update(.03);return rush.wave}),5)
 await p.locator("[data-order]").first().tap()
 await p.reload()
 assert.equal(await p.evaluate(()=>state.tickets),1)
 assert.deepEqual(await p.evaluate(()=>[state.warClear,state.sealIndex]),[5,1])
 const skills=await p.evaluate(()=>{
   const original=Math.random
   let rolls=0
   Math.random=()=>{rolls++;return 0}
   try{
     state.mode="rush"
     const test=(id,who=0)=>{
       state.equippedWeapon=id
       const f=createFighter(false,190,190,200)
       const hit={by:who,kind:"hit",damage:20,other:0}
       signature(hit,f,[f])
       return 200-f.hp
     }
     const reset=()=>{state.player=createFighter(true,190,220,100);state.player.shot=1}
     reset();const basic=test("han"),enemy=test("moon",1)
     const first=test("moon"),second=test("moon")
     state.player.shot++;const blocked=test("moon")
     tickArt(8.1);state.player.shot++;const ready=test("moon")
     state.mode="battle";reset();const online=test("moon")
     const times=rolls
     state.mode="solo"
     const all=Object.keys(arts).filter(id=>{reset();return test(id)>0})
     return [basic,enemy,first,second,blocked,ready,online,times,all.length,chance(0),chance(10),chance(1000)]
   }finally{Math.random=original}
 })
 assert.deepEqual(skills,[0,0,11,11,0,11,0,2,21,1,4,10])
 assert.deepEqual(errors,[])
 console.log("cards, pause, haptic call, boss and immediate ticket save OK")
}finally{await b.close()}

