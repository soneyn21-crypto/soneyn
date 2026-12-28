import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 for(const width of [320,390]){
  const p=await b.newPage({viewport:{width,height:width===320?640:844},isMobile:true,hasTouch:true})
  p.setDefaultTimeout(6000)
  await p.goto(process.argv[2]||pathToFileURL('notebook_game.html').href)
  await p.tap("#enter")
  assert.equal(await p.evaluate(()=>state.difficulty),0)
  await p.evaluate(()=>{localStorage.setItem('notebook.duel.v1',JSON.stringify({difficulty:0,unlocked:714,coins:413,xp:11230,ownedWeapons:['han','moon']}))})
  await p.reload();await p.tap("#enter")
  assert.deepEqual(await p.evaluate(()=>[state.difficulty,state.stage,state.routes[0],state.coins,state.xp,state.ownedWeapons.has('moon')]),[1,1,651,413,11230,true])
  await p.evaluate(()=>{state.unlocked=568;save();lobby()})
  await p.waitForTimeout(370)
  await p.screenshot({path:'test-continue-'+width+'.png'})
  const off=await p.evaluate(()=>{
   const a=document.querySelector('#continue'),r=document.createRange()
   r.selectNodeContents(a)
   const x=a.getBoundingClientRect(),y=r.getBoundingClientRect()
   return [Math.abs(y.top+y.height/2-x.top-x.height/2),a.scrollWidth-a.clientWidth]
  })
  console.log(width,off)
  assert(off[0]<4&&off[1]<=1)
  await p.tap("#openBenefits");await p.tap("#benefits h3");assert(!await p.isVisible("#benefits"))
  await p.tap("#openBenefits");await p.touchscreen.tap(4,14);assert(!await p.isVisible("#benefits"))
  await p.close()
 }
}finally{await b.close()}
