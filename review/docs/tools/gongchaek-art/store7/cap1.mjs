import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const b=await chromium.launch({executablePath:process.env.CHROME});const p=await(await b.newContext({viewport:{width:390,height:693},deviceScaleFactor:3.4,hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack?.slice(0,200)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.waitForTimeout(500);await p.addStyleTag({content:'[class*=owner],[id*=owner]{display:none!important}'})
// name vol page/wave look weapon cut frames x y ax ay q
const S=[JSON.parse(process.argv[2])]
for(const s of S){
 await p.evaluate(s=>{document.querySelectorAll('.nightSheet').forEach(d=>d.remove());Object.assign(state,{master:true,rough:false,showSkin:true,equippedSkin:s.look,equippedWeapon:s.w,equippedSlash:s.cut,mount:false});warmCoat(s.look);warmFury(s.cut);warmMyth(s.w);if(s.vol===2)nightGo(s.at);else menu('rush')},s);await p.waitForTimeout(900)
 if(s.vol===1)await p.evaluate(()=>document.querySelector('#overlayBtn').click());await p.waitForTimeout(1500)
 await p.evaluate(()=>{document.querySelectorAll('.nightSheet').forEach(d=>{d.close?.();d.remove()});document.querySelectorAll('dialog[open]').forEach(d=>d.close())});await p.waitForTimeout(300)
 const n=await p.evaluate(s=>{state.paused=false;if(s.vol===1)rush.wave=s.at;let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647
  for(let k=0;k<(s.run??360);k++){state.player.hp=state.player.maxHp=1e7;state.player.x=s.x;state.player.y=s.y;state.time+=1/60;update(1/60)}
  const P=state.player;P.x=s.x;P.y=s.y;P.hp=P.maxHp;rush.foes.forEach((f,i)=>{if(s.ring){const a=s.ring[0]+(s.ring[1]-s.ring[0])*rnd(),d=(s.gap||48)+s.ring[2]*Math.sqrt(rnd());f.x=Math.max(40,Math.min(340,P.x+Math.cos(a)*d));f.y=Math.max(70,Math.min(520,P.y+Math.sin(a)*d))}})
  clearMyth?.();fireBlade(s.ax,s.ay,s.q);state.paused=true;if(s.quiet)state.texts=state.texts.filter(t=>/^[0-9,]+$/.test(t.text));return rush.foes.length},s).catch(e=>e.message.slice(0,200))
 console.log(s.n,n);let at=0;for(const f of [].concat(s.f)){await p.evaluate(([n,q])=>{state.paused=false;for(let k=0;k<n;k++){state.player.hp=state.player.maxHp=1e7;state.time+=1/60;update(1/60)}state.paused=true;if(q)state.texts=state.texts.filter(t=>/^[0-9,]+$/.test(t.text));state.shake=0;for(const t of state.texts)t.life=Math.min(t.life,.5);document.querySelector('#ownerBadge')?.remove();render()},[f-at,1]);at=f;const box=await p.evaluate(()=>{const r=document.querySelector('#game,canvas')?.getBoundingClientRect(),w=document.querySelector('.arena-wrap').getBoundingClientRect();return {x:0,y:w.y,width:390,height:w.height}});if(!s.box)console.log(JSON.stringify(s.box=box));await p.screenshot({path:'/tmp/cap-'+s.n+'-'+f+'.png',clip:box})}
}
await b.close()
