// 로비는 한 화면에 주인공 하나, 큰 단추 하나다(대표 2026-12-28 "공책게임이 좀 어수선해"). 단추가 다시 불어나면 여기서 멈춘다.
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const url=process.env.URL??'http://127.0.0.1:9047/index.html'
const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{})
for(const [w,h] of [[360,640],[390,844],[412,915],[844,390]]){
 const p=await(await b.newContext({viewport:{width:w,height:h},hasTouch:true,serviceWorkers:'block'})).newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000)
 await p.goto(url);await p.waitForTimeout(1200)
 // 첫날: 할 일은 하나뿐이고, 난이도와 보상은 아직 없다.
 await p.evaluate(()=>{state.unlocked=1;state.stage=1;state.routes=[1,1,1,1];document.querySelector('#enter').click();document.querySelectorAll('dialog[open]').forEach(d=>d.close());lobby()});await p.waitForTimeout(400)
 const seen=()=>p.evaluate(()=>{
  const shown=e=>e.checkVisibility(),main=[...document.querySelectorAll('#lobby button')].filter(shown),every=[...document.querySelectorAll('button')].filter(shown).filter(e=>!e.closest('#ownerDesk')&&!/^owner/.test(e.id))
  const box=s=>{const r=document.querySelector(s).getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]},l=document.querySelector('#lobby')
  const go=document.querySelector('#continue').getBoundingClientRect(),low=document.querySelector('nav').checkVisibility()?box('nav')[1]:innerHeight
  const ink=(()=>{const c=document.querySelector('#lobbyHero'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=40)n+=d[i]>40;return n})()
  return {all:every.length,names:every.map(e=>e.id||e.className||e.textContent.slice(0,9)),main:main.map(e=>e.id||e.dataset.volume),big:main.filter(e=>e.classList.contains('btn-primary')||e.id==='campReturn').length,spill:l.scrollHeight-l.clientHeight,hero:box('#lobbyHero'),ink,go:go.bottom<=low+1,level:document.querySelector('#level').textContent,line:document.querySelector('#lobbyStats').innerText}})
 const first=await seen();assert.ok(!first.main.includes('level')&&!first.main.includes('openBenefits'),'첫날 로비 '+first.main);assert.ok(first.go&&first.ink>500)
 await p.evaluate(()=>{state.routes=[216,120,1,1];state.unlocked=216;state.difficulty=0;lobby()});await p.waitForTimeout(1200)
 await p.evaluate(()=>document.querySelector('.tourSkip')?.click());await p.waitForTimeout(300)
 for(const v of [1,2,3]){
  if(v>1){await p.evaluate(v=>document.querySelector(`#lobby .volumeTabs [data-volume="${v}"]`)?.click(),v);await p.waitForTimeout(1200);await p.evaluate(()=>{document.querySelectorAll('.nightSheet,#ending').forEach(d=>d.remove());lobby()});await p.waitForTimeout(500)}
  const s=await seen(),at=`${w}x${h} ${v}권`
  assert.ok(s.all<=14,at+' 누를 것 '+s.all+'개: '+s.names);assert.equal(s.big,1,at+' 큰 단추');assert.ok(s.spill<=1,at+' 넘침 '+s.spill);assert.ok(s.go,at+' 이어하기가 가려짐')
  assert.ok(s.hero[3]-s.hero[1]>=(h<500?90:h*.18)&&s.ink>500,at+' 주인공 '+s.hero);assert.match(s.level,/^난이도 · /);assert.equal(s.line.split('\n').length,1)
 }
 // 난이도는 로비에서 열고 로비로 돌아온다.
 await p.evaluate(()=>{openVolume(1);lobby()});await p.waitForTimeout(300);await p.tap('#level');await p.evaluate(()=>[...document.querySelectorAll('dialog[open] button')].find(x=>/노말/.test(x.textContent)).click());await p.waitForTimeout(300)
 assert.ok(await p.evaluate(()=>document.body.classList.contains('lobby')&&state.difficulty===1&&/노말/.test(document.querySelector('#level').textContent)))
 // 옮긴 것은 모두 새 자리에서 열린다.
 await p.tap('#resetBtn');for(const id of ['books','backTitle','tourAgain'])assert.ok(await p.isVisible('#'+id),id);assert.ok(await p.isVisible('#styles'));assert.ok(!await p.isVisible('#leave'))
 await p.tap('#backTitle');assert.ok(await p.evaluate(()=>document.body.classList.contains('cover')&&!document.querySelector('dialog[open]')));await p.tap('#enter');await p.waitForTimeout(400)
 await p.tap('#gear');assert.ok(await p.isVisible('#renown'));assert.deepEqual(errors,[]);await p.close()
}
// 전투: 위 줄에는 정지 하나, 일시정지에는 넷만. 권을 바꾸면 종이에 비치는 이름도 바뀐다.
{const p=await(await b.newContext({viewport:{width:360,height:640},hasTouch:true,serviceWorkers:'block'})).newPage();await p.goto(url);await p.waitForTimeout(1200)
 await p.evaluate(()=>{document.querySelector('#enter').click();document.querySelectorAll('dialog[open]').forEach(d=>d.close());state.routes=[216,1,1,1];state.unlocked=216;openVolume(2);lobby();document.querySelector('#continue').click()});await p.waitForSelector('.nightSkip',{timeout:6000})
 await p.click('.nightSkip');await p.waitForFunction(()=>document.body.classList.contains('playing')&&!document.querySelector('.nightSheet'),null,{timeout:6000})
 assert.ok(!await p.isVisible('#home')&&!await p.isVisible('#soundBtn'));await p.click('#resetBtn');await p.waitForTimeout(200)
 const four=await p.evaluate(()=>[...document.querySelectorAll('#settings button')].filter(e=>e.checkVisibility()).map(e=>e.id));assert.deepEqual(four.sort(),['hush','leave','moreSet','resume','saveExit']);await p.click('#moreSet');assert.ok(await p.isVisible('#sensitivity'));await p.close()}
await b.close();console.log('PASS lobby: 주인공 하나, 큰 단추 하나')
