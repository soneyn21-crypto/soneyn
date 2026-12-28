import {rumble,strikePattern,decisivePattern} from "./haptics"
import {table,gadget} from './trialTable'
import {edge,cooldown,radius,tempo} from './schools'
import {state as s} from './state'
import {launch,createFighter,updateFighter,resolveContact,bladeContact,inSwing,holes,terrain,barricades,type Stats} from './engine'
import {person} from './art'
import {motion} from './cinema'
import {findOfficer} from './officers'
import {tips} from './bladeDimensions'
import {WEAPONS} from './registry'
import {pullVector} from './input'
import {AudioFX} from './audio'
import {command,duelAI,resetTactics} from './tactics'
import type {Fighter} from './types'
import {getStats} from './shop'
import {schoolOf} from './affinity'
import {advised} from './pages'
import {sprite,finishTime,finishFrame,hitTime,hitFrame,strikes} from './sprites'
const scenes=table.map(row=>row.name)
const standard=['leaf','hammer','twins','willow','chain'],labels=['창 · 끝거리','중병기 · 벽','쌍수 · 빈틈','도 · 통과','변칙 · 끌기']
const blue='#183e84',red='#b12639',ink='#21283d',paper='#fffdf4',tau=Math.PI*2
const labWalls={left:0,right:0,top:0,bottom:0,half:0}
type F=Fighter&{role:string,cd:number,tag:number,dead:number,lock:number,ang:number,flight:number,idx:number,born:number}
const make=(x:number,y:number,hp:number,role='',idx=0):F=>Object.assign(createFighter(role==='me',x,y,hp),{role,cd:1,tag:-1,dead:0,lock:0,ang:0,flight:0,idx,born:0})
const dist=(a:{x:number,y:number},b:{x:number,y:number})=>Math.hypot(a.x-b.x,a.y-b.y)
const stat=(id:string):Stats=>({...WEAPONS.find(w=>w.id===id)!,id,atk:24,def:6})
const aim=(a:F,b:F)=>Math.atan2(b.y-a.y,b.x-a.x)
const clamp=(a:number,l:number,h:number)=>Math.max(l,Math.min(h,a))
// Ten hand-made fights. The owner's bench (dev) also exposes the comparison switches.
const schoolIndex=(id:string)=>({pole:0,ji:0,blunt:1,ward:1,short:2,twin:2,sword:3,saber:3,sweep:3,chain:4} as Record<string,number>)[schoolOf.get(id)??'sword']??3
export const reached=()=>Math.max(s.unlocked,...s.routes)-1
export const openTrials=()=>table.filter(row=>row.page!<=reached()).length
export function trials(dev=false,won?:(key:string,score:number,hard:number,more:boolean)=>string){
 if(s.mode==='battle'||document.body.classList.contains('playing'))return
 const d=document.createElement('dialog')
 d.id='trialArena';d.innerHTML=`<style>
 #trialArena{width:min(100vw,445px);height:min(100dvh,900px);max-width:100%;max-height:100dvh;padding:8px 9px max(7px,env(safe-area-inset-bottom));margin:auto;border:none;background:#fcf9ed;color:#172c54;font:700 17px Gaegu,sans-serif}
 #trialArena[open]{display:flex;flex-direction:column;gap:6px}
 #trialArena::backdrop{background:#131827d9}
 #trialArena div{display:flex;gap:5px;align-items:center;justify-content:space-between}
 #trialArena :is(button,select){position:static;font:inherit;background:#fffdf7;color:#173761;border:1px solid #6a7895;border-radius:6px;min-height:35px;min-width:0;padding:4px;flex:1;appearance:auto}
 #trialArena .hot{background:#183e79;color:white}
 #trialArena #match{flex:1;min-height:0;position:relative;background:repeating-linear-gradient(0deg,#fffcf3 0 23px,#d5dcec 23px 24px);border-block:1px solid #7f879b}
 #trialArena canvas{display:block;position:static;width:min(100%,calc((100dvh - 218px)*.655));height:auto;max-height:100%;margin:auto;touch-action:none;transform:none;box-shadow:none}
 #trialArena output{display:block;text-align:center;min-height:41px;line-height:1.15;color:#882437;word-break:keep-all}
 #trialArena label{font:700 15px Gaegu,sans-serif;white-space:nowrap}
 #trialArena input{width:17px;height:17px;vertical-align:middle;appearance:auto}
 #trialArena #quitLab,#trialArena #backLab{flex:0 0 60px}
 #trialArena:not(.dev) .bench{display:none}
 #trialArena.pick :is(.fight,#match,output,#begin,#backLab),#trialArena:not(.pick) #trialList{display:none}
 #trialArena #trialList{flex:1;min-height:0;overflow-y:auto;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:max-content;gap:8px;align-items:stretch;padding:2px}
 #trialArena #trialList button{display:grid;align-content:center;gap:3px;padding:7px 6px;border:1.5px solid #183e79;border-radius:4px 9px 5px 8px;background:#fffdf7;line-height:1.15}
 #trialArena #trialList canvas{width:auto;height:min(11dvh,84px);max-width:100%;margin:0 auto}
 #trialArena.pick label{visibility:hidden}
 #trialArena #trialList b{font-size:21px}#trialArena #trialList span{font-size:15px;color:#882437;word-break:keep-all}#trialArena #trialList i{font-style:normal;font-size:15px;color:#5a6684}
 #trialArena #trialList button:disabled{opacity:.55;border-style:dashed}
 #trialArena .fight b{flex:1;text-align:center;font-size:20px}#trialArena .fight button{flex:0 0 76px}
 #trialArena [hidden]{display:none}
 @media(orientation:landscape) and (max-height:480px){
 #trialArena:not(.dev){width:min(100vw,860px)}
 #trialArena:not(.dev) #trialList{grid-template-columns:repeat(4,1fr)}
 #trialArena[open]:not(.dev):not(.pick){display:grid;grid-template-columns:minmax(230px,1fr) auto;grid-template-rows:auto auto 1fr auto;gap:8px 14px}
 #trialArena:not(.dev):not(.pick) #match{grid-column:2;grid-row:1/5;border:0;width:calc((100dvh - 16px)*.655)}
 #trialArena:not(.dev):not(.pick) canvas{width:100%}
 #trialArena:not(.dev):not(.pick) output{align-self:center;font-size:21px}
 }
 </style><div><button id="backLab">‹ 목록</button><b>도전</b><label><input type="checkbox" id="steady">흔들림 줄이기</label><button id="quitLab">닫기</button></div>
 <div class="fight"><b id="trialName"></b><button id="tier"></button></div><div id="trialList"></div>
 <div class="bench"><select id="matchId" aria-label="전투">${scenes.map((v,i)=>v?'<option value="'+i+'">'+(i+1)+' '+v+'</option>':'').join('')}</select><select id="grade" aria-label="난이도"><option>이지</option><option>노멀</option></select><select id="school" aria-label="학파">${labels.map(n=>'<option>'+n+'</option>').join('')}</select></div>
 <div class="bench"><button id="classic">옛 방식</button><button id="fresh">새 방식</button><button id="again">다시 시작</button></div>
 <div id="match"><canvas width="760" height="1160"></canvas></div>
 <output></output><div><button class="hot" id="begin">시작</button></div>`
 d.className=dev?'dev':'pick';document.body.append(d);d.showModal()
 const cv=d.querySelector('canvas')!,c=cv.getContext('2d')!,out=d.querySelector('output')!
 const button=(id:string)=>d.querySelector<HTMLButtonElement>('#'+id)!
 const select=(id:string)=>d.querySelector<HTMLSelectElement>('#'+id)!
 const steady=d.querySelector<HTMLInputElement>('#steady')!;steady.checked=matchMedia('(prefers-reduced-motion:reduce)').matches
 const st=getStats(),ids=[...standard]
 if(!dev)ids[schoolIndex(s.equippedWeapon)]=s.equippedWeapon
 let might=1
 let p:F,b:F,foes:F[]=[],scene=0,hard=0,k=0,w:Stats,old=false,active=false,done='',t=0,delay=0,slow=0,flash=0,level=0,fx=0,fy=0,comment='',life=0,info='',reason='',kill=0,wave=0,seed=0,next=0,guard=0,cool=0,cycle=0,mode='',phase='',clock=0,span=0,dir=0,balance=0,last=0,same='',streak=0,ult=0,decisive=0,feint=0
 let drag=false,sx=0,sy=0,dx=0,dy=0,queue:number[]|null=null
 let fracture=0,wx=0,wy=0,side=0,pulse=0,cracks=0,chain=0,notice=0,mark=0;let finisher=9,finA=0;let blows:{x:number,y:number,a:number,age:number,size:number}[]=[];let puffs:{x:number,y:number,age:number,dir:number}[]=[];let echoes:{f:F,ttl:number,dmg:number}[]=[];let avoid=false,real=0,clones:F[]=[],limit=0,shouts=0,order=0,rebirth=0,absent=0,gap=0,beat=0,attempts=0,correct=0,group=0
 let prize='';let ai=structuredClone(duelAI)
 let row=table[0],gear=gadget(row)
 const boss=()=>!!row.officer,strategist=()=>!old&&!!row.ink
 const has=(event:NonNullable<typeof row.events>[number])=>!old&&!!row.events?.includes(event)
 const art=()=>mode===row.art
 const special={start(){
  if(!row.art||ult||b.hp>b.maxHp*.33)return
  ult=1;mode=row.art
  if(mode==='대역'){
   real=Math.floor(rand()*3);b.x=75+115*real;b.y=p.y>290?155:425
   clones=[0,1,2].filter(i=>i!==real).map(i=>Object.assign(make(75+115*i,b.y,b.maxHp,'clone'),{officer:b.officer,hp:b.hp}))
  }
 },next(){return mode==='무쌍'&&ult<3},time(){return mode==='무쌍'?1.55:mode==='대역'?3.3:2}}
 const stances={start:pose,tick:bossTick,contact:bossHit},troops={start:inkRing,tick:scholar},events={spawn,tick:crowd}
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 
 function start(){
  scene=+select('matchId').value;row=table[scene];gear=gadget(old?{name:'',tip:''}:row);hard=select('grade').selectedIndex;k=dev?select('school').selectedIndex:schoolIndex(s.equippedWeapon)
  // Investment made in the story carries over, within bounds that keep every fight readable.
  might=dev?1:clamp((st.power/advised(row.page!,hard))**1.4,.62,1.5)
  w=stat(ids[k]);if(!old)Object.assign(w,{reach:radius[k],speed:tempo[k],travel:[1.12,.76,.8,1.32,.94][k],school:['pole','blunt','twin','saber','chain'][k]})
  puffs=[];blows=[];finisher=9;echoes=[];fracture=chain=pulse=cracks=notice=mark=0;avoid=false;real=limit=shouts=order=rebirth=absent=gap=beat=attempts=correct=group=0;clones=[];seed=101+scene;active=drag=false;queue=null;
  t=delay=slow=flash=level=life=kill=next=guard=cool=cycle=balance=last=streak=ult=decisive=feint=0
  done=mode=phase=comment=reason=same=''
  p=make(190,407,Math.round((hard?120:160)*might),'me');b=make(190,192,old?(hard?460:410):(row.hp??1170)+hard*80,'boss')
  foes=[]
  if(boss()){
   b.officer=findOfficer(row.officer!);b.aimY=1;b.r=21;foes.push(b)
   const prior=structuredClone(duelAI);resetTactics();ai=structuredClone(duelAI);Object.assign(duelAI,prior)
   if(strategist()){b.hp=b.maxHp=(row.hp??1020)+hard*100;phase='ink';clock=2;order=2;troops.start()}else if(!old)stances.start()
  }else{
   wave=0;muster()
  }
  info=old?'기존 전법과 판정 · 당겨서 돌진':boss()?'직선은 맞충돌 · 반원은 측후방 · 점은 기다리기':'35초간 버티기 · 붉은 선을 피해 베세요'
  button('classic').className=old?'hot':'';button('fresh').className=old?'':'hot'
  if(!old)info=row.tip
  d.querySelector('#trialName')!.textContent=row.name;button('tier').textContent=hard?'노말':'이지'
  scope(()=>gear.init(foes))
  button('begin').textContent='시작'
 }
 // One crowd per wave. The next one enters only after the page is clear.
 function muster(){
  const from=foes.length,duel=!!row.events?.includes('bridge'),duo=!!row.events?.includes('pair')
  const n=duel?1:duo?(old?1:2):8+wave*2
  // Enter from the far half so that a new wave never lands on the player.
  const top=p.y>=290,flip=(y:number)=>top?y:580-y
  for(let i=0;i<n;i++){
   spawn(i);const f=foes[from+i]
   f.y=flip(f.y);f.cd+=wave?.5:0
   if(duel||duo){f.hp=f.maxHp=duel?146+wave*34:83+wave*30;f.x=duel?190:110+i*160;f.y=flip(160)}
   if(has('flag')||has('ambush')){
    if(!i&&has('flag')){f.x=wave===1?84:wave===2?296:190;f.y=flip(132);f.role='flag';f.hp=f.maxHp=25+wave*22}
    else if(i>4&&has('ambush')){f.role='hidden';f.dead=t+2+(i-5)*.35;f.y=294+(i>7?84:0)*(top?-1:1);f.x=86+(i-5)%3*104}
   }
   if(has('drum')&&i===2){f.role='drum';f.cd=90;f.x=[190,74,306][wave%3];f.y=flip(96);f.hp=f.maxHp=40+wave*30}
  }
  if(wave){beat=1.5;comment=(wave+1)+'번째 물결';life=1.1;level=2}
 }
 function spawn(i:number){
  const f=make(46+i%5*72,65+Math.floor(i/5)%2*67,hard?29:22,'soldier',i)
  f.cd=.75+i%5*.36;foes.push(f)
 }
 function setPhase(name:string,time:number){phase=name;clock=span=time}
 function pose(){
  const stage=b.hp/b.maxHp
  const list=row.stances!;mode=list[cycle++%list.length]
  if(streak>=3&&rand()<.68)mode=same==='충돌'?'방어':same==='헛침'?'돌격':'노림'
  if(stage<.68&&row.art==='일섬'&&cycle%2===0)mode='노림'
  if(stage<.68&&row.art==='대역'&&cycle%2===0)mode='방어'
  special.start()
  const space=dist(b,p)
  if(space<148&&mode!=='대역'){
   const a=aim(p,b);const nx=clamp(p.x+165*Math.cos(a),52,328),ny=clamp(p.y+165*Math.sin(a),64,516)
   b.vx=(nx-b.x)*4;b.vy=(ny-b.y)*4
   if(Math.hypot(nx-p.x,ny-p.y)<112){b.vx=(190-b.x)*2.3;b.vy=(290-b.y)*1.9}
   setPhase('step',.42);return
  }
  readyPose()
 }
 function readyPose(){
  const stage=b.hp/b.maxHp
  dir=aim(b,p);b.aimX=Math.cos(dir);b.aimY=Math.sin(dir);b.facing=b.aimX<0?-1:1
  setPhase('tell',art()?special.time():1.92-.24*hard-(stage<.68?.17:0))
  b.vx=b.vy=b.power=b.dashTime=0;feint=0
 }
 function impact(f:F,n:number,text:string){
  if(flash>0&&n<level)return
  fx=f.x;fy=f.y;level=n;flash=n===5?.65:.34;life=.74;comment=text
  delay=[0,.006,k===1?.069:.038,.105,.15,.2][n]
  if(n===5){finisher=0;finA=p.dashAngle;slow=.35;fracture=1;wx=f.x;wy=f.y;side=p.dashAngle}
  if(n===1&&k===1)delay=.04
  if(!old&&f!==p&&strikes[k]&&(n===2||n===3)){if(blows.length>5)blows.shift();blows.push({x:f.x,y:f.y,a:p.dashAngle,age:0,size:(n===3?74:52)*(k===4?.86:1)})}
  if(n===2)pulse=.12
  if(n!==4){if(n>=3)AudioFX.playClash(ids[k]);else AudioFX.strikeAccent(n*.31,w.school,false)}
  if(n>=3&&n!==4&&!steady.checked)n===5?rumble(decisivePattern,2):rumble(...strikePattern(p.power,p.charge??0,k===1?1.25:1))
 }
 function hurt(f:F,text:string,amount=13){
  if(guard>0)return
  guard=.68;reason=text;p.hp=Math.max(0,p.hp-amount-hard*3);p.hitFlash=.19
  const a=aim(f,p);p.vx=Math.cos(a)*325;p.vy=Math.sin(a)*325;p.power=0
  impact(p,2,'피격  −'+(amount+hard*3))
 }
 function answer(name:string,value:number,crush=false){
  correct++;last=t;streak=same===name?streak+1:1;same=name
  balance=crush?100:Math.min(100,balance+value)
  if(balance===100){setPhase('break',1.6);b.power=b.vx=b.vy=0;impact(b,4,'균형 붕괴!')}
  else{setPhase('open',1.1);b.power=0;impact(b,3,streak>=3?'읽혔다!':name+'  +'+value)}
 }
 function bossTick(dt:number){
  clock-=dt
  if(t-last>3&&phase!=='break')balance=Math.max(0,balance-2*dt)
  if(phase==='step'){if(clock<=0)readyPose();return}
  if(mode==='일섬'&&phase==='tell'&&clock<=0){
   avoid=Math.abs(Math.sin(aim(b,p)-dir))*dist(b,p)>38
   if(!avoid)hurt(b,'일섬의 붉은 선 바깥으로 피하세요',24)
   setPhase('rear',2.5);return
  }
  if(mode==='대역'&&phase==='tell'){
   if(clones.some(f=>bladeContact(p,f,w))){hurt(b,'발밑에 먹이 묻은 조조가 진짜예요',9);p.power=0}
   if(clock<=0){clones=[];hurt(b,'먹 자국을 찾아 공격하세요',17);setPhase('open',.95)}
   return
  }
  if(phase==='tell'){
   if(mode==='노림'&&feint>0&&dist(b,p)<w.reach+125&&dist(b,p)>50&&p.dashTime<.29){answer('헛침',30);return}
   if(clock<=0){
    if(mode==='방어'){setPhase('open',.68);return}
    const speed=mode==='무쌍'?425+ult*102:mode==='노림'?370:520
    launch(b,230*Math.cos(dir),230*Math.sin(dir),speed);setPhase('attack',.66)
   }
  }else if(clock<=0){
   if(phase==='attack'&&special.next()){
    ult++;readyPose();setPhase('tell',ult===2?1.07:1.48)
   }else if(phase==='attack'&&mode==='노림'){answer('헛침',30)}
   else if(phase==='attack')setPhase('open',.83)
   else{if(phase==='break')balance=0;pose()}
  }
 }
 function bossHit(){
  const a=aim(b,p),dot=Math.cos(a-dir),d=dist(b,p),strike=b.tag!==p.shot&&bladeContact(p,b,w)
  const charge=phase==='attack'&&b.dashTime>.05&&dot>.5&&d<Math.max(85,w.reach+33)
  const clash=charge&&inSwing(p,w)&&Math.cos(p.dashAngle-dir)<-.78&&d<w.reach+32&&dot>.74
  if(phase==='step')return
  if(clash||strike){
   b.tag=p.shot
   let power=1
   if(mode==='대역'&&phase==='tell'){clones=[];answer('간파',30,true);return}
   if(mode==='일섬'&&phase==='rear'&&avoid&&dot<-.38){answer('후방',30,true);return}
   if(phase==='break'){
    balance=0;power=4.4;decisive++;setPhase('open',1.2)
    impact(b,decisive<=2?5:3,decisive<=2?'결정타!':'무너짐 추격')
   }else if(phase==='tell'&&clock<.24&&(mode==='돌격'||mode==='무쌍')&&dot>.74&&Math.cos(p.dashAngle-dir)<-.78){
    b.tag=-1;p.vx=p.vy=0;p.dashTime=.42;clock=0;return
   }else if(clash&&(mode==='돌격'||mode==='무쌍')){
    if(special.next()){impact(b,3,'막아냈다');b.power=0;b.dashTime=0;return}
    answer('충돌',35,mode==='무쌍');power=1.3
   }else if(phase==='tell'&&mode==='노림'){hurt(b,'검은 점이 사라질 때까지 기다리세요',18);setPhase('recover',.8);return}
   else if((phase==='tell'||phase==='attack')&&dot<.42&&mode!=='무쌍'){
    answer(dot<-.57?'후방':'측면',dot<-.57?30:20);power=1.28
   }else if(phase==='open'||phase==='rear'){power=1.22;impact(b,2,'빈틈')}
   else{hurt(b,mode==='방어'?'푸른 반원 바깥으로 돌아가세요':'붉은 선을 보고 돌진에 맞춰 부딪치세요',7);return}
   b.hp=Math.max(0,b.hp-Math.round((power>3?24:edge(k,d,'boss',Math.hypot(p.vx,p.vy),0,Math.min(b.x,380-b.x,b.y,580-b.y)<60,phase==='open'))*power*might))
   if(row.art&&!ult)b.hp=Math.max(Math.ceil(b.maxHp*.32),b.hp)
   if(power>3){b.vx=1350*Math.cos(p.dashAngle);b.vy=1350*Math.sin(p.dashAngle)}
   else b.vx=b.vy=0
   b.hitFlash=.18;p.vx*=.12;p.vy*=.12
  }else if(charge&&d<=67){hurt(b,'돌진하는 순간 맞부딪치거나 옆으로 피하세요');b.power=0;if(mode==='노림')setPhase('recover',1)}
 }
 function inkRing(){
  for(let i=0;i<4;i++){
   const f=make(b.x,b.y,1,'ink',i)
   place(f);f.born=t;foes.push(f)
  }
  absent=0;rebirth=0
 }
 function place(f:F){
  const a=(f.idx*2+gap+2)*Math.PI/4
  f.x=clamp(b.x+96*Math.cos(a),44,336);f.y=clamp(b.y+96*Math.sin(a),48,522)
  f.vx=f.vy=f.flight=0
 }
 function scholar(dt:number){
  clock-=dt
  const inkers=foes.filter(f=>f!==b&&f.hp>0)
  if(phase==='break'){if(clock<=0){phase='ink';clock=1;balance=0}}
  else if(rebirth>0){
   rebirth-=dt
   if(rebirth<=0){foes=[b];gap++;inkRing();clock=1.6}
  }else if(clock<=0){
   order=(order+1)%3;gap++;clock=hard?2.6:3.25
   const list=inkers.filter(f=>f.flight<=0)
   if(order===2&&list.length){
    const f=list[0];[b.x,b.y,f.x,f.y]=[f.x,f.y,b.x,b.y]
    b.x=clamp(b.x,112,268);b.y=clamp(b.y,135,410)
   }
   list.forEach((f,i)=>{
    place(f)
    if(order===1){f.x=clamp(b.x+(i-1.5)*47,44,336);f.y=b.y+(p.y>b.y?74:-74)}
    f.ang=aim(f,p);f.cd=order===0?.87+Math.floor(i/2)*.76:9
   })
  }
  for(const f of inkers){
   if(f.flight>0){
    if(row.ink==='fire')for(const v of inkers)if(v!==f&&v.flight<=0&&!v.dead&&dist(v,f)<56)v.dead=t+1.1
    f.flight-=dt
    if(dist(f,b)<47){
     b.hp-=25*might;balance+=55;impact(b,3,'먹 병사 충돌 +55');f.hp=0
     if(balance>=100)answer('먹 충돌',55,true)
    }else if(f.flight<=0)f.hp=0
    if(!f.hp)absent++
    continue
   }
   f.cd-=dt
   if(f.cd<=0&&f.cd>-dt)launch(f,145*Math.cos(f.ang),145*Math.sin(f.ang),405)
   if(bladeContact(p,f,w)){
    f.flight=.62;f.vx=680*Math.cos(p.dashAngle);f.vy=680*Math.sin(p.dashAngle);f.power=0
    impact(f,2,'먹 병사 날리기')
   }else if(dist(p,f)<32){
    if(order===1){p.vx=-Math.cos(aim(p,f))*240;p.vy=-Math.sin(aim(p,f))*240}
    if(f.cd<0||row.ink==='fire')hurt(f,row.ink==='fire'?'불붙은 병사는 멀리서 밀어내세요':'두 줄의 찌르기 사이로 빠지세요',10)
   }
   if(row.ink==='fire'&&f.flight>0)for(const v of inkers)if(v!==f&&dist(v,f)<58){v.dead=t+1.1}
   if(f.dead>0&&f.dead<t&&!f.flight){f.hp=0;absent++;impact(f,2,'불길 전파')}
  }
  for(const f of foes)if(f!==b&&f.hp<=0)puffs.push({x:f.x,y:f.y,age:0,dir:f.x<p.x?1:-1})
  foes=foes.filter(f=>f===b||f.hp>0)
  if(absent>=3&&rebirth<=0){rebirth=1.2;absent=0}
  if(b.tag!==p.shot&&bladeContact(p,b,w)){
   b.tag=p.shot
   const broken=phase==='break'
   b.hp-=(broken?82:rebirth>0?23:4)*might
   if(broken){decisive++;balance=0;phase='ink';clock=1.3}
   impact(b,broken?decisive<=2?5:3:2,broken?decisive<=2?'결정타':'무너짐 추격':rebirth>0?'재소환 중':'책사 타격')
  }
 }
 function crowd(dt:number){
  const survive=has('survive'),drum=has('drum'),duo=has('pair'),bridge=has('bridge')
  if(survive&&t>=next&&foes.length<15){spawn(8+Math.floor(t*1.87));next=t+.7}
  const drummer=drum&&foes.some(f=>f.role==='drum')
  if(drummer&&(beat-=dt)<=0){
   beat=hard?2.05:2.45;shouts++;AudioFX.strikeAccent(.7,'blunt',false)
   const list=foes.filter(f=>f.role!=='drum')
   for(let j=0;j<Math.min(2,list.length);j++){
    const f=list[(shouts*2+j)%list.length];f.cd=.59;f.ang=aim(f,p)
   }
  }
  if(bridge){
   limit=Math.min(104,Math.max(0,t-2)*3.6)
   if(p.x<22+limit||p.x>358-limit){reason='다리 가운데로 돌아오세요';p.hp=0}
  }
  let busy=foes.filter(f=>f.cd<.62&&f.cd>-.43).length
  for(const f of foes){
   if(f.hp<=0)continue
   if(bridge&&(f.x<22+limit||f.x>358-limit)){f.hp=0;kill++;impact(f,3,'다리 밖으로!');continue}
   f.lock-=dt
   if(f.lock>0)continue
   if(f.role==='flee'){f.vx=f.x>190?340:-340;if((f.dead-=dt)<=0||f.x<=43||f.x>=337){f.hp=0;kill++}continue}
   if(f.role==='hidden'&&t>f.dead){f.role='soldier';f.cd=.91}
   const acts=f.role!=='hidden'&&f.role!=='drum'&&f.role!=='flag'&&(!duo||foes.length===1||Math.floor(t/1.75)%2===f.idx)
   if(acts){
    if(f.cd>=.62&&(busy>=2||drummer)){if(!drummer)f.cd=Math.max(.63,f.cd-dt)}
    else{const prev=f.cd;f.cd-=dt
     if(prev>=.62&&f.cd<.62){f.ang=aim(f,p);busy++}
     if(prev>0&&f.cd<=0)launch(f,160*Math.cos(f.ang),160*Math.sin(f.ang),hard?440:375)
     if(f.cd<-.5)f.cd=duo?.78:1.1+rand()
    }
   }
   const d=dist(p,f)
   if(f.tag!==p.shot&&bladeContact(p,f,w)){
    f.tag=p.shot
    const wall=Math.min(f.x,380-f.x,f.y,580-f.y)<60
    const value=old?25:Math.round(might*edge(k,d,f.role==='shield'?'shield':'soldier',Math.hypot(p.vx,p.vy),group++,wall,!acts))
    gear.contact(f,value,foes)
    if(!old&&k===2){f.hp-=Math.ceil(value*.54);echoes.push({f,ttl:.09,dmg:Math.floor(value*.46)})}
    else if(!old&&k===3)echoes.push({f,ttl:.095,dmg:value})
    else f.hp-=value
    if(!old){
     if(k===3&&group<=4){p.vx*=1.15;p.vy*=1.15}
     const speed=k===4?-510:k===1?710:245
     f.vx=Math.cos(p.dashAngle)*speed;f.vy=Math.sin(p.dashAngle)*speed
     if(k===2)cool=Math.max(.06,cool-.055)
    }
    if(f.hp<=0){
     kill++;chain++;notice=2
     if(f.role==='flag')for(const v of foes)if(v!==f&&dist(v,f)<190&&v.role!=='hidden'){v.role='flee';v.dead=.48;v.lock=1.5;v.vx=v.vy=0}
     if(!old)for(const v of foes)if(v!==f&&dist(v,f)<50){v.vx+=f.vx*.42;v.vy+=f.vy*.42}
     impact(f,chain===10||chain===25||chain===50?3:2,f.role==='hidden'?'매복 무산':f.role==='flag'?'기수 격파 · 사기 붕괴':f.role==='drum'?'북소리 중단':chain+'연참')
    }else{f.lock=.35;impact(f,1,k===3?'발도':k===2?'첫 칼':'−'+value)}
   }else if(acts&&f.cd<0&&dist(f,p)<45)hurt(f,'붉은 선 밖으로 이동하세요',duo||bridge?16:6)
  }
  foes=foes.filter(f=>f.hp>0)
 }
 function tick(dt:number){
  finisher+=dt;for(const q of puffs)q.age+=dt
  if(puffs.length)puffs=puffs.filter(q=>q.age<.5)
  for(const q of blows)q.age+=dt
  if(blows.length)blows=blows.filter(q=>q.age<hitTime)
  flash-=dt;life-=dt;pulse-=dt;fracture-=dt;notice-=dt
  if(notice<=0)chain=0
  if(delay>0){delay-=dt;return}
  if(slow>0){slow-=dt;dt*=.27}
  if(drag)dt*=.35
  t+=dt;cool-=dt;guard-=dt;feint-=dt
  for(const e of echoes){
   e.ttl-=dt
   if(e.ttl<=0&&e.f.hp>0){e.f.hp-=e.dmg;if(e.f.hp<=0){kill++;chain++;notice=2}impact(e.f,2,k===2?'두 번째 칼':'발도!')}
  }
  if(echoes.length)echoes=echoes.filter(e=>e.ttl>0)
  if(!old&&k===1&&p.shot&&p.dashTime<.09&&mark!==p.shot){mark=p.shot;if(!group&&b.tag!==p.shot){cool+=.44;impact(p,1,'헛침 · 자세 회복')}}
  if(queue&&cool<=0){
   const [x,y]=queue;queue=null;attempts++;group=0
   launch(p,x,y,560,w);cool=old?.32:cooldown[k];feint=Math.hypot(x,y)<=64?.55:0
  }
  const enemy=stat(b.officer?.weapon||'han')
  let enemyW=enemy
  if(boss()&&b.hp>0&&!strategist()){
   if(!old)stances.tick(dt)
   else{
    const prior={...duelAI};Object.assign(duelAI,ai)
    try{enemyW=command(b.officer!,enemy,dt);ai={...duelAI}}finally{Object.assign(duelAI,prior)}
   }
  }
  updateFighter(p,dt,labWalls);for(const f of foes)updateFighter(f,dt,labWalls)
  if(fracture>0&&Math.min(b.x,380-b.x,b.y,580-b.y)<49&&fracture>.25){wx=b.x;wy=b.y;cracks=.65}
  cracks-=dt
  gear.tick(dt,foes);if(!boss())events.tick(dt)
  else if(old){
   const hit=resolveContact([p,b],[w,enemyW],true)
   if(hit)impact(hit.by? p:b,hit.kind==='hit'?2:3,hit.detail||'명중')
  }else if(b.hp>0){if(strategist())troops.tick(dt);else stances.contact()}
  if(!boss()&&!has('survive')&&!foes.length&&p.hp>0&&wave+1<(old?1:row.waves??1)){wave++;muster()}
  if(t>=95){reason='시간 초과 · 빈틈과 측후방을 노리세요';finish(false)}else if(p.hp<=0)finish(false)
  else if(boss()?b.hp<=0&&fracture<.25:!has('survive')?foes.length===0:t>=(row.seconds??35))finish(true)
 }
 function finish(win:boolean){
  active=false;done=(win?'승리':'패배')+' · '+t.toFixed(1)+'초 · '+(boss()?Math.min(2,decisive)+'번 결정타':kill+'명 격파')
  prize=win&&!dev?won?.(scene+'-'+hard,has('survive')?kill:Math.round(t*10)/10,hard,has('survive'))??'':''
  info=win?prize||'기록을 줄여 보세요':reason||'공격을 피한 뒤 빈틈을 노리세요';button('begin').textContent=win?'다시 하기':'다시 도전'
 }
 function line(x:number,y:number,u:number,v:number,color:string,width=2){
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
 }
 function circle(x:number,y:number,r:number,color:string,fill=false){
  c.beginPath();c.arc(x,y,r,0,tau);c.strokeStyle=c.fillStyle=color;c.lineWidth=2;if(fill)c.fill();else c.stroke()
 }
 function text(x:number,y:number,v:string,color=ink,size=18){
  c.font='bold '+size+'px Gaegu,sans-serif';c.textAlign='center';c.fillStyle=color;c.strokeStyle=paper;c.lineWidth=4;c.strokeText(v,x,y,360);c.fillText(v,x,y,360)
 }
 // Foot soldiers repeat a small set of poses. Print each pose once and stamp it.
 const poses=new Map<string,HTMLCanvasElement>()
 function trooper(f:F,m:ReturnType<typeof motion>,id:string,size:number){
  const q=(v:number,n:number)=>Math.round(v*n)/n
  const snap={...m,angle:q(m.angle,7),length:q(m.length,8),width:q(m.width,5),coil:q(m.coil,4),stride:q(m.stride,4),trail:q(m.trail,3),echo:q(m.echo,3),lean:0}
  const wind=Math.round(Math.sin(t*9)),key=[id,s.master,s.rough,snap.angle,snap.length,snap.width,snap.coil,snap.stride,snap.trail,snap.echo,snap.sign,wind,q(f.swing,3)].join()
  let cv=poses.get(key)
  if(!cv){
   if(poses.size>420)poses.delete(poses.keys().next().value!)
   cv=document.createElement('canvas');cv.width=300;cv.height=250
   const g=cv.getContext('2d')!;g.translate(140,145);g.scale(1.72,1.72)
   person(g,0,1,id,q(f.swing,3),wind,snap,'','bare','검병',undefined,false,0,0);poses.set(key,cv)
  }
  c.save();c.translate(m.x,m.y);c.scale(size*m.dir*f.squash,size*(2-f.squash));c.rotate(m.lean)
  if(f.hitFlash>.06)c.globalAlpha=.74
  c.drawImage(cv,-140/1.72,-145/1.72,300/1.72,250/1.72);c.restore()
 }
 // Ink soldiers rise from a puddle, thrust, get knocked back and burst.
 function stamp(n:number,x:number,y:number,dir:number,tilt=0){
  const im=sprite('soldier',n);if(!im)return
  c.save();c.translate(x,y+20);c.scale(dir,1);c.rotate(tilt);c.drawImage(im,-38,-67,76,71.5);c.restore()
 }
 function inkling(f:F){
  const age=t-f.born,dir=f.flight>0?(f.vx>0?-1:1):p.x<f.x?-1:1
  if(f.flight>0)return stamp(5,f.x,f.y-7,dir,-.5*Math.min(1,.62-f.flight))
  if(age<.36)return stamp(age<.16?0:1,f.x,f.y,dir)
  const n=f.dashTime>.04&&f.power>0?4:f.cd<.5||Math.sin(t*7+f.idx)>.55?3:2
  stamp(n,f.x+(n===4?dir*3:0),f.y+(n===2?Math.sin(t*5+f.idx)*.8:0),dir)
 }
 function actor(f:F,me=false){
  if(f.role==='ink')return inkling(f)
  const id=me?ids[k]:f.officer?.weapon||'han',m=motion(f,me,id)
  const size=me?1.12:f.officer?1.29:.82
  if((f===b||f.role==='clone')&&!old&&phase==='tell'){
   m.angle=mode==='대역'?-.69:mode==='방어'?0:mode==='노림'?-1.9:Math.atan2(Math.sin(dir),m.dir*Math.cos(dir));m.coil=mode==='노림'?.93:0
  }
  if(me&&pulse>0)m.length*=1+.17*pulse/.12
  m.length*=(me?w.reach:stat(id).reach)/(tips[id]?.[s.rough?0:s.master?2:1]||48)
  if(!me&&!f.officer)return trooper(f,m,id,size)
  c.save();c.translate(m.x,m.y);c.scale(size*m.dir*f.squash,size*(2-f.squash));c.rotate(m.lean)
  if(f.hitFlash>.06)c.globalAlpha=.74
  person(c,me?st.skin.look:0,me?st.armor.tier:1,id,f.swing,Math.sin(t*9),m,me?s.equippedArmor:f.officer?.armor||'',me?st.shield.id:'bare',me||f.officer?'':'검병',f.officer,false,0,me?+s.kit.helm||0:0)
  c.restore()
  if(me||f.officer){
   const x=clamp(f.x,38,342),y=f.y<65?f.y+38:f.y-47
   line(x-30,y,x+30,y,'#bdb6ae',5);line(x-30,y,x-30+60*Math.max(0,f.hp/f.maxHp),y,me?blue:red,5)
  }
 }
 function paint(){
  c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,380,580)
  if(!steady.checked&&flash>0&&level>=3)c.translate(Math.sin(flash*90)*level*.72,Math.cos(flash*80)*level*.4)
  c.strokeStyle='#394769';c.lineWidth=1.5;c.strokeRect(21,20,338,540)
  let cue=info;gear.draw(c,foes)
  if(boss()){
   line(20,9,360,9,'#d4ccbd',7);line(20,9,20+3.4*balance,9,red,7)
   if(strategist())cue=phase==='break'?'무너짐 · 결정타!':rebirth>0?'재소환 중 · 책사를 치세요':scenes[scene]+' · '+['일제 찌르기','먹의 벽','자리바꿈'][order]+' · 병사를 책사 쪽으로!'
   else if(old)cue=ai.cue||'기존 전법 · 빈틈을 노리세요'
   else if(phase==='tell'||phase==='attack'){
    const aimX=Math.cos(dir),aimY=Math.sin(dir)
    const tip=mode==='방어'?'반원을 돌아 옆이나 뒤에서':mode==='노림'?'기다리거나 짧게 당겨 헛치게':mode==='무쌍'?'셋째 돌진에 맞충돌':'돌진 순간 맞충돌 또는 측면'
    cue=mode+(mode==='무쌍'?' '+ult+'/3':'')+' · '+tip
    if(mode==='대역'){}else if(mode==='방어'){c.beginPath();c.arc(b.x,b.y,51,dir-1.14,dir+1.14);c.strokeStyle=blue;c.lineWidth=6;c.stroke()}
    else if(mode==='노림'){circle(b.x,b.y-38,8,ink,true);circle(b.x,b.y,73,ink)}
    else{line(b.x,b.y,b.x+aimX*236,b.y+aimY*236,'#bb243f52',13);line(b.x,b.y,b.x+aimX*236,b.y+aimY*236,red)}
    if(mode==='일섬')line(b.x-700*aimX,b.y-700*aimY,b.x+700*aimX,b.y+700*aimY,'#c12a4055',74)
    if(mode==='대역'){for(const f of clones)actor(f);circle(b.x,b.y+29,8,ink,true);cue='대역 · 발밑에 먹이 묻은 조조를 치세요'}
    if(mode==='일섬')cue='일섬 · 선 밖으로 피한 뒤 등을 노리세요'
    if(phase==='tell'&&mode!=='대역'){c.beginPath();c.arc(b.x,b.y,37,-Math.PI/2,-Math.PI/2+tau*clock/span);c.strokeStyle=ink;c.lineWidth=3;c.stroke()}
   }else cue=phase==='step'?'다음 자세 준비':phase==='rear'?'일섬 직후 · 후방 공격!':phase==='break'?'무너짐 · 지금 결정타!':phase==='open'?'빈틈 · 지금 베세요':'반격을 피하세요'
  }
  if(has('bridge')){c.fillStyle='#3e4b67bb';c.fillRect(0,20,22+limit,540);c.fillRect(358-limit,20,22+limit,540)}
  if(has('drum')&&foes.some(f=>f.role==='drum'))cue='북  '+Math.max(0,beat).toFixed(1)+'초 · 고수부터 치세요'
  for(const f of foes){
   if(f.role==='hidden'){
    for(let j=-1;j<2;j+=2){circle(f.x+j*7,f.y+j*5,5,ink,true);circle(f.x+j*7,f.y+j*5-7,3,ink,true)}
    circle(f.x,f.y,14+9*(f.dead-t),ink);continue
   }
   if(f.role==='ink'){if(f.dead>t)circle(f.x,f.y,28,red);if(row.ink==='fire')circle(f.x,f.y,24,red);if(row.ink==='fire')text(f.x,f.y-28,'火',red)}
   if((!boss()||f.role==='ink')&&f.cd<.62&&f.cd>0)line(f.x,f.y,f.x+Math.cos(f.ang)*165,f.y+Math.sin(f.ang)*165,red)
   actor(f)
   if(f.role==='flag'){line(f.x-15,f.y-38,f.x-15,f.y+4,ink);line(f.x-15,f.y-33,f.x-36,f.y-33,red,11)}
   if(f.role==='drum')circle(f.x-14,f.y,10,red,true)
   if(f.role==='drum'||f.role==='flag'||f.role==='flee')text(f.x,f.y+36,f.role==='flag'?'⚑ 기수':f.role==='drum'?'고수 · 북':'동요',red,16)
   if(has('pair'))text(f.x,f.y+36,foes.length===1||Math.floor(t/1.75)%2===f.idx?'공격':'교대 중',blue,15)
  }
  for(const q of puffs)stamp(q.age<.2?6:7,q.x,q.y,q.dir)
  actor(p,true)
  if(boss()&&!old&&phase==='tell'&&mode!=='대역'){
   text(190,47,(clock<.25&&['돌격','무쌍'].includes(mode)?'지금! ':mode+' ')+Math.max(0,clock).toFixed(1),clock<.25?red:ink,22)
  }
  if(drag){
   const len=Math.hypot(dx,dy)||1
   line(p.x,p.y,p.x+dx,p.y+dy,blue,3);circle(p.x+dx,p.y+dy,5,blue,true)
   text(190,548,Math.round(len/1.6)+'%'+(len<=64?' · 속임':''),blue)
  }
  if(flash>0&&level>0){
   c.save();c.globalAlpha=Math.min(.8,flash*4)
   for(let i=0;i<level*3;i++){
    const a=i*2.4,l=level*(4+3*Math.sin(i))
    line(fx+12*Math.cos(a),fy+12*Math.sin(a),fx+(12+l)*Math.cos(a),fy+(12+l)*Math.sin(a),i%2?red:ink,1.8)
   }
   if(level>=4)for(let j=-1;j<2;j++)for(let i=0;i<8;i++){
    const x=fx+i*12*j,y=fy+i*9
    line(x+6*(i%2),y,x+j*12+6*((i+1)%2),y+9,ink,1.4)
   }
   if(level===5&&finisher>.1&&finisher<.26)for(let j=0;j<3;j++){
    const a=side+j*(k===0?.013:k===2?.78:k===3?.085:.19)
    if(k===1)circle(fx,fy,Math.max(1,120*(.65-flash)+j*6),ink)
    if(k===4)for(let l=-6;l<7;l++)circle(fx+l*16*Math.cos(a),fy+l*16*Math.sin(a),7,ink)
    line(fx-510*Math.cos(a),fy-510*Math.sin(a),fx+510*Math.cos(a),fy+510*Math.sin(a),paper,10)
    line(fx-510*Math.cos(a),fy-510*Math.sin(a),fx+510*Math.cos(a),fy+510*Math.sin(a),[blue,red,ink][j],6-j)
   }
   c.restore()
  }
  for(const q of blows){
   const im=sprite(strikes[k]!,hitFrame(q.age))
   if(im){c.save();c.translate(q.x,q.y);c.rotate(q.a);c.drawImage(im,-q.size*(k?1:1.38),-q.size,q.size*2,q.size*2);c.restore()}
  }
  if(finisher<finishTime){
   const n=finishFrame(finisher),im=sprite('finish',n)
   // The tear is drawn along a rising diagonal, so turn it onto the real cut.
   if(im){const z=n===2?1.16:n===4?1.12:1,r=178*z;c.save();c.translate(fx,fy);c.rotate(finA+Math.PI/4);c.drawImage(im,-r,-r,r*2,r*2);c.restore()}
  }
  if(cracks>0){
   for(let i=0;i<11;i++){const a=i*2.4,r=(.65-cracks)*85
    line(wx+r*Math.cos(a),wy+r*Math.sin(a),wx+(r+8)*Math.cos(a+.17),wy+(r+8)*Math.sin(a+.17),ink,2)}
  }
  if(life>0)text(190,480,comment,level>2?red:ink,level>=4?27:19)
  text(190,576,boss()?scenes[scene]+' '+Math.max(0,Math.ceil(b.hp))+' · '+(old?'기존 전법':'균형 '+Math.floor(balance))+' · '+t.toFixed(1)+'초':kill+'명 격파 · '+(!has('survive')?((row.waves??1)>1&&!old?(wave+1)+'/'+row.waves+' 물결 · ':'')+foes.length+'명 남음':Math.max(0,Math.ceil((row.seconds??35)-t))+'초 남음'),ink,17)
  if(!boss()&&chain>=10)text(83,48,chain+'연참',red,chain>=50?29:chain>=25?25:21)
  if(!active){c.fillStyle='#fffdf4df';c.fillRect(16,246,348,78);text(190,279,done||scenes[scene]+(dev?' · '+(old?'옛 방식':'새 방식'):''),blue,23);text(190,306,done?(prize||(dev?'저장 안 함':t.toFixed(1)+'초')):'당겼다 놓으면 반대쪽으로 돌진',ink,16)}
  const msg=active?cue:info;if(out.textContent!==msg)out.textContent=msg
 }
 // Temporarily lend only the synchronous draw/physics call its own state.
 function scope(fn:()=>void){
  const prev={player:s.player,enemy:s.enemy,stage:s.stage,mode:s.mode,time:s.time,drag:s.drag,crowd:s.crowd,difficulty:s.difficulty,texts:s.texts,shake:s.shake}
  const a=holes.splice(0),z=terrain.splice(0),r=barricades.splice(0)
  try{Object.assign(s,{player:p,enemy:b,stage:119,mode:'solo',time:t,crowd:boss()?0:foes.length,difficulty:hard,texts:[],drag:{active:drag,startX:sx,startY:sy,curX:sx-dx,curY:sy-dy}});fn()}
  finally{Object.assign(s,prev);holes.push(...a);terrain.push(...z);barricades.push(...r)}
 }
 let frame=0,prev=0,carry=0
 function loop(now:number){
  if(!d.open)return
  if(active&&!document.hidden)scope(()=>{
   carry+=Math.min(.08,(now-prev)/1000)
   while(carry>=1/120&&active){tick(1/120);carry-=1/120}
   paint()
  })
  prev=now;frame=requestAnimationFrame(loop)
 }
 function reset(){start();scope(paint)}
 function go(){if(done)reset();active=!active;drag=false;button('begin').textContent=active?'일시 정지':'계속';prev=performance.now();carry=0;scope(paint)}
 button('begin').onclick=go;button('again').onclick=reset
 button('classic').onclick=()=>{old=true;reset()};button('fresh').onclick=()=>{old=false;reset()}
 for(const box of d.querySelectorAll('select'))box.onchange=reset
 button('quitLab').onclick=()=>d.close()
 button('tier').onclick=()=>{const g=select('grade');g.selectedIndex=1-g.selectedIndex;reset()}
 // Card picture: the general himself, or the kind of crowd that waits there.
 function emblem(g:CanvasRenderingContext2D,row:typeof table[0]){
  const calm={angle:-.45,length:1,width:1,coil:0,stride:.2,sign:1,trail:0,echo:0,critical:false}
  g.scale(1.5,1.5);g.lineCap='round'
  const man=(x:number,y:number,k:number,id:string,dir=1)=>{g.save();g.translate(x,y);g.scale(k*dir,k);person(g,0,1,id,.1,0,calm,'','bare','검병',undefined,false,0,0);g.restore()}
  if(row.officer){const o=findOfficer(row.officer);g.save();g.translate(100,o.mount?64:70);g.scale(-1.4,1.4);person(g,0,3,o.weapon,.1,0,calm,o.armor,'bare','',o,false,0,0);g.restore();return}
  if(row.events?.includes('pair')){man(64,62,1.35,'han');man(136,62,1.35,'han',-1);return}
  if(row.events?.includes('bridge')){g.strokeStyle=ink;g.lineWidth=2;for(const y of [88,96]){g.beginPath();g.moveTo(22,y);g.lineTo(84,y+1);g.moveTo(116,y);g.lineTo(178,y+1);g.stroke()}man(66,60,1.25,'han');man(136,60,1.25,'han',-1);return}
  for(const [x,y] of [[52,52],[148,52],[76,66],[124,66]])man(x,y,.95,'han',x>100?-1:1)
  if(row.events?.includes('flag')){g.strokeStyle=ink;g.lineWidth=2.4;g.beginPath();g.moveTo(100,96);g.lineTo(100,12);g.stroke();g.fillStyle=red;g.fill(new Path2D('M101 13L142 19L130 28L141 37L101 34Z'))}
  if(row.events?.includes('drum')){g.fillStyle=paper;g.strokeStyle=red;g.lineWidth=3.4;g.beginPath();g.ellipse(100,68,21,23,0,0,tau);g.fill();g.stroke();g.strokeStyle=ink;g.lineWidth=1.6;g.beginPath();g.arc(100,68,13,0,tau);g.stroke()}
 }
 function list(){
  active=false;d.classList.add('pick')
  const box=d.querySelector('#trialList')!,far=reached()
  box.replaceChildren(...table.map((row,i)=>({row,i})).sort((a,b)=>a.row.page!-b.row.page!).map(({row,i})=>{
   const unit=row.events?.includes('survive')?'명':'초',card=document.createElement('button'),open=row.page!<=far,best=[0,1].map(h=>s.challenges[i+'-'+h])
   card.disabled=!open
   const art=document.createElement('canvas');art.width=300;art.height=168;emblem(art.getContext('2d')!,row)
   card.innerHTML='<b>'+row.name+'</b><span>'+(open?row.tip.split(' · ')[0]:'P.'+row.page+' 클리어 후 열림')+'</span>'+(open?'<i>이지 '+(best[0]?best[0]+unit:'—')+' · 노말 '+(best[1]?best[1]+unit:'—')+'</i>':'')
   card.prepend(art)
   card.onclick=()=>{select('matchId').value=String(i);d.classList.remove('pick');reset()}
   return card
  }))
 }
 button('backLab').onclick=list
 d.onclose=()=>{cancelAnimationFrame(frame);d.remove()}
 cv.onpointerdown=e=>{if(!active||drag)return;cv.setPointerCapture(e.pointerId);sx=e.clientX;sy=e.clientY;dx=dy=0;drag=true}
 cv.onpointermove=e=>{
  if(!drag||!cv.hasPointerCapture(e.pointerId))return
  const temp=s.drag;s.drag={...temp,startX:sx,startY:sy}
  try{const v=pullVector(cv,e.clientX,e.clientY);dx=v.x;dy=v.y}finally{s.drag=temp}
 }
 cv.onpointerup=e=>{if(!drag||!cv.hasPointerCapture(e.pointerId))return;cv.onpointermove!(e);if(Math.hypot(dx,dy)>=12)queue=[dx,dy];drag=false}
 cv.onpointercancel=()=>{drag=false}
 reset();if(!dev)list();frame=requestAnimationFrame(loop)
 // LAB_TEST_HOOK
}
