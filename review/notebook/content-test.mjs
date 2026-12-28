import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await browser.newPage({viewport:{width:390,height:844}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.click("#enter")
 await p.click('[data-route="1"]')
 await p.click('#store')
 await p.evaluate(()=>state.coins=50000)
 for(const [tab,n] of [['skins',31],['trails',6]]){
   await p.click('[data-tab='+tab+']')
   assert.equal(await p.locator('.item-card').count(),n)
   for(let i=0;i<n;i++){await p.locator(".item-card").nth(i).click();if(await p.isVisible(".paperInfo[open]:not(#checkout)")){assert.match(await p.innerText(".paperInfo[open]:not(#checkout)"),/구매하기/);await p.locator(".paperInfo[open]:not(#checkout) button").last().click()}else if(await p.isVisible("#confirmBuy")){await p.click("#confirmBuy");await p.click("#wearNow")}else if(await p.isVisible("#checkout")){assert.match(await p.innerText("#checkout"),/구매 잠김/);await p.keyboard.press("Escape")}}
   await p.click(tab==="skins"?"[data-item=oni]":"[data-item=shadow]")
   await p.waitForTimeout(150)
   await p.screenshot({path:'view-all-'+tab+'.png'})
 }
 await p.reload()
 await p.click("#enter")
 assert.deepEqual(await p.evaluate(()=>[state.equippedSkin,state.equippedTrail]),["oni","shadow"])
 await p.evaluate(()=>{state.unlocked=state.stage=2;menu("solo");start()})
 await p.waitForTimeout(150)
 await p.screenshot({path:"view-stage2.png"})
 await p.mouse.move(195,374);await p.mouse.down();await p.mouse.move(195,550);await p.mouse.up()
 await p.waitForTimeout(160)
 await p.screenshot({path:"view-dash.png"})
 await p.waitForFunction(()=>rush.best>=3,null,{timeout:2600})
 assert(await p.evaluate(()=>rush.foes.length+rush.count===3&&rush.reserves>0&&rush.foes.every(f=>f.maxHp===56&&f.hp<56)))
 await p.evaluate(()=>{
    for(let i=0;i<480&&state.stage===2;i++){for(const f of rush.foes)f.hp=0;update(1/60)}
 })
 assert(await p.evaluate(()=>!state.paused))
 assert.equal(await p.evaluate(()=>state.unlocked),3)
 assert.equal(await p.evaluate(()=>state.stage),3)
 const counts=await p.evaluate(()=>{
  const sizes=[]
  for(let i=1;i<=100;i++){
    state.stage=i;start();if(device.open)document.getElementById('deviceOK').click();render()
    if(state.crowd){
      sizes.push(rush.foes.length+rush.reserves)
      if(rush.foes.length+rush.reserves!==state.crowd)throw Error(i)
    }
  }
  return sizes
 })
 console.log(counts)
 assert.equal(counts.length,await p.evaluate(()=>Array.from({length:100},(_,i)=>groupSize(i+1)).filter(Boolean).length))
 assert.equal(Math.max(...counts),25)
 await p.click('#home');if(await p.isVisible('#leave'))await p.click('#leave')
 await p.click('#gear')
 assert.equal(await p.locator('[data-fold=gearFold2]').count(),0)
 assert.equal(await p.locator('.item-card').count(),1)
 await p.evaluate(()=>{state.unlocked=11;renderShop()})
 await p.click("[data-tab=parts]")
 for(const slot of ["wings","cape"])await p.click('[data-item='+slot+']')
 await p.click("[data-tab=horses]");await p.click('[data-mount="0"]')
 await p.screenshot({path:'view-gear.png'})
 await p.reload()
 await p.click("#enter")
 await p.click('#continue')
 assert(await p.evaluate(()=>state.player.maxHp===110+getStats().def+8&&state.wings&&state.mount&&ownsHorse(state.horse)))
 await p.click('#home');if(await p.isVisible('#leave'))await p.click('#leave')
 assert(await p.evaluate(()=>state.paused&&state.mode==="solo"))
 await p.screenshot({path:'view-home.png'})
 for(const n of [100,101,650]){
   await p.evaluate(n=>{state.unlocked=state.stage=n;menu("solo");start();render()},n)
   const check=await p.evaluate(()=>{
    const hp=state.enemy.hp,initial=state.unlocked
    if(device.open)document.getElementById("deviceOK").click()
    for(let wave=0;wave<600&&!state.paused&&state.unlocked===initial;wave++){
      for(const f of state.crowd?rush.foes:[state.enemy])f.hp=0
      update(1/60)
    }
    
    return [hp,state.unlocked,document.getElementById("overlayTitle").textContent]
   })
   assert(check[0]>0&&check[0]<=Math.max(1000+n*2,await p.evaluate(n=>page(n).hp,n)))
   assert.equal(check[1],n+1)
   if(n===650)assert.equal(check[2],"삼국지 · 무명전 완결")
 }
 await p.reload()
 await p.click("#enter")
 assert.deepEqual(await p.evaluate(()=>[state.stage,state.difficulty,state.routes[1]]),[1,2,651])
 assert.deepEqual(errors,[])
}finally{await browser.close()}
