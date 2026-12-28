import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
 const errors=[]
 p.on("pageerror",e=>errors.push(e.message))
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 const shot=async name=>{await p.waitForTimeout(160);await p.screenshot({path:"view-"+name+".png"})}
 await shot("cover")
 await p.click('#cover [data-install]')
 if(await p.isVisible("#installHelp"))await p.click('#installHelp form button')
 await p.click("#enter")
 await shot("lobby")
 await p.click("#store")
 await p.click("[data-tab=armor]")
 await shot("armor")
 await p.click("[data-tab=trails]")
 await shot("trails")
 await p.click("#home")
 await p.click("#resetBtn")
 await p.locator("#sensitivity").fill("170")
 await p.click("#resume")
 await p.click("#continue")
 assert(await p.evaluate(()=>state.sensitivity===170))
 await p.evaluate(()=>{state.stage=9;start()})
 await shot("army")
 assert.deepEqual(errors,[])
}finally{await b.close()}
