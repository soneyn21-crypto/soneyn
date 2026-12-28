// 2권 싸움터: 어두운 외형, 저승 물건, 붓자국 피를 실제 화면으로 찍는다
import {createRequire} from 'node:module';import fs from 'node:fs'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:390,height:760},deviceScaleFactor:1.5,hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack?.slice(0,300)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()})
const r=await p.evaluate(async()=>{const rest=n=>new Promise(r=>setTimeout(r,n)),shut=()=>{document.querySelectorAll('.nightSheet').forEach(d=>d.remove());document.querySelectorAll('dialog[open]').forEach(d=>d.close())}
 shut();setTrial(false);openVolume(2);const src=document.querySelector('#gameCanvas'),W=380,H=580,cv=document.createElement('canvas');cv.width=W*4;cv.height=H*2;const g=cv.getContext('2d');let n=0
 const K=[['dragonLord','ball',8],['ashWolf','plough',0],['reaper','eagle',20],['navy','pestle',18],['dokkaebi','scale',1],['gumiho','wheel',20],['wildTiger','hands',0],['snowTiger','mountain',17]]
 for(const [id,k,h] of K){Object.assign(state,{master:true,rough:false,mount:h>0,horse:h||0,equippedSkin:id,showSkin:true,equippedWeapon:'hobaek',equippedSlash:'pen',xp:44900});await warmCoat(id);await warmBeats();nightGo(560);await rest(700);shut();await rest(400);state.paused=false
  const P=state.player;for(let i=0;i<90;i++){P.hp=P.maxHp;update(1/120);state.time+=1/120}
  const near=rush.foes.filter(f=>f.hp>0);P.x=170;P.y=330;woes.length=0;woes.push({k,x:k==='plough'?300:k==='scale'||k==='mountain'?190:250,y:k==='ball'?230:300,a:k==='eagle'?1:.6,t:state.time-(k==='plough'?1.1:k==='eagle'?1.2:k==='pestle'?1:1.5),n:1,vx:k==='plough'?-1:120,vy:80,hit:state.time+9})
  if(near[0]&&n%2===0){near[0].officer??={name:'x'};near[0].hp=0;tickGore(P,rush.foes)}
  for(let i=0;i<24;i++){state.time+=1/120}
  woes[0]&&(woes[0].t+=.2);render();g.drawImage(src,n%4*W,Math.floor(n/4)*H,W,H);n++;state.paused=true}
 return cv.toDataURL('image/jpeg',.88)}).catch(e=>'FAIL '+e.message.slice(0,400))
if(r.startsWith('FAIL'))console.log(r);else fs.writeFileSync('/tmp/ui/woe.jpg',Buffer.from(r.split(',')[1],'base64'));await b.close()
