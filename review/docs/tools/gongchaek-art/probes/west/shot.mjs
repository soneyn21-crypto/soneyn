import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:360,height:640}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)))
await p.goto('http://127.0.0.1:9061/index.html');await p.waitForTimeout(800)
const shot=async n=>{await p.waitForTimeout(700);await p.screenshot({path:`/tmp/wp/s${n}.png`})}
await p.evaluate(()=>west.openChapter(west.chapters[3],()=>{}));await shot(1)
await p.evaluate(()=>{document.querySelector('dialog')?.remove();west.openCrossing(west.book[29],()=>{})});await p.waitForTimeout(600);await p.mouse.click(180,500);await shot(2)
await p.mouse.click(180,500);await p.waitForTimeout(900);await p.mouse.click(180,500);await shot(3)
await p.evaluate(()=>{document.querySelector('dialog')?.remove();west.openCrossing(west.book[80],()=>{})});await p.waitForTimeout(600);await p.mouse.click(180,500);await p.mouse.click(180,500);await p.waitForTimeout(900);await p.mouse.click(180,500);await shot(4)
console.log('errs',errs.length,errs[0]||'');await b.close()
