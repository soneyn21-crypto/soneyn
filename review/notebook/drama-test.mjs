import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:360,height:760},isMobile:true,hasTouch:true})
 const errors=[]
 p.on("pageerror",e=>errors.push(e.message))
 await p.goto(process.argv[2]||pathToFileURL('notebook_game.html').href)
 await p.tap("#enter")
 console.log(await p.evaluate(()=>{
   function check(result,msg){if(!result)throw Error(msg)}
   const ids=["ge","lance","trident","leaf","halberd","cross","serpent","silver"]
   const counts=[]
   for(const id of ids)for(const charge of [0,.33,.65,1]){
     const w=WEAPONS.find(v=>v.id===id)
     const a=createFighter(true,100,200,200),f=createFighter(false,155,200,3000)
     launch(a,160,0,560,w,charge)
     a.releaseRing=undefined // isolate the weapon from the shared launch shockwave
     const target=(x,y)=>createFighter(false,100+x,200+y,200)
     check(bladeContact(a,target(55,25),w),"grazing "+id)
     check(!bladeContact(a,target(60,64),w),"wide")
     check(!bladeContact(a,target(-30,0),w),"rear")
     const far=target(60,41)
     check(bladeContact(a,far,w)===(charge>=.65),"spread "+charge)
     const moving=target(55,-75);moving.beforeY=275
     check(bladeContact(a,moving,w),"swept")
     const hits=[]
     for(let j=0;j<42;j++){
       a.dashTime=.42-j/100
       const h=resolveContact([a,f],[w,w],true)
       if(h)hits.push(h.damage)
       check(!resolveContact([a,f],[w,w],true),"duplicate")
     }
     check(hits.length===({0:1,.33:2,.65:3,1:5})[charge],"beats "+id+" "+hits)
     if(charge===1)check(hits[4]===hits[3]*2,"finish")
     if(id==="leaf")counts.push(hits)
   }
   state.mode="solo"
   const goTo=(ch,i)=>{state.stage=battles.findIndex(e=>e.entry.number===ch&&e.number===i)+1;preview()}
   goTo(1,1)
   Object.assign(state.player,{x:chapterScene.x,y:chapterScene.y})
   directScene(.01,[state.enemy]);check(chapterScene.used,"rally point")
   goTo(5,3)
   const wine=page(state.stage)
   check(wine.officer.name==="화웅"&&chapterScene.clock===30,"wine")
   state.enemy.hp=wine.hp*.48
   directScene(.01,[state.enemy])
   check(chapterScene.used&&state.enemy.hp<wine.hp*.4,"assist")
   check(!wineTime(29.9)&&wineTime(.11),"timer")
   goTo(5,10)
   const e=state.enemy,o=page(state.stage)
   check(e.rally,"boss")
   e.x=gates.top;e.y=11
   updateFighter(e,.001)
   check(!checkRingOut(e)&&!e.rally&&e.hp<e.maxHp,"first fall")
   e.x=gates.top;e.y=11;updateFighter(e,.001)
   check(checkRingOut(e),"second fall")
   for(const [ratio,expected] of [[.6,1],[.3,2]]){
     e.hp=e.maxHp*ratio;command(o.officer,o.weapon,.01)
     check(duelAI.phase===expected,"phase")
   }
   goTo(5,3);start()
   if(device.open)document.getElementById("deviceOK").click()
   chapterScene.clock=.01;update(.02)
   check(chapterScene.closing==="술이 식었다","timeout")
   update(1.5)
   check(document.getElementById("overlayTitle").textContent==="술이 식었다","retry panel")
   return {counts,wine:wine.hp,boss:o.hp}
 }))
 assert.deepEqual(errors,[])
}finally{await b.close()}
