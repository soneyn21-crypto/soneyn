// node goal-scene.mjs <out.jpg> : one page of every kind of story goal: at the start, half way, finished by a plain hand.
import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const [,,out]=process.argv
const b=await chromium.launch({executablePath:process.env.CHROME});const p=await(await b.newContext({viewport:{width:390,height:760},deviceScaleFactor:1.5,hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack?.slice(0,400)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.addStyleTag({content:'#ownerBadge{display:none}'})
const r=await p.evaluate(async()=>{
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(1);setTrial(false);const count={},first={};for(let i=1;i<=650;i++){const k=goalAt(i);if(k){count[k]=(count[k]||0)+1;if(i>150&&!first[k])first[k]=i}}
 const kinds=Object.keys(first),W=300,H=458,cv=document.createElement('canvas');cv.width=W*kinds.length;cv.height=H*2;const g=cv.getContext('2d'),src=document.querySelector('#gameCanvas'),log=[JSON.stringify(count)];warmGoals();await new Promise(r=>setTimeout(r,700))
 for(const [j,k] of kinds.entries()){const n=first[k];Object.assign(state,{master:true,rough:false,mount:false,equippedWeapon:'han',equippedSlash:'pen',difficulty:0,stage:n,unlocked:651})
  menu('solo');await new Promise(r=>setTimeout(r,250));document.querySelector('#overlayBtn').click();await new Promise(r=>setTimeout(r,400));breathe=0;interlude.hidden=true;document.querySelectorAll('dialog[open]').forEach(d=>d.close());state.paused=false
  const P=state.player;let t=0,mid=0;const shot=row=>{render();g.drawImage(src,j*W,row*H,W,H);g.fillStyle='#194897';g.font='bold 15px sans-serif';g.fillText('P.'+n+' '+document.querySelector('#caption').textContent.slice(0,30),j*W+6,(row+1)*H-8)}
  for(let i=0;i<120*90;i++){P.hp=P.maxHp;P.x=Math.max(50,Math.min(330,P.x));P.y=Math.max(60,Math.min(520,P.y));state.hitstop=0;update(1/120);state.time+=1/120;t+=1/120;if(i===100)shot(0);if(afterKO){break}
   if(!mid&&(goal.done>0||goal.carry||goal.held>3)){mid=1;shot(1)}
   if(P.dashTime<=0&&i%42===0&&i>100){let q=goal.kind==='letter'?(goal.carry?goal.home:goal.spots.find(q=>!q.done)):goal.kind==='grain'?(goal.carry?goal.home:goal.spots.find(q=>!q.done)):goal.kind==='cross'?goal.spots[goal.done]:goal.kind==='hold'?goal.home:goal.kind==='captain'?goal.mark:goal.kind==='chase'?rush.foes[0]:goal.spots.find(q=>!q.done);if(q){const d=Math.hypot(q.x-P.x,q.y-P.y);if(d>30||goal.kind!=='hold'){const a=Math.atan2(q.y-P.y,q.x-P.x);fireBlade(150*Math.cos(a),150*Math.sin(a),Math.min(.5,d/500))}}}}
  log.push(k+' P.'+n+' '+(goal.over?'완료':'미완')+' '+t.toFixed(0)+'초 적 '+rush.foes.length+' '+goal.done+'/'+goal.need);afterKO=undefined;state.paused=true}
 return log.join(' | ')+'#'+cv.toDataURL('image/jpeg',.85)
}).catch(e=>'FAIL '+e.stack.slice(0,700))
if(r.startsWith('FAIL'))console.log(r);else{const i=r.lastIndexOf('#');console.log(r.slice(0,i));(await import('node:fs')).writeFileSync(out,Buffer.from(r.slice(i).split(',')[1],'base64'))}
await b.close()
