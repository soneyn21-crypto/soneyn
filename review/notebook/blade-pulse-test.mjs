import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import {writeFileSync} from "node:fs"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:360,height:780},hasTouch:true})
 await p.goto(process.argv[2]||pathToFileURL('notebook_game.html').href)
 await p.tap('#enter')
 await p.evaluate(()=>{state.stage=568;menu('solo');start();device.close();state.master=true;state.rough=false})
 await p.waitForFunction(()=>fieldReady()&&steelSheets.every(s=>s.naturalWidth))
 const data=await p.evaluate(()=>{
  resetFX()
  const out=document.createElement("canvas")
  out.width=900;out.height=720
  const c=out.getContext("2d"),f=state.player
  for(const [i,id] of ["han","moon","leaf","twins"].entries()){
   state.equippedWeapon=id
   const w=getStats().weapon
   launch(f,150,0,500,w)
   Object.assign(f,{x:170,y:350,charge:1,facing:1,shot:1,power:1,vx:500,vy:0})
   const d=[]
   for(const [j,t] of [0,[.094,.134,.34,.064][i],[.206,.246,.42,.26][i]].entries()){
     f.dashTime=.42-t
     const k=bladePulse(f,id,Math.sin(Math.PI*thrustBeat(f).phase**.64))
     d.push(k.length)
     ctx.save();ctx.setTransform(2,0,0,2,0,0);ctx.fillStyle="#faf7eb";ctx.fillRect(0,0,380,580)
     drawFighter(f,true);ctx.restore()
     c.drawImage(document.querySelector("#gameCanvas"),130,520,500,300,j*300,i*180,300,180)
   }
   if(d[1]<1.45*d[0]||d[1]<1.45*d[2])throw Error(id+" "+d)
  }
  return out.toDataURL()
 })
 writeFileSync("test-pulse.png",Buffer.from(data.split(',')[1],"base64"))
}finally{await b.close()}
