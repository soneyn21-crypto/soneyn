import {DEMO} from './src/demo.ts'
if(DEMO){
  console.log('SKIP full-release test. Checking demo shop visibility instead.')
  await import('./launch-public.mjs')
  process.exit(0)
}
import {chromium} from 'playwright-core'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.PW_EXECUTABLE_PATH,channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
const out='./codex_out/gongchaek_launch/',log=[]
try{
 const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true})
 p.setDefaultTimeout(10000);p.setDefaultNavigationTimeout(45000)
 p.on("pageerror",e=>console.log(e.message))
 const tap=async s=>{await p.tap(s);await p.waitForTimeout(145)}
 const close=()=>tap('dialog[open] [data-pay=close]')
 const read=()=>p.evaluate(()=>[state.trialBook.orders.length,state.ownedSkins.has("axis"),state.trialBook.spent,state.upgrades.han??0])
 await p.route('**/*',r=>r.request().isNavigationRequest()?r.fulfill({path:'notebook_game.html',contentType:'text/html;charset=utf-8'}):r.abort())
 await p.goto('http://127.0.0.1/?devshop=1')
 await p.evaluate(()=>{state.unlocked=6;state.routes[state.difficulty]=6})
 await tap('#enter');await tap('#store');await tap('[data-tab=special]')
 const buy=async id=>{await tap('[data-pay="'+id+'"]');await tap('dialog[open] [data-pay=approve]');await close()}
 await tap('[data-group="장수 외형"]');await buy('axis')
 await tap('[data-group="화첩"]')
 for(let j=0;j<3;j++)await buy('pass')
 await tap('#gear');await tap('[data-tab=weapons]');await tap('[data-fold=smith]');await tap('#passUpgrade')
 const desired=[4,true,3,1]
 assert.deepEqual(await read(),desired)
 await tap('#resetBtn');await tap('#settings [data-pay=restore]')
 await p.screenshot({path:out+'shots/recovery.png'})
 const wait=p.waitForEvent('download')
 await tap('dialog[open] [download]')
 const file=await (await wait).path()
 await close()
 await p.evaluate(()=>{for(const k of ['notebook.duel.v1','notebook.duel.v1.previous'])localStorage.removeItem(k)})
 await p.reload()
 assert.deepEqual(await read(),desired);log.push("both save slots missing, mirrored purchases and spent upgrades recovered")
 await p.evaluate(()=>localStorage.clear());await p.reload()
 assert.deepEqual(await read(),[0,false,0,0])
 await tap('#enter');await tap('#resetBtn')
 for(let i=0;i<2;i++){
 await tap('#settings [data-pay=restore]')
 const fc=p.waitForEvent('filechooser')
 await tap('dialog[open] [data-pay=import]')
 await (await fc).setFiles(file)
 await tap('[data-pay=load]')
 await close()
 assert.deepEqual(await read(),desired)
 }
 await p.reload();assert.deepEqual(await read(),desired)
 log.push("file import after clearing site, two imports, reload, no duplicate grants")
 await p.evaluate(()=>{const b=state.trialBook;b.pending=b.orders.pop();b.spent=0;save()})
 await p.reload();assert.equal((await read())[0],4)
 log.push("pending delivered after restart")
 fs.writeFileSync(out+"restore.json",JSON.stringify(log))
 console.log(log)
}finally{await browser.close()}
