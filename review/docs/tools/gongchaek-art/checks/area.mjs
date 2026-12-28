import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/claude/work/game/x.js')('playwright-core')
const b=await chromium.launch({executablePath:process.env.CHROME});const p=await b.newPage();await p.goto('http://127.0.0.1:9047/index.html');await p.waitForTimeout(1500)
console.log(await p.evaluate(()=>{const out=['무기 | 사거리 | 크기R | 판정면적(탭) | 정면거리 | 좌우폭 | 0.12초내면적 | 간격 | 돌진%'];
 for(const id of ['han','twins','glaive','pairjian','tiger','qing','yitian','moon','skyji','serpent','ganjang','myeonghong','hobaek','saingeom','sunsin']){
  const w=WEAPONS.find(x=>x.id===id),R=(12+w.reach)*1.14;let A=0,E=0,F=0,W=0,N=0
  for(let shot=1;shot<=6;shot++){N++;const st=strokesOf(id,0,shot),sg=shot%2?1:-1
   for(let x=-160;x<=200;x+=6)for(let y=-160;y<=160;y+=6){let h=-1;for(let u=0;u<=1;u+=.04)if(touches(u,st,R,sg,0,x,y,16)){h=u;break}
    if(h>=0){A+=36;if(h<=.24)E+=36;if(Math.abs(y)<8)F=Math.max(F,x);W=Math.max(W,Math.abs(y))}}}
  out.push([w.name,w.reach,R.toFixed(0),(A/N|0),F,W*2,(E/N|0),w.recovery,w.travel,w.speed].join(' | '))}
 return out.join('\n')}).catch(e=>e.message.slice(0,300)));await b.close()
