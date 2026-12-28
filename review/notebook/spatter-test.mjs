import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import {writeFile} from "node:fs/promises"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage()
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.click("#enter")
 const img=await p.evaluate(()=>{
  const a=document.createElement("canvas");a.width=780;a.height=185
  const c=a.getContext("2d");c.fillStyle="#faf7eb";c.fillRect(0,0,a.width,a.height)
  c.fillStyle="#19489728";for(let y=4;y<a.height;y+=26)c.fillRect(0,y,780,1)
  state.master=true;state.rough=false;state.mode="solo";state.crowd=5;state.equippedWeapon="han"
  state.player=createFighter(true,100,200,100)
  const h={by:0,angle:-.17,x:100,y:100,kind:"hit",damage:24,other:0}
  clearWarFX();effects(h,true);effects({...h,kind:"clash"})
  if(sprays.length)throw Error("guard or clash")
  let last=0
  for(let i=0;i<3;i++){
   clearWarFX();state.time=1
   if(i===2)launch(state.player,160,0,560,getStats().weapon,1)
   effects({...h,kind:i?"back":"hit"},false,i===2)
   if(!sprays[0]||sprays[0].force<=last)throw Error("strength")
   last=sprays[0].force
   state.time+=.106
   c.save();c.translate(260*i+2,-45);c.scale(1.35,1.35)
   c.save();c.translate(100,100);c.scale(-1,1);person(c,0,0,"saber",0,0,undefined,"","bare","검병");c.restore()
   paintSpatter(c,false);c.restore()
   state.time+=2;paintSpatter(c,true);if(!sprays.length)throw Error("faded early");state.time+=1.6;paintSpatter(c,true)
   if(sprays.length)throw Error("cleanup")
  }
  return a.toDataURL()
 })
 await writeFile("test-red.png",Buffer.from(img.split(",")[1],"base64"))
}finally{await b.close()}
