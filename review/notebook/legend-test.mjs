import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import {writeFileSync} from "node:fs"
import assert from "node:assert/strict"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 for(const width of [320,390]){
 const p=await b.newPage({viewport:{width,height:width===320?640:844},isMobile:true,hasTouch:true})
 const errors=[]
 p.on("pageerror",e=>errors.push(e.message))
 p.setDefaultTimeout(4500)
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.tap("#enter");await p.tap("#store")
 await p.tap(".shop-panel > .setPlay")
 const names=new Set()
 for(let i=0;i<16;i++){
   await p.selectOption("#setPreview select",{index:i})
   const data=await p.locator("#setPreview").evaluate(d=>[d.querySelector('section [aria-pressed=true]').textContent,d.querySelectorAll('.setParts button').length,d.scrollWidth-d.clientWidth,d.innerText.includes('undefined')])
   names.add(data[0]);assert.deepEqual(data.slice(1),[4,0,false])
 }
 assert.equal(names.size,16)
 if(width===390){
 const url=await p.evaluate(()=>{
   const grid=document.createElement('canvas'),tmp=document.createElement('canvas')
   grid.width=1200;grid.height=672;tmp.width=760;tmp.height=424
   const c=grid.getContext('2d');c.fillStyle="#faf7eb";c.fillRect(0,0,1200,672)
   collections.forEach((set,i)=>{
    duel(tmp.getContext("2d"),set,.55)
    c.drawImage(tmp,i%4*300,Math.floor(i/4)*168,300,168)
   })
   return grid.toDataURL()
 })
 writeFileSync("test-legends.png",Buffer.from(url.split(",")[1],"base64"))
 }
 assert.deepEqual(errors,[])
 console.log(width,"16 previews OK")
 }
}finally{await b.close()}
