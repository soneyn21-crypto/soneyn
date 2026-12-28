// 한 프레임에 화판에 무엇을 얼마나 그리는지 센다: node ops.mjs [ground] [slash] [skin] [vol]
import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const [ground='hulao',cut='snow',skin='snowTiger',vol='1']=process.argv.slice(2)
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:390,height:800},deviceScaleFactor:3,hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)))
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1800);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.waitForTimeout(800)
const r=await p.evaluate(async([ground,cut,skin,vol])=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(+vol);setTrial(false);Object.assign(state,{master:true,rough:false,showSkin:true,equippedSkin:skin,equippedWeapon:'moon',equippedSlash:cut,mount:false})
 choose2(groundOf(ground));state.mode='rush';menu('rush');await new Promise(r=>setTimeout(r,400));document.querySelector('#overlayBtn').click();await new Promise(r=>setTimeout(r,1500))
 state.paused=true;const P=state.player,step=()=>{P.hp=P.maxHp=1e6;state.time+=1/60;state.hitstop=0;update(1/120);update(1/120)}
 state.paused=false;for(let k=0;k<300;k++)step();P.x=190;P.y=300;P.dashTime=0;fireBlade(900,300,1);for(let k=0;k<14;k++){step();render()}
 const C=CanvasRenderingContext2D.prototype,log={},main=document.querySelector('#gameCanvas'),who=()=>{const l=new Error().stack.split('\n').slice(3,7).map(x=>x.trim().split(' ')[1]?.replace('index.html','')).filter(x=>x&&!/^http/.test(x));return l.slice(0,2).join('<')}
 const add=(k,a=0)=>{const o=log[k]??={n:0,a:0};o.n++;o.a+=a}
 const area=(c,w,h)=>{const m=c.getTransform();return Math.abs(w*h*(m.a*m.d-m.b*m.c))}
 const D=C.drawImage;C.drawImage=function(i,...a){const [w,h]=a.length>4?[a[6],a[7]]:a.length>2?[a[2],a[3]]:[i.width,i.height];add('그림 '+(this.canvas===main?'':'밖 ')+this.globalCompositeOperation+' '+(i.tagName||i.constructor.name)[0]+' '+who(),area(this,w,h));return D.call(this,i,...a)}
 for(const f of ['fill','stroke','clip','fillText','strokeText','fillRect','clearRect','getImageData','putImageData']){const o=C[f];C[f]=function(...a){let w=0;if(f==='fillRect'||f==='clearRect')w=area(this,a[2],a[3]);add(f+' '+(this.canvas===main?'':'밖 ')+(this.shadowBlur?'그림자 ':'')+(this.filter!=='none'?'필터 ':'')+who(),w);return o.apply(this,a)}}
 const mk=document.createElement;document.createElement=function(t){if(t==='canvas')add('새 화판 '+who());return mk.apply(document,arguments)}
 const N=60;for(let k=0;k<N;k++){if(k%24===0){P.dashTime=0;fireBlade(900*Math.cos(k),900*Math.sin(k),1)}step();render()}
 const px=main.width*main.height;return {px:main.width+'x'+main.height,foes:rush.foes.length,rows:Object.entries(log).map(([k,o])=>[k,+(o.n/N).toFixed(1),+(o.a/N/px).toFixed(2)])}
},[ground,cut,skin,vol])
console.log(r.px,'적',r.foes);const R=r.rows;console.log('--- 넓이 큰 것 (화면 몇 장분)');console.log(R.sort((a,b)=>b[2]-a[2]).slice(0,22).map(x=>x[2]+'장 '+x[1]+'번 '+x[0]).join('\n'));console.log('--- 횟수 많은 것');console.log(R.sort((a,b)=>b[1]-a[1]).slice(0,28).map(x=>x[1]+'번 '+x[0]).join('\n'));console.log('--- 화판 밖·새 화판');console.log(R.filter(x=>/밖|새 화판|getImage/.test(x[0])).slice(0,20).map(x=>x[1]+'번 '+x[2]+' '+x[0]).join('\n'));console.log('합계 넓이',R.reduce((a,x)=>a+x[2],0).toFixed(1));await b.close()
