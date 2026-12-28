import {createRequire} from "node:module";const {chromium}=createRequire("/home/claude/work/game/")("playwright-core")
const url='http://127.0.0.1:8827/play/',b=await chromium.launch({executablePath:process.env.CHROME}),w=n=>new Promise(r=>setTimeout(r,n))
const p=await(await b.newContext({viewport:{width:915,height:412},hasTouch:true,serviceWorkers:'block'})).newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message.slice(0,200)))
const ev=(f,a)=>p.evaluate(f,a),clear=()=>ev(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()))
const boot=async()=>{await p.waitForSelector('#boot',{state:'detached',timeout:80000});await w(900);await ev(()=>{const g=document.querySelector('#guest');if(g?.offsetParent)g.click()});await w(1300);await clear()}
await p.addInitScript(()=>{window.stdBattleFxInTest=window.stdTurnInTest=window.stdRankFxInTest=true});await p.goto(url,{waitUntil:'domcontentloaded'});await boot();await ev(()=>{const S=nyamSys.state;S.tut.step='done';S.legacy=true;S.camp.prog[0]=200;nyamSys.save()});await w(800);await p.reload({waitUntil:'domcontentloaded'});await boot()
await ev(()=>{const S=nyamSys;S.select?.(6,6,0);const sel=S.selected();nyamSysBattle.start(S.stageInfo(sel.w,sel.l,sel.d))});await w(3500);for(let i=0;i<3;i++){await ev(()=>[...document.querySelectorAll('button')].find(b=>b.offsetParent&&/건너뛰기/.test(b.textContent))?.click());await w(1200)}await clear()
export {b,p,ev};export const wait=w
