// node heavy-scene.mjs <out.jpg> : the four new heavy ones of volume two, six moments each, on the real page.
import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const [,,out,list='두억시니,장산범,불가사리,이무기']=process.argv
const b=await chromium.launch({executablePath:process.env.CHROME});const p=await(await b.newContext({viewport:{width:390,height:760},deviceScaleFactor:1.5,hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack?.slice(0,400)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.addStyleTag({content:'#ownerBadge{display:none}'})
const r=await p.evaluate(async names=>{
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(2);setTrial(false);Object.assign(state,{master:true,rough:false,mount:false,equippedWeapon:'han',equippedSlash:'pen'})
 document.querySelectorAll('.nightSheet').forEach(d=>d.remove());nightGo(3);await new Promise(r=>setTimeout(r,1500));night.hell=7;await warmNight();night.light=1
 state.paused=false;const P=state.player,src=document.querySelector('#gameCanvas'),C=300,cv=document.createElement('canvas');cv.width=C*6;cv.height=C*names.length;const g=cv.getContext('2d');let row=0;const log=[]
 for(const name of names){P.x=230;P.y=320;P.vx=P.vy=0;P.dashTime=0;P.hp=P.maxHp;const hp0=P.hp
  for(const o of rush.foes)o.hp=0;const f=createFighter(false,110,280,900);f.unit={...(rush.foes[0]?.unit??{weapon:'axe',shield:'bare',armor:1,speed:1,delay:1,damage:5}),name};f.r=26;rush.foes.length=0;rush.foes.push(f)
  let n=0,was='',acts=0,seen=[];for(let k=0;k<700&&n<6;k++){P.x=230;P.y=320;P.vx=P.vy=0;P.hp=Math.max(P.hp,P.maxHp*.5);state.hitstop=0;update(1/120);update(1/120);state.time+=1/60;f.hp=f.maxHp
   const m=brains.get(f)?.m??'';const want=[['stalk',18],['wind',6],['wind',26],['act',3],['act',17],['rest',4]][n];if(m!==was){was=m;acts=0}else acts++
   if(m===want[0]&&acts===want[1]||m===want[0]&&acts>want[1]&&!seen.includes(n)){seen.push(n);render();const s=src.width/(state.viewW||380);g.drawImage(src,(170-140)*s,(300-140)*s,280*s,280*s,n*C,row*C,C,C);n++}}
  log.push(name+' '+n+'컷 피해 '+Math.round((hp0-P.hp)/hp0*1000)/10+'%');row++}
 return log.join(' | ')+'#'+cv.toDataURL('image/jpeg',.88)
},list.split(',')).catch(e=>'FAIL '+e.message.slice(0,500))
if(r.startsWith('FAIL'))console.log(r);else{console.log(r.split('#')[0]);(await import('node:fs')).writeFileSync(out,Buffer.from(r.split(',').pop(),'base64'))}
await b.close()
