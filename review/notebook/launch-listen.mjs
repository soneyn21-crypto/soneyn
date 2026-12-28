import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import fs from "node:fs"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true})
const errors=[]
p.on('pageerror',e=>errors.push(e.message))
await p.goto(pathToFileURL("notebook_game.html").href)
await p.tap("#enter")
await p.waitForTimeout(650)
const log=await p.evaluate(async()=>{
 const log=[]
 for(const n of [-1,-2,1,229,247,271,5,0]){
 document.body.classList.toggle("shopping",n===-2)
 state.paused=n<0;state.mode=n===0?"rush":"solo";state.stage=Math.max(n,1)
 soundtrack()
 await new Promise(r=>setTimeout(r,430))
 log.push([n,typeof active==="undefined"?"none":active?.id,typeof ac==="undefined"?"none":ac?.state])
 }
 state.music=0;soundtrack()
 log.push(["mute",!active])
 return log
})
console.log(log,errors)
fs.writeFileSync("./codex_out/gongchaek_launch/music/in-game.json",JSON.stringify({log,errors}))
}finally{await b.close()}
