// node last-bot.mjs [tries] : a plain hand plays the last page of volume one with the strength the book expects there.
import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const tries=+(process.argv[2]||6)
const b=await chromium.launch({executablePath:process.env.CHROME});const p=await(await b.newContext({viewport:{width:390,height:760},hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack?.slice(0,300)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()})
console.log(await p.evaluate(async tries=>{
 const out=[]
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(1);setTrial(false);Object.assign(state,{master:true,rough:false,mount:false,equippedWeapon:'willow',equippedSlash:'pen',difficulty:0,stage:650,unlocked:651});state.ownedWeapons.add('willow')
 let lo=0,best;for(const xp of [0,1e4,1e5,3e5,1e6,3e6,1e7,1e8]){state.xp=xp;const st=getStats();best=[xp,st.atk,st.def,st.hp];if(st.atk>=250)break}
 out.push('능력 '+best.join('/')+' 적 '+[page(650).hp,page(650).atk].join('/'))
 for(let n=0;n<tries;n++){
  state.stage=650;menu('solo');await new Promise(r=>setTimeout(r,300));document.querySelector('#overlayBtn').click();await new Promise(r=>setTimeout(r,500));breathe=0;interlude.hidden=true;document.querySelectorAll('dialog[open]').forEach(d=>d.close());state.paused=false
  const P=state.player,e=[best[1],best[2],best[3]];let t=0,phase=[];const st=getStats();const k=567/st.hp;P.maxHp=P.hp=567;const w=WEAPONS.find(w=>w.id==='willow');w.atk0??=w.atk;w.atk=w.atk0+Math.max(0,252-best[1])
  let last=0,res='시간초과';for(let i=0;i<120*240;i++){const q=fellPace();update(q/120);state.time+=q/120;t+=q/120
   if(march.phase>last){last=march.phase;phase.push(t.toFixed(0)+'초')}
   if(afterKO||state.paused){res=P.hp>0&&!rush.foes.some(f=>f.officer)&&march.onFoot?'승':'패';break}
   if(i%6===0&&P.dashTime<=0&&!(i%36)){const car=rush.foes.find(f=>f.brute==='marshal')??rush.foes.find(f=>f.officer),near=rush.foes.filter(f=>f.hp>0).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y))[0],f=(i%108===0?near:car)??near;if(f){const a=Math.atan2(f.y-P.y,f.x-P.x)+(Math.random()-.5)*.5;fireBlade(150*Math.cos(a),150*Math.sin(a),Math.random()*.7)}}}
  out.push(res+' '+t.toFixed(0)+'초 남은체력 '+Math.round(P.hp/P.maxHp*100)+'% 국면 '+phase.join(',')+(march.onFoot?' 하차':'')+' 두예 '+Math.round((rush.foes.find(f=>f.brute==='marshal'||f.officer)?.hp??0)))
  afterKO=undefined;state.paused=true
 }
 return out.join('\n')
},tries).catch(e=>'FAIL '+e.message.slice(0,400)))
await b.close()
