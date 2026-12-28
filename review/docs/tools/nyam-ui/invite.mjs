// node invite.mjs [url] : 친구 초대를 처음부터 끝까지. 초대한 사람과 초대받은 사람을 서로 다른 브라우저 저장으로 돌린다.
// 실패하면 종료 코드 1. 그림: /tmp/inv_*.png
import {createRequire} from "node:module";const {chromium}=createRequire("/home/claude/work/game/")("playwright-core")
const url=process.argv[2]||'http://127.0.0.1:8827/play/',b=await chromium.launch({executablePath:process.env.CHROME}),w=n=>new Promise(r=>setTimeout(r,n));let bad=0
const ok=(n,v,more='')=>{console.log((v?'ok ':'틀림 ')+n+(more?'  '+more:''));if(!v)bad++}
async function person(hash='',size=[915,412],old=true){
 const c=await b.newContext({viewport:{width:size[0],height:size[1]},hasTouch:true,serviceWorkers:'block',permissions:['clipboard-read','clipboard-write']}),p=await c.newPage();p.errors=[];p.on('pageerror',e=>p.errors.push(e.message.slice(0,160)))
 p.ev=(f,a)=>p.evaluate(f,a);p.clear=()=>p.ev(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()))
 p.boot=async()=>{await p.waitForSelector('#boot',{state:'detached',timeout:80000});await w(900);await p.ev(()=>{const g=document.querySelector('#guest');if(g?.offsetParent)g.click()});await w(1300);await p.clear()}
 await p.goto(url+hash,{waitUntil:'domcontentloaded'});await p.boot()
 if(old){await p.ev(()=>{const S=nyamSys.state;S.tut.step='done';S.legacy=true;S.camp.prog[0]=30;nyamSys.save()});await w(600);await p.reload({waitUntil:'domcontentloaded'});await p.boot()}
 return p}
const A=await person(),me=await A.ev(()=>nyamSys.inviteInfo().me)
ok('내 번호 여섯 자리',/^[A-Z2-9]{6}$/.test(me),me)
ok('로비에 단추',await A.ev(()=>!!document.querySelector('#playMenu .inviteAward')?.offsetParent));await A.screenshot({path:'/tmp/inv_lobby.png'})
await A.ev(()=>document.querySelector('.inviteAward').click());await w(700);await A.screenshot({path:'/tmp/inv_open.png'})
const R=f=>A.ev(f=>{const r=document.querySelector('dialog.nyInvite>div').shadowRoot;return new Function('r','return ('+f+')(r)')(r)},f.toString())
ok('창이 화면 안',await A.ev(()=>{const q=document.querySelector('dialog.nyInvite').getBoundingClientRect();return q.left>=0&&q.top>=0&&q.right<=innerWidth&&q.bottom<=innerHeight}))
ok('글이 넘치지 않음',await R(r=>[...r.querySelectorAll('.row,.head,.count,.say,button:not(.x)')].every(e=>e.scrollWidth<=e.clientWidth+1&&e.scrollHeight<=e.clientHeight+2)),await R(r=>[...r.querySelectorAll('.row,.head,.count,.say,button:not(.x)')].filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+2).map(e=>e.className+':'+e.textContent.slice(0,12)).join(' / ')))
await R(r=>r.querySelector('.side button').click());await w(400)
const sent=await A.ev(()=>navigator.clipboard.readText());ok('초대 글에 내 링크',sent.includes('#invite='+me),sent.split('\n').pop())
// 초대받은 새 사람
const B=await person('#invite='+me,[915,412],false)
ok('친구: 환영 선물이 우편에',await B.ev(()=>nyamSys.state.invite.by.length===6&&nyamSys.state.mail.some(m=>m.id==='inviteWelcome'&&!m.claimed)))
ok('친구: 주소에서 번호가 지워짐',!(await B.ev(()=>location.hash)))
ok('친구: 아직 고마워 코드 없음',await B.ev(()=>nyamSys.inviteInfo().thanks===''))
ok('친구: 두 번 초대받지 못함',await B.ev(()=>nyamSys.inviteAccept('ABCDEF')==='already'))
const before=await B.ev(()=>nyamSys.state.tickets);await B.ev(()=>nyamSys.mailClaim('inviteWelcome'));ok('친구: 선물 받음',await B.ev(b=>nyamSys.state.tickets===b+10,before))
await B.ev(()=>{nyamSys.state.camp.prog[0]=10;nyamSys.save()});const thanks=await B.ev(()=>nyamSys.inviteInfo().thanks)
ok('친구: 1-10을 깨면 코드가 나옴',/^[A-Z2-9]{6}-[A-Z2-9]{6}-[A-Z2-9]{5}$/.test(thanks)&&thanks.startsWith(me),thanks)
ok('친구: 내 코드를 내가 못 씀',await B.ev(t=>!!nyamSys.inviteRedeem(t).why,thanks))
// 초대한 사람이 코드를 넣는다
const was=await A.ev(()=>[nyamSys.state.tickets,nyamSys.state.eventTickets])
for(const [text,want] of [['',/끝까지/],['AAAAAA-BBBBBB-CCCCC',/맞지 않/],[thanks.replace(/.$/,c=>c==='A'?'B':'A'),/맞지 않/]]){await R(`r=>{r.querySelector('input').value=${JSON.stringify(text)};r.querySelector('.code button').click()}`);await w(250);ok('틀린 코드 거절: '+(text||'빈칸').slice(0,8),want.test(await R(r=>r.querySelector('.say').textContent)))}
await R(`r=>{r.querySelector('input').value=${JSON.stringify(' '+thanks.toLowerCase()+' ')};r.querySelector('.code button').click()}`);await w(900);await A.screenshot({path:'/tmp/inv_got.png'})
const now=await A.ev(()=>[nyamSys.state.tickets,nyamSys.state.eventTickets,nyamSys.state.invite.friends.length]);ok('보상 들어옴',now[0]===was[0]+5&&now[1]===was[1]+1&&now[2]===1,now.join())
await A.clear();await A.ev(()=>nyamInvite.open());await w(500)
await R(`r=>{r.querySelector('input').value=${JSON.stringify(thanks)};r.querySelector('.code button').click()}`);await w(300);ok('같은 친구 두 번은 안 됨',/이미 받은/.test(await R(r=>r.querySelector('.say').textContent))&&(await A.ev(()=>nyamSys.state.tickets))===now[0])
// 열 명에서 멈추고, 세 명과 열 명 덤은 한 번씩만
const made=await A.ev(me=>{const abc='ABCDEFGHJKMNPQRSTUVWXYZ23456789',sum=(by,who)=>{let h=2166136261;for(const c of by+'>'+who+'#nyam-invite-1'){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}let v='';for(let i=0;i<5;i++){v+=abc[h%abc.length];h=Math.floor(h/abc.length)}return v};const out=[];for(let i=0;i<11;i++){const who='FRND'+abc[i]+abc[i+3];out.push(nyamSys.inviteRedeem(me+'-'+who+'-'+sum(me,who)))}return [out.filter(o=>o.got).length,out[1].got.length,out[8].got.length,out.at(-1).why,nyamSys.state.invite.friends.length,nyamSys.state.invite.bonus.join()]},me)
ok('열 명에서 멈춤',made[0]===9&&made[4]===10&&/열 명/.test(made[3]),made.join(' | '));ok('세 명 덤과 열 명 덤',made[1]===2&&made[2]===2&&made[5]==='3,10')
await A.reload({waitUntil:'domcontentloaded'});await A.boot();ok('다시 켜도 그대로',await A.ev(()=>nyamSys.state.invite.friends.length===10))
ok('이미 하던 사람은 초대받지 못함',await A.ev(()=>nyamSys.inviteAccept('ABCDEF')==='old'))
ok('자기 번호로는 안 됨',await B.ev(()=>{const S=nyamSys;return true})&&await A.ev(m=>nyamSys.inviteAccept(m)==='self',me))
// 화면 크기마다 창이 반듯한지
for(const size of [[640,320],[1280,591]]){const P=await person('',size);await P.ev(()=>nyamInvite.open());await w(700);await P.screenshot({path:`/tmp/inv_${size[0]}.png`})
 ok(size.join('x')+' 창',await P.ev(()=>{const d=document.querySelector('dialog.nyInvite'),q=d.getBoundingClientRect(),r=d.firstChild.shadowRoot;return q.left>=0&&q.top>=0&&q.right<=innerWidth&&q.bottom<=innerHeight&&[...r.querySelectorAll('.row,.head,.count,.say,button:not(.x)')].every(e=>e.scrollWidth<=e.clientWidth+1&&e.scrollHeight<=e.clientHeight+2)}));ok(size.join('x')+' 단추',await P.ev(()=>{const q=document.querySelector('.inviteAward').getBoundingClientRect(),o=[...document.querySelectorAll('#playMenu button')].filter(e=>e.offsetParent&&!e.closest('.passAwards')&&!e.contains(document.querySelector('.inviteAward'))).map(e=>e.getBoundingClientRect());return q.width>20&&!o.some(y=>Math.min(q.right,y.right)-Math.max(q.left,y.left)>3&&Math.min(q.bottom,y.bottom)-Math.max(q.top,y.top)>3)}));await P.close()}
ok('오류 없음',!A.errors.length&&!B.errors.length,[...A.errors,...B.errors].join(' / '))
await b.close();console.log(bad?'친구 초대 '+bad+'곳 틀림':'친구 초대 통과');process.exit(bad?1:0)
