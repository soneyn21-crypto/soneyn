import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import assert from "node:assert/strict"
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await browser.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true})
 const errors=[]
 p.on("pageerror",e=>errors.push(e.message))
 p.setDefaultTimeout(4000)
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.evaluate(()=>localStorage.setItem("notebook.duel.v1",JSON.stringify({coins:9000,unlocked:230,warChain:8,warKills:99})))
 await p.reload();await p.tap("#enter")
 await p.tap("#resetBtn")
 for(const style of ["rough","detail","master"]){
   await p.tap('#styles [data-mode='+style+']')
   assert.equal(await p.getAttribute('#styles [aria-pressed=true]',"data-mode"),style)
 }
 await p.tap("#resume");await p.waitForTimeout(460)
 await p.screenshot({path:"test-legend-lobby.png"})
 await p.tap("#gear");await p.tap("#renown")
 await p.selectOption("#pickTitle","three-kingdoms/rescue")
 await p.screenshot({path:"test-legend.png"})
 await p.tap("#legendPage button");await p.reload();await p.tap("#enter");await p.tap("#gear")
 assert.match(await p.innerText("#renown"),/장판의 은인/)
 assert.equal(await p.getAttribute('#styles [aria-pressed=true]',"data-mode"),"master")
 await p.tap("#store");await p.tap("[data-tab=parts]")
 const stats=()=>p.evaluate(()=>[getStats().power,getStats().weapon.speed])
 const base=await stats()
 await p.tap("[data-item=boots-1]");await p.tap("#confirmBuy");await p.tap("#wearNow")
 await p.waitForTimeout(390)
 console.log(base,await stats(),await p.locator(".saleNote").allTextContents())
 await p.screenshot({path:"test-boots.png"})
 assert.match(await p.innerText(".saleNote"),/▲/)
 await p.tap("[data-item=boots-1]");assert.match(await p.innerText(".saleNote"),/▼/)
 await p.tap("#gear");assert.match(await p.innerText(".lastPower"),/▼/);await p.tap("#autoEquip");assert.match(await p.innerText(".saleNote"),/▲/)
 await p.evaluate(()=>{
  resetMission(225)
  const side=rescue().detour
  const goTo=([x,y])=>advanceMission({x,y},.01)
  if(goTo(side.help)||!task.helped||task.index)throw Error("help")
  goTo(target());goTo(target())
  if(!goTo(side.exit))throw Error("shortcut")
  resetMission(225);goTo(target());goTo(target())
  if(task.helped||goTo(side.exit)||!goTo(target()))throw Error("bridge")
  const l=state.legend
  const before=JSON.stringify(l)
  beginReputation(true);victoryWord(true,"여포");fieldVictory("장비")
  if(before!==JSON.stringify(l))throw Error("practice")
  state.mode="battle";beginReputation(false);victoryWord(true,"여포");if(before!==JSON.stringify(l))throw Error("duel")
  state.mode="rush";beginReputation(false);meetLeader("조운")
  tickReputation(.01);if(!document.querySelector("#battleWord").textContent.includes("장판"))throw Error("memory")
  state.player=createFighter(true,180,200,120)
  const foes=Array.from({length:10},(_,i)=>createFighter(false,160+i*4,230,12))
  foes[0].officer=findOfficer("여포")
  for(let i=1;i<4;i++)fieldDeed(foes[i],foes,i)
  const n=foes.filter(shaken).length
  if(!n||n>2||shaken(foes[0]))throw Error("fear "+n)
  state.time+=.2;if(foes.some(shaken))throw Error("late")
  fieldVictory("여포");fieldVictory("관우");fieldVictory("장비")
  if(l.streak!==3)throw Error("streak")
  victoryWord(false);if(l.streak!==0)throw Error("loss")
  const other={id:"second",title:"다음 권",voices:{},deeds:{}}
  remember(l,other,1,"1/1","여포")
  if(l.books.second.cleared!==1||l.books["three-kingdoms"].cleared!==229)throw Error("volume")
 })
 assert.deepEqual(errors,[])
 console.log("legend OK")
}finally{await browser.close()}
