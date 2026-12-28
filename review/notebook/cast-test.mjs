import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import {writeFileSync} from "node:fs"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage()
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.click("#enter");await p.click("#store")
 const data=await p.evaluate(async()=>{
 await Promise.all([...sheets,costumes,...kitImages].map(v=>v.decode()))
 const pad=document.createElement("canvas");pad.width=1080;pad.height=900
 const ctx=pad.getContext("2d")
 ctx.fillStyle="#faf7eb";ctx.fillRect(0,0,1080,900)
 for(const [j,mode] of ["rough","detail","master"].entries()){
   applyStyle(mode);state.activeTab="skins";renderShop()
   for(const [i,id] of ["changshan","doodle","marker","crown","ninja","boxer","ronin","fox","knightBlue"].entries()){
     const x=i%5*216,y=j*300+Math.floor(i/5)*150
     ctx.drawImage(document.querySelector('[data-item="'+id+'"] canvas'),x,y,196,150)
   }
   const k=document.createElement("canvas");k.width=600;k.height=468
   drawItem(k.getContext("2d"),"han");ctx.drawImage(k,864,j*300+150,196,150)
 }
 return pad.toDataURL().split(",")[1]
 })
 writeFileSync("test-cast.png",Buffer.from(data,"base64"))
}finally{await b.close()}
