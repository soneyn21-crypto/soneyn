// 잔상이 얼마나 남는지: 이어서 두 번 베고 0.08초마다 찍는다. node linger.mjs <url> <cut> <weapon> <out>
import {createRequire} from 'node:module';import fs from 'node:fs'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const [url,cut,weapon,out]=process.argv.slice(2)
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:390,height:760},hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)))
await p.goto(url);await p.waitForTimeout(1600);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.waitForTimeout(700)
const r=await p.evaluate(async([cut,weapon])=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(1);setTrial(false);state.ownedWeapons.add(weapon);Object.assign(state,{master:true,rough:false,mount:false,equippedWeapon:weapon,equippedSlash:cut});warmSlash(cut);choose2(groundOf('hulao'));state.mode='rush';menu('rush');await new Promise(r=>setTimeout(r,400));document.querySelector('#overlayBtn').click();await new Promise(r=>setTimeout(r,2000));state.paused=false
 const P=state.player,src=document.querySelector('#gameCanvas'),C=240,cv=document.createElement('canvas');cv.width=C*7;cv.height=C*2;const g=cv.getContext('2d');let n=0
 const step=()=>{P.hp=P.maxHp=1e6;rush.foes.forEach(f=>{f.x=30;f.y=60});state.time+=1/60;state.hitstop=0;state.texts=[];update(1/120);update(1/120)}
 for(let k=0;k<30;k++)step();P.x=140;P.y=340;P.vx=P.vy=0;P.dashTime=0
 for(let k=0;k<70;k++){if(k===0)fireBlade(260,0,.2);if(k===28){P.dashTime=0;fireBlade(0,-260,.2)}step();if(k%5===3){render();g.drawImage(src,60*2,190*2,260*2,260*2,n%7*C,Math.floor(n/7)*C,C,C);g.fillStyle='#000';g.fillText((k/60).toFixed(2)+'s',n%7*C+6,Math.floor(n/7)*C+14);n++}}
 return cv.toDataURL('image/jpeg',.88)},[cut,weapon]);fs.writeFileSync(out,Buffer.from(r.split(',')[1],'base64'));await b.close()
