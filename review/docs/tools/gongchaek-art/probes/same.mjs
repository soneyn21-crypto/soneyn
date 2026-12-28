// 고치기 전과 후가 같은 그림인지: 같은 장면을 두 판에서 찍어 점마다 비교
import {createRequire} from 'node:module';import fs from 'node:fs'
const R=createRequire('/home/claude/work/game/x.js'),{chromium}=R('playwright-core'),sharp=R('sharp')
const b=await chromium.launch({executablePath:process.env.CHROME}),out=[]
for(const port of [9103,9047]){const p=await(await b.newContext({viewport:{width:412,height:801},deviceScaleFactor:2,hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)))
 await p.addInitScript(()=>{let a=12345;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})
 await p.goto('http://127.0.0.1:'+port+'/index.html');await p.waitForTimeout(1800);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.waitForTimeout(900);const s=[]
 await p.addStyleTag({content:'*{animation:none!important;transition:none!important}#ownerBadge{display:none!important}'})
 await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(1);lobby()});await p.waitForTimeout(900);s.push(await p.screenshot())
 await p.evaluate(()=>menu('rush'));await p.waitForTimeout(600);s.push(await p.screenshot())
 await p.evaluate(async()=>{document.querySelector('#overlayBtn').click();await new Promise(r=>setTimeout(r,1500));state.paused=true;state.time=1000;rush.foes.length=0;state.texts=[];state.sparks=[];if(state.player){state.player.x=190;state.player.y=290;state.player.vx=state.player.vy=0}state.shake=0;for(let i=0;i<8;i++)render()});await p.waitForTimeout(500);s.push(await p.screenshot());out.push(s)}
for(let i=0;i<3;i++){const [a,c]=await Promise.all([out[0][i],out[1][i]].map(x=>sharp(x).removeAlpha().raw().toBuffer()));let n=0,m=0,sum=0;for(let k=0;k<a.length;k++){const d=Math.abs(a[k]-c[k]);sum+=d;if(d>8)n++;m=Math.max(m,d)}console.log(['로비','사냥터','전장'][i],'평균차',(sum/a.length).toFixed(3),'크게 다른 점',(n/a.length*100).toFixed(3)+'%','최대',m);fs.writeFileSync('/tmp/ui/sm'+i+'a.png',out[0][i]);fs.writeFileSync('/tmp/ui/sm'+i+'b.png',out[1][i])}
await b.close()
