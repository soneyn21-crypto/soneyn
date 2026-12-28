import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const b=await chromium.launch({executablePath:process.env.CHROME});const p=await(await b.newContext({viewport:{width:390,height:760},hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack?.slice(0,300)));p.on('response',r=>r.status()>=400&&console.log(r.status(),r.url()))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click();openVolume(1);setTrial(false);choose2(groundOf('hulao'));Object.assign(state,{master:true,rough:false,showSkin:true,equippedSkin:'navy',equippedWeapon:'moon',mode:'rush'});menu('rush')});await p.waitForTimeout(400);await p.evaluate(()=>document.querySelector('#overlayBtn').click());await p.waitForTimeout(1500)
const ids=process.argv[2].split(',');let i=0
for(const id of ids){
 const ok=await p.evaluate(async id=>{for(let k=0;k<40;k++){const c=heroInk.call();if(c===id)return true;await new Promise(r=>setTimeout(r,250))}return false},id)
 await p.evaluate(()=>{state.paused=true});await p.waitForTimeout(9000);await p.evaluate(id=>{state.paused=false;rush.delay=0;clearBrutes();const P=state.player;P.maxHp=P.hp=1e7;const f=rush.foes.find(x=>!x.brute);rush.foes=rush.foes.filter(x=>!x.brute).slice(0,4);const g=createFighter(false,130,200,1000);g.unit=f.unit;rush.foes.push(makeBrute(g,id));P.x=240;P.y=300},id)
 for(const s of [.7,.95,.35,.42,.42,.35,.4]){await p.evaluate(async s=>{state.paused=false;const P=state.player;for(let k=0;k<s*60;k++){P.hp=P.maxHp;state.time+=1/60;update(1/120);update(1/120)}render();state.paused=true},s);await p.screenshot({path:`/tmp/he${String(i++).padStart(2,'0')}.png`,clip:{x:0,y:110,width:390,height:470}})}
 if(!ok)console.log(id,'not ready')
}
console.log(i);await b.close()
