import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const url=process.argv[2]||pathToFileURL('notebook_game.html').href
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
const errors=[]
let wakes=0
const pages=[]
try{
 for(let i=0;i<2;i++){
   const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
   pages.push(p)
   p.setDefaultTimeout(10000)
   p.on('pageerror',e=>errors.push(e.message))
   p.on('websocket',ws=>ws.on('framereceived',e=>{if(String(e.payload).includes('"broadcast"'))wakes++}))
   p.on('response',r=>{if(r.status()>=400&&r.url().includes('notebook_duel'))console.log(r.status())})
   await p.goto(url)
   await p.click('#enter')
   await p.click('[data-mode=battle]')
 }
 const [p,q]=pages
 const both=fn=>Promise.all(pages.map(fn))
 const click=x=>x.tap('#overlayBtn')
 await click(p)
 await p.waitForFunction(()=>document.querySelector('#overlayDesc').textContent.includes('대기'))
 await click(p)
 await p.waitForTimeout(400)
 await click(p)
 await p.waitForFunction(()=>document.querySelector('#overlayDesc').textContent.includes('대기'))
 await click(q)
 const ready=()=>both(x=>x.waitForFunction(()=>!state.paused))
 await ready()
 const [a,b]=await both(x=>x.evaluate(()=>({y:state.player.y,edges:gates,live:socket.subscribed})))
 assert.equal(a.edges.top,b.edges.bottom);assert.equal(a.edges.bottom,b.edges.top);assert.ok(Math.abs(a.edges.left+b.edges.left-580)<.001&&Math.abs(a.edges.right+b.edges.right-580)<.001)
 assert.deepEqual([a.y,b.y],[416,416])
 console.log('paired',a.live,b.live)
 const touch=await p.context().newCDPSession(p)
 await touch.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x:190,y:410}]})
 for(let i=1;i<=6;i++){
   await p.waitForTimeout(24)
   await touch.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{x:190+(190-a.edges.bottom)*.86*i/6,y:410-130*i/6}]})
 }
 await p.waitForTimeout(80)
 await touch.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]})
 await both(x=>x.waitForFunction(()=>state.paused))
 const titles=await both(x=>x.innerText('#overlayTitle'))
 console.log(titles,'broadcasts',wakes)
 assert.deepEqual(titles,['패배','승리!'])
 await touch.detach()
 await p.bringToFront()
 await click(p)
 await p.waitForTimeout(500)
 await p.waitForFunction(()=>document.querySelector("#overlayTitle").textContent==="상대 찾는 중")
 await click(q)
 await ready()
 await both(x=>x.evaluate(()=>sendDuel(0,-150)))
 await both(x=>x.waitForFunction(()=>state.player.hp<115&&state.enemy.hp<115))
 const hp=await both(x=>x.evaluate(()=>[state.player.hp,state.enemy.hp]))
 assert.deepEqual(hp[0],hp[1].reverse())
 if(process.argv.includes('--disconnect'))await q.close()
 else {await q.click('#resetBtn');await q.click('#leave')}
 await p.waitForFunction(()=>state.paused,null,{timeout:15500})
 assert.equal(await p.innerText('#overlayTitle'),'상대가 나갔습니다')
 assert.deepEqual(errors,[])
 console.log('rematch, clash, leave OK',hp,wakes)
} catch(e){
 for(const p of pages)if(!p.isClosed())console.log(await p.evaluate(()=>[document.querySelector('#overlayTitle')?.textContent,document.querySelector('#overlayDesc')?.textContent]))
 console.log(errors.slice(0,2))
 throw e
}finally{await browser.close()}

