import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const [,,id,out,cut='pen',q='1',ang='-0.35',frames='.03,.08,.14,.22,.34,.5,.8,1.2,1.7,2.1',ground='hulao']=process.argv
const b=await chromium.launch({executablePath:process.env.CHROME});const p=await(await b.newContext({viewport:{width:390,height:760},deviceScaleFactor:1.5,hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack?.slice(0,500)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.addStyleTag({content:'#ownerBadge{display:none}'})
const r=await p.evaluate(async([id,cut,q,ang,F,ground])=>{
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(1);setTrial(false);
 Object.assign(state,{master:true,rough:false,showSkin:true,equippedSkin:"snowTiger",mount:false,horse:0,equippedWeapon:id,equippedSlash:cut});await warmCoat("snowTiger");warmMyth(id);warmSlash(cut)
 choose2(groundOf(ground));state.mode='rush';menu('rush');await new Promise(r=>setTimeout(r,300));document.querySelector('#overlayBtn').click();await new Promise(r=>setTimeout(r,2500))
 const src=document.querySelector('#gameCanvas'),W=src.width,H=src.height,n=F.length,cols=5,cw=300,ch=Math.round(cw*H/W),cv=document.createElement('canvas');cv.width=cw*cols;cv.height=ch*Math.ceil(n/cols);const g=cv.getContext('2d')
 state.paused=false;for(let k=0;k<100;k++){state.player.hp=state.player.maxHp=1e6;state.time+=1/60;update(1/120);update(1/120)}
 const P=state.player;P.x=110;P.y=330;P.vx=P.vy=0;P.dashTime=0;P.power=0;state.hitstop=0
 fireBlade(150*Math.cos(ang),150*Math.sin(ang),q)
 let t=0,i=0;const dir=[];for(const f of F){while(t<f){t+=1/60;P.hp=P.maxHp;state.time+=1/60;if(typeof flyQi==='function'&&state.hitstop>0){state.hitstop-=1/60;flyQi(1/60)}else{update(1/120);update(1/120)}if(P.dashTime>0)dir.push(Math.round(Math.atan2(P.vy,P.vx)*57.3))}render();g.drawImage(src,i%cols*cw,Math.floor(i/cols)*ch,cw,ch);i++}
 state.paused=true;return [cv.toDataURL('image/jpeg',.9),dir.join(' ')]
},[id,cut,+q,+ang,frames.split(',').map(Number),ground]).catch(e=>['FAIL '+e.message.slice(0,600)])
if(r[0].startsWith('FAIL'))console.log(r[0]);else{(await import('node:fs')).writeFileSync(out,Buffer.from(r[0].split(',')[1],'base64'));console.log(id,'heading',r[1])}
await b.close()
