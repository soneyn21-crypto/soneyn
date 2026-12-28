// 한 장면을 멈춰 두고 그리기 함수를 하나씩 꺼서 비용을 잰다
import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const [url='http://127.0.0.1:9102/index.html',ground='wuzhang',cut='snow',steps='330']=process.argv.slice(2)
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:390,height:760},hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,160)))
await p.addInitScript(()=>{let a=777;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})
await p.goto(url);await p.waitForTimeout(1800);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.waitForTimeout(800)
const r=await p.evaluate(async([ground,cut,steps])=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(1);setTrial(false);state.ownedWeapons.add('moon');Object.assign(state,{master:true,rough:false,showSkin:true,equippedSkin:'snowTiger',equippedWeapon:'moon',equippedSlash:cut,mount:true,horse:0});choose2(groundOf(ground));state.mode='rush';menu('rush');await new Promise(r=>setTimeout(r,400));document.querySelector('#overlayBtn').click();await new Promise(r=>setTimeout(r,2500));state.paused=false
 let a=0;for(let k=0;k<+steps;k++){const q=state.player;q.hp=q.maxHp=1e6;if(k%26===0){q.dashTime=0;if(k%130===0){q.x=190;q.y=300}fireBlade(900*Math.cos(a),900*Math.sin(a),k%3?1:.2);a+=2.4}state.time+=1/60;state.hitstop=0;update(1/120);update(1/120)}
 state.paused=true;const g=document.querySelector('#gameCanvas').getContext('2d'),flush=()=>g.getImageData(0,0,1,1)
 render();flush();await new Promise(r=>setTimeout(r,1500))
 const time=()=>{const v=[];for(let i=0;i<14;i++){const z=performance.now();render();flush();v.push(performance.now()-z)}v.sort((x,y)=>x-y);return v[4]}
 resizeCanvas();const base=[time(),time(),time()].sort((x,y)=>x-y)[1],out=[]
 const src=String(render)+String(typeof drawFighter==='function'?drawFighter:'')+String(typeof drawPaperArena==='function'?drawPaperArena:'')+String(typeof paintBlows==='function'?paintBlows:'')+String(typeof person==='function'?person:'')+String(typeof paintBrute==='function'?paintBrute:'')
 const names=[...new Set([...src.matchAll(/\b([a-zA-Z_$][\w$]*)\(/g)].map(m=>m[1]))]
 for(const n of names){let f;try{f=eval(n)}catch{continue}if(typeof f!=='function'||/^(render|if|for|update)$/.test(n))continue;try{eval(n+'=()=>undefined')}catch{continue}let t;try{t=time()}catch{t=NaN}eval(n+'=f');resizeCanvas();if(t===t){const z=time();out.push([n,+(z-t).toFixed(2)])}}
 return {base,foes:rush.foes.length,out:out.sort((x,y)=>y[1]-x[1]).slice(0,26)}},[ground,cut,steps])
console.log('기준',r.base.toFixed(1)+'ms','적',r.foes);console.log(r.out.map(x=>x.join(' ')).join(' | '));await p.screenshot({path:'/tmp/ui/ab.png'});await b.close()
