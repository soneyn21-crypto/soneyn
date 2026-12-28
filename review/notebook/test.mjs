import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {step,createFighter,launch,outcome,updateFighter,terrain,holes} from './src/engine.ts'
import {WEAPONS,PAID_SKINS} from './src/registry.ts'

assert(PAID_SKINS.every(s=>s.isPaidSkin&&s.statTier===0))
const stats=[WEAPONS[0],WEAPONS[0]]
const pair=()=>[createFighter(true,170,240,100),createFighter(false,205,240,100)]
function impulse(kind,blockPct){
 const [a,b]=pair()
 launch(a,120,0)
 b.aimX=kind==='hit'?-1:1
 if(kind==='clash')launch(b,-120,0)
 const h=step([a,b],[stats[0],{...stats[1],blockPct}],1/60)
 assert.equal(h.kind,kind)
 return b.vx
}
for(const kind of ['hit','back','clash']){
 assert(Math.abs(impulse(kind,55)/impulse(kind,0)-(kind==='back'?1:.45))<1e-6)
}
for(const kind of ['hit','back','clash']){
 const [a,b]=pair()
 launch(a,120,0)
 b.aimX=kind==='hit'?-1:1
 if(kind==='clash')launch(b,-120,0)
 const h=step([a,b],stats,1/60)
 assert.equal(h.kind,kind)
 assert.equal(h.damage,kind==='back'?28:17)
 if(kind==='clash'){
  assert.equal(a.hp,b.hp)
  for(let i=0;i<8;i++)step([a,b],stats,1/60)
  assert(a.x<170&&b.x>205)
 }
}
const impacts=[32,80,120,160,220].map(length=>{
 const [a,b]=pair()
 launch(a,length,0);launch(b,-90,0)
 const hit=step([a,b],stats,0)
 assert.equal(hit.kind,"clash")
 return [100-b.hp,b.vx,a.vx]
})
for(let i=1;i<=3;i++)assert(impacts[i].every((n,k)=>n>impacts[i-1][k]))
assert.deepEqual(impacts[3],impacts[4])
console.log("pull",impacts)
const [a,b]=pair()
launch(b,-120,0)
step([a,b],stats,1/60)
assert(a.hp<100&&b.hp===100)
assert.equal(holes.length,0)
Object.assign(a,{x:43,y:174,vx:-400,vy:0})
updateFighter(a,1/60)
assert(a.vx>0)
Object.assign(a,{x:99,y:290})
assert.equal(outcome([a,b]),'')
holes.push({x:85,y:207,r:16})
const hp=a.hp
Object.assign(a,{x:85,y:207,vx:-180,vy:0})
assert.equal(outcome([a,b]),'')
updateFighter(a,1/60)
assert.equal(a.hp,hp)
assert(a.vx<0)
Object.assign(a,{x:12,y:290})
assert.equal(outcome([a,b]),'loss')
Object.assign(b,{x:190,y:14})
assert.equal(outcome([a,b]),'draw')
for(const isPlayer of [true,false]){
 const f=createFighter(isPlayer,100,200,100)
 terrain.push({kind:"ink",sign:1,x:100,y:200})
 launch(f,80,0)
 updateFighter(f,.04)
 assert(f.vx<235&&f.hp===100)
 terrain[0].kind="fold"
 Object.assign(f,{x:100,y:191,vx:0,vy:400})
 updateFighter(f,1/60)
 assert(f.vx>300&&f.vy<50&&f.hp===100)
 terrain.length=0
}
const byId=id=>WEAPONS.find(w=>w.id===id)
const distances=['hammer','cutter','leaf'].map(id=>{
 const f=createFighter(true,100,420,100)
 launch(f,0,-160,560,byId(id))
 const speed=-f.vy
 for(let i=0;i<300;i++)updateFighter(f,1/120)
 return [speed,420-f.y]
})
console.log("speed, travel",distances)
for(const i of [1,2])assert(distances[i].every((v,k)=>v>distances[i-1][k]))
for(const id of ["hook","hammer","twins"]){
 const [a,b]=pair()
 launch(a,120,0)
 step([a,b],[byId(id),WEAPONS[0]],0)
 assert.equal(a.clashCd,byId(id).recovery)
 assert.equal(b.vx<0,id==="hook")
}
console.log('combat OK')
const host=spawn(process.execPath,['server.mjs'],{env:{...process.env,PORT:'0'}})
try{
 const url=(await once(host.stdout,'data'))[0].toString().trim()
 const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
 try{
  const errors=[]
  async function page(){
   const p=await browser.newPage({viewport:{width:390,height:844}})
   p.setDefaultTimeout(4800)
   p.on('pageerror',e=>errors.push(e.message))
   await p.goto(url)
   await p.click("#enter")
   return p
  }
  const p=await page()
  await p.click('#store')
  await p.locator('.item-card').nth(1).click();await p.click('#closeOrder')
  assert.equal(await p.evaluate(()=>state.equippedWeapon),'han')
  await p.click('[data-mode=solo]')
  await p.click('#overlayBtn')
  await p.evaluate(()=>{Object.assign(state.enemy,{x:gates.top,y:10});update(.001);for(let i=0;i<84;i++)update(1/60)})
  assert.deepEqual(await p.evaluate(()=>[state.coins,state.unlocked]),[18,2])
  assert(await p.evaluate(()=>!state.paused&&state.stage===2))
  await p.evaluate(()=>update(3))
  assert.equal(await p.evaluate(()=>state.holes.length),0)
  assert.equal(await p.evaluate(()=>rush.foes.length),3)
  await p.evaluate(()=>{Object.assign(state.player,{x:10,y:gates.left});update(.001);for(let i=0;i<46;i++)update(1/60)})
  assert.equal(await p.innerText('#overlayTitle'),'패배')
  await p.click('#store')
  await p.evaluate(()=>state.coins=800)
  for(const tab of ['weapons','armor','skins']){
   await p.click('[data-tab='+tab+']')
   const cards=p.locator('.item-card')
   const target=p.locator('[data-item='+({weapons:'saber',armor:'paper',skins:'marker'})[tab]+']')
   const before=await p.evaluate(()=>state.coins)
   await target.click();await p.click('#confirmBuy');await p.click('#wearNow')
   const after=await p.evaluate(()=>state.coins)
   assert(after<before)
   await cards.first().click();if(await p.isVisible('#closeOrder'))await p.click('#closeOrder')
   await target.click()
   assert.equal(await p.evaluate(()=>state.coins),after)
  }
  await p.reload()
  await p.click("#enter")
  assert.deepEqual(await p.evaluate(()=>[state.stage,state.equippedWeapon,state.equippedArmor,state.equippedSkin]),[2,'saber','paper','marker'])
  assert.equal(await p.locator('nav button').count(),5)
  await p.evaluate(()=>{state.stage=state.unlocked=5;menu("solo")})
  await p.click('#overlayBtn')
  await p.evaluate(()=>{state.enemy.hp=40;state.enemy.aiCd=.001;update(.01)})
  assert(await p.evaluate(()=>state.enemy.aiCd<.75&&duelAI.phase===2))
  await p.evaluate(()=>{state.enemy.hp=0;update(.01);if(!rush.foes.length||state.paused)throw Error("guards missing");for(const f of rush.foes)f.hp=0;for(let i=0;i<105;i++)update(1/60)})
  assert.equal(await p.innerText('#overlayTitle'),'적장 격파!')
  console.log('shop, save, stages, boss OK')
  const q=await page()
  for(const x of [p,q]){
    await x.click('[data-mode=battle]')
    await x.click('#overlayBtn')
  }
  await Promise.all([p,q].map(x=>x.waitForFunction(()=>!state.paused)))
  const target=await p.evaluate(()=>gates.bottom)
  assert.equal(await q.evaluate(()=>gates.top),target)
  await p.mouse.move(190,410)
  await p.mouse.down()
  await p.mouse.move(190+(190-target)*.86,280)
  await p.mouse.up()
  await Promise.all([p,q].map(x=>x.waitForFunction(()=>state.paused)))
  assert.deepEqual(await Promise.all([p,q].map(x=>x.innerText('#overlayTitle'))),['패배','승리!'])
  console.log('two player OK')
  await p.click('[data-mode=solo]')
  await p.click('#overlayBtn')
  await p.evaluate(()=>{
   for(let i=0;i<900;i++){
    if(state.paused)document.getElementById('overlayBtn').click()
    if(i%68===0)launch(state.player,0,132)
    update(1/60)
   }
  })
  assert.deepEqual(errors,[])
  console.log('15s simulation OK')
 }finally{await browser.close()}
}finally{host.kill()}

