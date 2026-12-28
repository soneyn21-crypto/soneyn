import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:380,height:790},reducedMotion:"reduce"})
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.click("#enter")
 const stats=await p.evaluate(async()=>{
  await Promise.all(sheets.map(a=>a.decode()))
  menu("rush");start();if(device.open)device.close()
  Object.assign(gates,{left:290,right:290,top:190,bottom:190,half:45})
  terrain.length=holes.length=0
  let old=0,changed=0,total=0
  function falls(f){
   for(let i=0;i<210;i++){updateFighter(f,1/100);if(checkRingOut(f))return true}
   return false
  }
  const w=WEAPONS.find(w=>w.id==="silver")
  for(const a of [0,Math.PI/2,Math.PI,-Math.PI/2])for(const d of [50,100,140,177])for(const side of [-30,0,30])for(const speed of [230,385,545,665]){
   const x=190+(168-d)*Math.cos(a)-side*Math.sin(a),y=290+(268-d)*Math.sin(a)+side*Math.cos(a)
   const f=createFighter(false,x,y,100),g=createFighter(false,x,y,100)
   launch(f,210*Math.cos(a),210*Math.sin(a),speed,w)
   planLunge(g,a,speed,w);commitLunge(g,a,speed,w)
   total++;if(falls(f))old++;if(falls(g))changed++
  }
  const p=createFighter(true,300,290,100),r=createFighter(false,224,290,100)
  r.shot=2
  planLunge(r,0,525,undefined,misread(r,p,true));p.y+=140
  commitLunge(r,0,525)
  const bait=falls(r)
  const pushed=createFighter(false,310,290,100);pushed.vx=311
  const knockback=falls(pushed)
  state.master=true;state.rough=false;state.horse=1;state.mount=true;state.ownedHorses.add("1");state.ownedParts.add("mount")
  state.crowd=12;state.mode="solo";state.stage=41;beginRush()
  const troops=rush.foes.slice()
  const startXY=troops.map(f=>[f.x,f.y])
  for(let i=0;i<40;i++)rushStep(1/120)
  const idle=troops.filter((f,j)=>Math.hypot(f.x-startXY[j][0],f.y-startXY[j][1])<1).length
  const attacks=[]
  for(let round=0;round<8;round++){
    state.stage=41;state.crowd=12;state.mode="rush";beginRush();rush.wave=6;spawn()
    const units=rush.foes.slice()
    state.player.power=0;state.player.hp=state.player.maxHp=5000
    for(let j=0;j<300;j++){
      state.player.x=190;state.player.y=416;state.player.vx=state.player.vy=0
      rushStep(1/120)
    }
    attacks.push([units.length,units.filter(f=>f.shot>0).length])
  }
  Object.assign(state.player,{x:185,y:406,vx:0,vy:0})
  rush.foes=troops.slice(0,4)
  rush.foes.forEach((f,i)=>Object.assign(f,{x:[190,86,175,277][i],y:[126,280,280,280][i],vx:0,vy:0,aiCd:8,officer:i===0?findOfficer("여포"):undefined,unit:units[[5,0,2,5][i]]}))
  state.enemy=rush.foes[0];state.texts=[];state.paused=true;render()
  return {total,old,changed,knockback,bait,idle,attacks}
 })
 console.log(stats)
 assert(stats.attacks.every(([count,shots])=>count===shots))
 assert(stats.old>90&&stats.changed<6&&stats.knockback&&stats.bait&&stats.idle<=1)
 await p.waitForTimeout(500);await p.evaluate(()=>render())
 await p.screenshot({path:"test-scale.png"})
}finally{await b.close()}
