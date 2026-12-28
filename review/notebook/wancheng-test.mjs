import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:360,height:760},isMobile:true,hasTouch:true})
 const errors=[]
 p.on("pageerror",e=>errors.push(e.message))
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.tap("#enter")
 console.log(await p.evaluate(async()=>{
  await Promise.all([...frontArt,...sheets].map(img=>img.decode()))
  state.mode="solo";state.master=true;state.rough=false
  state.stage=battles.findIndex(e=>e.entry.number===16&&e.number===9)+1
  state.unlocked=state.stage;menu("solo");start()
  const play=n=>{
   if(device.open)document.getElementById("deviceOK").click()
   for(let i=0;i<n;i++)update(1/60)
  }
  breathe=0;Object.assign(state.player,{x:190,y:305})
  rush.foes.length=0;play(120)
  if(camp.ride<.6||!barricades.length)throw Error(JSON.stringify({camp,task,barricades}))
  play(340)
  if(camp.part!==10)throw Error(JSON.stringify({camp,task,stage:state.stage,paused:state.paused}))
  if(state.crowd)for(const f of rush.foes)f.hp=0
  else state.enemy.hp=0
  play(285)
  if(!camp.ending)throw Error(JSON.stringify({camp,task,stage:state.stage,foes:rush.foes.length}))
  render();state.paused=true
  return {part:camp.part,age:camp.age}
 }))
 await p.waitForTimeout(120)
 await p.evaluate(()=>render())
 await p.screenshot({path:"test-memorial.png"})
 assert.deepEqual(await p.evaluate(()=>{
   state.paused=false;update(lastFrame+.05)
   const won=document.getElementById("overlayTitle").textContent
   state.stage=1;preview()
   return [won,camp.part,barricades.length]
 }),["완성 · 마지막 문",0,0])
 assert.deepEqual(errors,[])
}finally{await b.close()}
