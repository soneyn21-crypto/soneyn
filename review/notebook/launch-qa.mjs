import {chromium} from 'playwright-core'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
const out='./codex_out/gongchaek_launch/',mode=process.argv[2]||'after'
fs.mkdirSync(out+'shots/'+mode,{recursive:true})
let browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
const p=await browser.newPage({hasTouch:true,reducedMotion:'reduce'})
let log=[]
p.on('pageerror',e=>log.push(e.message))
try{
await p.goto(pathToFileURL('notebook_game.html').href)
await p.waitForTimeout(1700)
const tap=async s=>{await p.locator(s).first().tap({timeout:3500});await p.waitForTimeout(210)}
for(let [width,height] of [[360,760],[640,320],[915,412],[1280,591],[568,320],[844,390],[1280,720]]){
 await p.setViewportSize({width,height})
 await p.waitForTimeout(250)
 const shot=async name=>{
 const key=width+'x'+height+'-'+name
 await p.screenshot({path:out+'shots/'+mode+'/'+key+'.png'})
 log.push([key,await p.evaluate(()=>[document.documentElement.scrollWidth>innerWidth,[...document.querySelectorAll('button')].filter(x=>x.clientWidth&&x.scrollWidth>x.clientWidth+2).map(x=>x.textContent.slice(0,18)),document.body.innerText.match(/시험|테스트|준비 중|모의|debug|TODO|포커/g)])])
 }
 try{
 if(width===360)await tap('#enter')
 await shot('lobby')
 await tap('#resetBtn');await shot('settings');await tap('#resume')
 await tap('#store');await shot('shop')
 if(mode==='after'){await tap('[data-tab=special]');await shot('special');await tap('[data-group="화첩"]');await tap('[data-pay=odds]');await shot('odds');await tap('.paySheet [data-pay=close]');await tap('[data-tab=weapons]')}
 await tap('#store')
 }catch(e){log.push(e.message.slice(0,170));await shot('error');await p.reload();await p.waitForTimeout(1750);await tap('#enter')}
}
}finally{fs.writeFileSync(out+mode+'.json',JSON.stringify(log,null,1));await browser.close()}
