import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const b=await chromium.launch({executablePath:process.env.CHROME});const p=await(await b.newContext({viewport:{width:915,height:412},deviceScaleFactor:2,hasTouch:true,serviceWorkers:'block'})).newPage();p.on('pageerror',e=>console.log('ERR',e.message))
await p.addInitScript(()=>{window.stdBattleFxInTest=window.stdTurnInTest=window.stdRankFxInTest=true});
await p.goto('http://127.0.0.1:8827/play/',{waitUntil:'domcontentloaded'});await p.waitForSelector('#boot',{state:'detached',timeout:80000});await p.waitForTimeout(500)
const ev=(f,a)=>p.evaluate(f,a),wait=n=>p.waitForTimeout(n)
await ev(()=>document.querySelector('#guest').click());await wait(1200)
await ev(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());nyamSys.state.tut.step='done';nyamSys.state.legacy=true;nyamSys.state.tickets=220;nyamSys.state.camp.prog[0]=11;nyamSys.openIntroPack();nyamSys.recommend()});await wait(500)
await ev(()=>document.querySelector('#deploy').click());await wait(600);await ev(()=>document.querySelector('#soloStart').click());await wait(3500)
export {b,p,ev,wait}
await ev(()=>{const b=[...document.querySelectorAll('dialog[open] button')].find(b=>/새 게임 시작/.test(b.textContent));b?.click()});await wait(2500)
await ev(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent&&/건너뛰기/.test(b.textContent));b?.click()});await wait(2500)
await ev(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));await wait(300)
