import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core');const W=+(process.argv[2]||412),out=process.argv[3]||'/tmp/ui/gem'
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:W,height:801},hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.waitForTimeout(700)
const shut=()=>p.evaluate(()=>{document.querySelectorAll('.nightSheet').forEach(d=>d.remove());document.querySelectorAll('dialog[open]').forEach(d=>d.close())});let n=0;const S=async()=>{await p.waitForTimeout(500);await p.screenshot({path:out+(n++)+'.png'})}
await p.evaluate(()=>{state.coins=1695589;state.diamonds=99999;openVolume(1);lobby();updateHud()});await shut();await S()
await p.evaluate(()=>document.querySelector('#store').click());await S();await shut()
await p.evaluate(()=>{lobby();document.querySelector('#gear').click()});await S();await shut()
await p.evaluate(()=>{menu('solo')});await S()
await p.evaluate(()=>{menu('rush');document.querySelector('#overlayBtn').click()});await p.waitForTimeout(900);await S()
await p.evaluate(()=>{openVolume(2);lobby()});await S();await b.close()
