import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
for(const width of [320,390]){
 const p=await b.newPage({viewport:{width,height:width===320?640:844},isMobile:true,hasTouch:true})
 p.setDefaultTimeout(5000)
 await p.goto(process.argv[2]||pathToFileURL('notebook_game.html').href)
 await p.tap("#enter");await p.tap("#gear")
 await p.evaluate(()=>{state.tickets=5;state.xp=9900;renderShop()})
 await p.waitForTimeout(550)
 await p.tap("[data-fold=smith]")
 await p.screenshot({path:"test-up"+width+".png"})
 await p.tap("#upgrade")
 assert.equal(await p.evaluate(()=>state.tickets),4)
 await p.tap("[data-fold=growth]")
 await p.getByText("10점",{exact:true}).tap()
 await p.tap("[aria-label='무력 올리기']")
 await p.screenshot({path:"test-grow"+width+".png"})
 await p.tap("#commitStats")
 assert.equal(await p.evaluate(()=>state.points.might),10)
 await p.tap("[data-fold=growth]")
 assert(await p.isVisible(".rack"))
 await p.close()
}
}finally{await b.close()}
