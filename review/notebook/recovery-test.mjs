import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await b.newPage({viewport:{width:360,height:780},isMobile:true,hasTouch:true})
 const errors=[]
 p.on("pageerror",e=>errors.push(e.message))
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 await p.evaluate(()=>{state.coins=71234;state.unlocked=568;save();state.coins++;save();localStorage.setItem("notebook.duel.v1","{")})
 await p.reload()
 assert.deepEqual(await p.evaluate(()=>[state.coins,state.unlocked,!!document.querySelector("#saveWarning")]),[71234,568,true])
 await p.evaluate(()=>{save();localStorage.setItem("notebook.duel.v1",JSON.stringify({coins:35670,unlocked:335,routes:[1,335,1,1],equippedWeapon:"invalid"}));save()})
 await p.reload()
 assert.deepEqual(await p.evaluate(()=>[state.coins,state.unlocked,state.equippedWeapon]),[35670,335,"han"])
 await p.evaluate(()=>{localStorage.setItem("notebook.duel.v1",JSON.stringify({unlocked:800,horse:999,mount:true}));localStorage.setItem("notebook.duel.v1.camp.v1",JSON.stringify({battle:{player:{},mode:"solo"},rush:{},orders:{},siege:{}}))})
 await p.reload()
 assert.deepEqual(await p.evaluate(()=>[state.routes[1],state.difficulty,state.unlocked,state.mount,document.querySelector("#bookmark").hidden]),[651,2,1,false,true])
 assert.deepEqual(errors,[])
 console.log("Recovery, competing tabs, missing items, invalid slot OK")
}finally{await b.close()}
