import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import {writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {Orbit,spinning,beginSpin,tickSpin,spinStyle} from './src/spin.ts'
import {createFighter,resolveContact,launch} from './src/engine.ts'
import {bookWeapons} from './src/registry.ts'
const o=new Orbit()
function trace(width,angles,radius=60){
  o.begin(0,0,width)
  angles.forEach((v,i)=>{
    const a=v*Math.PI/180,r=radius*width/380*(1+.12*Math.sin(i*.79))
    o.move(Math.cos(a)*r,Math.sin(a)*r)
  })
  return o.ready
}
const angles=(n,start=0,steps=36)=>Array.from({length:steps+1},(_,i)=>start+i*n/steps)
for(const w of [320,360,390,430]){
 for(const sign of [-1,1]){
  assert.equal(trace(w,angles(sign*360)),sign)
  o.move(3,1);assert(o.cancelled&&!o.ready);o.move(98,0);assert(!o.cancelled&&!o.ready)
  assert.equal(trace(w,angles(sign*360),18),0)
  assert.equal(trace(w,angles(sign*310)),0)
  assert.equal(trace(w,[...angles(sign*210),...angles(-sign*210,sign*210)]),0)
  assert.equal(trace(w,[...angles(sign*345),...angles(-sign*65,sign*345)]),0)
 }
 for(let k=0;k<250;k++){
   o.begin(0,0,w)
   for(let j=0;j<64;j++){
     const a=k+.33*Math.sin(j*.26+k)+j*.045
     const r=j*2.5
     o.move(Math.cos(a)*r+Math.cos(k*j)*3,Math.sin(a)*r+Math.sin(j*k)*3)
     assert.equal(o.ready,0)
   }
 }
}
for(const w of bookWeapons)for(const dir of [-1,1])for(const dt of [.016,.053]){
 const p=createFighter(true,190,290,1000)
 const victims=angles(360,0,16).map(a=>createFighter(false,190+38*Math.cos(a*Math.PI/180),290+38*Math.sin(a*Math.PI/180),500))
 victims.push(createFighter(false,300,290,500))
 beginSpin(p,w,dir,.12)
 const hits=victims.map(()=>0)
 for(let i=0;i<60;i++){
   tickSpin(p,dt)
   victims.forEach((f,j)=>{
     const h=resolveContact([p,f],[w,w],true)
     if(h){assert.equal(h.by,0);hits[j]++}
   })
 }
 assert.equal(hits.pop(),0)
 assert(hits.every(x=>x===1),w.id+hits)
 assert.equal(spinning(p),undefined)
 assert.equal(p.vx,0);assert.equal(p.vy,0)
 beginSpin(p,w,dir,0);launch(p,100,0,560,w);assert.equal(spinning(p),undefined)
}
console.log("orbit and contacts OK",bookWeapons.length,new Set(bookWeapons.map(w=>spinStyle(w).style)))
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:844}})
 const errors=[];p.on("pageerror",e=>errors.push(e.message))
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.tap("#enter");await p.waitForTimeout(500)
 await p.evaluate(()=>{state.mode="rush";start();document.querySelectorAll('dialog[open]').forEach(d=>d.close());state.paused=false})
 await p.waitForTimeout(200)
 const rect=await p.locator('#gameCanvas').boundingBox()
 const x=rect.x+rect.width*.5,y=rect.y+rect.height*.55
 const client=await p.context().newCDPSession(p)
 const touch=(type,a=0,r=0)=>client.send("Input.dispatchTouchEvent",{type,touchPoints:type==="touchEnd"?[]:[{x:x+r*Math.cos(a),y:y+r*Math.sin(a)}]})
 await touch("touchStart")
 for(const deg of angles(360,0,24))await touch("touchMove",deg*Math.PI/180,59)
 assert.equal(await p.evaluate(()=>orbit.ready),1)
 await p.screenshot({path:"test-spin-ready.png"})
 await touch("touchEnd")
 assert(await p.evaluate(()=>!!spinning(state.player)&&!state.player.dashTime))
 await touch("touchStart");await touch("touchMove",.12,85);await touch("touchEnd")
 assert(await p.evaluate(()=>!spinning(state.player)&&state.player.dashTime>0))
 const check=await p.evaluate(()=>{
   const f=state.player
   Object.assign(f,{x:190,y:285,hp:5000,hitFlash:2})
   state.hitstop=0
   rush.foes.slice(0,4).forEach((enemy,i)=>{
     const a=Math.PI*.5*i
     Object.assign(enemy,{x:190+Math.cos(a)*36,y:285+Math.sin(a)*36,vx:0,vy:0,aiCd:3,hp:500})
   })
   beginSpin(f,getStats().weapon,1,0)
   for(let i=0;i<45;i++)update(.016)
   return [f.x,f.y,...rush.foes.slice(0,4).map(enemy=>enemy.hp)]
 })
 console.log("in-game damage",check)
 assert(check.slice(2).every(v=>v<500&&v>0))
 const sheet=await p.evaluate(()=>{
  const grid=document.createElement("canvas");grid.width=960;grid.height=520
  const c=grid.getContext("2d");c.fillStyle="#faf7eb";c.fillRect(0,0,960,520)
  const f=state.player
  f.x=f.y=0;f.hp=100
  const ids=["moon","silver","twins","maul","han","fan","saber","whips"]
  ids.forEach((id,i)=>{
    const w=WEAPONS.find(x=>x.id===id)
    beginSpin(f,w,1,0)
    const spin=spinning(f)
    tickSpin(f,spin.duration*.62)
    const m=spinPose(motion(f,true,id),spin,f,false)
    c.save();c.translate(120+i%4*240,130+Math.floor(i/4)*260);c.scale(1.45,1.45)
    spinInk(c,f,spin);c.translate(m.x,m.y);c.scale(m.dir,1);c.rotate(m.lean)
    person(c,19,0,id,0,0,m);c.restore()
  })
  return grid.toDataURL()
 })
 writeFileSync("test-spin-sheet.png",Buffer.from(sheet.split(",")[1],"base64"))
 assert.deepEqual(errors,[])
 console.log("touch OK")
}finally{await b.close()}
