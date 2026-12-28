import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const b=await chromium.launch({executablePath:process.env.CHROME});const p=await(await b.newContext({viewport:{width:390,height:760},hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack?.slice(0,300)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()})
console.log(await p.evaluate(()=>{const o={};for(const [k,l] of [['weapons',WEAPONS],['armor',ARMORS],['shields',SHIELDS],['looks',SKINS],['trails',TRAILS]]){const x=l.filter(i=>i.price>0&&i.price<1e6);o[k]=[x.length,x.reduce((a,i)=>a+i.price,0),Math.max(...x.map(i=>i.price))]}return JSON.stringify(o)}).catch(e=>e.message.slice(0,200)))
for(const [g,xp,wp,sec] of [['zhuo',5,'han',120],['luoyang',60,'saber',120],['chibi',180,'cross',120],['wuzhang',300,'silver',120],['jianye',450,'yitian',120]]){
 await p.evaluate(([g,lv,wp])=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(1);setTrial(false);state.xp=xpAt(lv);choose2(groundOf(g));Object.assign(state,{master:false,rough:false,equippedWeapon:wp,mount:false});menu('rush')},[g,xp,wp]).catch(e=>console.log(e.message.slice(0,200)));await p.waitForTimeout(300);await p.evaluate(()=>document.querySelector('#overlayBtn').click());await p.waitForTimeout(700)
 console.log(g,await p.evaluate(async sec=>{const C0=state.coins;state.paused=false;const c0=state.coins,x0=state.xp,P=state.player;let hurt=0
  for(let k=0;k<sec*60;k++){if(k%24===0){const t=rush.foes.filter(f=>f.hp>0).sort((a,c)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(c.x-P.x,c.y-P.y))[0];if(t){const d=Math.hypot(t.x-P.x,t.y-P.y);if(d>95){P.x+=(t.x-P.x)*(1-80/d);P.y+=(t.y-P.y)*(1-80/d)}}if(t)fireBlade(t.x-P.x,t.y-P.y,k%48?.45:1)}if(P.hp<P.maxHp*.35){hurt++;P.hp=P.maxHp}state.time+=1/60;update(1/60);if(k%240==0)await new Promise(r=>setTimeout(r,0))}
  state.paused=true;return JSON.stringify({perMin:Math.round((state.coins-c0)/sec*60),heads:rush.count,wave:rush.wave,heals:hurt,brutesFelled:rush.felled})},sec))
}
console.log(await p.evaluate(()=>grounds.map(g=>g.lv+':'+(coinEach(g)*100).toFixed(0)).join(' ')).catch(e=>e.message.slice(0,90)));await b.close()
