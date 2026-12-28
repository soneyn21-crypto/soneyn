import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const [,,list,out,cut='pen',shotsN='3']=process.argv
const b=await chromium.launch({executablePath:process.env.CHROME});const p=await(await b.newContext({viewport:{width:390,height:760},deviceScaleFactor:1.5,hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack?.slice(0,500)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.addStyleTag({content:'#ownerBadge{display:none}'})
const r=await p.evaluate(async([ids,cut,N])=>{
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(1);setTrial(false);
 Object.assign(state,{master:true,rough:false,showSkin:true,equippedSkin:"snowTiger",equippedShield:"lion",mount:false,horse:0});state.ownedShields.add("lion");await warmCoat("snowTiger")
 const Z=ids.wide??125,F=[.0,.06,.12,.2,.3,.42,.6],C=150,cv=document.createElement('canvas');cv.width=C*(F.length+1)*1;cv.height=C*ids.length*N;const g=cv.getContext('2d')
 let row=0;const src=document.querySelector('#gameCanvas')
 for(const id of ids){state.ownedWeapons.add(id);state.equippedWeapon=id;state.equippedSlash=cut;state.ownedTrails.add("cut-"+cut);warmSlash?.(cut);await new Promise(r=>setTimeout(r,300))
  if(row===0){choose2(groundOf('hulao'));state.mode='rush';menu('rush');await new Promise(r=>setTimeout(r,300));document.querySelector('#overlayBtn').click();await new Promise(r=>setTimeout(r,900))}state.paused=true;rush.foes=[]
  const P=state.player;P.maxHp=P.hp=1e7;P.shot=2
  for(let n=0;n<N;n++){
   const put=(i)=>{P.x=190;P.y=300;render();const k=src.width/390*(390/ (state.viewW||380));const s=src.width/(state.viewW||380);g.drawImage(src,(190-Z)*s,(300-Z)*s,2*Z*s,2*Z*s,i*C,row*C,C,C)}
   rush.foes=[];P.vx=P.vy=0;P.dashTime=0;P.power=0;state.time+=2
   // drawn back
   Object.assign(state.drag,{active:true,startX:200,startY:300,curX:95,curY:300-20});P.facing=1;put(0);state.drag.active=false
   launch(P,150,20,560,getStats().weapon,0)
   let t=0;for(const [i,f] of F.entries()){while(t<f-1e-6){t+=1/120;state.time+=1/120;P.dashTime=Math.max(0,.42-t);P.vx*=.985}put(i+1)}
   row++
  }}
 return cv.toDataURL('image/jpeg',.9)
},[list.split(','),cut,+shotsN]).catch(e=>'FAIL '+e.message.slice(0,600))
if(r.startsWith('FAIL'))console.log(r);else (await import('node:fs')).writeFileSync(out,Buffer.from(r.split(',')[1],'base64'))
await b.close()
