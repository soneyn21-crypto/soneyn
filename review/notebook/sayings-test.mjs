import {chromium} from "playwright-core"
import assert from "node:assert/strict"
import {pathToFileURL} from "node:url"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:360,height:780},hasTouch:true,isMobile:true})
 const errors=[];p.on("pageerror",e=>errors.push(e.message))
 p.setDefaultTimeout(5000)
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.tap("#enter")
 await p.waitForTimeout(670)
 await p.screenshot({path:"test-actions.png"})
  const coverage=await p.evaluate(()=>{
   const rows=[]
   for(let i=0;i<battles.length;i++){
     const b=battles[i],n=i+1
     const q=quotation(n),post=sayings.get(n)
     const v=vignettes.find(x=>x[0]===b.entry.number&&x[1]===b.number)
     if(v&&!q&&![490,522,640,650].includes(n))throw Error("Missing quote "+n)
     if(v&&q&&!q.includes(v[5]))throw Error("Wrong quote "+n)
     rows.push([n,b.entry.number,b.number,b.title,q,post?.speaker||"",post?.line||"",b.final?epilogues[b.entry.number]:""])
   }
   return rows
 })
 assert.equal(coverage.length,650)
 if(!process.argv[2]){
  const {writeFileSync}=await import("node:fs")
  writeFileSync("sayings-audit.csv","\ufeff쪽,장,전투,제목,진입대사,승리후화자,승리후명구,장마무리\n"+coverage.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(",")).join("\n")+"\n")
 }
 const counts=await p.evaluate(()=>{
   const assert=(ok,msg)=>{if(!ok)throw Error(msg)}
   const list=document.getElementById("plateList")
   for(let i=0;i<list.length;i++){
     list.selectedIndex=i
     const n=selectedBattle()
     assert(n>0&&n<=650,"replay "+i)
     if(i>=list.length-sayings.size)assert(sayings.has(n),"line "+n)
   }
   for(const [n,v] of sayings){
     state.stage=n;menu("solo");start();device.close()
     knockout(()=>{},false);assert(coda.hidden,"defeat "+n)
     menu("solo");start();device.close()
     knockout(()=>{},true)
     if(n===90){update(6.36);update(.01)}
     assert(!coda.hidden&&coda.innerText.includes(v.line),"missing "+n)
     coda.click();update(.01);assert(coda.hidden,"skip "+n)
   }
   state.stage=564;menu("solo");start();device.close()
   knockout(()=>finishCampaignBattle("win"),true)
   return [sayings.size,list.length]
 })
 console.log(counts)
 await p.waitForTimeout(510)
 await p.screenshot({path:"test-coda.png"})
 assert.match(await p.innerText("#coda"),/죽은 제갈량이 산 사마의를 이겼다/)
 await p.tap("#coda")
 await p.waitForFunction(()=>state.stage===565)
 await p.evaluate(()=>{lobby()})
 await p.tap("#resetBtn");await p.tap("#books");await p.tap("#openScenes")
 await p.selectOption("#plateList",{label:"104장 · 죽은 제갈량과 산 사마의"})
 assert.match(await p.innerText("#words"),/죽은 제갈량이 산 사마의를 이겼다/)
 await p.tap("#tryScene")
 assert.equal(await p.evaluate(()=>state.stage),564)
 assert.deepEqual(errors,[])
}finally{await b.close()}
