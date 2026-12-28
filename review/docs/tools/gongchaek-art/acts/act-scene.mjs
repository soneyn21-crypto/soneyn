// node act-scene.mjs <cut> <weapon> <out.jpg> : a real war fight with that cut, twelve moments after one release into the crowd.
import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const [,,cut,weapon,out]=process.argv
const b=await chromium.launch({executablePath:process.env.CHROME});const p=await(await b.newContext({viewport:{width:390,height:760},deviceScaleFactor:1.5,hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack?.slice(0,400)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.addStyleTag({content:'#ownerBadge{display:none}'})
const r=await p.evaluate(async([cut,weapon])=>{
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(1);setTrial(false)
 Object.assign(state,{master:true,rough:false,mount:false,equippedWeapon:weapon,equippedSlash:cut});state.ownedWeapons.add(weapon);warmSlash(cut);await new Promise(r=>setTimeout(r,500))
 choose2(groundOf('hulao'));state.mode='rush';menu('rush');await new Promise(r=>setTimeout(r,300));document.querySelector('#overlayBtn').click();await new Promise(r=>setTimeout(r,1200))
 state.paused=false;const P=state.player,step=()=>{P.hp=P.maxHp=1e6;state.time+=1/60;state.hitstop=0;update(1/120);update(1/120)}
 for(let k=0;k<200;k++)step()
 const src=document.querySelector('#gameCanvas'),C=260,cv=document.createElement('canvas');cv.width=C*6;cv.height=C*4;const g=cv.getContext('2d');let n=0
 for(const q of [.3,1]){const near=rush.foes.filter(f=>f.hp>0).sort((a,b)=>Math.hypot(a.x-190,a.y-300)-Math.hypot(b.x-190,b.y-300))[0];P.x=190;P.y=300;P.dashTime=0;P.vx=P.vy=0
  const a=near?Math.atan2(near.y-P.y,near.x-P.x):0;fireBlade(150*Math.cos(a),150*Math.sin(a),q)
  for(let k=0;k<72;k++){step();if(k%6===2){render();const s=src.width/(state.viewW||380);g.drawImage(src,(P.x-130)*s,(P.y-150)*s,260*s,260*s,n%6*C,Math.floor(n/6)*C,C,C);n++}}}
 // The finishing blow of a fight, where the cut plays its last act.
 if(typeof finishBlow==='function'){P.x=190;P.y=330;P.vx=P.vy=0;rush.foes.forEach(f=>{if(Math.hypot(f.x-190,f.y-250)<140)f.hp=0});finishBlow(190,250,0);n=18
  for(let k=0;k<66;k++){state.time+=1/60;if(k%11===3){render();const s=src.width/(state.viewW||380);g.drawImage(src,(190-130)*s,(250-190)*s,260*s,260*s,n%6*C,Math.floor(n/6)*C,C,C);n++}}}
 else g.fillText('no finishBlow',20,C*3+40)
 return cv.toDataURL('image/jpeg',.88)
},[cut,weapon]).catch(e=>'FAIL '+e.message.slice(0,500))
if(r.startsWith('FAIL'))console.log(r);else (await import('node:fs')).writeFileSync(out,Buffer.from(r.split(',')[1],'base64'))
await b.close()
