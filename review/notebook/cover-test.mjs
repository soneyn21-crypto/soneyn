import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({isMobile:true,hasTouch:true})
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.evaluate(()=>document.fonts.ready)
 for(const [width,height] of [[320,568],[360,700],[390,844],[430,932]]){
   await p.setViewportSize({width,height})
   const rows=await p.locator("#cover .titleMark,#cover h1,#cover strong,#cover p").evaluateAll(nodes=>nodes.map(n=>{
     const r=document.createRange();r.selectNodeContents(n)
     const rect=n.getBoundingClientRect()
     return [n.textContent,r.getClientRects().length,rect.left>=0&&rect.right<=innerWidth]
   }))
   assert.deepEqual(rows,["첫 번째 공책 · 삼국지","공책게임","무명전","난세에 이름을 새길 무명 장수의 이야기."].map(t=>[t,1,true]))
   console.log(width,"OK")
   if(width===360)await p.screenshot({path:"test-cover360.png"})
 }
}finally{await b.close()}
