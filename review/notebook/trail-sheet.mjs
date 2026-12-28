import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.tap("#enter");await p.waitForTimeout(350);await p.screenshot({path:"test-basic.png"})
 await p.evaluate(()=>{
  const c=document.createElement('canvas');c.width=700;c.height=1360
  const g=c.getContext('2d');g.fillStyle='#faf7eb';g.fillRect(0,0,700,1360)
  for(let i=0;i<6;i++){
   const icon=document.createElement("canvas");icon.width=882;icon.height=314;icon.dataset.trail=TRAILS[i].id
   paintDash(icon,.49);g.drawImage(icon,10,220*i+4,660,235)
  }
  document.body.replaceChildren(c);c.style="position:fixed;top:0;left:0;width:700px;height:1360px"
 })
 await p.setViewportSize({width:700,height:1360});await p.screenshot({path:"test-dashsheet.png"})
}finally{await b.close()}
