import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import {writeFileSync} from 'node:fs'
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage()
 await p.goto(pathToFileURL("notebook_game.html").href)
 const data=await p.evaluate(async()=>{
   state.master=true;state.rough=false
   const pad=document.createElement("canvas");pad.width=pad.height=768
   const c=pad.getContext("2d")
   c.fillStyle="#faf7eb";c.fillRect(0,0,768,768)
   c.fillStyle="#19489729";for(let i=20;i<768;i+=86)c.fillRect(0,i,768,3)
   c.fillStyle="#bb233460";c.fillRect(96,0,3,768)
   await heroSheets[0].decode();drawLook(c,2,303,702,1220)
   return pad.toDataURL().split(",")[1]
 })
 writeFileSync('warrior-icon.png',Buffer.from(data,'base64'))
}finally{await b.close()}
