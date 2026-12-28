// node lady-scene.mjs <out.jpg> : the four women's outfits: standing, two steps of a run, a cut, in the saddle; day page then black page.
import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const [,,out]=process.argv
const b=await chromium.launch({executablePath:process.env.CHROME});const p=await(await b.newContext({viewport:{width:390,height:760},deviceScaleFactor:1.5,hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack?.slice(0,300)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.addStyleTag({content:'#ownerBadge{display:none}'})
const r=await p.evaluate(async()=>{
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(1);setTrial(false);const ids=['diaochan','shangxiang','zhurong','gumiho'],cv=document.createElement('canvas');cv.width=6*260;cv.height=4*250;const g=cv.getContext('2d');g.fillStyle='#faf7eb';g.fillRect(0,0,1560,1000)
 for(const id of ids)await warmCoat(id);await foldedArt(1)
 for(let j=0;j<4;j++)for(let i=0;i<6;i++){const look=SKINS.findIndex(q=>q.id===ids[j]);if(look<0)continue
  Object.assign(state,{master:true,rough:false,mount:i>4,horse:1,showSkin:true,equippedSkin:ids[j],equippedWeapon:'moon'});state.time=2+i*.075;const run=i&&i<5?1:0
  const a=[-.72,-.4,-.4,.3,-1.4,-.5][i];for(let k=0;k<2;k++){g.save();g.beginPath();g.rect(i*260,j*250,260,250);g.clip();g.translate(i*260+130,j*250+(i>4?115:125));g.scale(i>4?3:4.1,i>4?3:4.1);if(!k)g.globalAlpha=0;person(g,look,0,'moon',.2,0,{angle:a,length:1,width:.9,coil:0,stride:run,lean:run*.2,sign:1,trail:0,echo:0,critical:false},'none','bare','');g.restore();if(!k)await new Promise(r=>setTimeout(r,20))}}
 return cv.toDataURL('image/jpeg',.9)
}).catch(e=>'FAIL '+e.message.slice(0,400))
if(r.startsWith('FAIL'))console.log(r);else (await import('node:fs')).writeFileSync(out,Buffer.from(r.split(',')[1],'base64'))
await p.evaluate(()=>{state.mount=false;state.activeTab='skins';state.inventory=false;document.querySelector('#store')?.click();state.activeTab='skins';renderShop()});await p.waitForTimeout(1500);await p.screenshot({path:'/tmp/skins.png'})
await b.close()
