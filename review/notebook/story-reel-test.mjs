import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:360,height:780},hasTouch:true,isMobile:true})
 p.setDefaultTimeout(6000)
 const errors=[];p.on("pageerror",e=>errors.push(e.message))
 await p.goto(process.argv[2]||pathToFileURL('notebook_game.html').href)
 await p.tap("#enter")
 const open=async(n,win=false)=>p.evaluate(([n,win])=>{
   state.stage=state.unlocked=n;menu("solo");start();device.close()
   if(win)finishCampaignBattle("win")
 },[n,win])
 for(const [n,...ids] of [[90,383],[140,370,371],[230,373,372,374],[420,386,381]]){
   await open(n,true)
   for(const [j,id] of ids.entries()){
     if(j)await p.tap("#overlayBtn")
     await p.waitForFunction(id=>Number(document.querySelector("#hero").dataset.art)===id,id)
     await p.waitForTimeout(320)
     assert.ok(await p.evaluate(()=>{const c=document.querySelector('#hero');return c.getContext('2d').getImageData(0,0,c.width,c.height).data.some((v,i)=>i%4===3&&v>120)}))
     await p.screenshot({path:'test-art-'+id+'.png'})
   }
   await p.tap(".chapterNote");await p.waitForSelector("dialog.paperInfo[open]");await p.tap("dialog.paperInfo[open] button");console.log(n,ids)
 }
 for(const [n,id] of [[275,384],[525,385]]){
   await open(n,true)
   await p.tap("#storyStrip button:nth-of-type(2)")
   await p.waitForFunction(id=>Number(document.querySelector("#hero").dataset.art)===id,id)
   await p.waitForTimeout(300);await p.screenshot({path:"test-art-"+id+".png"})
 }
 await open(225)
 await p.evaluate(()=>{window.requestAnimationFrame=()=>0})
 await p.waitForTimeout(100)
 const capture=async id=>{
   await p.evaluate(()=>{loop(performance.now())})
   await p.waitForTimeout(360);assert.equal(await p.isVisible("#gameCanvas"),false)
   await p.screenshot({path:"test-reel-"+id+".png"})
 }
 await capture(376)
 const step=()=>p.evaluate(()=>{breathe=0;const [x,y]=target();Object.assign(state.player,{x,y,vx:0,vy:0});update(.016);return [insert,...reel.map(r=>r[0])]})
 assert.equal(await p.evaluate(()=>insert),376)
 assert.deepEqual(await step(),[377,378])
 await p.evaluate(()=>{breathe=.001;update(.016)})
 assert.equal(await p.evaluate(()=>insert),378)
 await capture(378)
 assert.deepEqual(await step(),[379])
 await capture(379)
 await open(232)
 assert.deepEqual(await p.evaluate(()=>{breathe=0;task.held=.58;update(.016);return [insert,...reel.map(r=>r[0])]}),[380,375,371,387])
 await capture(380)
 await open(99)
 assert.equal(await p.evaluate(()=>insert),382)
 assert.equal(await p.evaluate(()=>{for(let i=0;i<120;i++){reader.selectedIndex=i;readStory();if(!document.querySelector('#turningPoint').textContent)return false}return true}),true)
 assert.deepEqual(errors,[])
 console.log("PASS result pages, rescue, bridge, 120 journal entries")
}finally{await b.close()}
