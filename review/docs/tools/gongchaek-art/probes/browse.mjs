import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:412,height:801},hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)))
await p.goto('http://127.0.0.1:9103/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.waitForTimeout(700);await p.addStyleTag({content:'#ownerBadge{display:none!important}'})
let n=0;const S=async()=>{await p.waitForTimeout(700);await p.screenshot({path:'/tmp/ui/b'+String(n++).padStart(2,'0')+'.png'})}
const nav=t=>p.evaluate(t=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());[...document.querySelectorAll('nav button')].find(b=>b.textContent.trim().endsWith(t)).click()},t),press=t=>p.evaluate(t=>{const b=[...document.querySelectorAll('.app-shell button')].find(b=>b.offsetParent&&!b.closest('nav')&&b.textContent.trim()===t);b?.click();return !!b},t)
await nav('장비');await S();await press('꾸미기');await S();await p.evaluate(()=>window.scrollBy(0,9999)||document.querySelector('.shop-panel')?.scrollTo(0,9999));await S()
await nav('상점');await S();for(const t of ['꾸미기','특별']){console.log(t,await press(t));await S();await p.evaluate(()=>{const e=[...document.querySelectorAll('*')].filter(e=>e.scrollHeight>e.clientHeight+200&&/auto|scroll/.test(getComputedStyle(e).overflowY)).pop();e?.scrollBy(0,650)});await S()}
console.log(await p.evaluate(()=>[...document.querySelectorAll('[data-tab]')].map(e=>e.dataset.tab+':'+e.textContent.trim()).join(' ')))
for(const t of ['skins','slashes']){await p.evaluate(t=>document.querySelector('[data-tab='+t+']')?.click(),t);await S()}
await b.close()
