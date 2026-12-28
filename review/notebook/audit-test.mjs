import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import {writeFileSync} from "node:fs"
import assert from "node:assert/strict"
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
const p=await browser.newPage({viewport:{width:360,height:760},reducedMotion:"reduce"})
const errors=[]
p.on("pageerror",e=>errors.push(e.message))
await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
await p.click("#enter")
await p.evaluate(async()=>{await Promise.all([...art,...volumes,...sheets].map(a=>a.decode()));state.stage=168;state.unlocked=168;state.master=true;menu("solo")})
assert.equal(await p.getAttribute("#hero","data-art"),"111");await p.screenshot({path:"test-o.png"})
const data=await p.evaluate(()=>{
 const a=document.createElement("canvas");a.width=900;a.height=660;const c=a.getContext("2d")
 c.fillStyle="#faf7eb";c.fillRect(0,0,a.width,a.height)
 for(let row=0;row<3;row++){
  state.master=row===2;state.rough=row===0;state.activeTab="horses";renderShop()
  for(let j=0;j<3;j++)c.drawImage(document.querySelector('[data-mount="'+(14+j)+'"] canvas'),300*j,row*170,265,165)
 }
 state.master=true;state.rough=false;state.mount=true;state.ownedHorses.add("1");state.horse=1;state.showSkin=true
 for(let i=0;i<5;i++){
  state.time=i*0.055;c.save();c.translate(78+180*i,591);c.scale(2,2)
  person(c,2,0,"han",0,0,{angle:-.51,lean:.12,length:1,width:1,coil:0,stride:1,sign:1,trail:0,echo:0,critical:false},"none");c.restore()
 }
 return a.toDataURL()
})
writeFileSync("test-mounted.png",Buffer.from(data.split(",")[1],"base64"))
const report=await p.evaluate(()=>{
 const modes=[0,1,2],audit=[]
 for(const style of modes){
 state.rough=style===0;state.master=style===2
 for(const tab of ["skins","weapons","horses","armor","shields","trails","parts"]){
  state.activeTab=tab;renderShop()
  const icons=[...document.querySelectorAll("#shopItems .item-card canvas:not(.demo)")]
  let edge=[],blank=[]
  for(const [j,canvas] of icons.entries()){
   const {width:w,height:h}=canvas
   const pixels=canvas.getContext("2d").getImageData(0,0,w,h).data
   const key=canvas.parentElement.dataset.item||j
   let seen=false,clip=false
   for(let i=3;i<pixels.length;i+=4)if(pixels[i]>95){
    seen=true
    const col=(i>>2)%w
    if(col===0||col===w-1||i<w*4||i>=(h-1)*w*4){clip=true;break}
   }
   if(!seen)blank.push(key);if(clip)edge.push(key)
  }
  audit.push([style,tab,icons.length,blank.join(","),edge.join(",")])
 }
 }
 return audit
})
console.log(report);assert(report.every(x=>!x[3]&&!x[4]))
const flows=await p.evaluate(()=>{
 state.master=true;state.rough=false;state.mode="solo";state.stage=167;state.unlocked=167
 start();if(device.open)device.close()
 state.player.hp=53;state.player.x=83
 finishCampaignBattle("win")
 if(state.stage!==168||state.paused||state.player.x!==83||state.player.hp<=53||!rush.foes.some(f=>f.unit.name==="기마병"))throw Error("Wuchao")
 const gold=state.coins
 for(let n=168;n<=169;n++)finishCampaignBattle("win")
 const boss=rush.foes[0]
 if(!boss.officer||boss.officer.name!=="장합"||rush.foes.length<3)throw Error("boss")
 const count=rush.foes.length
 const tickets=state.tickets
 boss.hp=0;update(4);update(.016)
 if(state.tickets!==tickets||!rush.foes.length)throw Error("premature drop")
 finishCampaignBattle("win")
 if(!state.paused||state.unlocked!==171||state.tickets<=tickets||state.coins<=gold)throw Error("end")
 return [count,boss.maxHp]
})
console.log(flows,errors);assert.deepEqual(errors,[])
}finally{await browser.close()}
