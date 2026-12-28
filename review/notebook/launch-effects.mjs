import {chromium} from 'playwright-core'
import assert from "node:assert/strict"
import fs from 'node:fs'
const out='codex_out/gongchaek_launch/polish1221/effects/shop/'
fs.mkdirSync(out,{recursive:true})
const demo=fs.readFileSync('src/demo.ts','utf8').includes("DEMO=true")
const b=await chromium.launch({executablePath:'/usr/bin/chromium'})
try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,serviceWorkers:'block'})
 const errors=[];p.on('pageerror',e=>{console.log('error',e.message);errors.push(e.message)});p.setDefaultTimeout(14000);p.setDefaultNavigationTimeout(90000)
 await p.route('**/*',r=>r.request().isNavigationRequest()?r.fulfill({path:'notebook_game.html',contentType:'text/html;charset=utf-8'}):r.abort())
 await p.goto('http://localhost/?devshop=1')
 const tap=async s=>{await p.tap(s);await p.waitForTimeout(180)}
 await p.evaluate(()=>{state.unlocked=6;state.routes[state.difficulty]=6;state.trialBook.bosses=5})
 await tap('#enter');await tap('#store');await p.waitForTimeout(500)
 await p.screenshot({path:out+'effects-entry-'+demo+'.png'})
 await tap('#openEffects')
 const ids=await p.locator('#effectSelect option').evaluateAll(els=>els.map(e=>e.value))
 const shot=async name=>p.screenshot({path:out+'effects-'+name+'-'+demo+'.png'})
 console.log({demo,ids})
 assert(ids.includes('gold')&&ids.includes('hero'))
 const pick=async id=>{await p.selectOption('#effectSelect',id);await p.waitForTimeout(175)}
 for(const id of ids){
   await pick(id)
   if(demo)assert.equal(await p.locator('#equipEffect,#tryEffect').count(),0)
   assert.doesNotMatch(await p.locator('#effectShop').innerText(),/₩|구매|결제/)
 }
 await pick('hero')
 await p.waitForTimeout(320);await shot('hero')
 if(!demo){
   await tap('#tryEffect')
   assert.equal(await p.locator('#tryEffect').innerText(),'체험 예약됨')
   await pick('seal')
   assert.equal(await p.locator('#tryEffect').innerText(),'다른 연출 예약 중')
   await pick('gold')
   await tap('#equipEffect')
   assert.equal(await p.locator('#equipEffect').innerText(),'장착 중')
   await pick('hero')
   assert.equal(await p.locator('#tryEffect').innerText(),'체험 예약됨')
 }
 await p.setViewportSize({width:320,height:568})
 await p.waitForTimeout(340);await shot("small")
 console.log(await p.locator('#effectShop').evaluate(el=>[el.clientWidth,el.scrollWidth,el.clientHeight,el.scrollHeight]))
 await tap('#effectPlayback');await tap('#effectPlayback')
 await tap('#closeEffects')
 await p.waitForSelector("#effectShop",{state:"detached"})
 await p.emulateMedia({reducedMotion:"reduce"})
 await tap('#openEffects')
 assert(await p.locator('#effectCanvas').isHidden())
 await tap('#effectPlayback')
 assert(await p.locator('#effectCanvas').isVisible())
 await p.keyboard.press('Escape')
 await p.waitForSelector("#effectShop",{state:"detached"})
 if(demo)assert.equal(await p.evaluate(()=>localStorage.getItem('notebook.duel.v1.effects.v1')),null)
 assert.deepEqual(errors,[])
 console.log('OK')
}finally{await b.close()}
