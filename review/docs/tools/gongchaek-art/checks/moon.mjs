import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const b=await chromium.launch({executablePath:process.env.CHROME});const p=await(await b.newContext({viewport:{width:390,height:760},deviceScaleFactor:2,hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack?.slice(0,300)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.addStyleTag({content:'#ownerBadge{display:none}'})
let i=0
for(const [look,horse,wp] of JSON.parse(process.argv[2])){
 const r=await p.evaluate(async([look,horse,wp])=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(2);setTrial(false);Object.assign(state,{master:true,rough:false,showSkin:true,equippedSkin:look,equippedWeapon:wp,mount:horse>0,horse});await warmCoat(look);warmMount(horse);await new Promise(r=>setTimeout(r,500));nightGo(3+Math.floor(Math.random()*4));await new Promise(r=>setTimeout(r,300));document.querySelectorAll('.nightSheet').forEach(d=>d.click());await new Promise(r=>setTimeout(r,1700));document.querySelectorAll('.nightSheet').forEach(d=>{d.close?.();d.remove()});const t0=performance.now();state.paused=false;const P=state.player;if(!P)return 'no player';P.maxHp=P.hp=1e7;for(let k=0;k<30;k++){state.time+=1/60;update(1/60)}P.x=190;P.y=290;render();state.paused=true;return night.on+' '+Math.round(performance.now()-t0)},[look,horse,wp]).catch(e=>e.message.slice(0,200))
 console.log(look,r);await p.waitForTimeout(150);await p.screenshot({path:`/tmp/he0${i++}.png`,clip:{x:40,y:230,width:300,height:300}})
}
await b.close()
