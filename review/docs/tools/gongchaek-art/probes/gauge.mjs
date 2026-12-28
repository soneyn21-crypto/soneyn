// 체력 막대의 손맛을 장면으로 찍는다: 가득 → 맞은 직후 → 잔상 → 따라 줄어듦 → 낮은 체력 → 한 방울
import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const b=await chromium.launch({executablePath:process.env.CHROME});const p=await(await b.newContext({viewport:{width:390,height:760},deviceScaleFactor:2,hasTouch:true})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.addStyleTag({content:'#ownerBadge{display:none}'})
await p.evaluate(async()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(1);setTrial(false);choose2(groundOf('hulao'));state.mode='rush';menu('rush');await new Promise(r=>setTimeout(r,300));document.querySelector('#overlayBtn').click();await new Promise(r=>setTimeout(r,900));state.paused=true;rush.foes=[];const P=state.player;P.x=190;P.y=300;P.vx=P.vy=0;render()})
const clip=await p.evaluate(()=>{const c=document.querySelector('#gameCanvas'),r=c.getBoundingClientRect(),k=r.width/(state.viewW||380);return {x:r.x+190*k-60,y:r.y+300*k-75,width:120,height:60}})
const step=async(n,ratio,wait)=>{await p.evaluate(r=>{if(r!=null)state.player.hp=Math.max(1,state.player.maxHp*r);render()},ratio);if(wait){await p.waitForTimeout(wait);await p.evaluate(()=>render())}await p.screenshot({path:'/tmp/gauge-'+n+'.png',clip})}
await step(0,1,0);await step(1,.55,20);await step(2,null,150);await step(3,null,700);await step(4,.2,1200);await step(5,.2,180);await step(6,.004,1200)
console.log('오류',errs.length,errs[0]||'');await b.close()
