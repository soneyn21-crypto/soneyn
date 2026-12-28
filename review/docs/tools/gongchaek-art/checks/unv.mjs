import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const b=await chromium.launch({executablePath:process.env.CHROME});const p=await(await b.newContext({viewport:{width:390,height:844},hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack?.slice(0,300)));p.on('response',r=>r.status()>=400&&console.log(r.status(),r.url()))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.addStyleTag({content:'#unveil canvas{mix-blend-mode:normal!important;opacity:1!important;filter:none!important;border:0!important;transform:none!important;max-width:none!important}#ownerBadge{display:none}#unveil,#unveil *{animation-duration:.01s!important;animation-delay:0s!important}'});await p.waitForTimeout(600)
const sets=JSON.parse(process.argv[2]),times=JSON.parse(process.argv[3]);let i=0
for(const s of sets){
 await p.evaluate(s=>{const raf=window._raf??=window.requestAnimationFrame.bind(window),now=window._now??=performance.now.bind(performance);window._n=1000;window._f=undefined;performance.now=()=>window._n;window._q=[];window.requestAnimationFrame=f=>{_q.push(f);return 1};unveil(s.map(([kind,id])=>({kind,id})),()=>1,()=>{})},s)
 await p.waitForTimeout(3500);await p.evaluate(()=>{const q=_q;_q=[];for(const f of q)try{f(1000)}catch{}})
 let last=0
 for(const t of times){await p.evaluate(([a,b])=>{for(let k=1;k<=6;k++){_n=1000+a+(b-a)*k/6;const q=_q;_q=[];for(const f of q)try{f(_n)}catch{}}},[last*1000,t*1000]);last=t;await p.waitForTimeout(80);await p.screenshot({path:`/tmp/he${String(i++).padStart(2,'0')}.png`})}
 await p.evaluate(()=>document.querySelector('#unveil')?.remove())
}
await b.close()
