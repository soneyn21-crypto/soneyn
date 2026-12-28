import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const b=await chromium.launch({executablePath:process.env.CHROME});const p=await(await b.newContext({viewport:{width:731,height:1300}})).newPage()
await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1200);await p.evaluate(()=>document.querySelector('#ownerBadge')?.remove())   // the game's own hand font is loaded here
const d=f=>'data:image/png;base64,'+readFileSync(f).toString('base64')
// crop: centre x,y and width in game units
const S=[
 {n:1,f:'fire-8',c:[182,308,290],t:['수업 시간에 그리던 낙서가','이렇게 컸습니다'],hot:1},
 {n:2,f:'ship-30',c:[175,376,340],t:['한 번 당기면','거북선이 밀고 들어온다'],hot:1},
 {n:3,f:'dark-5',c:[200,262,300],t:['공책 뒷장을 넘기면','저승이 나온다'],hot:1,dark:1},
 {n:4,f:'bolt-9',c:[172,300,275],t:['연필 끝에서 치던 번개가','진짜로 친다'],hot:1},
 {n:5,f:'ink-8',c:[180,287,300],t:['먹물 한 방울에','한 부대가 지워진다'],hot:1},
 {n:7,f:'hell-4',c:[185,320,340],t:['저승차사가 이름을 묻거든','베고 지나가라'],hot:1,dark:1}]
const css=(dark)=>`*{margin:0;box-sizing:border-box}#s{position:fixed;inset:0;z-index:99999;width:731px;height:1300px;overflow:hidden;background:${dark?'#14151d':'#f8f5ea'};font-family:Gaegu,sans-serif}#s .im{position:absolute;left:0;width:731px;overflow:hidden}#s h1{position:absolute;left:0;right:0;top:44px;text-align:center;font-weight:700;font-size:66px;line-height:1.16;letter-spacing:-.02em;color:${dark?'#fbf8ec':'#17181f'};z-index:3}#s h1 b{color:${dark?'#ff5468':'#c1202f'}}#s .fade{position:absolute;left:0;right:0;top:0;height:330px;z-index:2;background:linear-gradient(${dark?'#14151d':'#f8f5ea'} 72%,${dark?'#14151d00':'#f8f5ea00'})}`
const put=async(html,n)=>{await p.evaluate(h=>{document.getElementById('s')?.remove();const s=document.createElement('div');s.id='s';s.innerHTML=h;document.body.append(s)},html);await p.evaluate(()=>Promise.all([...document.querySelectorAll('#s img')].map(i=>i.decode())));await p.waitForTimeout(150);await p.locator('#s').screenshot({path:'shot_'+n+'.jpg',type:'jpeg',quality:92})}
const head=t=>'<h1>'+t[0]+'<br><b>'+t[1]+'</b></h1>'
for(const s of S){const [x,y,w]=s.c,k=731/w,H=1000,top=300;await put('<style>'+css(s.dark)+'</style><div class="im" style="top:0;height:1300px"><img src="'+d('/tmp/cap-'+s.f+'.png')+'" style="position:absolute;width:'+390*k+'px;left:'+(365-x*k)+'px;top:'+(top+H*.47-(y)*k)+'px"></div><div class="fade"></div>'+head(s.t),s.n)}
// the great coats
const L=['dragonLord','snowTiger','goldElephant','jadeCrane','wildTiger','ashWolf']
await put('<style>'+css(0)+'#s .l{position:absolute;width:610px;mix-blend-mode:multiply}</style>'+head(['옆 반 애도 탐내던','내 주인공'])+L.map((l,i)=>'<img class="l" src="'+d('/tmp/w-'+l+'.png')+'" style="top:'+(215+i*171)+'px;'+(i%2?'right:-30px;transform:scaleX(-1)':'left:-30px')+'">').join(''),6)
await b.close()
