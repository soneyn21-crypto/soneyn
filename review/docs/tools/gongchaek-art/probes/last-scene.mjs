// node last-scene.mjs <out.jpg> : the last page of volume one, twelve moments of its course on the real page.
import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const [,,out]=process.argv
const b=await chromium.launch({executablePath:process.env.CHROME});const p=await(await b.newContext({viewport:{width:390,height:760},deviceScaleFactor:1.5,hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack?.slice(0,400)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.addStyleTag({content:'#ownerBadge{display:none}'})
const r=await p.evaluate(async()=>{
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(1);setTrial(false);Object.assign(state,{master:true,rough:false,mount:false,equippedWeapon:'han',equippedSlash:'pen',difficulty:0,stage:650,unlocked:651})
 menu('solo');await new Promise(r=>setTimeout(r,600));document.querySelector('#overlayBtn').click();await new Promise(r=>setTimeout(r,1200))
 for(let i=0;i<8&&(state.paused||breathe>0);i++){breathe=0;interlude.hidden=true;await new Promise(r=>setTimeout(r,300))}
 state.paused=false;const P=state.player,src=document.querySelector('#gameCanvas'),W=380,H=580,cv=document.createElement('canvas');cv.width=W*6;cv.height=H*2;const g=cv.getContext('2d');let n=0;const log=[]
 const shot=t=>{render();g.drawImage(src,n%6*W,Math.floor(n/6)*H,W,H);log.push(t);n++}
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());const step=k=>{for(let i=0;i<k;i++){P.hp=P.maxHp=9000;P.x=Math.max(60,Math.min(320,P.x));P.y=Math.max(70,Math.min(510,P.y));state.hitstop=0;const q=fellPace();update(q/120);state.time+=q/120}}
 const car=()=>rush.foes.find(f=>f.brute==='marshal');if(!car())return 'FAIL no marshal '+rush.foes.length+' '+state.crowd+' '+state.mode+' '+state.stage+' '+state.paused
 const L=[['ride','sweep','arrows'],['ride','arrows','sweep','stones','ride'],['ride','ride','sweep','fire','arrows','stones']],wayOf=f=>{const l=L[Math.min(2,march.phase)];return l[(minds.get(f)?.shots??0)%l.length]};const until=(way,m,extra)=>{for(let i=0;i<2600;i++){step(1);const f=car();if(f&&wayOf(f)===way&&minds.get(f)?.m===m){step(extra);return}}log.push('못 봄 '+way)}
 for(let i=0;i<6;i++){step(1);if(choosingOrders()){log.push('작전 고르기');document.querySelector('#orders button,.orderCard,[data-order]')?.click();await new Promise(r=>setTimeout(r,900))}}log.push(['정지',choosingOrders(),device.open,settings.open,breathe,state.paused,!!afterKO].join(','));step(60);shot('시작')
 for(const [w,m,e] of [['ride','draw',90],['ride','strike',24],['sweep','draw',70],['arrows','strike',70]]){until(w,m,e);shot(w)}
 car().hp=car().maxHp*.6;step(30);shot('2국면');car().hp=car().maxHp*.3;until('fire','strike',90);shot('fire');until('stones','strike',110);shot('stones')
 {const f=car();P.x=Math.max(60,f.x-90);P.y=f.y;f.hp=1;for(let i=0;i<900&&car();i++){if(P.dashTime<=0&&i%60===0){const q=car();const a=Math.atan2(q.y-P.y,q.x-P.x);fireBlade(150*Math.cos(a),150*Math.sin(a),.6)}step(1)}}
 step(30);shot('전차 격파');step(100);shot('이름');step(260);shot('두예');const o=rush.foes.find(f=>f.officer);log.push('두예 체력 '+o?.hp);if(o){o.hp=1;for(let i=0;i<1500&&o.hp>0;i++){if(P.dashTime<=0&&i%60===0){const a=Math.atan2(o.y-P.y,o.x-P.x);fireBlade(150*Math.cos(a),150*Math.sin(a),.6)}step(1)}}
 step(14);shot('두예 격파');step(240);log.push(rush.foes.length+' 끝남 '+(!!afterKO||state.paused));log.push('남은 적 '+rush.foes.length)
 return log.join(' | ')+'#'+cv.toDataURL('image/jpeg',.86)
}).catch(e=>'FAIL '+e.message.slice(0,500))
if(r.startsWith('FAIL'))console.log(r);else{console.log(r.split('#')[0]);(await import('node:fs')).writeFileSync(out,Buffer.from(r.split(',').pop(),'base64'))}
await b.close()
