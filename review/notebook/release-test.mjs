import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:360,height:780},hasTouch:true})
 p.setDefaultTimeout(5000)
 const errors=[];p.on("pageerror",e=>errors.push(e.message))
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.tap("#enter")
 await p.evaluate(()=>{state.unlocked=257;save()})
 await p.reload();await p.tap("#enter")
 const hp=[]
 for(const i of [0,1,2,3]){
   await p.tap("[data-route=\""+i+"\"]")
   const [n,h]=await p.evaluate(()=>[state.unlocked,page(20).hp])
   assert.equal(n,i===0?257:1)
   hp.push(h)
 }
 assert(hp.every((v,i)=>!i||v>hp[i-1]))
 await p.tap('[data-route="1"]')
 await p.waitForTimeout(750)
 await p.screenshot({path:"test-route.png"})
 await p.tap("#store")
 for(const [tab,sel] of [["skins","[data-item=axis]"],["horses","[data-mount='15']"],["trails","[data-item=tide]"]]){
   await p.tap(".shop-tab[data-tab="+tab+"]")
   await p.locator(sel).first().tap()
   assert.match(await p.innerText("dialog[open]"),/구매하기/)
   await p.locator("dialog[open] button").last().tap()
 }
 const res=await p.evaluate(()=>{
  const check=(v,msg)=>{if(!v)throw Error(msg)}
  menu('solo')
  let comparisons=0
  for(const w of WEAPONS){
    const results=[]
    for(let i=0;i<3;i++){
      state.master=i===2;state.rough=i===0;state.equippedWeapon=w.id
      const st=getStats(),u=createFighter(true,46,240,820)
      launch(u,130,0,560,st.weapon,.7)
      const values=[st.weapon.reach,st.weapon.recovery,st.weapon.travel,st.atk,st.def]
      for(let frame=0;frame<60;frame++){
        updateFighter(u,1/120)
        values.push(u.x,u.vx,inSwing(u,st.weapon))
        for(const dy of [0,21,50])for(const dx of [22,46,79,110]){
          const f=createFighter(false,u.x+dx,240+dy,500)
          values.push(bladeContact(u,f,st.weapon));comparisons++
        }
      }
      results.push(JSON.stringify(values))
    }
    check(new Set(results).size===1,w.id)
  }
  for(const n of [475,477,480,482,485,487,490]){
    state.stage=n;preview();check(rush.foes.some(f=>f.officer?.name===(n===490?'올돌골':'맹획')),'leader '+n)
  }
  state.stage=487;preview()
  Object.assign(state.player,{x:81,y:388,dashTime:.2})
  tickPlan(.1,rush.foes);check(plan.phase===2,'fire cart')
  state.stage=486;preview()
  for(const x of [72,308]){Object.assign(state.player,{x,y:216,dashTime:.2});tickPlan(.1,rush.foes)}
  check(plan.phase===2,'wind')
  state.stage=489;preview()
  Object.assign(state.player,{x:64,y:326,dashTime:.2})
  tickPlan(.1,rush.foes);check(plan.phase===1,'fire')
  const h=state.player
  for(const k of ["fire","wire","spike","oil","stone","log","arrows","cross","barrel"]){
    resetPressure(0,false,40);pressure.pool=[k];pressure.next=0
    Object.assign(h,{x:190,y:280,hp:1000,maxHp:1000,power:0,dashTime:0,vx:100,hitFlash:0})
    resetSiege(0)
    for(let i=0;i<500;i++)tickPressure(1/120,40,false,[])
    check(k==="oil"?h.vx<90:["arrows","cross"].includes(k)?siege.arrows.length>=2:h.hp<1000,k)
  }
  arenaResult("승리!");arenaResult("패배");arenaResult("무승부")
  check(state.arena.rating===1004&&state.arena.best===1,'arena')
  return {weapons:WEAPONS.length,comparisons,orders:plans.size}
 })
 console.log(res,hp);assert.deepEqual(errors,[])
}finally{await b.close()}
