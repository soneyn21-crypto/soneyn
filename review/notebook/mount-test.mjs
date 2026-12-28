import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import {writeFileSync} from "node:fs"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
const p=await b.newPage()
await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
await p.click("#enter");await p.waitForTimeout(650)
const data=await p.evaluate(()=>{
 Object.assign(state,{mount:true,unlocked:500,mode:"solo",cape:true,wings:true})
 const grid=document.createElement('canvas');grid.width=1100;grid.height=840
 const c=grid.getContext("2d");c.fillStyle="#faf7eb";c.fillRect(0,0,1100,840)
 for(let j=0;j<30;j++){
   const dash=j%2
   state.horse=j%17;state.ownedHorses.add(String(state.horse));state.showSkin=j<24
   const look=[2,2,19,18,20,16,12,13,14,15,17,22,23,24,25,26,27,28,1,0,10,6,7,21][j]??21
   c.save();c.translate(j%5*220+86,Math.floor(j/5)*140+79);c.scale(1.94,1.94)
   const m={lean:.57,angle:-.66,length:1,width:.85,coil:0,stride:1,sign:1,trail:0,echo:0,critical:false}
   if(dash)c.rotate(m.lean)
   person(c,look,3,["silver","skyji","moon","ironji","han"][j%5],.12,.2,dash?m:undefined,["lu","rune","gate"][j%3],j%5===4?"wood":"bare","",undefined,false,0,4+j%15)
   c.restore()
 }
 const probe=document.createElement("canvas");probe.width=probe.height=256
 const pen=probe.getContext("2d")
 let count=0
 for(const [i,skin] of SKINS.entries())for(let h=0;h<17;h++)for(const show of [true,false]){
   state.showSkin=show;state.horse=h;state.rough=(i+h)%3===1;state.master=(i+h)%3===2
   const m={lean:.54,angle:-.64,length:1,width:.85,coil:0,stride:1,sign:1,trail:0,echo:0,critical:false}
   pen.setTransform(1,0,0,1,128,128)
   if(h%2)pen.rotate(m.lean)
   const a=ARMORS[count%ARMORS.length],w=WEAPONS[count%WEAPONS.length]
   person(pen,skin.look,a.tier,w.id,.12,.2,h%2?m:undefined,a.id,SHIELDS[count%SHIELDS.length].id,"",undefined,false,0,1+count%19)
   if(Math.abs(pen.getTransform().e-128)>.01)throw Error("transform leak")
   count++
 }
 if(count!==1054)throw Error("mount coverage "+count)
 return grid.toDataURL()
})
writeFileSync("test-mounted.png",Buffer.from(data.split(",")[1],"base64"))
}finally{await b.close()}
