import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import {createInterface} from 'node:readline'
let browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
let p=await browser.newPage({storageState:(await import('node:fs')).existsSync('test-manual-save.json')?'test-manual-save.json':undefined,viewport:{width:360,height:760},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
await p.clock.install()
await p.addInitScript(()=>{window.testPulses=[];Object.defineProperty(navigator,'vibrate',{value:v=>{window.testPulses.push(v);return true}})})
await p.goto(pathToFileURL('notebook_game.html').href)
await p.clock.pauseAt(new Date(await p.evaluate(()=>Date.now())+600))
let snap=async()=>{await p.evaluate(()=>JSON.stringify({...localStorage})).then(x=>import('node:fs').then(fs=>fs.writeFileSync('test-progress.json',x)));await p.screenshot({path:'test-hand.jpg',quality:85,timeout:3000});console.log('ready',await p.evaluate(()=>window.testPulses.splice(0)))}
await snap()
for await(let l of createInterface({input:process.stdin})){
try{
let [x,y,t=350,a,b,d=0]=l.trim().split(' ').map(Number)
if(x===-1)break
if(x===-2){await p.evaluate(n=>{state.routes[0]=state.unlocked=state.stage=n},y);await snap();continue}
if(x){if(a){await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(a,b,{steps:3});await p.clock.runFor(d);await p.mouse.up()}else await p.touchscreen.tap(x,y)}
await p.clock.runFor(t)
await snap()
}catch(e){console.log(e.message)}
}
await browser.close()


