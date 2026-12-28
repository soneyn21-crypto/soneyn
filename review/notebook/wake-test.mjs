import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import {writeFileSync} from "node:fs"
import assert from "node:assert/strict"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
const p=await b.newPage()
await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
await p.click("#enter")
await p.waitForTimeout(500)
const data=await p.evaluate(()=>{
 const grid=document.createElement("canvas");grid.width=1020;grid.height=510
 const c=grid.getContext("2d");c.fillStyle="#faf7eb";c.fillRect(0,0,1020,510)
 c.fillStyle="#19489722";for(let y=0;y<510;y+=28)c.fillRect(0,y,1020,1)
 const pose={angle:-.47,length:1,width:.86,coil:0,stride:1,sign:1,trail:0,echo:0,critical:false}
 const paint=c=>{c.save();c.rotate(.53);person(c,2,0,"han",0,0,pose);c.restore()}
 const ids=["shadow","storm","scarlet","tide","plain","sumi"]
 for(const [i,id] of ids.entries()){
   c.save();c.translate(248+340*(i%3),128+255*Math.floor(i/3));c.scale(1.42,1.42)
   dashTrail(c,id,.4,0,1,paint,.43);paint(c);c.restore()
 }
 return grid.toDataURL()
})
assert(data.length>20000)
writeFileSync("test-trails-sheet.png",Buffer.from(data.split(",")[1],"base64"))
}finally{await b.close()}
