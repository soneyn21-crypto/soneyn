import {createRequire} from 'node:module';import fs from 'node:fs'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:390,height:760},deviceScaleFactor:2,hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.message))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()})
const r=await p.evaluate(async()=>{const rest=n=>new Promise(r=>setTimeout(r,n)),shut=()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close());shut();setTrial(false);openVolume(1)
 const src=document.querySelector('#gameCanvas'),C=380,cv=document.createElement('canvas');cv.width=C*4;cv.height=C*3;const g=cv.getContext('2d');let row=0
 Object.assign(state,{master:true,rough:false,mount:false,equippedWeapon:'myeonghong',equippedSlash:'pen',xp:9000});state.ownedWeapons.add('myeonghong');warmMyth('myeonghong');menu('rush');await rest(120);document.querySelector('#overlayBtn').click();await rest(700);shut()
 state.paused=true;const go=n=>{for(let i=0;i<n;i++){state.paused=false;breathe=0;gates.half=0;state.player.hp=state.player.maxHp;update(1/120);state.time+=1/120}state.paused=true}
 for(const a of [0,2.4,-1.2]){rush.foes=[];rush.delay=9;clearQi();state.hitstop=0;const P=state.player;P.x=Math.cos(a)>0?80:300;P.y=a<-1?420:260;P.vx=P.vy=0;fireBlade(150*Math.cos(a),150*Math.sin(a),1);let t=0;[26,60,110,170].forEach((at,i)=>{rush.delay=9;go(at-t);t=at;render();const k=src.width/(state.viewW||380);g.drawImage(src,0,80*k,380*k,380*k,i*C,row*C,C,C)});row++}
 return cv.toDataURL('image/jpeg',.9)}).catch(e=>'FAIL '+e.message.slice(0,300))
if(r.startsWith('FAIL'))console.log(r);else fs.writeFileSync('/tmp/ui/fire.jpg',Buffer.from(r.split(',')[1],'base64'));await b.close()
