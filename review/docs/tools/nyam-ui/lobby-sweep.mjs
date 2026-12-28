import {createRequire} from "node:module";const {chromium}=createRequire("/home/claude/work/game/")("playwright-core")
const b=await chromium.launch({executablePath:process.env.CHROME});const errs=[];const [W,H]=process.argv.slice(2).map(Number)
const p=await (await b.newContext({viewport:{width:W,height:H},hasTouch:true,serviceWorkers:'block'})).newPage();p.on('pageerror',e=>errs.push(e.message.slice(0,160)))
await p.goto('http://127.0.0.1:8827/play/',{waitUntil:'domcontentloaded'});await p.waitForSelector('#boot',{state:'detached',timeout:80000});await p.waitForTimeout(1500)
await p.evaluate(()=>{const g=document.querySelector('#guest');if(g?.offsetParent)g.click()});await p.waitForTimeout(1200)
await p.evaluate(()=>{const S=nyamSys.state;S.tut.step='done';S.legacy=true;S.camp.prog=[400,0,0];S.gold=5e6;nyamSys.save?.();document.querySelectorAll('dialog[open]').forEach(d=>d.close())});await p.waitForTimeout(500)
const names=await p.evaluate(()=>[...document.querySelectorAll('button,[role=button]')].filter(e=>e.offsetParent&&!e.closest('dialog')).map(e=>(e.innerText||e.getAttribute('aria-label')||e.id||'').trim().replace(/\s+/g,' ').slice(0,14)).filter(Boolean))
console.log(W,'로비 단추',names.join(' | '));await p.screenshot({path:`/tmp/sw-${W}-0.png`})
let n=0;const clipped=[]
for(const name of ['설정','출석','미션','우편함','모험','출전 편성','상점','요리몬','영웅','레시피','족보','성장','친구 초대','시즌 패스','월간 패스']){
 const ok=await p.evaluate(name=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.querySelectorAll('.sysSheet,.sysPanel').forEach(e=>e.querySelector('.close,.sysClose')?.click());const e=[...document.querySelectorAll('button,[role=button]')].find(e=>e.offsetParent&&!e.closest('dialog')&&(e.innerText||e.getAttribute('aria-label')||e.id||'').trim().replace(/\s+/g,' ').slice(0,14)===name);if(!e)return false;e.click();return true},name)
 if(!ok)continue;await p.waitForTimeout(1300);n++;await p.screenshot({path:`/tmp/sw-${W}-${n}.png`})
 const bad=await p.evaluate(()=>{const out=[];for(const e of document.querySelectorAll('button,b,strong,h2,h3,small,span,p')){if(!e.offsetParent||e.children.length)continue;const r=e.getBoundingClientRect();if(!r.width||!e.textContent.trim())continue;if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflow!=='visible')out.push('잘림:'+e.textContent.trim().slice(0,16));if(r.right>innerWidth+2||r.bottom>innerHeight+2&&!e.closest('[style*=overflow],.scroll,dialog,.sysBody'))out.push('밖:'+e.textContent.trim().slice(0,16))}return [...new Set(out)].slice(0,6)})
 if(bad.length)clipped.push(name+' → '+bad.join(', '))
 // 돌아가기
 await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());[...document.querySelectorAll('button')].find(b=>b.offsetParent&&/^(닫기|뒤로|✕|×|X)$/.test(b.innerText.trim()))?.click()});await p.waitForTimeout(500)
 const home=await p.evaluate(()=>!document.querySelector('#homeScreen')?.hidden);if(!home){await p.evaluate(()=>{try{showHome()}catch{}});await p.waitForTimeout(600)}
}
console.log(W,'화면',n,'의심',clipped.length);for(const c of clipped)console.log('  ',c);console.log('오류',errs.length,errs.slice(0,4).join(' || '));await b.close()
