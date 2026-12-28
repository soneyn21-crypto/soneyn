// node deed-scene.mjs <out> [2권=1] : 무료 전설 다섯의 완충 기술을 실제 싸움에서 여섯 순간씩
import {createRequire} from 'node:module';import fs from 'node:fs'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core');const [out='/tmp/ui/ds.jpg',two='0']=process.argv.slice(2)
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:390,height:760},deviceScaleFactor:2,hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack?.slice(0,300)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()})
const r=await p.evaluate(async two=>{const rest=n=>new Promise(r=>setTimeout(r,n)),shut=()=>{document.querySelectorAll('.nightSheet').forEach(d=>d.remove());document.querySelectorAll('dialog[open]').forEach(d=>d.close())};shut();setTrial(false)
 const src=document.querySelector('#gameCanvas'),C=300,cv=document.createElement('canvas');cv.width=C*6;cv.height=C*5;const g=cv.getContext('2d');let row=0
 for(const id of ['moon','serpent','skyji','yitian','qing']){Object.assign(state,{master:true,rough:false,mount:false,equippedWeapon:id,equippedSlash:'pen',equippedSkin:'awakened',showSkin:false,xp:9000,difficulty:1});state.ownedWeapons.add(id);warmMyth(id)
  if(two==='1'){openVolume(2);nightGo(62);await rest(700);shut();await rest(300)}else{openVolume(1);menu('rush');await rest(120);document.querySelector('#overlayBtn').click();await rest(500);shut()}
  state.paused=true;const go=n=>{for(let i=0;i<n;i++){state.paused=false;breathe=0;gates.half=0;state.player.hp=state.player.maxHp;update(1/120);state.time+=1/120}state.paused=true};go(260);await rest(500)
  const P=state.player,live=rush.foes.filter(f=>f.hp>0);P.x=150;P.y=300;P.vx=P.vy=0;live.slice(0,7).forEach((f,i)=>{f.x=205+(i%4)*34;f.y=262+Math.floor(i/4)*62+(i%2)*14;f.maxHp=f.hp=9999})
  clearQi();state.hitstop=0;fireBlade(150,row%2?-24:14,1);let t=0;[4,10,20,32,46,62].forEach((at,i)=>{go(at-t);t=at;render();const k=src.width/(state.viewW||380);g.drawImage(src,85*k,175*k,260*k,260*k,i*C,row*C,C,C)});row++}
 return cv.toDataURL('image/jpeg',.88)},two).catch(e=>'FAIL '+e.message.slice(0,400))
if(r.startsWith('FAIL'))console.log(r);else fs.writeFileSync(out,Buffer.from(r.split(',')[1],'base64'));await b.close()
