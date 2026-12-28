import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {bladeContact,createFighter,launch,step} from './src/engine.ts'
import {WEAPONS} from './src/registry.ts'
const w=WEAPONS.find(w=>w.id==='han'), spear=WEAPONS.find(w=>w.id==='leaf')
const a=createFighter(true,170,240,500), b=createFighter(false,170,280,500)
launch(a,160,0)
assert(bladeContact(a,b,w)&&!bladeContact(a,b,spear))
const hit=()=>step([a,b],[w,w],.001,undefined,true)
assert(hit()?.damage)
const hp=b.hp
assert(!hit()&&hp===b.hp)
Object.assign(b,{x:a.x+38,y:a.y,vx:0,vy:0})
launch(a,160,0)
assert(a.clashCd>0&&hit()?.damage)
Object.assign(a,{beforeX:50,x:270,y:210,beforeY:210,shot:10,vx:540,vy:0})
Object.assign(b,{beforeX:150,x:150,beforeY:210,y:210})
assert(bladeContact(a,b,w))
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 p.setDefaultTimeout(4000)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(process.argv[2]||pathToFileURL('notebook_game.html').href)
 await p.tap('#enter')
 await p.tap('#resetBtn');await p.tap('#books')
 await p.selectOption('#strategies',{index:6})
 await p.tap('#practice')
 await p.tap('#deviceOK')
 const summary=await p.evaluate(()=>{
  const check=(ok,msg)=>{if(!ok)throw Error(msg)}
  check(plan.spec.key==='chain','practice')
  for(const [n,spec] of plans){
   state.stage=n;preview()
   check(plan.spec===spec&&state.crowd===(spec.key==='chain'?6:8),spec.key)
   const f=rush.foes,p=state.player
   if(spec.key==='doors'){
    p.x=276;p.y=371;tickPlan(.05,f);p.x=76;p.y=275;tickPlan(.05,f)
    check(plan.phase===2&&f[0].hp<f[0].maxHp,'doors')
   }
   if(spec.key==='chain'){
    p.shot++;linkedHit(f[0],10,f);linkedHit(f[0],10,f)
    check(f[1].hp===f[1].maxHp-5,'chain')
   }
   for(let i=0;i<100;i++){tickPlan(.08,f);if(i%30===0)render()}
  }
  state.stage=1;state.mode='rush'
  const forms=new Set(),teams=new Set()
  for(let i=0;i<48;i++){
   preview();forms.add(rush.formation);teams.add(rush.foes.map(f=>f.unit.name).join())
   check(rush.foes.length===5&&rush.foes.every(f=>f.maxHp===28),'difficulty')
  }
  const pos={x:190,y:270},body={beforeX:60,x:300,beforeY:316,y:316,r:16}
  check(touchesPouch(body,pos)&&!touchesPouch({...body,y:340,beforeY:340},pos),'pickup')
  const seen=new Set(Array.from({length:39},(_,i)=>warPlan(3+i*5)))
  const counts=[0,0,0,0,0]
  for(let i=0;i<100;i++)counts[rankOf((i+.5)/100)]++
  const deals=new Set()
  let previous=''
  for(let i=0;i<36;i++){
    if(i===18)for(const [key] of orderBook)picks[key]=3
    offer(i<18?5:500)
    const cards=[...document.querySelectorAll('[data-order]')].map(b=>b.dataset.order)
    const key=cards.sort().join()
    check(cards.length===3&&new Set(cards).size===3&&key!==previous,'draft')
    deals.add(key);previous=key;draft.close()
  }
  state.xp=500;state.unlocked=10;save()
  return [plans.size,forms.size,teams.size,seen.size,counts,deals.size]
 })
 console.log(summary)
 assert(summary[0]===39&&summary[1]>=4&&summary[2]>10&&summary[3]===39&&summary[5]>10)
 assert.deepEqual(summary[4],[50,28,15,6,1])
 await p.reload();await p.tap('#enter');await p.tap('#gear')
 await p.tap('[data-fold=growth]')
 await p.getByRole('button',{name:'무력 올리기'}).tap()
 await p.tap('#commitStats')
 await p.evaluate(()=>state.coins=1000)
 await p.tap('[data-slot=투구]')
 await p.tap('[data-item=helm-1]');await p.click('#confirmBuy');await p.click('#wearNow')
 await p.reload()
 assert.deepEqual(await p.evaluate(()=>[state.points.might,state.kit.helm]),[1,'1'])
 assert.deepEqual(errors,[])
 console.log('sweep, pickup, tactics, draft, stats and slots OK')
}catch(e){console.error(e.message.slice(0,450));process.exitCode=1}finally{await browser.close()}
