import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:390,height:740},hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.message))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.waitForTimeout(700)
const S=async n=>{await p.waitForTimeout(400);await p.screenshot({path:'/tmp/ui/x'+n+'.png'})}
await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.querySelector('#resetBtn').click()});await S(0)
await p.evaluate(()=>{document.querySelector('#settings').close();openVolume(1);menu('rush');document.querySelector('#overlayBtn').click()});await p.waitForTimeout(1500);await p.evaluate(()=>document.querySelector('#resetBtn').click());await S(1)
await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(1);menu('solo');document.querySelector('#changeRoute').click()});await S(2)
await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());menu('rush')});await S(3);await b.close()
