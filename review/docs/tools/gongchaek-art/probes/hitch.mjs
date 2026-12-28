// 전투 중 순간 멈춤: 처음 쓰는 그림과 되읽기를 부른 곳을 시각과 함께 적는다
import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const [ground='wuzhang',cut='snow',url='http://127.0.0.1:9047/index.html',secs='24']=process.argv.slice(2)
const b=await chromium.launch({executablePath:process.env.CHROME}),p=await(await b.newContext({viewport:{width:412,height:801},hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)))
await p.goto(url);await p.waitForTimeout(2500);await p.evaluate(()=>{owner.asked=true;document.querySelector('#enter').click()});await p.waitForTimeout(1500)
const r=await p.evaluate(async([ground,cut,secs])=>{const out=[],C=CanvasRenderingContext2D.prototype;let t0=performance.now(),on=false;const who=()=>new Error().stack.split('\n').slice(3,9).map(x=>x.trim().split(' ')[1]).filter(x=>x&&!/^http|eval/.test(x)).slice(0,5).join('<')
 const nm=i=>i.src?(i.src.startsWith('data:')?'data'+i.src.length+' '+i.naturalWidth+'x'+i.naturalHeight:i.src.split('/').pop()):i.width+'x'+i.height
 for(const f of ['drawImage','getImageData','putImageData']){const o=C[f];C[f]=function(...a){const z=performance.now(),x=o.apply(this,a),d=performance.now()-z;if(on&&d>4)out.push([Math.round(z-t0),f,+d.toFixed(0),f==='drawImage'?nm(a[0]):a.slice(-2).join('x'),who()]);return x}}
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());openVolume(1);setTrial(false);Object.assign(state,{master:true,rough:false,showSkin:true,equippedSkin:'snowTiger',equippedWeapon:'moon',equippedSlash:cut,mount:true,horse:0});choose2(groundOf(ground));state.mode='rush';menu('rush');await new Promise(r=>setTimeout(r,1200));document.querySelector('#overlayBtn').click();t0=performance.now();on=true
 let a=0,shot=0,last=t0,slow=[];while(performance.now()-t0<secs*1000){await new Promise(requestAnimationFrame);const q=performance.now();if(q-last>70)slow.push([Math.round(q-t0),Math.round(q-last)]);last=q;document.querySelectorAll('dialog[open]').forEach(d=>d.close());state.paused=false;const P=state.player;if(!P)continue;P.hp=P.maxHp=1e6;if(q-shot>430){shot=q;P.dashTime=0;fireBlade(900*Math.cos(a),900*Math.sin(a),a%3>1?1:.2);a+=2.4}}
 on=false;return {out,slow,파:rush.wave}},[ground,cut,+secs])
console.log('파',r.파,'70ms 넘은 순간',r.slow.map(x=>x.join(':')).join(' '));for(const x of r.out)console.log(x.join(' | '));await b.close()
