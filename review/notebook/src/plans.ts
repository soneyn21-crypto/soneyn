import {plate} from "./fieldArt"
import {layInk} from "./ink"
import {safeRush} from "./footwork"
import {battles} from "./story"
import type {Fighter} from "./types"
import {state as s} from "./state"
import {AudioFX} from "./audio"
import {ink,red,blue,paper} from "./ink"

// Chapter, encounter within chapter, dramatic adaptation, cue and playable counter.
const script=[
 [30,7,"stores","허유 · 오소 기습","군량창에 불이 붙었다. 양쪽에 남은 군량 두 무더기도 태워라!","좌우 군량 더미를 돌진으로 태워라"],
 [36,3,"doors","서서 · 팔문금쇄진","불길 속에 붙잡힌 적장이 외쳤다. “중군이 비었다!” 서서가 명했다. “동남으로 들어가 서쪽으로 빠져라!”","우하단 생문 → 왼쪽 경문 순으로 돌파"],
 [39,4,"lure","제갈량 · 박망파 매복","패한 척 달아나 적을 협곡 안으로 끌어들여라. 불이 오르면 돌아서라.","적 셋을 가운데 붉은 띠로 유인"],
 [40,4,"flood","제갈량 · 백하 수공","둑을 열면 저 물살이 기병을 덮칠 것이다. 적을 여울로 몰아라.","물살이 오기 전에 적을 강에 밀어 넣기"],
 [45,3,"letter","주유 · 위조 밀서","장간이 가져갈 서신은 미끼다. 정찰대를 가짜 편지 주위로 모아라.","밀서를 건드리면 적이 몰린다 · 뒤를 노려라"],
 [47,4,"chain","방통 · 연환계","배를 묶은 쇠고리가 약점이다. 한쪽에서 시작한 충격이 선단을 타고 번진다.","연결된 적 중 하나를 베면 나머지도 피해"],
 [49,6,"ships","주유 · 적벽 화공","동남풍이 불었다. 황개의 화선이 강을 거슬러 북군으로 향한다.","우하단에서 번지는 불길 뒤로 돌아가라"],
 [75,3,"beacon","여몽 · 백의도강","상인으로 위장한 오군이 초소를 노린다. 마지막 봉화가 꺼지기 전에 달려라.","불이 꺼지기 전에 왼쪽 봉화대로 돌진"],
 [84,4,"camp","육손 · 이릉 화공","한 영채 건너 하나씩 불이 붙는다. 붉게 그어진 곳은 곧 불길에 잠긴다.","예고된 줄을 벗어나 다음 빈 줄로 이동"],
 [84,9,"stones","제갈량 · 석병팔진","제갈량이 남긴 돌무더기 진에 추격군이 갇혔다. 황승언이 가리킨 생문을 따라 빠져나가자.","바뀌는 푸른 생문을 두 번 통과"],
 [93,3,"pincer","강유 · 천수의 복병","성문이 비어 보였다. 강유는 우리 뒤로 군사를 돌려 놓았다.","양쪽 붉은 길이 겹치기 전에 위나 아래로"],
 [95,2,"water","사마의 · 가정 포위","산 아래 물길이 끊겼다. 포위망을 뚫고 물을 구해 전열을 지켜라.","물방울을 지나 갈증 해소 · 놓치면 기세 감소"],
 [95,4,"empty","제갈량 · 공성계","성문을 열고 거문고를 탄다. 잠시 칼을 거두면 위군이 복병을 의심한다.","푸른 성 안에서 1.2초 돌진을 참아라"],
 [103,2,"rain","제갈량 · 상방곡","유인한 위군을 불길이 에워쌌다. 소나기가 오기 전까지가 기회다.","비가 오기 전 적을 불길로 밀어라"],
 [104,3,"effigy","제갈량 · 목상퇴적","퇴각하는 후군을 노린 추격대 앞에 승상의 목상을 세워라.","뒤쪽 푸른 깃발을 지나 목상으로 위군 격퇴"],
 [17,2,"pincer","기령 · 칠로군","성 밖에서 밀봉한 서찰을 받았다. 원술군이 합류하기 전에 한 갈래부터 끊어라.","붉은 협공선을 벗어나 측면을 쳐라"],
 [27,3,"pass","관우 · 오관 돌파","부인들이 탄 수레가 관문 앞에 멈췄다. 운장이 앞을 베면 내가 빗장을 걷는다.","왼쪽 빗장 → 오른쪽 빗장 → 관문으로"],
 [32,3,"flood","조조 · 장하 결수","장하의 둑이 열렸다. 성 밑에 모인 군사들이 물을 등지고 있다.","여울을 피해 적을 물살로 밀어라"],
 [46,2,"straw","제갈량 · 초선차전","배가 한쪽으로 기울었다. 북을 쳐 화살을 모은 뒤 뱃머리를 돌려야 한다.","푸른 북을 번갈아 쳐서 화살 두 묶음 확보"],
 [49,5,"chain","방통 · 묶인 전선","화선이 부딪쳤다. 뱃전을 잇는 고리 하나가 온 강의 운명을 쥐고 있었다.","사슬에 묶인 적을 베어 연쇄 공격"],
 [58,3,"robe","조조 · 할수기포","마초의 기병들이 붉은 옷을 쫓는다. 전포를 던져 추격대를 따돌리자.","붉은 전포를 지나 유인한 뒤 돌아서라"],
 [74,3,"flood","관우 · 수엄칠군","한수가 둑을 넘었다. 산등성이로 올라가는 적을 다시 물가로 몰아야 한다.","범람 직전 물길에서 빠져나오라"],
 [87,4,"lure","위연 · 거짓 패주","맹획이 물러나는 우리 뒤로 바짝 붙었다. 숲 한가운데까지 끌어들이자.","붉은 골짜기에 셋을 유인하라"],
 [88,2,"ford","맹획 · 노수의 밤","달빛 아래 가죽 뗏목에 엎드려 노를 저었다. 건너편 경비가 물러나면 맹획을 다시 잡을 수 있다.","강 가운데서는 물살을 타고 맞은편 깃발로"],
 [88,4,"feast","맹우 · 거짓 투항","문틈으로 보니 술상 앞에서 몰래 신호를 주고받고 있었다. 기습을 당하기 전에 술상을 뒤엎자.","3초 안에 술상을 쳐서 기습 저지"],
 [89,2,"map","제갈량 · 빈 영채","맹획이 부하들과 우리 막사에서 지도를 펼쳤다. 그가 진을 나서는 순간이 우리 신호다.","지도에 적을 모아 복병을 풀어라"],
 [89,4,"spring","맹절 · 독천의 길","병사의 목소리가 나오지 않았다. 맹절이 건넨 사발을 들고 푸른 샘을 찾았다.","독천을 피하고 푸른 샘에 닿아 해독"],
 [90,1,"spell","목록대왕 · 부르는 바람","수레 위에서 공명이 깃부채를 들어 보였다. 목록대왕의 방울이 울리자 깃털이 거꾸로 휘었다.","돌풍을 거슬러 양쪽 주술 깃발을 베어라"],
 [90,2,"beast","목록대왕 · 맹수진","범과 코끼리가 진을 덮쳤다. 목수레의 입에서 불을 뿜어 저 맹수들을 돌려세워야 한다.","푸른 수레로 돌진해 불을 뿜어 맹수를 돌려라"],
 [90,3,"ford","올돌골 · 물 위의 등갑","우리가 뗏목을 묶는 사이 적은 등갑을 배 삼아 건넜다. 여울 너머 깃발부터 빼앗자.","여울을 건너 뒤쪽 깃발을 빼앗아라"],
 [90,4,"rattan","위연 · 반사곡","등갑병들이 불길을 피해 뛰던 모습이 잊히지 않는다. 그날 내 손에 횃불을 쥐여 준 건 위연이었다.","적을 골짜기로 모은 뒤 왼쪽 불씨를 쳐라"],
 [99,3,"ford","조진 · 장마의 퇴로","비에 젖은 잔도에서 동료가 미끄러졌다. 어서 물을 건너 아군에게 길을 알려야 한다.","급류 너머 푸른 깃발로"],
 [100,3,"stones","강유 · 진도의 빈틈","쓰러진 기수에게서 군기를 넘겨받았다. 진이 바뀌기 전에 푸른 생문 두 곳을 뚫자.","회전하는 진의 푸른 생문 두 곳 돌파"],
 [101,4,"lure","제갈량 · 목문도","승상이 손을 들자 복병들이 몸을 낮췄다. 장합의 추격대 세 명을 골짜기로 끌어들이자.","골짜기로 세 명을 유인하라"],
 [102,3,"ox","제갈량 · 목우유마","빗속의 잔도 너머로 빼앗긴 목우가 보였다. 수레에 두 번 닿아 군량을 되찾자.","움직이는 목우를 두 번 건드려 군량 회수"],
 [109,2,"water","사마소 · 철롱산의 샘","군사들이 마른 땅을 파헤쳤다. 맑은 물이 솟자 한 병사가 두 손을 번쩍 들었다.","샘 두 곳을 선점해 갈증 해소"],
 [116,3,"pincer","종회 · 한중 분진","한중으로 가는 두 길에서 먼지가 피었다. 두 군이 만나는 틈을 찌른다.","협공을 피한 뒤 옆구리 돌파"],
 [117,2,"cliff","등애 · 음평 잠행","담요로 몸을 감싼 등애가 비탈을 굴러 내려갔다. 뒤따르는 병사들의 밧줄을 끊자.","붉은 밧줄에 먼저 닿아 후방 기습 저지"],
 [120,3,"chain","왕준 · 강을 가른 쇠사슬","강을 막던 쇠사슬이 끊어졌다. 아직 묶인 배 사이를 한 번에 꿰뚫자.","배를 잇는 적에게 연쇄 피해"],
] as const
export const plans=new Map(script.map(([ch,part,key,title,story,tip])=>{
 const page=battles.findIndex(b=>b.entry.number===ch&&b.number===part)+1
 if(!page||battles[page-1].officer)throw Error("책사전 위치 오류 "+ch)
 return [page,{page,ch,key,title,story,tip}] as const
}))
const campaignPlans=[...plans.values()]
let remaining:Plan[]=[]
export function warPlan(wave:number){
 if(wave===1)remaining=[]
 if(wave%5!==3)return 0
 if(!remaining.length)remaining=campaignPlans.slice()
 return remaining.splice(Math.floor(Math.random()*remaining.length),1)[0].page
}
export const planAt=(page:number)=>plans.get(page)
type Plan=NonNullable<ReturnType<typeof planAt>>
export const plan={spec:undefined as Plan|undefined,t:0,phase:0,wait:0,cycle:0,notice:"",life:0,shot:0,tag:-1,center:290}
const a=plan
export function preparePlan(page:number,foes:Fighter[]){
 Object.assign(a,{spec:plans.get(page),t:0,phase:0,wait:0,cycle:0,notice:"",life:0,shot:0,tag:-1,center:290})
 if(!a.spec||s.mode!=="solo")return
 const k=a.spec.key
 foes.forEach((f,i)=>{
   f.x=70+(i%4)*80;f.y=110+Math.floor(i/4)*101
   f.aiCd=1.5+i*.17
   if(k==="lure")f.y=88+Math.floor(i/4)*68
   if(k==="chain"){f.x=85+(i%3)*105;f.y=135+Math.floor(i/3)*116}
   if(k==="pincer"||k==="beacon"){
     f.x=i%2?315:65;f.y=93+Math.floor(i/2)*57
   }
   if(k==="empty")f.aiCd+=1.3
   const dx=190-f.x,dy=416-f.y,d=Math.hypot(dx,dy)
   f.aimX=dx/d;f.aimY=dy/d;f.facing=Math.sign(dx)||1
 })
}
function announce(text:string,win=true){
 a.notice=text;a.life=1.12
 if(win)AudioFX.slice();else AudioFX.dash()
 s.shake=Math.max(s.shake,win?5:3)
}
function shock(f:Fighter,ratio:number,vx=0,vy=0,delay=1.35){
 if(f.hp<=0)return
 f.hp-=Math.ceil(f.maxHp*ratio);f.hitFlash=.17;f.power=0;f.swing=0
 f.vx=vx;f.vy=vy;f.aiCd=Math.max(f.aiCd,delay)
}
function rout(foes:Fighter[],text:string,ratio=.36){
 for(const f of foes)shock(f,ratio,(f.x-190)*.95,-150,2.1)
 a.phase=2;announce(text)
}
export function linkedHit(target:Fighter,damage:number,foes:Fighter[]){
 if(a.spec?.key!=="chain"||a.shot===s.player!.shot)return
 a.shot=s.player!.shot
 const live=foes.filter(f=>f!==target&&f.hp>0)
 if(!live.length)return
 for(const f of live){f.hp=Math.max(1,f.hp-Math.ceil(damage*.45));f.hitFlash=.19;f.aiCd+=.28}
 announce("연환 · "+live.length+"명 연쇄")
}
const near=(p:Fighter,x:number,y:number,r=34)=>Math.hypot(p.x-x,p.y-y)<r
const lane=(y:number)=>Math.floor((y-40)/100)
const band=(x:number,y:number)=>Math.abs(x+y*.7-(730-(a.t%5)*178))<45
const gatePos=()=>a.spec?.key==="doors"?(a.phase?[76,275]:[276,371]):[
 [105,352],[275,217],[105,217],[275,352]
][(a.phase*2+Math.floor(a.t/4))%4]
export function tickPlan(dt:number,foes:Fighter[]){
 if(!a.spec)return
 const k=a.spec.key,p=s.player!
 a.t+=dt;a.life-=dt
 if(a.phase===2||!foes.length)return
 const t=a.t
 const cycle=(period:number)=>Math.floor(t/period)>a.cycle
 if(k==="spell"){
   const gust=Math.sin(t*2.2)
   p.vx+=dt*gust*710
   for(const [i,x] of [72,308].entries())if(a.tag!==i&&near(p,x,216,40)&&p.dashTime>0){
     if(a.phase){rout(foes,"동령이 멎었다 · 돌풍 소멸");break}
     a.tag=i;a.phase=1;announce("주술 깃발 하나 남았다")
   }
 }else if(k==="beast"){
   const z=t%4.4
   if(z<1.45)a.center=Math.min(475,Math.max(110,p.y))
   const x=(z-2.35)*360
   if(near(p,81,388,42)&&p.dashTime>0){
     a.phase=2;announce("불 뿜는 목수레 · 맹수 역주")
     for(const f of foes)shock(f,f.officer?.23:.65,-280,-130,2)
   }else if(z>2.35&&a.wait<=t&&[0,-1,1].some(i=>near(p,x-Math.abs(i)*66,a.center+i*68,43))){
     a.wait=t+1.4;p.hp-=Math.ceil(p.maxHp*.13);p.hitFlash=.23;p.vx=335;s.shake=6;announce("맹수 돌파",false)
   }
 }else if(k==="rattan"){
   if(!a.phase&&near(p,64,326,40)&&p.dashTime>0){a.phase=1;a.wait=t+3;announce("반사곡 점화! 골짜기 밖으로")}
   if(a.phase){
     if(t>a.wait){a.phase=2;announce("등갑이 타 버렸다");return}
     if(t>a.cycle){
       a.cycle=t+.35
       for(const f of foes)if(Math.abs(f.x-202)<90)shock(f,f.unit?.name==="등갑병"?.44:.18)
       if(Math.abs(p.x-202)<90){p.hp-=Math.ceil(p.maxHp*.05);p.hitFlash=.15}
     }
   }
 }else if(k==="spring"){
   if(near(p,288,125,38)){p.hp=Math.min(p.maxHp,p.hp+Math.ceil(p.maxHp*.22));rout(foes,"맹절의 샘 · 해독",.14)}
   else if(t>a.wait&&[86,190,294].some((x,i)=>near(p,x,i===1?337:236,52))){
     a.wait=t+1;p.hp=Math.max(1,p.hp-Math.ceil(p.maxHp*.09));p.vx*=.2;p.vy*=.2;announce("독천 · 푸른 샘으로",false)
   }
 }else if(k==="ford"){
   if(Math.abs(p.y-280)<68)p.vx+=dt*820*Math.cos(t*1.8)
   if(near(p,190,100,44))rout(foes,"도하 성공 · 배후 장악",.32)
 }else if(k==="pass"||k==="straw"||k==="ox"){
   const ox=k==="ox",straw=k==="straw"
   const x=ox?190+111*Math.sin(t*1.65):a.cycle===2?190:a.cycle?292:88
   const y=ox?270+70*Math.cos(t):a.cycle===2?99:straw?288:226
   if(near(p,x,y,40)&&p.dashTime>0&&a.shot!==p.shot){
     a.shot=p.shot;a.cycle++
     if(a.cycle===(ox||straw?2:3))rout(foes,ox?"군량 회수":straw?"화살 십만 · 회군":"관문 개방",.5)
     else announce(ox?"목우를 찾았다 · 다시 돌려라":straw?"반대편에 화살을 받아라":"빗장 해제 · "+a.cycle+"/2")
   }
 }else if(k==="map"||k==="robe"){
   if(near(p,190,225,45)){
     a.phase=2;announce(k==="map"?"복병이 일어났다":"전포를 쫓는 기병")
     for(const f of foes)shock(f,.22,(190-f.x)*3,(225-f.y)*3,2.6)
   }
 }else if(k==="feast"||k==="cliff"){
   if(near(p,190,k==="cliff"?465:203,45)&&p.dashTime>0)rout(foes,k==="cliff"?"밧줄 절단":"복병 제압",.48)
   else if(t>3){a.phase=2;announce("후방 급습!",false)
     for(const [i,f] of foes.entries())if(i%2===0){f.x=52+40*i;f.y=p.y<360?502:100;f.aiCd=.48}
   }
 }else if(k==="doors"||k==="stones"){
   const [x,y]=gatePos()
   if(near(p,x,y,39)){
     if(a.phase)rout(foes,"파진 · 전열 붕괴",.53)
     else{a.phase=1;announce(k==="doors"?"서쪽 경문으로!":"다음 생문으로!")}
   }else if(near(p,190,275,61)&&a.wait<=t){
     a.wait=t+1.1;p.vx*=.33;p.vy*=.33;announce("진에 갇혔다",false)
   }
 }else if(k==="chain"){
   for(const f of foes)for(const g of foes){
     if(f===g)continue
     const dx=g.x-f.x,dy=g.y-f.y
     if(dx*dx+dy*dy>42000){f.vx+=dx*dt*.52;f.vy+=dy*dt*.52}
   }
 }else if(k==="stores"){
   for(const [i,x] of [91,289].entries()){
     if(a.tag===i||!near(p,x,253)||!p.shot)continue
     if(a.phase){rout(foes,"군량 소실 · 총퇴각");break}
     a.tag=i;a.phase=1;announce("군량창 방화 · 1/2")
     foes.forEach(f=>shock(f,.16,(x-f.x)*2,0))
   }
 }else if(k==="letter"){
   if(near(p,190,258)){foes.forEach(f=>shock(f,.12,(190-f.x)*2.65,(258-f.y)*2.65,2.3));a.phase=2;announce("밀서 탈취 · 배후 노출")}
 }else if(k==="lure"){
   const caught=foes.filter(f=>Math.abs(f.y-288)<76)
   if(caught.length>=Math.min(3,foes.length)&&caught.length){caught.forEach(f=>shock(f,.69));announce("복병 출격 · "+caught.length+"명");a.phase=2}
 }else if(k==="flood"){
   if(cycle(4)){
     a.cycle++;let n=0
     for(const f of foes)if(Math.abs(f.y-285)<80){shock(f,.44,390,0);n++}
     if(Math.abs(p.y-285)<80)p.vx+=245
     announce("범람 · "+n+"명",n>0)
   }
 }else if(k==="empty"){
   if(a.shot!==p.shot||!near(p,190,419,76)){a.wait=0;a.shot=p.shot}
   else a.wait+=dt
   if(a.wait>=1.2)rout(foes,"공성계 · 위군 후퇴",.46)
 }else if(k==="effigy"||k==="beacon"){
   if(near(p,k==="effigy"?190:86,k==="effigy"?507:222)){
     rout(foes,k==="effigy"?"목상 출현 · 추격 중단":"봉화 점화 · 매복 간파")
   }else if(k==="beacon"&&t>4){
     for(const f of foes){safeRush(f,(p.x-f.x)*2,(p.y-f.y)*2);f.power=.78}
     a.phase=2;announce("봉화 소실 · 오군 기습",false)
   }
 }else if(k==="pincer"){
   if(t%4<2.6)a.center=Math.max(115,Math.min(465,p.y))
   if(cycle(4)){
     a.cycle++;announce("협공!",false)
     for(const f of foes){
       const dir=f.x<190?1:-1
       safeRush(f,dir*505,(a.center-f.y)*2.75);f.aimX=dir;f.aimY=0;f.power=.87;f.aiCd=1.42;f.swing=1
     }
   }
 }else if(k==="water"){
   const x=a.cycle%2?287:93,y=a.cycle%2?314:183
   a.wait+=dt
   if(near(p,x,y)){
     a.cycle++;a.wait=0;p.hp=Math.min(p.maxHp,p.hp+Math.ceil(p.maxHp*.1))
     if(a.cycle>=2)rout(foes,"물길 탈환")
     else announce("물 보급 · 체력 회복")
   }else if(a.wait>=5){a.wait=0;p.hp=Math.max(1,p.hp-Math.ceil(p.maxHp*.12));p.vx*=.2;p.vy*=.2;announce("갈증 · 체력 감소",false)}
 }else if(k==="ships"||k==="camp"||k==="rain"){
   if(k==="rain"&&t>=7){a.phase=2;announce("소나기 · 불이 꺼졌다",false);return}
   const hot=(f:Fighter)=>k==="ships"?band(f.x,f.y):k==="camp"?t%3.6>1.65&&lane(f.y)%2===Math.floor(t/3.6)%2:Math.abs(f.x-190)>100&&t>.9
   if(t>=a.wait){
     a.wait=t+.36
     for(const f of foes)if(hot(f))shock(f,.18,f.vx*.6,f.vy*.6,.55)
     if(hot(p)){p.hp-=Math.ceil(p.maxHp*.055);p.hitFlash=.13;s.shake=4}
   }
 }
}


export function planCaption(){
 if(!a.spec)return ""
 if(a.life>0)return a.notice
 if(a.phase===2)return "남은 병력을 격파하라"
 switch(a.spec.key){
   case "water":return "물 보급 "+a.cycle+"/2 · 갈증까지 "+Math.ceil(5-a.wait)+"초"
   case "beacon":return "왼쪽 봉화대로 돌진 · "+Math.ceil(4-a.t)+"초"
   case "flood":return "범람까지 "+Math.ceil(4-a.t%4)+"초 · 적을 강으로"
   case "rain":return "소나기까지 "+Math.ceil(7-a.t)+"초 · 양옆 불길로 밀기"
   case "pincer":return a.t%4>2.6?"협공 예고 · 위아래로 피하라":a.spec.tip
   default:return a.spec.tip
 }
}
export function paintPlan(c:CanvasRenderingContext2D,foes:Fighter[]){
 if(!a.spec||a.phase===2&&a.life<=0)return
 c.save()
 const t=a.t,k=a.spec.key
 c.lineJoin="round"
 function trace(d:string,col=ink,w=1.3,fill=""){
   const p=new Path2D(d)
   if(fill){c.fillStyle=fill;layInk(c,p)}
   c.strokeStyle=col;c.lineWidth=w;c.stroke(p)
 }
 function text(x:number,y:number,str:string,col=blue,size=18){
   c.font="bold "+size+"px Gaegu";c.textAlign="center";c.strokeStyle=paper;c.lineWidth=4
   c.strokeText(str,x,y);c.fillStyle=col;c.fillText(str,x,y)
 }
 function mark(x:number,y:number,str:string,r=31,col=blue){
   c.save();c.translate(x,y);c.rotate(-.09)
   c.strokeStyle=col;c.lineWidth=1.8
   c.beginPath();c.ellipse(0,0,r,r*.95,.12,0,7);c.stroke()
   c.setLineDash([7,6]);c.lineDashOffset=-t*25;c.beginPath();c.arc(0,0,r+4,0,7);c.stroke()
   c.setLineDash([]);text(0,5,str,col);c.restore()
 }
 function strip(x:number,y:number,w:number,h:number,hot:boolean,col=red){
   c.save();c.beginPath();c.rect(x,y,w,h);c.clip()
   c.fillStyle=col+(hot?"22":"0b");c.fillRect(x,y,w,h)
   c.strokeStyle=col;c.lineWidth=2;c.strokeRect(x,y,w,h)
   c.globalAlpha=.48
   for(let j=x-h;j<x+w;j+=hot?10:21)trace("M"+j+" "+(y+h)+"l"+h+" -"+h,col,.7)
   if(hot&&col===red)for(let j=0;j<w;j+=24){
     c.save();c.translate(x+j,y+h*.67);c.scale(.8,.65+.3*Math.sin(9*t+j))
     if(!plate(c,"fire",27,38,0,-10,true))trace("M0 6Q-12 -4 -4 -16L-3 -9Q4 -18 3 -29Q15 -11 8 1L5 -6Z",red,1.25,red+"33");c.restore()
   }
   c.restore()
 }
 if(a.phase===2&&k!=="beast"){
   if(k==="rain"){
     for(let i=0;i<68;i++)trace("M"+(i*83%365)+" "+((i*59+t*430)%540)+"l-9 22",blue,.75)
   }else if(k==="effigy"){
     c.save();c.translate(190,390);c.scale(1.7,1.7)
     if(!plate(c,"effigy",62,70,0,-12,true)){
     trace("M-32 15H32V21H-32ZM-16 14L-12 -14L0 -20L12 -14L16 14Z",ink,1.6,paper)
     trace("M-9 -28L-7 -41L6 -43L10 -25L6 -17L1 -10L-6 -21Z",ink,1.5,blue)
     trace("M-7 -30L7 -31L4 -22H-4Z",ink,1,paper)
     for(let i=-1;i<=1;i++)trace("M6 0Q"+(13+i*6)+" -20 "+(25+i*6)+" -21Q31 -8 6 0Z",ink,1,paper)
     }c.restore()
   }
 }else if(k==="spell"){
   for(const [i,x] of [72,308].entries())if(i!==a.tag){
     mark(x,216,"부적",34,red)
     c.save();c.translate(x,216);trace("M-12 -9V-87L19 -76L6 -66L21 -57L-12 -54",ink,1.7,paper)
     trace("M-6 -79L10 -69L-4 -62L8 -60",red,1.5);c.restore()
   }
   for(let i=0;i<21;i++){const x=(i*113+555-144*Math.cos(t*2.2))%460-40,y=96+i*20;trace("M"+x+" "+y+"q45 -18 77 -3t-8 -7",blue,.7)}
   text(190,109,"목록대왕 · 동령",ink)
 }else if(k==="beast"){
   const z=t%4.4,reverse=a.phase===2
   for(const i of [0,1,-1]){
     const y=a.center+i*68
     if(!reverse&&z<2.35){c.globalAlpha=z<1.45?.24:.72;trace("M18 "+y+"h340l-15 -8m15 8l-15 8",red,1.4);c.globalAlpha=1}
     c.save();c.translate(reverse?360-450*(1.12-a.life):Math.max(39,(z-2.35)*360-Math.abs(i)*66),y)
     c.scale(reverse?-.88:.88,.88);c.translate(0,Math.sin(t*22+i)*3)
     if(plate(c,i===0?"elephant":i>0?"ox":"tiger",84,i===0?69:49,0,-3,true)){c.restore();continue}
     trace("M-22 -4Q-58 -30 -49 -4Q-46 6 -39 -2Q-45 -3 -43 -11Q-34 -11 -26 3L-30 12L-43 18L-33 20L-12 10L-9 6L10 5L26 18L39 17L32 12L22 0L32 1L40 -6L32 -12L29 -22L21 -16Q11 -24 -3 -14Z",ink,2,paper)
     trace("M-19 5L-7 18H1L-9 3M14 4L6 17H13L23 2M30 -7L35 -5L32 -3M23 -11L29 -10",ink,2)
     for(let j=0;j<8;j++)trace("M"+(-22+j*6)+" "+(-6-Math.min(9,j*2))+"l6 10 -3 -9Z",ink,1.2,ink)
     trace("M14 -13L24 -6L21 -15M-41 3L-56 8",red,1.4);c.restore()
   }
   mark(81,388,"화차")
   trace("M54 411H110L119 399H53ZM62 411a6 6 0 1 0 12 0M92 411a6 6 0 1 0 12 0",ink,1.6,paper)
   if(reverse)for(let i=0;i<5;i++)strip(105,140+i*66,242,40,true)
 }else if(k==="rattan"){
   strip(112,82,180,404,!!a.phase);if(!a.phase)mark(64,326,"불씨",31,red)
 }else if(k==="spring"){
   for(const x of [86,190,294])mark(x,x===190?337:236,"독",52,red)
   mark(288,125,"샘",38)
 }else if(k==="ford"){
   strip(12,212,356,136,false,blue);mark(190,100,"기",38)
   for(let i=0;i<18;i++)trace("M"+((i*87+490+64*Math.sin(t*1.8))%390-32)+" "+(218+i*7)+"q14 -6 23 0t25 0",blue,1.3)
 }else if(k==="pass"||k==="straw"){
   const x=a.cycle===2?190:a.cycle?292:88
   if(k==="pass")trace("M32 198H348V223H32ZM55 198V178H322V198M190 178V86",ink,1.3)
   mark(x,a.cycle===2?99:k==="straw"?288:226,k==="straw"?"북":a.cycle===2?"관문":"빗장")
 }else if(k==="ox"){
   const x=190+111*Math.sin(t*1.65),y=270+70*Math.cos(t)
   mark(x,y,"목우");c.save();c.translate(x,y);if(!plate(c,"cart",68,55,0,0,true))trace("M-30 -18H18L27 -36L43 -28L36 -18L26 -20V22H-30ZM-21 22a7 7 0 1 0 14 0M8 22a7 7 0 1 0 14 0",ink,1.6);c.restore()
 }else if(k==="map"||k==="robe")mark(190,225,k==="map"?"지도":"전포",40,red)
 else if(k==="feast"||k==="cliff"){mark(190,k==="cliff"?465:203,k==="cliff"?"밧줄":"술상",41,red);text(190,119,Math.ceil(3-t)+"초",red)
 }else if(k==="doors"||k==="stones"){
   for(let i=0;i<8;i++){
     c.save();c.translate(190,275);c.rotate(i*Math.PI/4+(k==="stones"?Math.floor(t/4)*Math.PI/4:0))
     for(let j=0;j<3;j++)trace("M-26 "+(78+j*7)+"h"+(j===1||i%2?52:21)+"m10 0h"+(j===1||i%2?0:21),ink+"99",3)
     c.restore()
   }
   text(190,280,"감속",red)
   const [x,y]=gatePos();mark(x,y,k==="doors"&&a.phase?"경문":"생문")
 }else if(k==="chain"){
   for(let i=1;i<foes.length;i++){
     const u=foes[i-1],v=foes[i],dx=v.x-u.x,dy=v.y-u.y
     c.save();c.translate(u.x,u.y);c.rotate(Math.atan2(dy,dx))
     c.strokeStyle=a.life>0?red:blue;c.lineWidth=a.life>0?2:1
     for(let j=11;j<Math.hypot(dx,dy);j+=9){
       c.beginPath();c.ellipse(j,0,6,2.8,.15,0,7);c.stroke()
     }
     c.restore()
   }
 }else if(k==="ships"){
   c.save();c.translate(730-t%5*178,0);c.rotate(.61);strip(-37,-250,74,1100,true);c.restore()
   text(296,482,"↖ 동남풍",red)
 }else if(k==="camp"){
   for(let i=0;i<5;i++)if(i%2===Math.floor(t/3.6)%2)strip(23,40+i*100,334,100,t%3.6>1.65)
 }else if(k==="rain"){
   for(const x of [22,290])strip(x,25,68,530,t>.9)
 }else if(k==="pincer"){
   if(t%4>2.6){strip(24,a.center-45,332,90,false);text(65,a.center,"▶▶",red);text(315,a.center,"◀◀",red)}
 }else if(k==="lure"||k==="flood"){
   strip(24,210,332,155,false,k==="lure"?red:blue)
   if(k==="flood")for(let i=0;i<11;i++)text(35+(i*65+t*70)%301,238+45*(i%3),"→")
   else text(190,291,"유인 "+foes.filter(f=>Math.abs(f.y-288)<76).length+"/3",red)
 }else if(k==="empty"){
   mark(190,419,"",74);text(190,480,"거문고",blue)
   c.beginPath();c.arc(190,419,69,-1.57,-1.57+6.28*a.wait/1.2);c.strokeStyle=blue;c.lineWidth=5;c.stroke()
 }else if(k==="stores"){
   if(a.tag!==0)mark(91,253,"군량");if(a.tag!==1)mark(289,253,"군량")
 }else if(k==="water")mark(a.cycle%2?287:93,a.cycle%2?314:183,"물")
 else if(k==="effigy")mark(190,507,"목상")
 else if(k==="beacon")mark(86,222,"봉화")
 else if(k==="letter"){
   mark(190,258,"");trace("M170 246H210V270H170ZM170 246L190 261L210 246",blue,1.5,paper)
   trace("M186 257h8v6h-8Z",red,1,red)
 }
 if(a.life>0||a.t<1.65)text(190,59,a.life>0?a.notice:a.spec.title,a.life>0?red:ink,23)
 c.restore()
}
