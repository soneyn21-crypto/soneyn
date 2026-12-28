import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const b=await chromium.launch({executablePath:process.env.CHROME});const p=await(await b.newContext({viewport:{width:390,height:700},hasTouch:true})).newPage();p.on('pageerror',e=>console.log('ERR',e.stack?.slice(0,300)));p.on('dialog',d=>d.accept())
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1800)
console.log(await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),out=[];owner.asked=true;document.querySelector('#enter').click();openVolume(1);
 state.ownedSkins.delete('reaper');state.ownedTrails.delete('cut-wave');state.ownedHorses.delete('18');state.showSkin=false;state.ownedWeapons.delete('sunsin');
 const see=async tag=>{for(let k=0;k<30&&!document.querySelector('#unveil');k++)await w(100);const u=document.querySelector('#unveil');out.push(tag+': '+(u?u.querySelector('b').textContent+' / '+u.querySelector('h3').textContent+' / '+u.querySelector('p').textContent+' / '+u.querySelector('.take').textContent:'없음 '+[...document.querySelectorAll('dialog[open]')].map(d=>d.id||d.textContent.slice(0,60)).join('|')));if(u){await w(900);u.click();await w(1500);u.querySelector('.take').click();await w(600);out.push(document.querySelector('#unveil')?'안 닫힘':'닫힘')}}
 (typeof buyAll2=="function"?buyAll2:buyAll)({look:'reaper',cut:'wave',mount:'18'},()=>true,()=>{});await w(500);document.querySelector('#bundle .buy').click();await see('세트');out.push([state.equippedSkin,state.horse,state.equippedSlash].join())
 offer('sunsin');await w(500);[...document.querySelectorAll('dialog[open] button')].find(b=>/가상|구매/.test(b.textContent))?.click();await see('명검');out.push(state.equippedWeapon);return out.join('\n')}).catch(e=>e.message.slice(0,400)))
await b.close()
