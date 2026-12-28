// What stands in the way in the third volume. Nothing here comes from the other two books.
// The first book is hard because men are strong, the second because the page itself bites. This one is hard because things are not what they seem:
// every trick has an answer of its own, and most of them can be turned against the ones who laid them.
import type {Fighter} from "./types"
import {state as s} from "./state"
import {AudioFX} from "./audio"
import {rumble} from "./haptics"
export type Kit={hurt:(p:Fighter,part:number)=>void,sting:(p:Fighter,part:number)=>void,crush:(p:Fighter,x:number,y:number)=>void,mark:(c:CanvasRenderingContext2D,x:number,y:number,r:number,k:number)=>void,cut:(x:number,y:number,r:number)=>boolean,figure:(c:CanvasRenderingContext2D,art:string,frame:number,x:number,y:number,face:number)=>void,king:boolean,pool:(burning:boolean,x:number,y:number,r:number)=>void,puff:(c:CanvasRenderingContext2D,row:string,i:number,x:number,y:number,size:number)=>void}
// Everything sits inside one closure: its short names must not meet those of the engine in the bundle.
export const trials=(()=>{
type Pen=CanvasRenderingContext2D
type Blow=(f:Fighter,a:number,power:number)=>void
type Kind="net"|"seal"|"whirl"|"sand"|"ring"|"gust"|"fan"|"people"|"town"|"twin"|"gourd"|"sleeve"|"bag"|"cart"|"bell"|"ice"|"hoop"|"silk"|"thorn"|"jar"|"lamp"

// crossing by crossing: what its story keeps there
const plan=`whirl|whirl|thorn|thorn|whirl|seal|net|net|net
seal|seal|seal|ring|ring|whirl ring|ring|ring seal|ring
gust|gust|gust|gust|gust|sand|sand|sand|sleeve
people|people|people|people|ring|ring|gourd|gourd|people
cart|cart|cart|whirl|seal|seal|ice|ice|hoop
town||town|town|twin|twin|fan|fan|fan
whirl|whirl hoop|thorn|bag|bag|thorn|bell|bell|silk
jar|jar|jar|jar fan|people|ring people|people|net|net gust
lamp|lamp|lamp|lamp net|people|ring||ice|`.replace(/\n/g,"|").split("|").map(r=>r.split(" ").filter(Boolean) as Kind[])
const names:Record<Kind,string>={net:"천라지망 · 붉은 매듭을 베어라",seal:"부적에 눌린다 · 두 번 튕겨 찢어라",whirl:"소용돌이 · 적을 밀어 넣어라",sand:"흐르는 모래 · 멈추면 가라앉는다",ring:"주문이 들린다 · 당기지 마라",gust:"삼매신풍 · 힘껏 당겨 버텨라",fan:"파초선 · 힘껏 당겨 버텨라",people:"그림자를 봐라 · 해골만 베어라",town:"벨 수 없는 사람들이다",twin:"둘 중 하나는 가짜 · 귀가 여섯이다",gourd:"호리병 · 적을 그 앞으로 몰아라",sleeve:"소매 속 건곤 · 끌려가지 마라",bag:"인종대 · 끌려가지 마라",cart:"불수레 · 다 부수면 불이 꺼진다",bell:"자금령 · 방울 셋을 베어라",ice:"얼음 · 지나간 자리는 갈라진다",hoop:"금강탁 · 칼을 빼앗아 간다",silk:"거미줄 · 세게 당겨야 끊긴다",thorn:"가시덤불 · 세게 당겨야 끊긴다",jar:"음양이기병 · 해가 뜬 쪽을 피하라",lamp:"가짜 부처의 등불 · 셋 다 켜지기 전에 꺼라"}
const pink="#b3261e",ink="#2a2118",gold="#a8701a",paper="#efe3bf"

// ---- the drawings
const sheets:Record<string,HTMLImageElement|undefined>={}
function sheet(n:string){let im=sheets[n];if(!im){im=new Image();im.src="west-"+n+".webp";sheets[n]=im}return im.complete&&im.naturalWidth?im:undefined}
const warm=()=>{for(const n of ["things-1","things-2","things-3","people","fx"])sheet(n)}
const effects=()=>sheet("fx")
function draw(c:Pen,n:string,i:number,x:number,y:number,size:number,flip=1,rot=0,flat=1){
 const im=sheet(n);if(!im)return;const q=im.naturalWidth/4;c.save();c.translate(x,y);if(rot)c.rotate(rot);c.scale(flip,flat);c.imageSmoothingQuality="high";c.drawImage(im,i%4*q,(i>>2)*q,q,q,-size/2,-size/2,size,size);c.restore()
}
const say=(x:number,y:number,text:string,color=pink,life=1.1)=>s.texts.push({x,y,text,color,life})
const pull=()=>s.drag.active?Math.min(1,Math.hypot(s.drag.curX-s.drag.startX,s.drag.curY-s.drag.startY)/95):0
const cx=(x:number)=>Math.max(62,Math.min(318,x)),cy=(y:number)=>Math.max(84,Math.min(496,y))
const far=(p:Fighter,d:number)=>{for(let i=0;i<30;i++){const x=80+220*Math.random(),y=110+360*Math.random();if(Math.hypot(x-p.x,y-p.y)>d)return {x,y}}return {x:380-p.x,y:580-p.y}}

type Spot={x:number,y:number,a:number,t:number,on:boolean,gone:number,n:number,row:number,evil:boolean,vx:number}
type Trial={k:Kind,t:number,x:number,y:number,a:number,dir:number,hit:number,n:number,life:number,spots:Spot[],state:number,held:number,shot:number}
// Two things can be going on at once. "now" and "next" are the ones being worked on.
let now:Trial|undefined,next=0,slots:(Trial|undefined)[]=[undefined,undefined],waits=[0,0],laid:{k:Kind,x:number,y:number,t:number}[]=[],turn=0,tale=0,calm=0,bare=0,tangled=0,shots=0,lastShot=0,sunk=0,flames:{x:number,y:number,t:number,r:number}[]=[],cracks:{x:number,y:number,t:number,n:number,at:number}[]=[],torn:{k:Kind,x:number,y:number,t:number}[]=[]
const met=new Set<Kind>()
// A crossing keeps its own trick first, then those of its neighbours on the same road.
let pool:Kind[]=[]
function kindsOf(n:number){const own=plan[n-1]??[],c=Math.floor((n-1)/9),near=[...plan.slice(c*9,n-1).reverse(),...plan.slice(n,c*9+9)].flat(),old=c?plan.slice((c-1)*9,c*9).flat():[];if(!own.length)return [];return [...new Set([...own,...near,...old])].slice(0,own.length+2+Number(c>2))}
const pulls=new Set<Kind>(["whirl","sand","gourd","sleeve","bag","gust","fan"]),cuts=new Set<Kind>(["people","town","twin","cart","bell","lamp","net","seal","silk","thorn"])
const quarrel=(a:Kind,b:Kind)=>a===b||pulls.has(a)&&pulls.has(b)||[[a,b],[b,a]].some(([x,y])=>x==="ring"&&(y==="gust"||y==="fan"||y==="silk"||y==="thorn"||y==="net"||y==="seal")||x==="hoop"&&cuts.has(y)||x==="town"&&(y==="people"||y==="twin")||x==="people"&&y==="twin"||x==="silk"&&y==="thorn"||x==="ice"&&y==="sand")
const disarmed=()=>s.time<bare
function fresh(n:number,step:number,king:boolean){
 if(n!==tale)met.clear();tale=n;slots=[undefined,undefined];laid=[];now=undefined;turn=step;waits=[s.time+(king?2.6:1.2),s.time+(king?9:6)];pool=kindsOf(n);calm=bare=tangled=sunk=0;flames=[];cracks=[];torn=[];warm()
}
const spot=(x:number,y:number,o:Partial<Spot>={}):Spot=>({x,y,a:0,t:s.time,on:false,gone:0,n:0,row:0,evil:false,vx:0,...o})
function begin(k:Kind,p:Fighter){
 const t=s.time,left=p.x>190,o:Trial={k,t,x:p.x,y:p.y,a:0,dir:left?1:-1,hit:0,n:0,life:6,spots:[],state:0,held:0,shot:p.shot}
 if(k==="net"||k==="seal")o.life=5
 if(k==="whirl"||k==="sand"){const q=far(p,100);o.x=cx(q.x);o.y=cy(q.y);o.life=7}
 if(k==="ring")o.life=3.9
 if(k==="gust"||k==="fan")o.life=3.1
 if(k==="people"||k==="town"){
  const m=3+Number(tale>45),bad=k==="town"?-1:Math.floor(Math.random()*m),also=k==="people"&&tale>60?(bad+1)%m:-1,rows=k==="town"?[3]:tale===28?[0]:tale===29?[1]:tale===30?[2]:tale>=68?[4,0,2]:[0,1,2]
  for(let i=0;i<m;i++){const d=i%2?-1:1;o.spots.push(spot(d>0?60+30*i:320-30*i,130+(330/m)*(i+.3*Math.random()),{vx:d*(17+9*Math.random()),row:rows[i%rows.length],evil:i===bad||i===also}))}o.life=k==="town"?9:8
 }
 if(k==="twin"){const e=Math.random()<.5;o.spots=[spot(cx(p.x-84),cy(p.y-40),{evil:e,vx:12}),spot(cx(p.x+84),cy(p.y-40),{evil:!e,vx:-12})];o.life=7}
 if(k==="gourd"||k==="sleeve"||k==="bag"){o.x=left?46:334;o.dir=left?1:-1;o.y=cy(p.y+70*(Math.random()-.5));o.life=5}
 if(k==="cart")for(let i=0;i<5;i++)o.spots.push(spot(190+104*Math.cos(-1.57+i*1.257),292+150*Math.sin(-1.57+i*1.257)))
 if(k==="bell")for(let i=0;i<3;i++)o.spots.push(spot([92,288,190][i],[180,210,420][i]))
 if(k==="cart"||k==="bell")o.life=26
 if(k==="ice")o.life=1e9
 if(k==="hoop"){o.x=left?52:328;o.y=cy(580-p.y);o.life=5}
 if(k==="silk"||k==="thorn"){const ys=[150,290,430].map(y=>y+50*(Math.random()-.5));for(const [i,y] of ys.entries()){const slant=(i%2?1:-1)*(40+50*Math.random());o.spots.push(spot(50,cy(y-slant)),spot(330,cy(y+slant)))}o.life=11}
 if(k==="jar"){o.dir=Math.random()<.5?-1:1;o.n=Math.random()<.5?0:1;o.life=9.2}
 if(k==="lamp"){for(const [x,y] of [[190,140],[88,400],[292,400]])o.spots.push(spot(x,y));o.life=14}
 now=o;if(!met.has(k)){met.add(k);say(190,256,names[k],pink,1.9)}
}
const close=(o:Trial,wait:number)=>{if(now===o)now=undefined;next=s.time+wait}
const around=(foes:Fighter[],x:number,y:number,r:number,power:number,blow:Blow)=>{for(const f of foes)if(f.hp>0&&!f.officer&&Math.hypot(f.x-x,f.y-y)<r+f.r)blow(f,Math.atan2(f.y-y,f.x-x),power)}
const thud=(n=6)=>{s.shake=Math.max(s.shake,n);AudioFX.crush(.7);rumble([26,16,20],.7)}
const slash=()=>{AudioFX.slice();s.hitstop=Math.max(s.hitstop,.05);rumble(24,.6)}
const flame=(x:number,y:number,r=26)=>flames.push({x:cx(x),y:cy(y),t:s.time,r})
const between=(a:Spot,b:Spot,x:number,y:number)=>{const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy,u=Math.max(0,Math.min(1,((x-a.x)*dx+(y-a.y)*dy)/l));return {d:Math.hypot(a.x+dx*u-x,a.y+dy*u-y),side:Math.sign(dx*(y-a.y)-dy*(x-a.x))}}

function step(dt:number,p:Fighter,foes:Fighter[],blow:Blow,kit:Kit){
 const t=s.time,dash=p.dashTime>0,list=pool
 if(p.shot!==lastShot){lastShot=p.shot;shots++}
 if(disarmed())p.power=0
 // Held down: two good springs tear it.
 if(tangled>0){const k=Math.exp(-7*dt);p.vx*=k;p.vy*=k;if(shots>=2){tangled=0;slash();say(p.x,p.y-40,"끊었다!",gold,.8);for(let z=0;z<2;z++){const q=slots[z];if(q&&(q.k==="net"||q.k==="seal")){now=q;finishNet(q,foes,blow);slots[z]=now;waits[z]=next}}}else tangled=Math.max(0,tangled-dt)}
 for(const f of flames)if(t-f.t>.55&&t-f.t<3.2){if(Math.hypot(p.x-f.x,p.y-f.y)<f.r)kit.hurt(p,.035);if(kit.king===false&&Math.random()<dt*2)for(const e of foes)if(!e.officer&&!e.mob&&Math.hypot(e.x-f.x,e.y-f.y)<f.r)blow(e,1.57,.25)}
 flames=flames.filter(f=>t-f.t<3.6);torn=torn.filter(o=>t-o.t<1)
  for(const q of laid)if(!tangled&&!dash&&t-q.t>.6&&Math.hypot(p.x-q.x,p.y-q.y)<34){q.t=-99;tangled=1.8;shots=0;kit.hurt(p,.03);say(p.x,p.y-40,"밟았다",pink,.8)}
 laid=laid.filter(q=>t-q.t<7)
 for(let z=0;z<2;z++){now=slots[z];next=waits[z];const other=slots[1-z]
 if(!now&&t>next&&foes.length&&list.length&&p.hp>0&&(!z||tale>4)){for(let i=0;i<list.length;i++){const k=list[turn++%list.length];if(other&&quarrel(k,other.k))continue;begin(k,p);break}if(!now)next=t+1}
 one();slots[z]=now;waits[z]=next}
 function one(){
 const o=now;if(o){const u=t-o.t
 if(o.k==="net"||o.k==="seal"){const r=o.k==="net"?74:60
  if(o.state===0){if(u<.95){o.x+=(p.x-o.x)*Math.min(1,dt*5);o.y+=(p.y-o.y)*Math.min(1,dt*5)}else if(u>1.25){o.state=1;thud();if(Math.hypot(p.x-o.x,p.y-o.y)<r*(dash?.72:1)){tangled=2.6;shots=0;p.dashTime=0;p.power=0;kit.hurt(p,.03);say(p.x,p.y-40,"두 번 튕겨라",pink,1)}else if(o.n<2+Number(tale>9)+Number(tale>40)){o.n++;laid.push({k:o.k,x:o.x,y:o.y,t});o.t=t-.15;o.state=0;o.x=p.x;o.y=p.y}}}
  else{for(const f of foes)if(f.hp>0&&Math.hypot(f.x-o.x,f.y-o.y)<r){f.vx*=Math.exp(-8*dt);f.vy*=Math.exp(-8*dt);f.aiCd=Math.max(f.aiCd,.3)}
   if(!tangled&&dash&&kit.cut(o.x,o.y,12))finishNet(o,foes,blow)}
 }
 else if(o.k==="whirl"||o.k==="sand"){const r=122,q=u-1
  if(q>0){const draws=(f:Fighter,k:number)=>{const dx=o.x-f.x,dy=o.y-f.y,d=Math.hypot(dx,dy)||1;if(d>r)return d;const v=(34+92*(1-d/r))*k,w=o.k==="whirl"?70*k*(1-d/r):0;f.x+=(dx/d*v-dy/d*w)*dt;f.y+=(dy/d*v+dx/d*w)*dt;return d}
   if(dash)draws(p,.75);else{const d=draws(p,1);p.x=cx(p.x);p.y=cy(p.y)
    if(d<24&&t>o.hit){o.hit=t+1.4;kit.sting(p,.1);const a=Math.random()*6.3;p.vx=Math.cos(a)*300;p.vy=Math.sin(a)*300;p.power=0;p.dragRate=1.6;thud(8);say(p.x,p.y-38,o.k==="sand"?"모래에 삼켜졌다":"물살에 휘말렸다")}
    if(o.k==="sand"&&d<r){sunk=Math.min(1,sunk+dt*.7);if(sunk>.98&&t>o.hit){o.hit=t+1;kit.hurt(p,.05)}}}
   if(dash||o.k==="whirl")sunk=Math.max(0,sunk-dt*3)
   for(const f of foes)if(f.hp>0&&!f.officer&&draws(f,1.15)<20&&(f as Fighter&{sucked?:number}).sucked!==o.t){(f as Fighter&{sucked?:number}).sucked=o.t;blow(f,Math.random()*6.3,2.2)}}
 }
 else if(o.k==="ring"){const q=u-1
  if(q>0&&q<2.7){if(pull()>.12){o.held+=dt;if(t>o.hit){o.hit=t+.42;o.n++;kit.sting(p,.05);s.shake=Math.max(s.shake,7);AudioFX.crush(.5);rumble([20,20,20],.8);if(o.n===1)say(p.x,p.y-48,"머리가 조여 온다!")}}}
  if(q>2.7&&!o.state){o.state=1;if(!o.n){p.hp=Math.min(p.maxHp,p.hp+p.maxHp*.05);say(p.x,p.y-46,"주문이 멎었다",gold,.9)}}
 }
 else if(o.k==="gust"||o.k==="fan"){const q=u-1.15
  if(q>0&&q<1.7){const hold=pull(),v=o.dir*430*Math.sin(Math.min(1,q/.25)*1.57)*(1-.94*hold);if(!dash){const x=p.x+v*dt;if((x<56||x>324)&&hold<.4&&t>o.hit){o.hit=t+1.2;kit.sting(p,.11);thud(9);say(p.x,p.y-38,"종이 끝까지 밀렸다")}p.x=Math.max(52,Math.min(328,x))}else {p.vx+=o.dir*1500*dt*Math.sin(Math.min(1,q/.25)*1.57);p.x=Math.max(50,Math.min(330,p.x))}
   for(const f of foes)if(f.hp>0&&!f.officer){f.x+=o.dir*330*dt;if(f.x<54||f.x>326){f.x=Math.max(54,Math.min(326,f.x));const g=f as Fighter&{blown?:number};if(g.blown!==o.t){g.blown=o.t;blow(f,o.dir>0?0:Math.PI,1.3)}}}}
 }
 else if(o.k==="people"||o.k==="town"||o.k==="twin"){
  for(const q of o.spots){if(q.gone){if(q.evil&&q.gone>0&&q.n===1){const v=t-q.gone;if(v>.35&&v<.75&&!q.on&&Math.hypot(p.x-q.x,p.y-q.y)<44){q.on=true;kit.hurt(p,.1)}}continue}
   if(o.k==="twin")q.x+=Math.sin(t*2+q.y)*10*dt;else{q.x+=q.vx*dt;if(q.x<64||q.x>316)q.vx*=-1}
   if(dash&&p.power>0&&kit.cut(q.x,q.y-6,13)){q.gone=t;slash()
    if(q.evil){q.n=2;say(q.x,q.y-50,o.k==="twin"?"가짜였다!":"정체가 드러났다!",gold,1);around(foes,q.x,q.y,96,1.7,blow);thud(7)}
    else{q.n=3;kit.sting(p,.09);say(q.x,q.y-50,o.k==="twin"?"진짜 오공이다!":"사람을 베었다!",pink,1.2)}}
   else if(q.evil&&u>o.life-2.2){const dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy)||1;q.x+=dx/d*Math.min(d,190*dt);q.y+=dy/d*Math.min(d,190*dt);if(d<34){q.gone=t;q.n=1;say(q.x,q.y-50,"해골이다!")}}}
  if(o.spots.some(q=>q.evil)&&o.spots.every(q=>!q.evil||q.gone&&t-q.gone>1))return close(o,2)
 }
 else if(o.k==="gourd"||o.k==="sleeve"||o.k==="bag"){const q=u-1.1
  if(q>0&&q<3.2){const mx=o.x+o.dir*34,tug=(f:Fighter,v:number)=>{const dx=mx-f.x,dy=o.y-f.y,d=Math.hypot(dx,dy)||1;if(Math.abs(dy)>104||dx*o.dir>0)return 999;f.x+=dx/d*v*dt;f.y+=dy/d*v*dt;return d}
   if(!dash){const d=tug(p,(o.k==="gourd"?82:138)*(1-.35*pull()));if(d<26&&t>o.hit){o.hit=t+2;kit.crush(p,o.x-o.dir*20,o.y);p.vx=o.dir*330;say(p.x,p.y-40,"삼켜졌다가 뱉어졌다")}}
   for(const f of foes)if(f.hp>0&&!f.officer&&tug(f,f.mob?235:180)<30)blow(f,o.dir>0?Math.PI:0,3)}
 }
 else if(o.k==="cart"||o.k==="bell"){const live=o.spots.filter(q=>!q.gone),beat=o.k==="cart"?2.1:2.4
  if(u>1&&t>o.held&&live.length){o.held=t+beat*(.6+.4*live.length/o.spots.length);const q=live[o.n++%live.length];q.on=true;q.t=t;const a=Math.atan2(p.y-q.y,p.x-q.x)
   if(o.k==="cart"||o.n%3===1)for(let i=1;i<=3;i++)flame(q.x+Math.cos(a)*i*48,q.y+Math.sin(a)*i*48,27)
   else if(o.n%3===2)for(let i=0;i<4;i++)flame(p.x+Math.cos(i*1.57+a)*58,p.y+Math.sin(i*1.57+a)*58,22)
   else{p.vx+=Math.cos(a)*230*Number(!dash);p.vy+=Math.sin(a)*230*Number(!dash)}}
  for(const q of live){if(q.on&&t-q.t>1.4)q.on=false;if(dash&&p.power>0&&kit.cut(q.x,q.y,22)){q.gone=t;slash();thud(7);around(foes,q.x,q.y,78,q.on?2:1.3,blow);const left=live.length-1;say(q.x,q.y-46,left?left+"개 남았다":o.k==="cart"?"불이 꺼졌다!":"방울이 멎었다!",gold,.9);if(!left){flames=[];p.hp=Math.min(p.maxHp,p.hp+p.maxHp*.07);return close(o,2.6)}}}
 }
 else if(o.k==="hoop"){
  if(o.state===0&&u>.9){const dx=p.x-o.x,dy=p.y-o.y,d=Math.hypot(dx,dy)||1,v=Math.min(215,120+u*26);o.x+=dx/d*v*dt;o.y+=dy/d*v*dt
   if(d<25){o.state=1;bare=t+7;const q=far(p,150);o.held=t;o.spots=[spot(o.x,o.y),spot(cx(q.x),cy(q.y))];o.life=u+7;kit.sting(p,.02);AudioFX.crush(.6);rumble([30,20,30],.8);say(p.x,p.y-44,"칼을 빼앗겼다!",pink,1.1)}}
  else if(o.state===1){const v=Math.min(1,(t-o.held)/.5),[a,b]=o.spots;o.x=a.x+(b.x-a.x)*v;o.y=a.y+(b.y-a.y)*v-70*Math.sin(v*3.14)
   if(v>=1&&Math.hypot(p.x-o.x,p.y-o.y)<34){bare=0;slash();thud(9);around(foes,o.x,o.y,104,2,blow);say(o.x,o.y-44,"되찾았다!",gold,1);return close(o,2.6)}}
 }
 else if(o.k==="silk"||o.k==="thorn"){if(u>1)for(let i=0;i<o.spots.length;i+=2){const a=o.spots[i],b=o.spots[i+1];if(a.gone)continue
   const here=between(a,b,p.x,p.y),side=here.side;const crossed=a.n&&side&&side!==a.n;if(side)a.n=side
   if(!(crossed||here.d<7)||t<a.t+.35)continue
   if(dash&&p.power>.72){a.gone=t;slash();for(const f of foes)if(f.hp>0&&!f.officer&&between(a,b,f.x,f.y).d<34+f.r)blow(f,Math.atan2(f.y-p.y,f.x-p.x),1.5);say(p.x,p.y-40,"끊었다!",gold,.7)}
   else{a.t=t+.3;p.vx*=-.25;p.vy*=-.25;p.dashTime=0;p.power=0;kit.sting(p,o.k==="thorn"?.045:.025);AudioFX.crush(.3);a.n=0;if(!o.n++)say(p.x,p.y-40,"더 세게 당겨라",pink,.9)}}
  if(o.spots.every((q,i)=>i%2||q.gone))return close(o,2.2)
 }
 else if(o.k==="ice"){
  const last=cracks.at(-1);if(dash){if(!last||Math.hypot(last.x-p.x,last.y-p.y)>30||t-last.t>.6){const old=cracks.find(q=>Math.hypot(q.x-p.x,q.y-p.y)<24&&t-q.at>.7);if(old){old.n=Math.min(3,old.n+1);old.at=old.t=t;if(old.n===3){thud(5);around(foes,old.x,old.y,34,1.4,blow)}}else cracks.push({x:p.x,y:p.y,t,n:0,at:t})}}
  else{const q=cracks.find(q=>q.n===3&&Math.hypot(q.x-p.x,q.y-p.y)<25);if(q&&t>o.hit){o.hit=t+1.6;kit.sting(p,.12);p.vx=(190-p.x)*1.4;p.vy=(290-p.y)*1.4;p.dragRate=1.5;p.power=0;say(p.x,p.y-40,"얼음 밑으로 빠졌다");thud(8)}}
  for(const f of foes)if(f.hp>0&&!f.officer&&cracks.some(q=>q.n===3&&Math.hypot(q.x-f.x,q.y-f.y)<17)&&Math.random()<dt*5)blow(f,1.57,1.2)
  cracks=cracks.filter(q=>t-q.t<(q.n===3?6:11));if(cracks.length>70)cracks.shift()
 }
 else if(o.k==="jar"){const beat=2.5,i=Math.floor((u-.9)/beat),v=(u-.9)-i*beat
  if(u>.9&&i<3){if(o.state!==i+1&&v>1.75){o.state=i+1;const burn=(x:number,y:number)=>o.n?(y<290)===(o.dir<0):(x<190)===(o.dir<0);thud(8);if(burn(p.x,p.y)){(p as Fighter&{seared?:number}).seared=0;kit.sting(p,.13);say(p.x,p.y-40,"뜨겁다!")}for(const f of foes)if(f.hp>0&&!f.officer&&burn(f.x,f.y))blow(f,-1.57,f.mob?1.4:.8);o.held=t}
   if(o.state===i+1&&v>2.2&&o.shot!==i){o.shot=i;if(Math.random()<.68)o.dir*=-1;if(tale>65)o.n=Math.random()<.5?0:1}}
 }
 else if(o.k==="lamp"){const lit=o.spots.filter(q=>q.on).length
  if(u>1&&t>o.held){o.held=t+Math.max(1.5,2.5-tale*.006);const q=o.spots.filter(q=>!q.on&&!q.gone)[0];if(q){q.on=true;q.t=t;AudioFX.paper?.()}}
  for(const q of o.spots)if(q.on&&dash&&p.power>0&&kit.cut(q.x,q.y,20)){q.on=false;q.gone=t;slash();say(q.x,q.y-46,"껐다!",gold,.6)}
  if(lit===3&&!o.state){o.state=1;o.hit=t+.75;say(190,250,"셋 다 켜졌다!",pink,.8)}
  if(o.state===1&&o.spots.filter(q=>q.on).length<3)o.state=0
  if(o.state===1&&t>o.hit){s.flash=.4;thud(14);(p as Fighter&{seared?:number}).seared=0;kit.sting(p,.24);return close(o,3)}
  if(o.spots.every(q=>q.gone)){around(foes,190,290,400,1.2,blow);say(190,250,"불이 다 꺼졌다!",gold,1);thud(8);return close(o,2.6)}
 }
 if(u>o.life)close(o,Math.max(.9,2-tale*.015))}}
}
function finishNet(o:Trial,foes:Fighter[],blow:Blow){torn.push({k:o.k,x:o.x,y:o.y,t:s.time});around(foes,o.x,o.y,o.k==="net"?80:64,2,blow);slash();thud(7);close(o,1.8)}

// ---- under the feet, and over the heads
const flat=new Set<Kind>(["whirl","sand","jar"])
function paint(c:Pen,p:Fighter,kit:Kit,under:boolean){
 const t=s.time,fall=(x:number)=>Math.max(0,Math.min(1,x));c.save();c.lineCap="round"
 if(under)for(const q of cracks)draw(c,"things-2",8+q.n,q.x,q.y,q.n===3?84:66,1,0,.8)
 if(!under)for(const f of flames){const u=t-f.t;if(u<.55){kit.mark(c,f.x,f.y,f.r,u/.55);continue}c.save();c.globalAlpha=fall((3.6-u)*2.5);draw(c,"things-2",u>3.3?7:[5,6,5,4][Math.floor(t*8+f.x)&3],f.x,f.y-16,f.r*3.5);c.restore()}
 if(!under)for(const q of torn){const u=t-q.t;c.save();c.globalAlpha=1-u;draw(c,"things-1",q.k==="net"?1:3,q.x,q.y-10*u,q.k==="net"?150:120,1,.2*u);c.restore()}
 if(under)for(const q of laid){const u=t-q.t;c.save();c.globalAlpha=.75*fall((7-u)*1.5);draw(c,"things-1",q.k==="net"?0:2,q.x,q.y,q.k==="net"?110:92);c.restore()}
 for(const o of slots){if(o&&flat.has(o.k)===under){const u=t-o.t,out=fall((o.life-u)*2.5);c.save()
 if(o.k==="net"||o.k==="seal"){const r=o.k==="net"?74:60;if(o.state===0){kit.mark(c,o.x,o.y,r,u/.95);if(u>.75){const z=fall((u-.75)/.5);c.globalAlpha=z;draw(c,"things-1",o.k==="net"?0:2,o.x,o.y-130*(1-z*z),r*2.2*(1.5-.5*z))}}else{c.globalAlpha=.92*out;draw(c,"things-1",o.k==="net"?0:2,o.x,o.y,r*2.2+2*Math.sin(t*9)*Number(tangled>0));if(o.k==="net"&&!tangled)kit.mark(c,o.x,o.y,13,1)}}
 else if(o.k==="whirl"||o.k==="sand"){const q=fall(u);if(u<1)kit.mark(c,o.x,o.y,60,q);c.globalAlpha=q*out;const b=o.k==="whirl"?4:6,f=Math.floor(t*5)%2;draw(c,"things-1",b+f,o.x,o.y+4*Math.sin(t*3),272,1,0,1.25);c.strokeStyle=ink;c.globalAlpha=.28*out;c.lineWidth=1.3;for(let i=0;i<9;i++){const v=(t*.5+i/9)%1,a=i*2.4+t*(o.k==="whirl"?1.6:.3),r=122*(1-v);c.beginPath();c.arc(o.x,o.y,r,a,a+.5);c.stroke()}}
 else if(o.k==="gust"||o.k==="fan"){const q=u-1.15
  if(o.k==="fan"){const a=q<0?-.5*fall(u):q<.3?-.5+1.5*q/.3:1-.4*fall(q-.3);c.globalAlpha=fall(u*3)*out;c.save();c.translate(o.dir>0?34:346,300);c.scale(o.dir,1);c.rotate(a);draw(c,"things-2",12,0,-70,230);c.restore()}
  if(q<0){c.strokeStyle=pink;c.globalAlpha=.35+.5*fall(u);c.lineWidth=2;for(let i=0;i<3;i++){const y=170+i*120,l=90*fall(u);c.beginPath();c.moveTo(o.dir>0?48:332,y);c.lineTo((o.dir>0?48:332)+o.dir*l,y);c.lineTo((o.dir>0?48:332)+o.dir*(l-10),y-7);c.stroke()}}
  else if(q<1.8){c.globalAlpha=.78*fall(q*6)*fall((1.8-q)*5);for(let i=0;i<8;i++){const v=(t*1.9+i*.37)%1,y=92+i*57,x=o.dir>0?-60+500*v:440-500*v;draw(c,"things-2",13+(i+Math.floor(t*9))%3,x,y,150,o.dir)}
   const h=pull();if(h>.1){c.globalAlpha=1;c.strokeStyle=h>.75?gold:pink;c.lineWidth=2.5;c.beginPath();c.arc(p.x,p.y+22,20,Math.PI*(1-h),Math.PI*(1+h)+.01);c.stroke()}}}
 else if(o.k==="people"||o.k==="town"||o.k==="twin"){for(const q of o.spots){const v=q.gone?t-q.gone:0;if(q.gone&&v>1.2)continue;c.save();c.globalAlpha=fall(u*2.5)*(q.gone?1-fall(v-.4):out)
   const f=q.vx<0?-1:1;if(!q.gone){c.save();const g=c.createRadialGradient(q.x,q.y-10,6,q.x,q.y-10,46);g.addColorStop(0,"#fffaf0");g.addColorStop(1,"#fffaf000");c.fillStyle=g;c.globalAlpha*=.8;c.fillRect(q.x-46,q.y-56,92,92);c.restore();c.save();c.globalAlpha*=.62;draw(c,"things-3",o.k==="twin"?q.evil?3:2:q.evil?1:0,q.x+f*24,q.y+27,82,f,0,.8);c.restore()}
   if(o.k==="twin"){if(!q.gone||!q.evil)kit.figure(c,"sixear",q.gone?3:Math.floor(t*4)%2,q.x,q.y+22,f);else kit.figure(c,"sixear",2,q.x+30*v,q.y+22-20*v,f)}
   else{const cell=q.gone?q.n===1||q.n===2?v<.6?2:3:3:Math.floor(t*3+q.y)%2;draw(c,"people",q.row*4+cell,q.x+(q.n===1?14*v:0),q.y-20,96,f)}
   c.restore()}}
 else if(o.k==="gourd"||o.k==="sleeve"||o.k==="bag"){const q=u-1.1,on=q>0&&q<3.2,i=o.k==="gourd"?on?11:10:o.k==="sleeve"?13:12;c.globalAlpha=fall(u*2.5)*out
  if(on){c.save();c.globalAlpha=.42;c.strokeStyle=ink;c.lineWidth=1.6;for(let j=0;j<13;j++){const v=1-(t*1.3+j/13)%1,y=(j%7-3)*30*v,x=o.x+o.dir*(34+250*v);c.beginPath();c.moveTo(x,o.y+y);c.lineTo(x-o.dir*22*v-4*o.dir,o.y+y*.86);c.stroke()}c.restore()}else if(q<0){c.strokeStyle=pink;c.lineWidth=1.8;for(const e of [-1,1]){c.beginPath();c.moveTo(o.x+o.dir*34,o.y+e*16);c.lineTo(o.x+o.dir*(34+230*fall(u)),o.y+e*(16+84*fall(u)));c.stroke()}}
  draw(c,"things-1",i,o.x+(on?2*Math.sin(t*50):0),o.y,o.k==="sleeve"?150:124,o.dir)}
 else if(o.k==="cart"||o.k==="bell"){for(const q of o.spots){const v=q.gone?t-q.gone:0;if(q.gone&&v>1.1)continue;c.save();c.globalAlpha=fall(u*2)*(q.gone?1-fall(v-.2):1);if(o.k==="cart")draw(c,"things-2",q.gone?2:q.on?1:0,q.x,q.y-10-(q.on?2*Math.abs(Math.sin(t*20)):0),88);else{draw(c,"things-2",3,q.x,q.y-14+(q.gone?60*v*v:0),66,1,q.on?.35*Math.sin(t*22):.06*Math.sin(t*2+q.x))}c.restore()}}
 else if(o.k==="hoop"){c.globalAlpha=fall(u*2)*out;if(o.state===0){if(u<.9)kit.mark(c,o.x,o.y,24,u/.9);draw(c,"things-1",14,o.x,o.y,64,1,t*5)}else{draw(c,"things-1",15,o.x,o.y-6+3*Math.sin(t*4),78);kit.mark(c,o.x,o.y+10,28,1);c.strokeStyle=gold;c.globalAlpha=.4;c.setLineDash([4,7]);c.lineWidth=2;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(o.x,o.y);c.stroke();c.setLineDash([])}}
 else if(o.k==="silk"||o.k==="thorn"){for(let i=0;i<o.spots.length;i+=2){const a=o.spots[i],b=o.spots[i+1],v=a.gone?t-a.gone:0,grow=fall(u);if(v>.7)continue;c.save();c.globalAlpha=(1-v/.7)*out*(u<1?.5+.5*grow:1);const n=14,line=(e:number,w:number)=>{c.lineWidth=w;c.beginPath();for(let j=0;j<=n*grow;j++){const z=j/n,x=a.x+(b.x-a.x)*z,sag=(o.k==="silk"?7:3)*Math.sin(z*3.14)+(a.gone?40*v*Math.sin(z*3.14):0)+(t<a.t+.3&&a.n===0?5*Math.sin(t*60+j):0),y=a.y+(b.y-a.y)*z+sag+e*(o.k==="thorn"?3*Math.sin(j*2.4+e):1.6*Math.sin(j*1.7+e));c[j?"lineTo":"moveTo"](x,y)}c.stroke()}
   c.strokeStyle=o.k==="silk"?"#fffdf2":ink;line(0,o.k==="silk"?4.2:3);c.strokeStyle=ink;line(1.5,.9);line(-1.5,.9);if(o.k==="silk"){c.lineWidth=.9;c.globalAlpha*=.75;for(const side of [-1,1]){c.beginPath();for(let j=0;j<=n*grow;j++){const z=j/n,x=a.x+(b.x-a.x)*z,y=a.y+(b.y-a.y)*z+7*Math.sin(z*3.14)+(a.gone?40*v*Math.sin(z*3.14):0)+side*(3+13*Math.sin(z*3.14));c[j?"lineTo":"moveTo"](x,y);if(j%2){c.lineTo(x+3,y-side*(3+13*Math.sin(z*3.14)));c.moveTo(x,y)}}c.stroke()}c.globalAlpha/=.75}
   if(o.k==="thorn"){c.lineWidth=1.6;for(let j=1;j<n*grow;j++){const z=j/n,x=a.x+(b.x-a.x)*z,y=a.y+(b.y-a.y)*z+3*Math.sin(z*3.14);c.beginPath();c.moveTo(x,y);c.lineTo(x+4,y+(j%2?-9:9));c.stroke()}}
   for(const q of [a,b])draw(c,"things-3",(o.k==="silk"?12:14)+Number(!!a.gone),q.x+(q.x<190?-4:4),q.y-8,82,q.x<190?1:-1);c.restore()}}
 else if(o.k==="jar"){const beat=2.5,i=Math.floor((u-.9)/beat),v=(u-.9)-i*beat;c.globalAlpha=fall(u*2)*out;draw(c,"things-3",u>.9?9:8,190,96,96);if(u>.9&&i<3){const w=o.n?380:190,h=o.n?290:580,x=o.n?0:o.dir<0?0:190,y=o.n?o.dir<0?0:290:0,hot=v<1.75?fall(v/1.75):1-fall((v-1.75)*2.2);c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.strokeStyle=pink;c.globalAlpha=(v<1.75?.12+.4*hot*hot:.75*hot);c.lineWidth=v<1.75?1.4:3.4;c.beginPath();for(let j=-40;j<60;j++){c.moveTo(x-40+j*15,y);c.lineTo(x-40+j*15+h*.42,y+h)}c.stroke();c.restore();const sx=o.n?190:o.dir<0?100:280,sy=o.n?o.dir<0?170:410:290;c.globalAlpha=.85*out;draw(c,"things-3",10,sx,sy,70+16*hot,1,t*.6);draw(c,"things-3",11,380-sx,580-sy,66)}}
 else if(o.k==="lamp"){for(const q of o.spots){const v=q.gone?t-q.gone:0;if(q.gone&&v>1.2)continue;c.save();c.globalAlpha=fall(u*2)*(q.gone?1-fall(v-.4):out);if(q.on){c.save();c.globalAlpha*=.2;c.fillStyle="#e0a020";c.beginPath();c.arc(q.x,q.y-12,(o.state?84:46)+4*Math.sin(t*12),0,7);c.fill();c.restore()}draw(c,"things-3",q.gone?7:q.on?o.state?6:5:4,q.x,q.y-12,86);c.restore()}}
 c.restore()}}
 // the golden band sits on his own head
 const o=slots.find(q=>q?.k==="ring")
 if(under){c.restore();return}
 if(o?.k==="ring"){const u=t-o.t,q=u-1,on=q>0&&q<2.7,tight=on&&pull()>.12;c.save();c.globalAlpha=fall(u*2)*fall((3.9-u)*3);draw(c,"things-1",tight?9:8,p.x+(tight?1.6*Math.sin(t*70):0),p.y-22-26*(1-fall(u)),tight?44:54);if(on){c.strokeStyle=tight?pink:gold;c.lineWidth=1.8;for(let i=0;i<3;i++){const v=(q*.9+i/3)%1;c.globalAlpha=.55*(1-v);c.beginPath();c.arc(p.x,p.y-16,26+70*v,0,7);c.stroke()}}c.restore()}
 if(tangled>0){c.save();c.globalAlpha=.85;c.strokeStyle=pink;c.lineWidth=2.4;c.beginPath();c.arc(p.x,p.y+4,30,-1.57,-1.57+6.28*(1-shots/2));c.stroke();c.restore()}
 if(sunk>.05){c.save();c.globalAlpha=.8;c.fillStyle=paper;c.strokeStyle=ink;c.lineWidth=1.4;c.beginPath();c.ellipse(p.x,p.y+22,24,8+15*sunk,0,0,7);c.fill();c.stroke();c.restore()}
 if(disarmed()){c.save();c.globalAlpha=.9;c.strokeStyle=pink;c.lineWidth=2.2;c.beginPath();c.moveTo(p.x-7,p.y-48);c.lineTo(p.x+7,p.y-36);c.moveTo(p.x+7,p.y-48);c.lineTo(p.x-7,p.y-36);c.stroke();c.restore()}
 c.restore()
}
const rules=["","하늘에서 그물이 떨어진다","주문이 들리면 당기지 마라","바람에는 힘껏 당겨 버텨라","발밑의 그림자를 봐라","불은 수레를 부숴야 꺼진다","둘 중 하나는 가짜다","살짝 당겨서는 끊기지 않는다","해가 뜬 쪽이 탄다","등불 셋이 켜지기 전에 꺼라"]
const trialNow=()=>slots.map(q=>q?.k).filter(Boolean).join("+")
const force=(k:Kind,p:Fighter)=>{begin(k,p);slots=[now,undefined];waits=[s.time+99,s.time+99]}
return {warm,effects,disarmed,fresh,step,paint,rules,trialNow,force}
})()
