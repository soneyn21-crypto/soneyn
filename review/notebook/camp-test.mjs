import {chromium} from "playwright-core"
import assert from "node:assert/strict"
import {pathToFileURL} from "node:url"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:360,height:780},hasTouch:true}),errors=[]
 p.on("pageerror",e=>errors.push(e.message))
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 p.setDefaultTimeout(4000)
 await p.tap("#enter")
 const snap=()=>p.evaluate(()=>[state.mode,state.stage,state.time,state.player.hp,state.player.x,pressure.next,rush.wave,rush.foes.length,JSON.stringify(siege.arrows)])
 for(const mode of ["solo","rush"]){
 await p.evaluate(mode=>{state.stage=mode==="solo"?488:1;menu(mode);start();document.getElementById("device").close();state.player.hp=77;state.player.x=92;window.dispatchEvent(new Event("blur"))},mode)
 await p.waitForSelector("dialog#settings[open]")
 const a=await snap();await p.waitForTimeout(320);assert.deepEqual(await snap(),a)
 await p.screenshot({path:"test-pause.png"})
 await p.reload();await p.tap("#bookmark")
 assert.deepEqual((await snap()).slice(0,2),a.slice(0,2));assert.equal((await snap())[3],77)
 await p.tap("#resetBtn");await p.tap("#saveExit");await p.tap("#campReturn")
 await p.tap("#resetBtn");await p.tap("#leave")
 assert.equal(await p.isVisible("#campReturn"),false)
 }
 const opts=()=>p.evaluate(()=>Array.from(document.querySelectorAll("#orders [data-order]"),b=>b.dataset.order+b.dataset.rarity))
 await p.evaluate(()=>{menu("rush");start();document.getElementById("device").close();rush.wave=5;rush.delay=1;offer(5);window.dispatchEvent(new Event("blur"))})
 const cards=await opts();assert.equal(cards.length,3)
 await p.reload();await p.tap("#bookmark");assert.deepEqual(await opts(),cards)
 await p.locator("#orders [data-order]").first().tap()
 assert.deepEqual(errors,[])
 console.log("PASS pause, cold return, lobby, discard, orders")
}finally{await b.close()}
