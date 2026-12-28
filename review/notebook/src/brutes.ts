import {gauge} from "./gauge"
import {still} from "./swift"
import {state as s} from "./state"
import {ink,red,blue,paper} from "./ink"
import {AudioFX} from "./audio"
import {rumble} from "./haptics"
import {pinned,drawMyth} from "./myth"
import type {Fighter} from "./types"
import {lastWar,march} from "./lastwar"
type Pen=CanvasRenderingContext2D
// The heavy things of the first volume. One row is one of them: name, height on the page, body, strength in soldiers,
// how it fights, what it pays. Its drawing is brute-<id>.webp, four states: two of going, one of drawing back, one of striking
// (machines: going, drawn, loosed, wrecked).
export type Brute={name:string,tall:number,r:number,might:number,way:"slam"|"pounce"|"race"|"ram"|"stone"|"bolt"|"tower"|"stomp"|"flame"|"cleave"|"marshal",machine?:boolean,pay:number}
export const brutes:Record<string,Brute>={
 giant:{name:"철퇴 거한",tall:112,r:21,might:6,way:"slam",pay:8},
 tiger:{name:"남만 맹호",tall:62,r:21,might:4.5,way:"pounce",pay:7},
 chariot:{name:"돌격 전차",tall:88,r:29,might:7,way:"race",pay:9},
 ram:{name:"용머리 충차",tall:112,r:40,might:14,way:"ram",machine:true,pay:16},
 catapult:{name:"투석기",tall:132,r:32,might:8,way:"stone",machine:true,pay:12},
 ballista:{name:"상노",tall:92,r:31,might:8,way:"bolt",machine:true,pay:12},
 tower:{name:"공성탑 정란",tall:182,r:36,might:16,way:"tower",machine:true,pay:20},
 tigercart:{name:"불 뿜는 호차",tall:96,r:33,might:11,way:"flame",machine:true,pay:15},
 elephant:{name:"전투 코끼리",tall:140,r:42,might:19,way:"stomp",pay:24},
 marshal:{name:"대도독 두예",tall:158,r:44,might:30,way:"marshal",pay:60}
}
// Masters on the road: what each of them wears, holds, rides and cuts with, by the names the shop knows them under.
export const heroes:Record<string,{name:string,look:string,weapon:string,arm:string,cut:string,mount:string}>={
 h1:{name:"흑룡 군주",look:"dragonLord",weapon:"myeonghong",arm:"명홍도",cut:"dragon",mount:"18"},
 h2:{name:"설원 백호",look:"snowTiger",weapon:"hobaek",arm:"호백 언월도",cut:"wave",mount:"15"},
 h3:{name:"저승차사",look:"reaper",weapon:"saingeom",arm:"사인검",cut:"sumi",mount:"17"},
 h4:{name:"황금 백상",look:"goldElephant",weapon:"ganjang",arm:"간장·막야",cut:"bolt",mount:"14"},
 h5:{name:"맹호 난무",look:"wildTiger",weapon:"hobaek",arm:"호백 언월도",cut:"phoenix",mount:"19"},
 h6:{name:"비취 선학",look:"jadeCrane",weapon:"saingeom",arm:"사인검",cut:"wave",mount:"16"},
 h7:{name:"도깨비 두령",look:"dokkaebi",weapon:"myeonghong",arm:"명홍도",cut:"phoenix",mount:"24"},
 h8:{name:"잿빛 늑대",look:"ashWolf",weapon:"ganjang",arm:"간장·막야",cut:"dragon",mount:"25"},
 h9:{name:"월하 초선",look:"diaochan",weapon:"ganjang",arm:"간장·막야",cut:"peacock",mount:"16"},
 h10:{name:"홍매 손상향",look:"shangxiang",weapon:"hobaek",arm:"호백 언월도",cut:"phoenix",mount:"15"},
 h11:{name:"화신 축융",look:"zhurong",weapon:"myeonghong",arm:"명홍도",cut:"crayon",mount:"14"}
}
for(const id in heroes)brutes[id]={name:heroes[id].name,tall:86,r:22,might:9,way:"cleave",pay:20}
export type Blow={m:"go"|"draw"|"strike"|"rest",u:number,dir:number}
// The figures are drawn by champions.ts, which knows the wardrobe; this file only knows where they stand.
export const heroInk:{warm():void,call():string|undefined,draw(c:Pen,id:string,b:Blow):void,cut(c:Pen,id:string,u:number,n:number):void}={warm(){},call:()=>undefined,draw(){},cut(){}}
const REACH=112,BEAT=.46
const sheets=new Map<string,HTMLImageElement>()
const load=(n:string)=>{let im=sheets.get(n);if(!im){im=new Image();im.src=n;sheets.set(n,im);void im.decode().catch(()=>{})}return im}
const drawn=(id:string)=>load("brute-"+id+".webp")
// Only what has been drawn takes the field.
const ready=(id:string)=>!heroes[id]&&drawn(id).naturalWidth>0
// Cutting a figure out of its sheet takes a moment, so it is done while the fight is still opening, never as the figure steps in.
async function dress(id:string){
 const im=drawn(id);await im.decode();const w=Math.floor(im.naturalWidth/4),h=im.naturalHeight,k=Math.min(1,brutes[id].tall*2.2/h)
 for(let i=0;i<4;i++)if(!worn.has(id+i+0)){
  const open=await createImageBitmap(im,i*w,0,w,h,{resizeWidth:Math.round(w*k),resizeHeight:Math.round(h*k),resizeQuality:"high"})
  if(!worn.has(id+i+0)){const cv=document.createElement("canvas");cv.width=open.width;cv.height=open.height;cv.getContext("2d")!.drawImage(open,0,0);worn.set(id+i+0,still(cv))}open.close()
 }
}
let dressed=false
// The sheet of wounds, held open: opening it at the first wound of the first beast stopped the fight for a moment.
let scars:ImageBitmap|undefined
function dressAll(){if(dressed)return;dressed=true;const fx=load("night-fx.webp");void fx.decode().then(()=>createImageBitmap(fx)).then(q=>{scars=q}).catch(()=>{});Object.keys(brutes).filter(id=>!heroes[id]&&id!=="marshal").forEach((id,n)=>setTimeout(()=>void dress(id).catch(()=>{}),300+n*160))}
export function warmBrutes(){dressAll();for(const id in brutes)if(!heroes[id]&&(id!=="marshal"||lastWar()))drawn(id);heroInk.warm();load("war-props.webp");load("war-front.webp");load("war-flame.webp");load("night-fx.webp")}
const PROPS=["cart","log","rock","bolt","stuck","burst","bag","coin","scroll"] as const
type Prop=typeof PROPS[number]
// Each thing is shrunk once for the size it is shown at; shrinking the big sheet every frame made the war stutter.
const small=new Map<string,HTMLCanvasElement>()
export function prop(c:Pen,k:Prop,x:number,y:number,z:number,turn=0){const im=load("war-props.webp");if(!im.naturalWidth)return;const q=im.naturalWidth/3,i=PROPS.indexOf(k);const w=Math.max(16,Math.min(Math.round(q),Math.ceil(z/16)*32)),id=i+"/"+w;let cv=small.get(id);if(!cv){cv=document.createElement("canvas");cv.width=cv.height=w;const g=cv.getContext("2d")!;g.imageSmoothingQuality="high";g.drawImage(im,i%3*q,Math.floor(i/3)*q,q,q,0,0,w,w);small.set(id,cv)}c.save();c.imageSmoothingQuality="low";c.translate(x,y);c.rotate(turn+(k==="bolt"?.26:0));c.drawImage(cv,-z/2,-z/2,z,z);c.restore()}

type Mind={m:"go"|"draw"|"strike"|"rest",t:number,a:number,tx:number,ty:number,hit:Set<Fighter>,side:number,shots:number}
const minds=new WeakMap<Fighter,Mind>()
const mind=(f:Fighter)=>{let b=minds.get(f);if(!b)minds.set(f,b={m:"go",t:1+Math.random()*.8,a:0,tx:f.x,ty:f.y,hit:new Set(),side:Math.random()<.5?1:-1,shots:0});return b}
const inX=(x:number)=>Math.max(44,Math.min(336,x)),inY=(y:number)=>Math.max(62,Math.min(516,y))
// Blows that fall on the field. They ask nobody's name: soldiers standing in the way are struck too.
type Fall={k:"rock"|"arrow"|"slam"|"cart"|"log"|"bolt"|"horse"|"s0"|"s2"|"s3"|"s5"|"bird"|"claw"|"stars",x:number,y:number,vx:number,vy:number,r:number,t:number,warn:number,live:number,part:number,hit:Set<Fighter>,from?:number}
let smacks:{x:number,y:number,a:number,t:number,big:boolean}[]=[]
let falls:Fall[]=[],wrecks:{id:string,x:number,y:number,dir:number,t:number}[]=[]
export type Loot={k:"bag"|"coin"|"scroll",x:number,y:number,t:number,worth:number}
let loots:Loot[]=[]
let bite=1,nextWoe=9,last="",note:(t:string)=>void=()=>{}
export function clearBrutes(){sky=undefined;smacks=[];falls=[];wrecks=[];loots=[];nextWoe=9;last=""}
export const setBite=(v:number,say:typeof note)=>{bite=v;note=say}
function hurt(p:Fighter,part:number,from:number,push:number){
 if(p.hp<=0||p.hitFlash>0)return
 // 대표 2026-12-25: the big ones must look and be dangerous. A sixth more harm, thrown a fifth further, and the blow is drawn.
 const loss=Math.max(1,Math.round(p.maxHp*part*bite*1.15));p.hp-=loss;p.hitFlash=.34;p.vx=Math.cos(from)*push*1.2;p.vy=Math.sin(from)*push*1.2;p.power=0;p.dragRate=1
 smacks.push({x:p.x,y:p.y-8,a:from,t:s.time,big:part>.08});if(smacks.length>4)smacks.shift()
 s.shake=Math.max(s.shake,part>.08?15:9);AudioFX.crush(part>.08?1:.6);rumble(part>.08?[34,22,26]:18,part*7)
 s.texts.push({x:p.x,y:p.y-30,text:"−"+(loss*100).toLocaleString("ko-KR"),color:red,life:.7})
}
export function makeBrute(f:Fighter,id:string){
 const q=brutes[id];f.brute=id;f.hp=f.maxHp=Math.ceil(f.maxHp*q.might);f.r=q.r;f.unit={...f.unit!,name:q.name,shield:"bare",weapon:q.machine?"axe":"hammer",armor:3};f.rally=true;f.mob=false;delete f.veteran;mind(f);return f
}
// Its own legs. Called instead of a soldier's thinking; blows it takes only rock it.
export function bruteMove(f:Fighter,p:Fighter,dt:number,foes:Fighter[]){
 const q=brutes[f.brute!],b=mind(f),dx=p.x-f.x,dy=p.y-f.y,d=Math.hypot(dx,dy)||1
 f.power=0;f.dashTime=0;f.swing=0;f.aiCd=1;f.x=inX(f.x);f.y=inY(f.y);f.rally=true
 if(q.way==="marshal"){f.y=Math.max(176,f.y);marshalMove(f,p,dt,b,foes);return}
 if(pinned(f)){f.vx=f.vy=0;return}
 b.t-=dt;let vx=0,vy=0
 const far=q.way==="stone"||q.way==="bolt"
 if(b.m==="go"){
  f.facing=dx<0?-1:1
  if(far){const gx=p.x<190?296:84,gy=p.y<290?430:140,x=gx-f.x,y=gy-f.y,r=Math.hypot(x,y)||1,v=Math.min(30,r);vx=x/r*v;vy=y/r*v}
  else if(q.way==="cleave"){const w=(d-96)*1.2,k=74*b.side;vx=(dx*w-dy*k)/d;vy=(dy*w+dx*k)/d;const r=Math.hypot(vx,vy);if(r>135){vx*=135/r;vy*=135/r}}
  else if(q.way==="pounce"){const w=(d-150)*1.1,k=98*b.side;vx=(dx*w-dy*k)/d;vy=(dy*w+dx*k)/d;f.facing=vx<0?-1:1}
  else if(q.way==="race"){const w=(d-170)*.8,k=84*b.side;vx=(dx*w-dy*k)/d;vy=(dy*w+dx*k)/d;f.facing=vx<0?-1:1}
  else{const v={slam:52,ram:40,tower:16,stomp:46,flame:44}[q.way as "slam"]??40;vx=dx/d*v;vy=dy/d*v;if(d<70){vx*=.2;vy*=.2}}
  for(const m of foes){if(m===f||!m.brute||m.hp<=0)continue;const x=f.x-m.x,y=f.y-m.y,r=Math.hypot(x,y)||1;if(r<96){vx+=x/r*(96-r);vy+=y/r*(96-r)}}
  const near={slam:104,pounce:235,race:320,ram:150,stone:999,bolt:999,tower:999,stomp:150,flame:205,cleave:150}[q.way]
  if(b.t<=0){if(d<near){
   b.m="draw";b.t={slam:.72,pounce:.6,race:.85,ram:.8,stone:.95,bolt:1,tower:.7,stomp:.85,flame:.95,cleave:.72}[q.way];b.a=Math.atan2(dy,dx);b.hit.clear();b.tx=f.x;b.ty=f.y
   if(q.way==="stomp"&&d>112)b.shots=1;else b.shots=0
  }else b.t=.25}
 }else if(b.m==="draw"){
  // The aim follows him for the first half and is then settled, so the last moment belongs to him.
  const span={slam:.72,pounce:.6,race:.85,ram:.8,stone:.95,bolt:1,tower:.7,stomp:.85,flame:.95,cleave:.72}[q.way]
  if(b.t>span*.42){b.a=Math.atan2(dy,dx);f.facing=dx<0?-1:1}
  if(b.t<=0){
   b.m="strike";b.hit.clear()
   if(q.way==="slam"){b.t=.42;falls.push({k:"slam",x:inX(f.x+Math.cos(b.a)*44),y:inY(f.y+Math.sin(b.a)*40+8),vx:0,vy:0,r:64,t:s.time,warn:.06,live:.34,part:.085,hit:new Set([f])})}
   else if(q.way==="pounce"){b.t=.4;AudioFX.dash?.()}
   else if(q.way==="race"){b.t=1.05;AudioFX.dash?.()}
   else if(q.way==="ram"){b.t=.5;AudioFX.crush(.5)}
   else if(q.way==="stomp"){if(b.shots){b.t=1;AudioFX.dash?.()}else{b.t=.5;falls.push({k:"slam",x:f.x+f.facing*24,y:f.y+16,vx:0,vy:0,r:98,t:s.time,warn:.08,live:.42,part:.11,hit:new Set([f])})}}
   else if(q.way==="stone"){b.t=.55;for(let i=0;i<2;i++){const e=i?.42:0;falls.push({k:"rock",x:inX(p.x+p.vx*.22+(i?(Math.random()-.5)*130:0)),y:inY(p.y+p.vy*.22+(i?(Math.random()-.5)*130:0)),vx:f.x,vy:f.y-60,r:50,t:s.time+e,warn:.95,live:.4,part:.095,hit:new Set([f])})}}
   else if(q.way==="bolt"){b.t=.5;AudioFX.slice();falls.push({k:"bolt",x:f.x+Math.cos(b.a)*30,y:f.y-20+Math.sin(b.a)*30,vx:Math.cos(b.a)*860,vy:Math.sin(b.a)*860,r:15,t:s.time,warn:0,live:.9,part:.09,hit:new Set([f])})}
   else if(q.way==="cleave"){b.t=BEAT*2+.3;b.shots=3;b.tx=0}
   else if(q.way==="flame"){b.t=1.3;b.shots=4;b.tx=1;AudioFX.dash?.(1)}
   else{b.t=.9;b.shots=6}
  }
 }else if(b.m==="strike"){
  if(q.way==="pounce"||q.way==="race"||q.way==="ram"||q.way==="stomp"&&b.shots){
   const v={pounce:560,race:470,ram:255,stomp:300}[q.way as "ram"];vx=Math.cos(b.a)*v;vy=Math.sin(b.a)*v
   if(q.way==="race"&&(f.x<48&&vx<0||f.x>332&&vx>0||f.y<66&&vy<0||f.y>512&&vy>0))b.t=0
   if(!b.hit.has(p)&&Math.hypot(dx,dy)<f.r+p.r+3){b.hit.add(p);hurt(p,{pounce:.06,race:.085,ram:.11,stomp:.1}[q.way as "ram"],b.a,q.way==="ram"?470:360)}
   for(const m of foes)if(m!==f&&!m.brute&&m.hp>0&&!b.hit.has(m)&&Math.hypot(m.x-f.x,m.y-f.y)<f.r+m.r){b.hit.add(m);stray.push({f:m,a:b.a})}
 }else if(q.way==="cleave"){
   // Two cuts on the move, each aimed anew, then what the blade is famous for.
   const n=3-b.shots,at=BEAT*2+.3-b.t
   if(b.shots>0&&at>=n*BEAT){
    b.shots--
    if(n){b.a=Math.atan2(dy,dx);f.facing=dx<0?-1:1}
    if(n<2){b.tx=n;b.hit.clear();AudioFX.slice();AudioFX.dash?.(.6)}else signature(f,p,b.a)
   }
   const beat=at-b.tx*BEAT
   if(b.shots>0||beat<BEAT){if(beat<.2){const v=beat<.13&&d>58?430:60;vx=Math.cos(b.a)*v;vy=Math.sin(b.a)*v}
    if(beat>.07&&beat<.2)for(const m of [p,...foes])if(m!==f&&!m.brute&&m.hp>0&&!b.hit.has(m)&&Math.hypot(m.x-f.x,m.y-f.y)<REACH+m.r*.4&&Math.cos(Math.atan2(m.y-f.y,m.x-f.x)-b.a)>.42){b.hit.add(m);if(m!==p)stray.push({f:m,a:b.a});else if(p.dashTime<=0)hurt(p,.07,b.a,260)}}
  }else if(q.way==="flame"){
   // The breath sweeps slowly after him and bites four times. It stops at nobody: men in the way burn too.
   const want=Math.atan2(p.y-(f.y-18),p.x-f.x),turn=Math.atan2(Math.sin(want-b.a),Math.cos(want-b.a));b.a+=Math.max(-.55*dt,Math.min(.55*dt,turn))
   if(b.shots>0&&b.t<1.14-.26*(4-b.shots)){
    b.shots--;const [mx,my]=muzzle(f,q),inFire=(m:Fighter)=>{const x=(m.x-mx)*Math.cos(b.a)+(m.y-my)*Math.sin(b.a),y=-(m.x-mx)*Math.sin(b.a)+(m.y-my)*Math.cos(b.a);return x>0&&x<FLAME&&Math.abs(y)<8+x*.2+m.r*.6}
    if(inFire(p)&&p.dashTime<=0)hurt(p,.05,b.a,150)
    for(const m of foes)if(m!==f&&!m.brute&&m.hp>0&&inFire(m))stray.push({f:m,a:b.a})
   }
  }else if(q.way==="tower"&&b.shots>0&&b.t<.9-.13*(6-b.shots)){
   b.shots--;const e=(b.shots-2.5)*46;falls.push({k:"arrow",x:inX(p.x+p.vx*.2-Math.sin(b.a)*e),y:inY(p.y+p.vy*.2+Math.cos(b.a)*e),vx:f.x,vy:f.y-120,r:24,t:s.time,warn:.7,live:.7,part:.04,hit:new Set([f])})}
  if(b.t<=0){b.m="rest";b.t={slam:.8,pounce:.7,race:.9,ram:1.2,stone:1.3,bolt:1.3,tower:1.6,stomp:1.1,flame:1.5,cleave:1.15}[q.way];b.side*=-1}
 }else if(b.t<=0){b.m="go";b.t=(q.machine?1.5:1)*(.7+Math.random()*.6)}
 const ease=1-Math.exp(-dt*(b.m==="strike"?30:6));f.vx+=(vx-f.vx)*ease;f.vy+=(vy-f.vy)*ease
}
// The marshal of Jin on his war chariot. He never stands idle: he sweeps, he rides through, and he gives orders
// that the whole field obeys. Each third of his strength adds one more order.
type Way="sweep"|"ride"|"arrows"|"fire"|"stones"
const plan:Way[][]=[["ride","sweep","arrows"],["ride","arrows","sweep","stones","ride"],["ride","ride","sweep","fire","arrows","stones"]]
const nextWay=(b:Mind)=>{const l=plan[Math.min(2,march.phase)];return l[b.shots%l.length]}
const waits:Record<Way,number>={sweep:.8,ride:.95,arrows:.7,fire:.7,stones:.7}
function marshalMove(f:Fighter,p:Fighter,dt:number,b:Mind,foes:Fighter[]){
 const dx=p.x-f.x,dy=p.y-f.y,d=Math.hypot(dx,dy)||1,way=nextWay(b),N=()=>new Set<Fighter>([f]);b.t-=dt;let vx=0,vy=0
 if(b.m==="go"){f.facing=dx<0?-1:1
  if(way==="ride"||way==="sweep"){const w=(d-(way==="sweep"?96:190))*.9,k=70*b.side;vx=(dx*w-dy*k)/d;vy=(dy*w+dx*k)/d;const r=Math.hypot(vx,vy);if(r>96){vx*=96/r;vy*=96/r}}
  else{const gx=p.x<190?276:104,gy=p.y<290?430:170,x=gx-f.x,y=gy-f.y,r=Math.hypot(x,y)||1,v=Math.min(105,r*2);vx=x/r*v;vy=y/r*v}
  if(b.t<=0&&(way!=="sweep"||d<175)){b.m="draw";b.t=waits[way];b.hit.clear();b.a=Math.atan2(dy,dx);if(way!=="sweep"&&way!=="ride")note({arrows:"함대의 불화살!",fire:"불수레를 내보내라!",stones:"투석기, 쏘아라!"}[way]);AudioFX.charge?.()
   if(way==="sweep")for(let i=0;i<3;i++){const a=b.a+(i-1)*.72;falls.push({k:"slam",x:inX(f.x+Math.cos(a)*92),y:inY(f.y+14+Math.sin(a)*78),vx:0,vy:0,r:60,t:s.time+i*.08,warn:.8,live:.36,part:.1,hit:N()})}}
  else if(b.t<-2.4){b.t=.2;b.shots++}
 }else if(b.m==="draw"){
  if(way==="ride"&&b.t>.4){b.a=Math.atan2(dy,dx);f.facing=dx<0?-1:1}
  if(b.t<=0){b.m="strike";b.hit.clear();AudioFX.dash?.()
   const x=p.x,y=p.y
   if(way==="sweep")b.t=.5
   else if(way==="ride")b.t=.95
   else{b.t=.75
    // The arrows leave one lane open, and it is never the same one.
    if(way==="arrows"){const open=Math.floor(Math.random()*5);for(let i=0;i<5;i++)if(i!==open)for(let j=0;j<4;j++)falls.push({k:"arrow",x:64+i*63+(j%2)*12,y:inY(y-120+j*80),vx:190,vy:640,r:30,t:s.time+j*.12,warn:.95,live:.9,part:.055,hit:N()})
     falls.push({k:"arrow",x:inX(x),y:inY(y),vx:190,vy:640,r:30,t:s.time+.1,warn:.95,live:.9,part:.055,hit:N()})}
    else if(way==="stones")for(let i=0;i<4;i++)falls.push({k:"rock",x:inX(x+(i?Math.cos(i*2.1+b.a)*96:0)),y:inY(y+(i?Math.sin(i*2.1+b.a)*96:0)),vx:i%2?40:340,vy:30,r:52,t:s.time+i*.2,warn:1,live:.4,part:.095,hit:N()})
    else for(const e of [-1,1]){const cx=e>0?-30:410,cy=inY(y+e*62),a=Math.atan2(y-cy,x-cx);falls.push({k:"cart",x:cx,y:cy,vx:Math.cos(a)*180,vy:Math.sin(a)*180,r:26,t:s.time,warn:.7,live:3.4,part:.1,hit:N()})}}}
 }else if(b.m==="strike"){
  if(way==="ride"){const v=450+30*march.phase;vx=Math.cos(b.a)*v;vy=Math.sin(b.a)*v;f.facing=vx<0?-1:1
   if(f.x<48&&vx<0||f.x>332&&vx>0||f.y<180&&vy<0||f.y>512&&vy>0){b.t=0;s.shake=Math.max(s.shake,10);AudioFX.crush(.8);falls.push({k:"slam",x:f.x,y:f.y+14,vx:0,vy:0,r:70,t:s.time,warn:0,live:.4,part:.06,hit:N()})}
   if(!b.hit.has(p)&&d<f.r+p.r+4){b.hit.add(p);if(p.dashTime<=0)hurt(p,.1,b.a,460)}
   for(const m of foes)if(m!==f&&!m.brute&&m.hp>0&&!b.hit.has(m)&&Math.hypot(m.x-f.x,m.y-f.y)<f.r+m.r){b.hit.add(m);stray.push({f:m,a:b.a})}}
  if(b.t<=0){b.m="rest";b.t=(way==="ride"?.95:way==="sweep"?.85:1.25)*[1,.85,.7][Math.min(2,march.phase)];b.side*=-1;b.shots++}
 }else if(b.t<=0){b.m="go";b.t=.35+Math.random()*.4}
 const ease=1-Math.exp(-dt*(b.m==="strike"?26:5));f.vx+=(vx-f.vx)*ease;f.vy+=(vy-f.vy)*ease
}
// The last blow belongs to the sword, not to the man.
function signature(f:Fighter,p:Fighter,a:number){
 const own=()=>new Set([f]),w=heroes[f.brute!].weapon,shot=(k:"s0"|"s2"|"s3"|"s5"|"bird",e:number,v:number,r:number)=>falls.push({k,x:f.x+Math.cos(a+e)*34,y:f.y+Math.sin(a+e)*34,vx:Math.cos(a+e)*v,vy:Math.sin(a+e)*v,r,t:s.time,warn:0,live:.7,part:.075,hit:own()})
 AudioFX.strikeAccent(.6,"heavy" as never,true)
 if(w==="ganjang"){for(const [k,e,v,r] of [["s0",-.3,620,26],["s3",.12,700,30],["s2",-.06,560,22],["s5",.36,660,24]] as const)shot(k,e,v,r)}else if(w==="myeonghong")shot("bird",0,640,34)
 else if(w==="hobaek")falls.push({k:"claw",x:inX(p.x),y:inY(p.y),vx:Math.cos(a),vy:Math.sin(a),r:66,t:s.time,warn:.62,live:.5,part:.1,hit:own()})
 else falls.push({k:"stars",x:inX(p.x),y:inY(p.y),vx:0,vy:0,r:80,t:s.time,warn:.8,live:.7,part:.1,hit:own()})
}
// How far the breath reaches, and where it leaves the mouth.
const FLAME=212
const muzzle=(f:Fighter,q:Brute)=>[f.x+f.facing*q.tall*.52,f.y+q.r*.55-q.tall*.56]
function paintFlame(c:Pen,f:Fighter,q:Brute,b:Mind){
 const im=load("war-flame.webp");if(!im.naturalWidth)return
 const u=1-b.t/1.3,row=u<.12?0:u<.84?1:2,w=im.naturalWidth,h=im.naturalHeight/3,[x,y]=muzzle(f,q),k=FLAME*1.06/w,beat=1+.05*Math.sin(s.time*31)
 c.save();c.imageSmoothingQuality="low";c.translate(x,y);c.rotate(b.a);c.globalAlpha=row===2?Math.min(1,(1-u)/.1):1;if(row===1&&Math.floor(s.time*11)%2)c.scale(1,-1);c.drawImage(im,0,row*h,w,h,0,-h*k*beat/2*1.05,w*k*beat,h*k*beat*1.05);c.restore()
}
let stray:{f:Fighter,a:number}[]=[]
// Trouble that comes from outside the fight, one kind at a time and always announced.
const woes:Record<string,string>={rain:"화살비가 온다!",horse:"기병대가 가로지른다!",cart:"불수레다! 베면 터진다",log:"통나무가 굴러온다!"}
function trouble(p:Fighter,wave:number){
 const pool=sky?sky.length>1?sky.filter(k=>k!==last):sky:Object.keys(woes).filter(k=>k!==last&&(wave>1||k!=="horse")),k=pool[Math.floor(Math.random()*pool.length)],hard=Math.min(1,wave/12),N=()=>new Set<Fighter>();last=k;note(woes[k])
 if(k==="rain")for(let i=0;i<9+Math.round(8*hard);i++)falls.push({k:"arrow",x:inX(p.x+(Math.random()-.5)*(i?250:20)),y:inY(p.y+(Math.random()-.5)*(i?250:20)),vx:p.x+240,vy:-160,r:25,t:s.time+i*.085,warn:.85,live:.9,part:.045,hit:N()})
 else if(k==="horse"){const e=Math.random()<.5?1:-1,y=inY(p.y);for(let i=0;i<5+Math.round(3*hard);i++)falls.push({k:"horse",x:e>0?-40-i*46:420+i*46,y:inY(y+((i%3)-1)*30),vx:e*430,vy:0,r:22,t:s.time,warn:1.05,live:2.1,part:.07,hit:N()})}
 else if(k==="cart")for(let i=0;i<1+Math.round(hard);i++){const e=(Math.random()<.5?1:-1)*(i?-1:1),x=e>0?-30:410,y=inY(p.y+(i?80:0)),a=Math.atan2(p.y-y,p.x-x);falls.push({k:"cart",x,y,vx:Math.cos(a)*165,vy:Math.sin(a)*165,r:26,t:s.time,warn:.7,live:3.6,part:.1,hit:N()})}
 else for(let i=0;i<3+Math.round(hard);i++){const up=Math.random()<.5;falls.push({k:"log",x:70+i*(240/(2+Math.round(hard))),y:up?-26:606,vx:0,vy:(up?1:-1)*(215+45*hard),r:30,t:s.time+i*.5,warn:.6,live:3,part:.075,hit:N()})}
}
const runs=(o:Fall)=>o.k==="bird"||/^s\d/.test(o.k)||o.k==="cart"||o.k==="log"||o.k==="bolt"||o.k==="horse"
// While the next wave is awaited, what was thrown rolls or flies on and is gone; it no longer hurts anyone.
export function restBrutes(dt:number){for(const o of falls)if(runs(o)&&s.time-o.t>o.warn){o.x+=o.vx*dt;o.y+=o.vy*dt}falls=falls.filter(o=>s.time-o.t<o.warn+o.live)}
const burst=(o:Fall,foes:Fighter[],p:Fighter)=>{o.live=0;falls.push({k:"slam",x:o.x,y:o.y,vx:0,vy:0,r:82,t:s.time,warn:0,live:.45,part:.1,hit:new Set(),from:1});void foes;void p}
export function bruteStep(dt:number,p:Fighter,foes:Fighter[],blow:(f:Fighter,a:number,power:number)=>void,cut:(x:number,y:number,r:number)=>boolean,wave:number,quiet:boolean){
 for(const o of stray)if(o.f.hp>0)blow(o.f,o.a,1);stray=[]
 if(!quiet&&!(sky&&!sky.length)&&foes.length&&(nextWoe-=dt)<=0){nextWoe=11+Math.random()*5-Math.min(4,wave*.25);trouble(p,wave)}
 for(const o of falls){
  const u=s.time-o.t;if(u<o.warn)continue
  const v=u-o.warn;if(v>o.live)continue
  const moving=runs(o)
  if(moving){o.x+=o.vx*dt;o.y+=o.vy*dt}
  if((o.k==="cart"||o.k==="log")&&cut(o.x,o.y,o.r)){if(o.k==="cart")burst(o,foes,p);else{o.live=0;wrecks.push({id:"log",x:o.x,y:o.y,dir:1,t:s.time})}s.hitstop=Math.max(s.hitstop,.05);s.shake=7;AudioFX.crush(.9);continue}
  if(!moving&&v>.14)continue
  if(!moving&&v<dt*1.5){if(o.k!=="arrow"){s.shake=Math.max(s.shake,o.r>90?13:o.k==="slam"?10:8);AudioFX.crush(o.k==="slam"?.9:.7)}}
  const wide=o.k==="log"?46:o.r,hits=(f:Fighter)=>o.k==="log"?Math.abs(f.x-o.x)<wide+f.r*.6&&Math.abs(f.y-o.y)<16+f.r*.6:Math.hypot(f.x-o.x,f.y-o.y)<o.r+f.r*.55
  if(!o.hit.has(p)&&hits(p)&&!(o.from&&p.dashTime>0)){o.hit.add(p);if(o.k==="cart"){burst(o,foes,p);continue}hurt(p,o.part,moving?Math.atan2(o.vy,o.vx):Math.atan2(p.y-o.y,p.x-o.x),o.k==="arrow"?90:300)}
  for(const f of foes)if(f.hp>0&&!o.hit.has(f)&&hits(f)){o.hit.add(f);blow(f,moving?Math.atan2(o.vy,o.vx):Math.atan2(f.y-o.y,f.x-o.x),f.brute?1.5:o.k==="arrow"?.8:1.6)}
 }
 falls=falls.filter(o=>s.time-o.t<o.warn+o.live);wrecks=wrecks.filter(o=>s.time-o.t<2.2)
}
export function bruteFalls(f:Fighter){
 wrecks.push({id:f.brute!,x:f.x,y:f.y,dir:f.facing,t:s.time});falls.push({k:"slam",x:f.x,y:f.y+8,vx:0,vy:0,r:4,t:s.time,warn:0,live:.5,part:0,hit:new Set([f]),from:1})
 s.hitstop=Math.max(s.hitstop,.13);s.shake=13;AudioFX.crush(1);rumble([50,28,40,20,24],1.2)
 if(f.brute!=="marshal")s.texts.push({x:f.x,y:Math.max(60,f.y-brutes[f.brute!].tall*.7),text:brutes[f.brute!].name+(brutes[f.brute!].machine?" 파괴!":" 쓰러뜨림!"),color:blue,life:1.1})
}
// ---- Spoils left on the page. Walking over them is enough, and near ones come by themselves.
export const dropLoot=(k:Loot["k"],x:number,y:number,worth:number)=>{if(loots.length<14)loots.push({k,x:inX(x+(Math.random()-.5)*34),y:inY(y+(Math.random()-.5)*24),t:s.time,worth})}
export function gather(dt:number,p:Fighter,take:(o:Loot)=>void){
 loots=loots.filter(o=>{const x=p.x-o.x,y=p.y-o.y,d=Math.hypot(x,y)||1,u=s.time-o.t;if(u<.35)return true;if(d<86){const v=Math.min(d,(180+300*(1-d/86))*dt);o.x+=x/d*v;o.y+=y/d*v}if(d<p.r+12){take(o);return false}return u<14})
}
export function paintLoot(c:Pen){for(const o of loots){const u=s.time-o.t,h=u<.35?Math.sin(u/.35*Math.PI)*26:2*Math.sin(s.time*4+o.x);if(u>11&&Math.floor(s.time*8)%2)continue;prop(c,o.k,o.x,o.y-h,o.k==="bag"?34:28)}}
// ---- Drawing.
let gore:HTMLCanvasElement|undefined
const cuts=[[.02,.52,-.7,.34],[-.1,.36,.5,.28],[.1,.66,-1.1,.3],[-.04,.24,.9,.3],[.06,.42,-.35,.42]]
const worn=new Map<string,HTMLCanvasElement>()
function cell(id:string,i:number,stage:number){
 const im=drawn(id);if(!im.naturalWidth)return
 const key=id+i+stage,old=worn.get(key);if(old)return old
 const w=im.naturalWidth/4,h=im.naturalHeight,cv=document.createElement("canvas"),k=Math.min(1,brutes[id].tall*2.2/h);cv.width=Math.round(w*k);cv.height=Math.round(h*k);const g=cv.getContext("2d")!;g.imageSmoothingQuality="high"
 // A wounded figure is the sound one with cuts laid over it: the big sheet need not be opened again.
 const sound=worn.get(id+i+0);if(sound)g.drawImage(sound,0,0,cv.width,cv.height);else g.drawImage(im,i*w,0,w,h,0,0,cv.width,cv.height)
 const fx=load("night-fx.webp");if(stage&&!fx.naturalWidth)return cv
 if(stage){
  const q=fx.naturalWidth/4,machine=brutes[id].machine;gore??=document.createElement("canvas");gore.width=gore.height=q;const e=gore.getContext("2d")!
  g.globalCompositeOperation="source-atop"
  // A beast bleeds, a machine splinters: the same strokes, red on one and black on the other.
  for(const [x,y,a,z] of cuts.slice(0,[0,2,3,5][stage])){e.globalCompositeOperation="copy";e.drawImage(scars??fx,0,13*q,q,q,0,0,q,q);if(machine){e.globalCompositeOperation="source-in";e.fillStyle=ink;e.fillRect(0,0,q,q)}const r=cv.height*z*1.5;g.save();g.translate(cv.width*(.5+x),cv.height*(1-y*.8));g.rotate(a);g.scale(1,.6);g.drawImage(gore,-r/2,-r/2,r,r);g.restore()}
 }
 worn.set(key,still(cv));return cv
}
const wound=(f:Fighter)=>{const u=f.hp/f.maxHp;return u>.75?0:u>.5?1:u>.25?2:3}
function put(c:Pen,id:string,i:number,stage:number,x:number,y:number,dir:number){const cv=cell(id,i,stage);if(!cv)return;const q=brutes[id],k=q.tall/cv.height;c.save();c.imageSmoothingQuality="low";c.translate(x,y);c.scale(dir,1);c.drawImage(cv,-cv.width*k/2,-q.tall,cv.width*k,q.tall);c.restore()}
export function paintBrute(c:Pen,f:Fighter,level:number,crewman:(c:Pen)=>void){
 const q=brutes[f.brute!],b=mind(f),go=Math.floor(s.time*(q.way==="race"?9:q.machine?3:4.4))%2,stage=wound(f)
 const i=b.m==="draw"?(q.machine?1:2):b.m==="strike"?(q.way==="flame"?1:q.machine?2:3):b.m==="rest"&&q.way==="slam"&&b.t>.45?3:q.machine?0:go
 const foot=f.y+q.r*.55,hero=heroes[f.brute!],sway=q.machine||hero?0:Math.abs(Math.sin(s.time*(q.way==="pounce"?9:5)))*2.4
 c.save()
 // Where it is about to strike, scratched in red pencil.
 if(q.way==="marshal"&&b.m==="draw"&&nextWay(b)==="ride"){const u=1-Math.max(0,b.t)/.95;c.save();c.translate(f.x,f.y+8);c.rotate(b.a);c.strokeStyle=red;c.lineCap="round";c.globalAlpha=.35+.5*u;const l=430*u,w=f.r*.85;c.beginPath();c.moveTo(24,-w);c.lineTo(24+l,-w);c.lineTo(24+l,w);c.lineTo(24,w);c.closePath();hatch(c,u,24,-w,24+l,w);c.lineWidth=1.8+1.4*u;c.setLineDash([13,8]);for(const e of [-w,w]){c.beginPath();c.moveTo(24,e);c.lineTo(24+l,e);c.stroke()}c.restore()}
 if(b.m==="draw"&&q.way!=="marshal"&&q.way!=="stone"&&q.way!=="tower"){
  const span={slam:.72,pounce:.6,race:.85,ram:.8,bolt:1,stomp:.85,flame:.95,cleave:.72}[q.way as "ram"]??.8,u=1-Math.max(0,b.t)/span
  c.save();c.strokeStyle=red;c.lineCap="round";c.globalAlpha=.35+.5*u
  if(q.way==="slam"||q.way==="stomp"&&!b.shots)ringMark(c,q.way==="slam"?inX(f.x+Math.cos(b.a)*44):f.x+f.facing*24,q.way==="slam"?inY(f.y+Math.sin(b.a)*40+8):f.y+16,q.way==="slam"?64:98,u)
  else if(hero){c.translate(f.x,f.y);c.rotate(b.a);c.lineWidth=1.8;c.setLineDash([13,8]);c.beginPath();c.moveTo(REACH*.42*.4,-REACH*.9*.4);c.lineTo(REACH*.42,-REACH*.9);c.arc(0,0,REACH,-1.135,-1.135+2.27*u);c.stroke();if(u>.97){c.beginPath();c.moveTo(REACH*.42*.4,REACH*.9*.4);c.lineTo(REACH*.42,REACH*.9);c.stroke()}}
  else{const l={pounce:215,race:440,ram:150,bolt:640,stomp:300,flame:FLAME}[q.way as "ram"],w=q.way==="bolt"?7:f.r*.8;c.translate(f.x,q.way==="bolt"?f.y-20:f.y);c.rotate(b.a);const far=q.way==="flame"?1.7:1.05;c.beginPath();c.moveTo(24,-w);c.lineTo(24+l*u,-w*far);c.lineTo(24+l*u,w*far);c.lineTo(24,w);c.closePath();hatch(c,u,24,-w*far,24+l*u,w*far);c.lineWidth=1.7+1.3*u;c.setLineDash([13,8]);for(const e of [-w,w]){c.beginPath();c.moveTo(24,e);c.lineTo(24+l*u,e*far);c.stroke()}}
  c.restore()
 }
 if(f.hitFlash>.02)c.translate(1.8*Math.sin(s.time*90),0)
 if(b.m==="draw"&&b.t<.3)c.translate(2.2*Math.sin(s.time*70),0)
 if(!hero&&(b.m==="draw"||b.m==="strike"&&b.t>.25)){const k=b.m==="draw"?1+.09*Math.min(1,1-b.t/.5):1.09;if(k>1){c.translate(f.x,foot);c.scale(k,k);c.translate(-f.x,-foot)}}
 if(b.m==="strike"&&(q.way==="pounce"||q.way==="race"||q.way==="ram"||q.way==="stomp"&&b.shots||q.way==="marshal"&&nextWay(b)==="ride")){
  c.save();c.translate(f.x,f.y);c.rotate(b.a);c.strokeStyle=ink;c.lineCap="round"
  for(let i=0;i<6;i++){const y=(i-2.5)*f.r*.42,l=34+((i*53+Math.floor(s.time*30)*17)%40);c.globalAlpha=.55-.06*i;c.lineWidth=1.7;c.beginPath();c.moveTo(-f.r-8-((i*29)%18),y);c.lineTo(-f.r-8-l,y);c.stroke()}
  c.restore();c.globalAlpha=.7;prop(c,"burst",f.x-Math.cos(b.a)*(f.r+18),foot-8,34+8*Math.sin(s.time*31));c.globalAlpha=1}
 if(q.way==="race"){c.save();c.translate(f.x-f.facing*q.tall*.42,foot-sway-q.tall*.44);c.scale(f.facing,1);crewman(c);c.restore()}
 if(hero){
  const span=b.m==="draw"?.72:BEAT,at=b.m==="strike"?BEAT*2+.3-b.t-b.tx*BEAT:0,u=b.m==="draw"?1-Math.max(0,b.t)/span:Math.min(1,at/span)
  c.save();c.translate(f.x,f.y);heroInk.draw(c,f.brute!,{m:b.m,u,dir:f.facing});if(b.m==="strike"&&at<BEAT){c.rotate(b.a);heroInk.cut(c,f.brute!,at/BEAT,b.tx)}c.restore()
 }else put(c,f.brute!,i,stage,f.x,foot-sway,f.facing)
 if(q.way==="flame"&&b.m==="strike")paintFlame(c,f,q,b)
 if(stage>1&&q.machine){c.globalAlpha=.75;prop(c,"burst",f.x-12*f.facing,foot-q.tall*.72+3*Math.sin(s.time*3),30+5*Math.sin(s.time*5),.2*Math.sin(s.time*2));c.globalAlpha=1}
 if(q.way==="marshal"){c.restore();return}
 // Name, level and a bar as wide as the thing is big.
 const w=q.r*2.1,y=Math.max(46,foot-q.tall*(q.way==="stone"?.66:q.way==="slam"?.94:1)-12);c.font="bold 13px Gaegu";c.textAlign="center";c.lineWidth=3.5;c.strokeStyle=paper;c.fillStyle=ink;const tag=(level?"Lv."+level+" ":"")+(hero?hero.name+" · "+hero.arm:q.name),half=c.measureText(tag).width/2,tx=Math.max(8+half,Math.min(372-half,f.x))
 // Two names on the same line would only blot each other: the one drawn first keeps it.
 if(!tags.some(o=>Math.abs(o[0]-tx)<o[2]+half&&Math.abs(o[1]-y)<15)){tags.push([tx,y,half]);c.strokeText(tag,tx,y-5);c.fillText(tag,tx,y-5)}
 const g=gauge(f,f.hp/f.maxHp);c.fillStyle=paper;c.fillRect(f.x-w/2,y,w,6);if(g.ghost>g.fill+.01){c.fillStyle=ink;c.globalAlpha=.22;c.fillRect(f.x-w/2+w*g.fill,y,w*(g.ghost-g.fill),6);c.globalAlpha=1}c.fillStyle=g.flash?ink:red;c.fillRect(f.x-w/2,y,w*g.fill,6);c.strokeStyle=ink;c.lineWidth=1;c.strokeRect(f.x-w/2,y,w,6);for(let j=1;j<4;j++){c.beginPath();c.moveTo(f.x-w/2+w*j/4,y);c.lineTo(f.x-w/2+w*j/4,y+6);c.stroke()}
 c.restore()
}
let tags:[number,number,number][]=[]
// Red pencil hatching inside whatever path is laid: thin at first, crowded at the last moment.
function hatch(c:Pen,u:number,x0:number,y0:number,x1:number,y1:number){
 c.save();c.clip();c.setLineDash([]);c.lineWidth=1.1;c.globalAlpha*=.3+.55*u*u;const gap=u>.8?5:8
 c.beginPath();for(let x=x0-(y1-y0);x<x1;x+=gap){c.moveTo(x,y0);c.lineTo(x+(y1-y0),y1)}c.stroke()
 if(u>.82&&Math.floor(s.time*18)%2){c.globalAlpha=.16;c.fillStyle=red;c.fillRect(x0,y0,x1-x0,y1-y0)}
 c.restore()
}
function ringMark(c:Pen,x:number,y:number,r:number,u:number){c.beginPath();c.ellipse(x,y,r,r*.62,0,0,6.3);hatch(c,u,x-r,y-r*.62,x+r,y+r*.62);c.lineWidth=1.9+1.4*u;for(const e of [0,1.6]){c.beginPath();c.ellipse(x+e,y-e,r,r*.62,.04*e,-1.57,-1.57+6.283*Math.min(1,u*1.05));c.stroke()}}
export function paintFalls(c:Pen,floor:boolean,rider:(c:Pen,dir:number,i:number)=>void){
 if(floor)tags=[]
 for(const o of wrecks)if(floor){const u=(s.time-o.t)/2.2;c.save();c.globalAlpha=Math.min(1,(1-u)*2.4);if(o.id==="log"){for(const e of [-1,1])prop(c,"log",o.x+e*(14+60*Math.min(1,u*3)),o.y-50*Math.sin(Math.min(1,u*3)*3.14)*.6,54,e*2*Math.min(1,u*3))}
  else if(heroes[o.id]){const e=Math.min(1,u*3.2);c.translate(o.x,o.y+12);c.rotate(-o.dir*1.35*e*e);c.translate(0,-12);heroInk.draw(c,o.id,{m:"rest",u:0,dir:o.dir})}
  else{const q=brutes[o.id];if(q.machine)put(c,o.id,3,0,o.x,o.y+q.r*.55,o.dir);else{const e=Math.min(1,u*3.2);c.translate(o.x,o.y+q.r*.55);c.rotate(-o.dir*1.45*e*e);put(c,o.id,2,3,0,0,o.dir)}}c.restore()}
 if(!floor)for(const m of smacks){const k=(s.time-m.t)/.3;if(k>=1||k<0)continue
  c.save();c.translate(m.x,m.y);c.rotate(m.a);c.strokeStyle=red;c.lineCap="round";c.globalAlpha=1-k*k;const R=(m.big?46:32)*(.5+.6*Math.min(1,k*3))
  for(let i=0;i<9;i++){const a=(i-4)*.34+.07*Math.sin(i*5),l=R*(i%2?1:.66);c.lineWidth=(m.big?3.2:2.3)*(1-k)+.5;c.beginPath();c.moveTo(Math.cos(a)*R*.28,Math.sin(a)*R*.28);c.lineTo(Math.cos(a)*l,Math.sin(a)*l);c.stroke()}
  c.restore()}
 for(const o of falls){
  const u=s.time-o.t,v=u-o.warn;if(u<0||v>o.live)continue
  c.save()
  if(floor){
   if(v<0){c.strokeStyle=red;c.lineCap="round";c.globalAlpha=.35+.5*u/o.warn
    if(o.k==="rock"||o.k==="arrow"||o.k==="claw"||o.k==="stars"||o.k==="slam"&&o.r>10)ringMark(c,o.x,o.y,o.r,u/o.warn)
    else if(o.k==="horse"){c.lineWidth=1.6;c.setLineDash([14,9]);c.beginPath();c.moveTo(24,o.y+22);c.lineTo(356,o.y+22);c.stroke();prop(c,"burst",o.vx>0?26:354,o.y+8,40+10*Math.sin(s.time*20))}
    else if(o.k==="log"){c.lineWidth=1.7;c.setLineDash([12,9]);for(const e of [-44,44]){c.beginPath();c.moveTo(o.x+e,30);c.lineTo(o.x+e,550);c.stroke()}}
    else if(o.k==="cart")ringMark(c,o.vx>0?40:340,o.y,30,u/o.warn)}
   else if(o.k==="stars")drawMyth(c,"stars",o.x,o.y,0,v/o.live,o.r,s.time)
   else if(o.k==="arrow"){c.globalAlpha=Math.min(1,(o.live-v)*3);prop(c,"stuck",o.x,o.y-8,44)}
  }else{
   if(v<0){
    // Stones and arrows are seen coming.
    if(o.k==="rock"&&o.warn-u<.8){const k=1-(o.warn-u)/.8;prop(c,"rock",o.vx+(o.x-o.vx)*k,o.vy+(o.y-o.vy)*k-150*Math.sin(k*3.14),26+16*k,k*7)}
    if(o.k==="arrow"&&o.warn-u<.3){const k=1-(o.warn-u)/.3,a=Math.atan2(o.y-o.vy,o.x-o.vx);prop(c,"bolt",o.x-Math.cos(a)*190*(1-k),o.y-Math.sin(a)*190*(1-k),40,a)}
   }else if(o.k==="rock"||o.k==="slam"){const k=v/o.live,z=Math.max(70,o.r*2.3)*(.62+.62*Math.min(1,k*4));c.globalAlpha=Math.min(1,(1-k)*2.2);prop(c,"burst",o.x,o.y-z*.18,z)
    // The ground answers: two pen rings run out and the page cracks.
    c.strokeStyle=ink;c.lineCap="round";for(const e of [0,.16]){const g=Math.min(1,(k-e)*1.9);if(g<=0)continue;c.globalAlpha=(1-g)*.8;c.lineWidth=2.6*(1-g)+.6;c.beginPath();c.ellipse(o.x,o.y,o.r*(.5+1.25*g),o.r*.62*(.5+1.25*g),0,0,6.3);c.stroke()}
    c.globalAlpha=Math.min(1,(1-k)*1.6);c.lineWidth=1.5;for(let i=0;i<7;i++){const a=i*.9+o.x,l=o.r*(.5+.45*((i*37)%10)/10)*Math.min(1,k*5);c.beginPath();c.moveTo(o.x+Math.cos(a)*o.r*.22,o.y+Math.sin(a)*o.r*.14);c.lineTo(o.x+Math.cos(a)*l+((i%2)*6-3),o.y+Math.sin(a)*l*.62);c.lineTo(o.x+Math.cos(a+.12)*l*1.25,o.y+Math.sin(a+.12)*l*.78);c.stroke()}}
   else if(o.k==="claw")drawMyth(c,"claw",o.x,o.y,Math.atan2(o.vy,o.vx),v/o.live,o.r,s.time)
   else if(o.k==="bird"||/^s\d/.test(o.k))drawMyth(c,o.k as "s0",o.x,o.y,Math.atan2(o.vy,o.vx),Math.min(.6,v*3),o.r*1.3,s.time)
   else if(o.k==="bolt")prop(c,"bolt",o.x,o.y,86,Math.atan2(o.vy,o.vx))
   else if(o.k==="cart"){c.translate(o.x,o.y);if(o.vx<0)c.scale(-1,1);c.rotate(.05*Math.sin(s.time*22));prop(c,"cart",0,-10,74)}
   else if(o.k==="log"){c.translate(o.x,o.y);c.scale(1,.86+.14*Math.sin(s.time*26));prop(c,"log",0,0,96)}
   else if(o.k==="horse"&&o.x>-60&&o.x<440){c.translate(o.x,o.y);rider(c,o.vx>0?1:-1,Math.round(o.y))}
  }
  c.restore()
 }
}
// The rest of the battle goes on beyond the margins of the fight.
export function paintFront(c:Pen,strength:number){
 const im=load("war-front.webp");if(!im.naturalWidth)return
 // Printed once at the size of the page: scaling this crowd anew for every frame cost more than the whole fight.
 const w=780,h=Math.round(w*im.naturalHeight/im.naturalWidth);if(!band){band=[1,-1].map(d=>{const cv=document.createElement("canvas");cv.width=w*2;cv.height=h*2;const g=cv.getContext("2d")!;g.imageSmoothingQuality="high";g.globalAlpha=.5;if(d<0){g.translate(w*2,0);g.scale(-1,1)}g.drawImage(im,0,0,w*2,h*2);return cv})}
 // Two armies, one at the head of the page and one at its foot, pushing each other to and fro.
 c.save();c.globalAlpha=strength;for(const [i,d] of [1,-1].entries()){const x=Math.round((200-34*Math.sin(s.time*.16+d))*2),y=Math.round((d>0?-58:502)+1.3*Math.sin(s.time*6+d*2)),top=Math.max(0,-y),tall=Math.min(h-top,580-Math.max(0,y));c.drawImage(band[i],x,top*2,760,tall*2,0,y+top,380,tall)}c.restore()
}
let band:HTMLCanvasElement[]|undefined
// Who comes on which wave. The land decides the crew and the level decides how many.
const crews:Record<string,string[]>={city:["ram","tower","catapult"],blaze:["tigercart","giant","catapult","ram"],tent:["giant","chariot","ballista"],grain:["chariot","ballista","giant"],bridge:["giant","chariot","ballista"],ship:["ballista","catapult","giant"],forest:["tiger","elephant","giant"],ridge:["catapult","ballista","giant"],peach:["giant","ram","tiger"],snow:["chariot","giant","catapult"]}
export function crew(land:string,wave:number,lv:number){
 const list=(crews[land]??["ram","giant","catapult","chariot"]).filter(ready);if(!list.length)return []
 const n=wave===1?1:Math.min(4,1+Math.floor(wave/3)+(lv>=150?1:0)),out:string[]=[]
 for(let i=0;i<n;i++)out.push(list[(wave+i)%list.length]);return out
}
export const bruteReady=ready
// The story brings them too. The ground of a page says who can stand there; courts, gardens and water have none.
const grounds:Record<string,string[]>={城:["ram","catapult","tower","giant"],營:["giant","tigercart","catapult","chariot"],火:["tigercart","catapult","giant"],山:["catapult","ballista","giant"],林:["giant","ballista"],橋:["giant","chariot","ballista"],雪:["chariot","giant","catapult"],糧:["chariot","ballista","giant"],旗:["giant","chariot","ballista"],騎:["chariot","giant"],河:["ballista","giant"],烽:["giant","catapult"],桃:["giant"]}
const storms:Record<string,string[]>={城:["rain","cart","log"],營:["horse","cart","rain"],火:["cart","rain"],山:["log","rain"],林:["log","rain"],橋:["rain","horse"],雪:["horse","rain"],糧:["cart","horse"],旗:["horse","rain"],騎:["horse","rain"],河:["rain","log"],烽:["rain","cart"],水:["rain"],桃:["rain"]}
export function storyCrew(n:number,ground:string,chief:boolean){
 // Meng Huo's country keeps its beasts.
 const south=n>=471&&n<=490&&ground!=="水",list=(south?["elephant","tiger","tigercart","giant"]:grounds[ground]??[]).filter(ready)
 if(!list.length||n<7||n<21&&n%2||chief&&n<40)return []
 const many=south?2:chief||n<60?1:n<200?1+(n%3?0:1):n<450?1+(n%2):2+(n%4?0:1)
 return Array.from({length:Math.min(many,list.length)},(_,i)=>list[(n*7+Math.floor(n/5)+i)%list.length])
}
let sky:string[]|undefined
export const setSky=(n:number,ground:string)=>{sky=n<7?[]:storms[ground]??[];nextWoe=n<21?7:4.5+Math.random()*2}
export const explode=(x:number,y:number)=>{falls.push({k:"slam",x,y,vx:0,vy:0,r:66,t:s.time,warn:.55,live:.45,part:.07,hit:new Set()})}
