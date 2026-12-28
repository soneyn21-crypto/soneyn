import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(5000)
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.tap("#enter");await p.tap("#store");await p.tap("[data-tab=skins]")
 for(const mode of ['detail','rough']){
   await p.evaluate(mode=>{state.rough=mode==='rough';renderShop()},mode)
   await p.waitForTimeout(500)
   const item=p.locator('[data-item=guise7]')
   await item.scrollIntoViewIfNeeded()
   await p.waitForTimeout(400)
   await p.screenshot({path:"test-lubu-"+mode+".png"})
   const counts=await p.evaluate(()=>[...document.querySelectorAll('[data-item] canvas')].map(c=>{
     const pixels=c.getContext("2d").getImageData(0,0,c.width,c.height).data
     let drawn=0,opaque=0
     for(let i=3;i<pixels.length;i+=4){if(pixels[i]>5)drawn++;if(pixels[i]>180)opaque++}
     return [drawn,opaque]
   }))
   assert.equal(counts.length,31);assert(counts.every(([n,k])=>n<160000&&k>35),JSON.stringify(counts))
 }
 await p.tap("#gear")
 const best=await p.evaluate(()=>{
  state.xp=1500;state.diamonds=10
  state.ownedParts=new Set(["helm-1","helm-4","gloves-2","boots-1","gem-2","cape"])
  state.ownedHorses.add("2");state.ownedWeapons=new Set(["moon","han","leaf","silver"])
  state.ownedArmor=new Set(ARMORS.map(a=>a.id));state.ownedShields=new Set(SHIELDS.map(a=>a.id))
  state.ownedSkins=new Set(SKINS.slice(0,6).map(a=>a.id).concat("changshan"))
  renderShop()
  let max=0
  for(const equippedSkin of state.ownedSkins)for(const equippedArmor of state.ownedArmor)for(const equippedShield of state.ownedShields)for(const equippedWeapon of state.ownedWeapons){
    const stats=getStats({equippedSkin,equippedArmor,equippedShield,equippedWeapon,kit:{helm:"4",gloves:"2",boots:"1",gem:"2"},mount:true,cape:true,horse:2})
    max=Math.max(max,stats.power)
  }
  return max
 })
 await p.tap("#showSkin")
 assert.equal(await p.evaluate(()=>new Set(SKINS.map(x=>getStats({...loadout(),equippedSkin:x.id}).power)).size),1)
 await p.tap('#autoEquip')
 assert.deepEqual(await p.evaluate(()=>[state.showSkin,state.equippedSkin]),[true,"changshan"])
 assert.deepEqual(await p.evaluate(()=>[getStats().power,state.horse,state.coins,state.diamonds]),[best,2,0,10])
 await p.tap('#undoGear')
 assert.equal(await p.evaluate(()=>state.equippedWeapon),'han')
 for(const style of ["strength","agility","guard"]){
   await p.selectOption("#autoStyle",style);await p.tap("#autoEquip")
   assert(await p.evaluate(()=>state.ownedWeapons.has(state.equippedWeapon)&&getStats().power>0))
 }
 await p.tap('[data-fold=growth]')
 for(const n of [0,1,2]){
   await p.getByRole("button",{name:"지략 올리기"}).tap();await p.tap('#commitStats')
   if(n===2){assert(await p.isDisabled("#resetStats"));break}
   await p.tap('#resetStats');await p.tap('#confirmReset')
 }
 assert.deepEqual(await p.evaluate(()=>[state.diamonds,state.resets]),[0,2])
 await p.reload();await p.tap("#enter")
 assert.deepEqual(await p.evaluate(()=>[state.resets,state.points.wit,state.kit.helm]),[2,1,"4"])
 await p.tap("#resetBtn");await p.tap("#books");await p.tap("#openScenes");await p.selectOption("#plateList",{index:10});await p.tap("#tryScene")
 await p.waitForSelector("#deviceOK")
 assert.match(await p.innerText("#deviceName"),/아두/)
 await p.tap('#deviceOK')
 const result=await p.evaluate(()=>{
   state.paused=true
   const test=(v,m)=>{if(!v)throw Error(m)}
   for(const [n,spec] of missions){
     state.stage=n;preview();rush.foes=[]
     test(rushStep(.01)!=="win","empty field")
     let win=false
     for(const [x,y,,hold] of spec.steps){
       Object.assign(state.player,{x,y,vx:0,vy:0})
       for(let i=0;i<(hold?300:1);i++)if(rushStep(.01)==="win"){win=true;break}
     }
     test(win,spec.title)
   }
   const f=[[-30,-40],[30,-40],[0,30]].map(([x,y])=>createFighter(false,190+x,240+y,100))
   const p=createFighter(true,190,240,100)
   for(let i=0;i<5;i++)test(drill(f,p,i).size===3,"formation "+i)
   rush.foes=f;rush.form=2;rush.reform=0;state.points.wit=60
   regroup(.01,p);f[1].x=360;regroup(.01,p);test(rush.reform===2.5,"reform")
   return [missions.size,Object.keys(arts).length,Math.min(...Object.values(arts).map(a=>a.cd)),Math.max(...Object.values(arts).map(a=>a.cd))]
 })
 assert.deepEqual(result,[10,21,5,16]);assert.deepEqual(errors,[])
 console.log("loadout, transparency, stats, missions, formations & cooldowns",best,result)
} catch(e){console.error(e.message.slice(0,500));process.exitCode=1}finally{await browser.close()}
