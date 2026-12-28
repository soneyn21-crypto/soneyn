import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try {
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
 p.setDefaultTimeout(5000)
 const errors=[]
 p.on("pageerror",e=>errors.push(e.message))
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.click("#enter")
 await p.click("#openBenefits")
 await p.click("#daily")
 assert(await p.isDisabled("#daily"))
 assert(await p.isHidden("#doubleDay"))
 await p.evaluate(()=>{state.idleSince=Date.now()-10*3600000})
 await p.click("#benefits form button")
 await p.click("#openBenefits")
 await p.click("#idle")
 assert.equal(await p.evaluate(()=>state.coins),160)
 await p.click("#benefits form button")
 await p.click("#store")
 const cdp=await p.context().newCDPSession(p)
 for(const tab of ["weapons","armor","skins","trails","shields"]){
   await p.click("[data-tab="+tab+"]")
   const pos=await p.locator(".item-card canvas:not(.demo)").evaluateAll(items=>items.map(c=>c.getBoundingClientRect()).map(b=>({x:b.x,y:Math.max(b.y,320),bottom:b.bottom})).find(b=>b.bottom>b.y+30&&b.y<620))
   if(!pos)throw Error(tab)
   const touch=(type,dy)=>cdp.send("Input.dispatchTouchEvent",{type,touchPoints:type==="touchEnd"?[]:[{x:pos.x+50,y:pos.y+30-dy}]})
   await touch("touchStart",0)
   for(let d=20;d<=200;d+=20)await touch("touchMove",d)
   await touch("touchEnd",200)
   await p.waitForTimeout(250)
   assert(await p.evaluate(()=>document.querySelector(".shop-panel").scrollTop>80),tab)
   assert.equal(await p.evaluate(()=>state.coins),160)
 }
 await p.click("#gear")
 await p.evaluate(()=>{state.coins=10000;state.tickets=3;state.unlocked=650;state.ownedHorses.add("1");renderShop()})
 await p.click("[data-tab=horses]")
 await p.click('[data-mount="1"]')
 await p.click("[data-fold=gearFold1]")
 await p.click('[data-tune="속공"]')
 await p.click("[data-fold=smith]")
 await p.click("#upgrade")
 await p.evaluate(()=>{
  const old=Math.random
  try{Math.random=()=>.99;document.querySelector("#upgrade").click()}finally{Math.random=old}
 })
 assert.deepEqual(await p.evaluate(()=>[state.misses.han,state.upgrades.han,state.coins,state.tickets]),[1,1,10000,1])
 await p.click("#upgrade")
 await p.reload()
 await p.click("#enter")
 assert.deepEqual(await p.evaluate(()=>[state.misses.han,state.upgrades.han,state.horse,state.tuning.han,state.coins,state.tickets]),[0,2,1,"속공",10000,0])
 await p.click("nav [data-mode=solo]")
 for(const n of [1,16,37,41,49,77,120]){
   const end=await p.evaluate(n=>battles.findLastIndex(b=>b.entry.number===n)+1,n)
   await p.evaluate(n=>{state.stage=n;menu("solo")},end)
   await p.screenshot({path:"view-ch"+n+".png"})
 }
 console.log(await p.evaluate(()=>{
   const seen=new Set()
   for(let n=1;n<=campaignEnd;n++){
     const stage=page(n)
     if(!stage.weapon||!bookWeapons.includes(stage.weapon))throw Error("weapon "+n)
     if(stage.officer)seen.add(stage.officer.name)
     state.stage=n;preview()
     if(stage.officer&&state.crowd&&(rush.foes[0]?.officer?.name!==stage.officer.name||!rush.foes.slice(1).every(f=>f.unit&&!f.officer)))throw Error("officer "+n)
     render()
   }
   return [story.length,campaignEnd,seen.size,bookWeapons.length]
 }))
 const combat=await p.evaluate(()=>{
   const times=[]
   for(const id of ["twins","hammer"]){
     state.crowd=0
     impact({kind:"clash",x:100,y:100,damage:10,by:0,other:10,angle:0},id)
     const ctx=document.createElement("canvas").getContext("2d")
     let peak=0,at=0
     for(let t=0;t<=300;t+=2){
       ctx.resetTransform();camera(ctx)
       const m=ctx.getTransform(),scale=Math.hypot(m.a,m.b)
       if(scale>peak){peak=scale;at=t}
       state.time+=.002
     }
     times.push(at)
   }
   state.stage=2;state.equippedWeapon="han";state.tuning={};state.upgrades={};preview()
   const f=rush.foes[1]
   Object.assign(f,{unit:units.find(u=>u.name==="방패병"),x:190,y:300,aimX:0,aimY:1})
   Object.assign(state.player,{x:190,y:330})
   launch(state.player,0,-160);rushStep(.001)
   return [times,f.vx,f.vy,f.hp<f.maxHp]
 })
 assert(combat[0][0]<combat[0][1])
 assert(combat[1]===0&&combat[2]===0&&combat[3])
 console.log("zoom peaks (ms), guarded velocity and damage",combat)
 assert.deepEqual(errors,[])
}finally{await b.close()}
