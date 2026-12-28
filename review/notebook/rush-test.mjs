import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await browser.newPage({viewport:{width:390,height:844}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(process.argv[2]||pathToFileURL('notebook_game.html').href)
 await p.click("#enter")
 const shot=async name=>p.screenshot({path:'view-'+name+'.png'})
 await p.click('#store')
 await p.click('[data-tab=skins]')
 await shot('skins')
 await p.evaluate(()=>state.coins=200)
 await p.locator('[data-item=awakened]').click();await p.click('#confirmBuy');await p.click('#wearNow')
 await p.click('[data-mode=solo]')
 await shot('warrior')
 await p.click('[data-mode=rush]')
 await p.click('#overlayBtn')
 await p.waitForTimeout(80)
 await p.waitForTimeout(340)
 await shot('rush')
 // Use a trained attacker so this checks the three-target sweep independently of formation defense.
 await p.evaluate(()=>{state.points.might=24;state.xp=1200})
 await p.evaluate(()=>rush.foes.forEach((f,i)=>Object.assign(f,{x:i<3?190:75,y:i<3?354-i*50:100+i*30,aiCd:3,unit:units[0]})))
 await p.mouse.move(195,375)
 await p.mouse.down()
 await p.mouse.move(195,548)
 await p.mouse.up()
 await p.waitForTimeout(940)
 console.log(await p.evaluate(()=>[rush.best,rush.count,rush.foes.length]))
 await shot('cut')
 assert(await p.evaluate(()=>rush.best>=3&&rush.count>=3&&rush.foes.every(f=>f.maxHp===28)))
 const test=await p.evaluate(()=>{
   const p=state.player
   Object.assign(p,{x:190,y:416,vx:0,vy:0,hp:p.maxHp,hitFlash:1,power:0})
   war.healIn=0
   rushStep(.001)
   if(!war.pouch)throw Error("no supplies")
   p.x=war.pouch.x;p.y=war.pouch.y
   rushStep(.001)
   if(!war.pouch)throw Error("wasted healing")
   p.hp-=50
   rushStep(.001)
   if(war.pouch||p.hp!==p.maxHp-50+Math.ceil(p.maxHp*.28))throw Error("heal")
   const hp=p.hp
   let prev=-1
   for(let i=1;i<=25;i++){
     while(rush.foes.length){
       for(const f of rush.foes)f.hp=0
       rushStep(.01)
     }
     Object.assign(p,{x:190,y:410,vx:0,vy:0})
     rushStep(1.11)
     if(war.last===prev||rush.wave!==i+1||p.hp!==hp||rush.foes.length+rush.reserves!==5+i*2+Number((i+1)%5===0)||rush.foes.length>15)throw Error("wave "+i)
     if(rush.foes.filter(f=>f.officer).length!==Number((i+1)%5===0))throw Error("boss count")
     prev=war.last
   }
   p.hp=0
   state.hitstop=0
   for(let i=0;i<55;i++)update(1/60)
   return [rush.wave,state.paused,state.unlocked,state.warWave,state.warKills,state.tickets]
 })
 console.log(test)
 assert.deepEqual(test,[26,true,1,26,730,11])
 await p.reload()
 await p.click("#enter")
 assert.equal(await p.evaluate(()=>state.warKills),730)
 await p.click("[data-mode=solo]")
 await p.click("#overlayBtn")
 const timing=await p.evaluate(()=>{
   const a=state.player,b=state.enemy
   Object.assign(a,{x:170,y:240,vx:400,vy:0})
   Object.assign(b,{x:205,y:240,vx:-400,vy:0})
   launch(a,120,0,400);launch(b,-120,0,400)
   update(.001)
   const stop=state.hitstop
   queuedShot=[160,0]
   for(let i=0;i<14;i++)update(1/120)
   return [stop,a.vx>500,b.vx>0,queuedShot===undefined]
 })
 console.log(timing)
 assert.deepEqual(timing,[.1,true,true,true])
 assert.deepEqual(errors,[])
}finally{await browser.close()}

