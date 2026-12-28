import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await browser.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto(process.argv[2]||pathToFileURL('notebook_game.html').href)
 p.setDefaultTimeout(6000)
 await p.evaluate(()=>{Object.assign(state,{xp:9900,resets:2,points:{skill:100,speed:98}});save()})
 await p.reload()
 assert.deepEqual(await p.evaluate(()=>[state.points.skill,state.points.speed,state.resets,free(100)]),[50,60,2,88])
 await p.tap('#saveWarning');await p.tap('#enter');await p.tap('#gear');await p.tap('[data-fold=growth]')
 const base=await p.evaluate(()=>getStats().weapon.reach)
 await p.evaluate(()=>{for(let i=0;i<30;i++)document.querySelector('[aria-label="사거리 올리기"]').click()})
 assert(await p.isDisabled('[aria-label="사거리 올리기"]'))
 await p.tap('#commitStats')
 await p.reload()
 assert.deepEqual(await p.evaluate(()=>[getStats().weapon.reach,free(100),state.points.range]),[base+7.8,58,30])
 await p.tap('#enter')
 const result=await p.evaluate(()=>{
  state.mode='solo'
  const sword=getStats().weapon
  const attacker=createFighter(true,100,200,100)
  const target=createFighter(false,100+12+sword.reach-6+16*.8,200,100)
  launch(attacker,150,0,560,sword)
  if(!bladeContact(attacker,target,sword)||bladeContact(attacker,target,{...sword,reach:sword.reach-7.8}))throw Error('range hitbox')
  state.stage=342;menu('solo');start();device.close()
  const archers=rush.foes.filter(f=>f.unit.name==="궁병")
  if(siege.wall||!archers.length)throw Error("field")
  const bow=archers[0]
  for(const f of rush.foes)f.aiCd=3
  bow.aiCd=.01;bow.hitFlash=bow.clashCd=0
  rushStep(.016)
  const arrow=siege.arrows[0]
  if(!arrow||Math.hypot(arrow.vx,arrow.vy)<430)throw Error("bow")
  bow.aiCd=.01;bow.hitFlash=.15
  rushStep(.016)
  if(siege.arrows.length!==1)throw Error("interrupted shot")
  for(const mode of [0,1,2]){state.rough=mode===0;state.master=mode===2;render()}
  state.stage=22;resetSiege(22)
  if(!siege.wall)throw Error("wall")
  resetSiege(514)
  const ram=siege.objects[0],u=state.player,w=getStats().weapon
  Object.assign(u,{x:ram.x-35,y:ram.y,vx:400,vy:0,shot:11,dashTime:.39,power:1,hp:110})
  siege.objects[1].reload=0
  tickSiege(.016,u,w)
  tickSiege(.016,u,w)
  if(ram.hp!==ram.maxHp-1||!ram.flash||siege.stones[0].time>=1)throw Error('impact')
  state.mode='battle'
  if(getStats().weapon.reach!==Math.round(w.reach-7.8))throw Error('arena range')
  return [archers.length,ram.hp,siege.stones[0].time]
 })
 assert.deepEqual(errors,[])
 console.log("caps, refund, range, arena, archer, siege OK",result)
}finally{await browser.close()}
