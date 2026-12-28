// node ride-scene.mjs <out.jpg> : every open mount under the hero at rest and in a dash, in both page styles, then the stable shelf.
import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const [,,out]=process.argv
const b=await chromium.launch({executablePath:process.env.CHROME});const p=await(await b.newContext({viewport:{width:390,height:760},deviceScaleFactor:1.5,hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack?.slice(0,300)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.addStyleTag({content:'#ownerBadge{display:none}'})
const r=await p.evaluate(async()=>{
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(1);setTrial(false);const cv=document.createElement('canvas');cv.width=8*200;cv.height=4*170;const g=cv.getContext('2d');g.fillStyle='#faf7eb';g.fillRect(0,0,1600,700)
 for(let i=0;i<8;i++){state.ownedHorses.add(String(i));await foldedArt(i)}
 for(const [row,master] of [[0,true],[1,true],[2,false],[3,false]])for(let i=0;i<8;i++){Object.assign(state,{master,rough:false,mount:true,horse:i,showSkin:false,equippedWeapon:'moon'});state.time=2.13+i*.07
  for(let k=0;k<2;k++){g.save();g.beginPath();g.rect(i*200,row*170,200,170);g.clip();g.translate(i*200+92,row*170+92);g.scale(2.6,2.6);if(!k)g.globalAlpha=0;const run=row%2;const st=getStats();person(g,st.skin.look,st.armor.tier,'moon',.2,0,run?{angle:-.4,length:1,width:1,coil:0,stride:1,lean:.3,sign:1,trail:0,echo:0,critical:false}:{angle:-.72,length:.9,width:.9,coil:0,stride:0,sign:1,trail:0,echo:0,critical:false},state.equippedArmor,'bare','');g.restore();if(!k)await new Promise(r=>setTimeout(r,30))}}
 return cv.toDataURL('image/jpeg',.9)
}).catch(e=>'FAIL '+e.message.slice(0,400))
if(r.startsWith('FAIL'))console.log(r);else (await import('node:fs')).writeFileSync(out,Buffer.from(r.split(',')[1],'base64'))
await p.evaluate(()=>{state.activeTab='horses';state.inventory=false;document.querySelector('#store')?.click();state.activeTab='horses';renderShop()});await p.waitForTimeout(1200);await p.screenshot({path:'/tmp/stable.png'})
await b.close()
