import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
 const p=await browser.newPage({viewport:{width:360,height:740},isMobile:true,hasTouch:true})
 p.setDefaultTimeout(4500)
 const errors=[]
 p.on("pageerror",e=>errors.push(e.message))
 await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
 const tap=async s=>{await p.tap(s);await p.waitForTimeout(125)}
 const act=k=>tap('dialog[open] [data-pay="'+k+'"]')
 const orders=()=>p.evaluate(()=>JSON.parse(localStorage.getItem("notebook.duel.v1")).trialBook.orders)
 const buy=async id=>{await tap('[data-pay="'+id+'"]');await act('approve');await act('close')}
 await tap('#enter');await tap('#store');await tap('[data-tab=special]')
 await tap('[data-pay=first]');await act("close")
 await buy('first')
 assert.equal((await orders())[0].item,"red")
 await tap('[data-group=화첩]')
 await p.evaluate(()=>{Math.random=()=>.99999})
 for(let i=0;i<6;i++){
   await tap('.shop-panel [data-pay=odds]')
   if(i===5)assert.match(await p.innerText('dialog[open]'),/100%/)
   await act('close')
   await buy('draw')
 }
 const items=(await orders()).map(o=>o.item)
 assert.equal(new Set(items).size,7);assert.ok(items.includes('axis'))
 for(let i=0;i<3;i++)await buy('pass')
 assert.ok(await p.isDisabled('[data-pay=pass]'))
 await tap('.shop-panel [data-pay=restore]');await act('close');await p.reload()
 assert.equal((await orders()).length,10)
 assert.deepEqual(errors,[])
 console.log("OK")
}finally{await browser.close()}
