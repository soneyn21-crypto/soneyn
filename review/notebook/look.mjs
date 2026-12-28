import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
const p=await b.newPage({viewport:{width:390,height:844}})
p.on('pageerror',console.error)
await p.goto(pathToFileURL('notebook_game.html').href)
for(const [i,selector] of ['','#store','[data-mode=boss]','#overlayBtn','#resetBtn','#leave','#store','[data-tab=armor]'].entries()){
 if(selector)await p.click(selector)
 await p.waitForTimeout(230)
 await p.screenshot({path:'view'+i+'.png'})
}
await b.close()
