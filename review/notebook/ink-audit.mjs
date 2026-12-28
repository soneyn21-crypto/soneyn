import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
import {writeFileSync} from "node:fs"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:360,height:760},isMobile:true,hasTouch:true,reducedMotion:"reduce"})
 const errors=[]
 p.on("pageerror",e=>errors.push(e.message))
 await p.addInitScript(()=>{window.taps=[];Object.defineProperty(navigator,"vibrate",{value:v=>window.taps.push(v)})})
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.tap("#enter")
 assert.deepEqual(await p.evaluate(()=>taps),[12])
 await p.tap("#resetBtn");await p.tap("#books");await p.tap("#openScenes")
 const pos=()=>p.evaluate(()=>document.getElementById("plateList").selectedIndex)
 const side=async(selector,forward)=>{
   const r=await p.locator(selector).boundingBox()
   await p.touchscreen.tap(r.x+r.width*(forward?.78:.22),r.y+r.height/2)
 }
 await side("#plate",true);assert.equal(await pos(),1)
 await side("#words",false);assert.equal(await pos(),0)
 await p.tap("#nextPlate");assert.equal(await pos(),1)
 await p.tap("#exitPlate");await p.tap("#chronicle summary")
 await side("#chapterArt",true);assert.equal(await p.locator("#readChapter").evaluate(e=>e.selectedIndex),1)
 await side("#chapterArt",false);assert.equal(await p.locator("#readChapter").evaluate(e=>e.selectedIndex),0)
 await p.evaluate(()=>{document.querySelector("#shelf").close();state.stage=168;state.unlocked=168;menu("solo")})
 const index=()=>p.innerText("#storyStrip small")
 const start=await index()
 await side("#hero",true);assert.notEqual(await index(),start)
 await side("#overlayTitle",false);assert.equal(await index(),start)
 await p.evaluate(()=>{lobby();state.haptic=false;taps.length=0})
 await p.tap('#resetBtn');await p.tap('#styles [data-mode=master]');assert.deepEqual(await p.evaluate(()=>taps),[])
 await p.screenshot({path:"test-press.png"})
 await p.tap("#store")
 const result=await p.evaluate(async()=>{
   const src=[...steelSheets,...heroSheets,...frontArt,...art,...volumes,...sheets,...kitImages,armor,kingdoms,costumes,sheet]
   await Promise.all(src.map(v=>v.decode()))
   const issues=[],catalog={},same=[],pages=new Set()
   const sample=document.createElement("canvas");sample.width=140;sample.height=110
   const c=sample.getContext("2d",{willReadFrequently:true})
   function inspect(img,name){
     c.clearRect(0,0,140,110);c.drawImage(img,0,0,140,110)
     const data=c.getImageData(0,0,140,110).data
     let ink=0,h=71
     for(let i=0;i<data.length;i+=4){
       if(data[i+3]>35&&data[i+1]<190)ink++
       h=Math.imul(h^data[i]^data[i+1]<<8^data[i+2]<<16^data[i+3]<<24,16777619)
     }
     if(ink<10)issues.push("empty "+name)
     return h
   }
   for(let n=1;n<=battles.length;n++){
     const {frames,quote}=storyboard(n)
     if(quote===undefined&&!frames.length)issues.push("page "+n)
     frames.forEach(i=>pages.add(i))
   }
   for(let i=0;i<370;i++)pages.add(i)
   for(const v of vignettes)pages.add(-1-v[2])
   for(const id of pages){
     const a=id>=0?cell(id):region(-1-id,null,quoteArt(-1-id))
     if(a.x<0||a.y<0||a.x+a.sw>a.sheet.width+1||a.y+a.sh>a.sheet.height+1)issues.push("bounds "+id)
     const v=document.createElement("canvas");v.width=360;v.height=220
     frameArt(v.getContext("2d"),a,360,220,id);inspect(v,"story "+id)
   }
   const tabs=["weapons","armor","skins","parts","shields","horses","trails"]
   const sizes={}
   for(const mode of ["rough","detail","master"]){
     applyStyle(mode)
     for(const tab of tabs){
       state.activeTab=tab;renderShop()
       const icons=[...document.querySelectorAll("#shopItems .item-card canvas")]
       if(!icons.length)issues.push(tab)
       sizes[tab]=icons.length
       for(const [i,icon] of icons.entries()){
         const parent=icon.closest(".item-card")
         const key=tab+"/"+i+"/"+(parent.dataset.item||parent.dataset.mount||icon.dataset.trail||"")
         if(tab==="trails")paintDash(icon,.53)
         if(icon.matches(".demo"))paintDemo(icon,510,0)
         const hash=inspect(icon,key)
         ;(catalog[key]??=[]).push(hash)
       }
     }
   }
   for(const [k,v] of Object.entries(catalog))if(new Set(v).size!==3)same.push(k)
   return {assets:src.length,pages:pages.size,stages:battles.length,sizes,issues,same,items:Object.keys(catalog).length}
 })
 console.log(result)
 writeFileSync("test-ink-audit.json",JSON.stringify(result,null,2))
 assert.deepEqual(errors,[])
 assert.deepEqual(result.issues,[])
 assert.deepEqual(result.same,[])
}finally{await b.close()}
