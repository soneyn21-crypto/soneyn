import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
import {writeFile} from "node:fs/promises"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
const p=await b.newPage({viewport:{width:360,height:720},isMobile:true,hasTouch:true,reducedMotion:"reduce"})
p.setDefaultTimeout(4600)
const errors=[]
p.on("pageerror",e=>errors.push(e.message))
await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
await p.tap("#enter");await p.tap('[data-mode=rough]');await p.tap('[data-mode=master]')
await p.screenshot({path:"test-trial.png"})

assert.ok(await p.evaluate(()=>state.master&&!state.rough))
await p.waitForTimeout(400);await p.screenshot({path:"test-master-home.png"})
await p.tap("#resetBtn");await p.tap("#books");await p.tap("#chronicle summary")
await p.selectOption("#readChapter",{index:3})
await p.evaluate(async()=>{
 const canvas=document.querySelector("#chapterArt")
 for(let i=0;i<120;i++){
  await chapterPicture(i)
  if(!canvas.getContext("2d").getImageData(0,0,720,330).data.some((v,k)=>k%4===3&&v>30))throw Error("empty "+i)
 }
 await chapterPicture(1)
})
await p.locator("#chapterArt").screenshot({path:"test-chapter.png"})
await p.evaluate(()=>document.querySelector("#shelf").close())
await p.evaluate(()=>{
   state.mode="rush";start()
   document.querySelectorAll("dialog[open]").forEach(d=>d.close())
   state.time=2;state.paused=true;resizeCanvas()
   Object.assign(state.player,{x:188,y:320,vx:320,vy:0,dashAngle:0,facing:1,dashTime:.23,power:1})
   rush.foes.forEach((v,i)=>Object.assign(v,{x:[88,290,300,116,231][i%5],y:[217,201,332,411,471][i%5]}))
   rush.foes[0].officer=officers.find(o=>o.name==="여포")
 })
 await p.waitForTimeout(280);await p.evaluate(()=>render())
 await p.screenshot({path:"test-master-battle.png"})
 await p.evaluate(()=>lobby())
await p.tap("#store");await p.tap("[data-tab=skins]")
assert.equal(await p.locator("[data-series=명장][data-locked=true]").count(),16)
await p.tap("[data-item=guise7]")
assert.equal(await p.locator("#confirmBuy").count(),0)
await p.tap("#closeOrder")
await p.locator("[data-item=guise7]").evaluate(e=>e.scrollIntoView({block:"center"}))
await p.screenshot({path:"test-master-lock.png"})
await p.tap("[data-series-tab=이벤트]")
assert.equal(await p.locator("[data-series=이벤트]").count(),12)
await p.evaluate(()=>state.coins=900)
await p.tap("[data-item=axis]");await p.tap("#confirmBuy")
await p.screenshot({path:"test-axis.png"})
const report=await p.evaluate(()=>{
 const a=document.createElement("canvas");a.width=1120;a.height=900
 const c=a.getContext("2d");c.fillStyle="#faf7eb";c.fillRect(0,0,a.width,a.height)
 c.strokeStyle="#19489730";for(let y=10;y<900;y+=30){c.beginPath();c.moveTo(0,y);c.lineTo(1120,y);c.stroke()}
 for(const o of officers){c.save();c.translate(-100,-100);person(c,0,3,o.weapon,0,0,undefined,o.armor,"bare","",o);c.restore()}
 const titles=["여포","관우","하후돈","제갈량","장비","유비","황충","마초","검병","기마병","방패병","도끼병","청람 · 검","홍련 · 도","청람 · 창","홍련 · 언월도"]
 titles.forEach((name,i)=>{
   const o=officers.find(o=>o.name===name),unit=i>=8&&i<12?name:""
   c.save();c.translate(i%4*280+122,Math.floor(i/4)*225+107)
   c.fillStyle="#194897";c.font="bold 22px Gaegu";c.textAlign="center";c.fillText(name,12,105)
   const scale=o?.mount||unit==="기마병"?2.42:i>=12?2.55:3.15;c.scale(scale,scale)
   person(c,i>=12?29+i%2:0,0,o?.weapon??["han","leaf","han","axe","han","saber","leaf","moon"][i-8],.04,0,undefined,o?.armor??"","bare",unit,o)
   c.restore()
 })
 return {img:a.toDataURL(),stats:[officers.length,battles.length,vignettes.length,new Set(vignettes.map(v=>v[0])).size]}
})
await writeFile("test-master.png",Buffer.from(report.img.split(",")[1],"base64"));console.log(report.stats)
await p.reload();assert.ok(await p.evaluate(()=>state.master&&!state.rough))
assert.deepEqual(errors,[])
}finally{await b.close()}
