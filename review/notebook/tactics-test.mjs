import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 p.setDefaultTimeout(6000)
 const errors=[]
 p.on("pageerror",e=>{console.log(String(e).slice(0,140));errors.push(e.message)})
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.tap('#enter')
 await p.waitForTimeout(118)
 const shot=name=>p.screenshot({path:"test-"+name+".png"})
 await shot("turn")
 await p.waitForTimeout(450)
 await p.tap("#gear")
 await p.waitForTimeout(480)
 await shot("forge")
 await p.tap("#store")
 await p.waitForTimeout(480)
 await shot("shop")
 console.log(await p.evaluate(()=>{
   const names=new Set(),teams=new Set(),features=new Set()
   for(let n=1;n<=650;n++){
     state.mode="solo";state.stage=n;preview()
     if(state.crowd){
       teams.add(rush.formation)
       rush.foes.forEach(f=>names.add(f.unit.name))
     }
     if(site)features.add(site.kind)
   }
   return [[...teams],[...names],[...features],manuals.size]
 }))
 await p.click('#home')
 await p.click('#resetBtn');await p.click('#books')
 await p.selectOption('#freeChapter','120')
 await p.selectOption('#freeScene','650')
 await p.click('#practice')
 assert.deepEqual(await p.evaluate(()=>{finishCampaignBattle("win");return [state.stage,state.unlocked,state.coins,state.tickets]}),[650,1,0,0])
 await p.click('#home')
 const results=await p.evaluate(()=>{
   const hero=name=>battles.findIndex(b=>b.officer?.name===name)+1
   function load(name){
     state.stage=hero(name);menu("solo");preview()
     const config=page(state.stage)
     return ()=>command(config.officer,config.weapon,1/60)
   }
   const dash=load("하후돈")
   state.enemy.hp=state.enemy.maxHp/2
   for(let i=0;i<100;i++)dash()
   const shots=state.enemy.shot
   const shout=load("장비")
   Object.assign(state.enemy,{x:190,y:164,aiCd:.9})
   state.player.y=240
   for(let i=0;i<56;i++)shout()
   const push=state.player.vy
   state.stage=state.unlocked=hero("여포")
   menu("solo")
   state.coins=3000
   const locked=gate("weapons","skyji",1250).locked
   finishCampaignBattle("win")
   const first=state.tickets
   for(let i=0;i<11;i++){start();finishCampaignBattle("win")}
   const ready=!gate("weapons","skyji",1250).locked
   return [shots,push>350,locked,first,ready,state.seals["여포"]]
 })
 assert.deepEqual(results,[4,true,true,1,true,12])
 if(await p.isVisible('#deviceOK'))await p.tap('#deviceOK')
 await p.click('#store')
 await p.click('[data-item=skyji]');await p.click('#confirmBuy');await p.click('#wearNow')
 assert.equal(await p.evaluate(()=>state.equippedWeapon),'skyji')
 await p.click('#gear')
 await p.evaluate(()=>{state.upgrades.skyji=50;state.misses.skyji=4;renderShop()})
 await p.click('[data-fold=smith]')
 await p.click('#upgrade')
 assert.equal(await p.evaluate(()=>state.upgrades.skyji),51)
 await p.selectOption('#smith select:first-of-type','han')
 await p.click('#smith button:last-of-type')
 await p.reload()
 assert.deepEqual(await p.evaluate(()=>[state.upgrades.han,state.upgrades.skyji,state.tickets]),[51,0,8])
 console.log('practice, officer traits, seals, tickets, transfer OK')
 assert.deepEqual(errors,[])
}finally{await browser.close()}

