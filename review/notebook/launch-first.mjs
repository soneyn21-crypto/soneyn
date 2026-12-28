import {chromium} from 'playwright-core'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
const out='./codex_out/gongchaek_launch/'
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
const p=await b.newPage({viewport:{width:360,height:760},hasTouch:true,reducedMotion:'reduce'})
const t=Date.UTC(2026,11,20,5)
await p.clock.install({time:new Date(t)});await p.clock.pauseAt(new Date(t+1000));await p.addInitScript(()=>{let v=8241;Math.random=()=>((v=Math.imul(v,1664525)+1013904223>>>0)/4294967296)})
const events=[]
const mark=async label=>events.push(await p.evaluate(([label,t])=>[label,(Date.now()-t-1000)/1000,state.stage,state.xp,state.coins,state.equippedArmor],[label,t]))
const move=async ms=>p.clock.runFor(ms)
const tap=async s=>{await p.locator(s).first().click({timeout:3000});await move(650)}
try{
await p.goto(pathToFileURL('notebook_game.html').href)
await move(2200);await tap('#enter');await move(1250);await tap('#continue');await move(1850);await tap('#overlayBtn')
await mark("전투")
for(let j=0;j<40;j++){
 const data=await p.evaluate(()=>{const f=state.player,g=state.enemy;if(state.stage!==1||afterKO)return null;const target=chapterScene.active&&!chapterScene.used?chapterScene:g;return [target.x-f.x,target.y-f.y]})
 if(!data)break
 const [x,y]=data,k=140/(Math.hypot(x,y)||1)
 await p.mouse.move(180,394);await p.mouse.down();await p.mouse.move(180-x*k,394-y*k,{steps:3});await move(470);await p.mouse.up();await move(550)
}
await mark("판정")
for(let j=0;j<32&&await p.evaluate(()=>state.coins===0);j++)await move(100)
await mark("보상")
await tap('#resetBtn');await tap('#saveExit')
await tap('#store');await tap('[data-tab=armor]');await tap('[data-item=paper]');await tap('#confirmBuy');await tap('#wearNow');await mark("첫 장비")
await p.reload();await tap('#bookmark');await mark("이어하기")
await tap('#resetBtn');await tap('#saveExit')
await p.clock.fastForward(601000-(await p.evaluate(()=>Date.now()))+t+1000)
await tap('#openBenefits');await tap('#idle');await mark("방치 보상")
}catch(e){events.push(e.message.slice(0,250));await p.screenshot({path:out+'shots/first-error.png'})}
fs.writeFileSync(out+"first.json",JSON.stringify(events));console.log(events);await b.close()
