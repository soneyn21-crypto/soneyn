import {still} from "./swift"
import {underlay} from "./goods"
import {state as s} from "./state"
import {pinned} from "./myth"
import {AudioFX} from "./audio"
import {ink,paper} from "./ink"
import type {Fighter} from "./types"
import {rumble,hurtPattern} from "./haptics"
import {gates,bladeContact,type Stats} from "./engine"
import {script,write,type Script} from "./hangul"
// Volume two, first night. The page is drawn as usual and turned over at the very end of a frame:
// cream becomes black paper, black ink becomes white pen. Anything that must keep its own colour is stored turned over.
type Pen=CanvasRenderingContext2D
import {taleAt,moodInk,said,book,progress,type Tale} from "./nightBook"
import {west} from "./thirdGate"
export type Kind=string
// One page of the book is one fight. `lay` turns a page number into the fight that stands on it.
// How hard the other world hits back, by difficulty.
// The book in hand: the second volume's own progress, or the third's when that is the one lying open.
export const hand=()=>night.west?west!.progress:progress
export const nightTier=()=>hand().tier
export const tough=()=>[1,1.35,1.8,2.4][hand().tier]??1
// `west` is the third volume: the same fight on yellowed paper, so nothing is turned over (`dark` is false) and nobody carries a lamp.
export const night={on:false,west:false,dark:false,light:.7,last:1,page:1,tale:taleAt(1) as Tale,step:0,hell:1,count:4,mobs:6,king:false,big:false,muk:false,say:"",ranks:0,trial:0}
export const nightMobs=()=>Math.min(20,(night.west?15:13)+Math.floor(night.hell*.8))
// Three tales are played, not only read: each has the one rule its story turns on.
export const playRules:Record<number,string>={6:"체를 걸면 야광귀가 구멍을 센다",7:"위에서 내려다보면 작아진다",15:"왼다리를 걸어라"}
// The page is torn open at a new place every time; the played tales and the first one keep their edges whole.
export const nightGap=()=>night.tale.n===1||night.trial?0:28+Math.min(10,night.hell)*1.1+Math.random()*9
export function tearPage(){const half=nightGap();gates.half=half;if(!half)return;Math.random()<.5?gates.top=-999:gates.bottom=-999;Math.random()<.5?gates.left=-999:gates.right=-999}
export const ranked=["우두 옥졸","마두 옥졸","야차","저승 판관","두억시니","장산범","불가사리","이무기"]
// A new heavy one joins from the third hell down to the sixth. The newcomer leads its own hell; below that they all take turns.
const heavies=()=>night.hell>1?Math.min(8,2+night.hell):2
export const nightCaptain=(i:number)=>{if(night.west)return west!.captain(i,night.tale.n,night.step);const n=heavies();return night.hell>2&&night.hell<7&&i===0&&night.step%2?ranked[n-1]:ranked[(night.tale.n+night.step+i*3+(night.hell>1?0:i))%n]}
// How thick and how lasting the heavy ones are beside the first four.
export const bulk=(name:string)=>night.west?west!.bulkOf(name):({불가사리:[30,1.45],이무기:[27,1.25],두억시니:[25,1.15],장산범:[21,.9]} as Record<string,number[]>)[name]??[22,1]
const hordes=[[0,4],[3,0],[4,0,2],[4,2],[0,4,2],[2,4],[3,0,2],[3,4],[4,0,2,3],[0,2,3,4]]
export function lay(page:number){
 if(night.west){Object.assign(night,west!.lay(page));return}
 const t=taleAt(page),step=page-t.first,end=t.lines.length-1,hell=t.part.n
 Object.assign(night,{page,tale:t,step,hell,king:t.king&&(step===4||step===end)||t.step===11&&step===end,muk:t.step===11&&step===end,big:!t.king&&step===end&&t.step!==11,
  count:6+Math.floor(hell*.6)+step%3,mobs:22+Math.floor(hell*3.4)+(step%2)*10,say:step&&step<end?t.lines[step]:""})
 if(night.king||night.big)night.count=6+Math.floor(hell/3)
 // Officers of the other world walk among the crowd: one on most pages, two and three further down.
 night.ranks=t.n<2?0:night.king?Math.min(2,Math.floor(hell/3)):Math.min(3,(step?1:0)+(hell>=3&&step%2?1:0)+(hell>=6&&step>1?1:0))
 night.ranks=Math.min(night.big?1:hell>=6?3:2,night.ranks);night.trial=step&&t.n in playRules?t.n:0;if(night.trial)night.ranks=Math.min(1,night.ranks)
}
export const chief=()=>night.west?night.tale.part.king:night.muk?"묵귀":night.hell===1?"강림":night.tale.part.king
export const flip=(hex:string)=>"#"+[1,3,5].map(i=>(255-parseInt(hex.slice(i,i+2),16)).toString(16).padStart(2,"0")).join("")
// Colours are kept turned over for the black book and plain for the yellow one; `inks` sets them whenever a book is opened.
let cyan="",pink="",pale="",venom="",ice="",gold=""
export let sheetTone="#ecebe4"
export function inks(){
 const w=night.west?west!.tones:undefined
 cyan=w?w.glow:flip("#46f0d8");pink=w?w.red:flip("#ff3b63");pale=w?w.ink:flip("#f4f7ff");venom=w?w.venom:flip("#46f0d8");ice=w?w.ice:flip("#9fd8ff");gold=w?w.gold:flip("#ffcf6b");sheetTone=w?w.paper:"#ecebe4"
}
inks()
const moodTone=()=>night.west?west!.westInk[night.tale.mood]:flip(moodInk[night.tale.mood])
// Troop behaviour is the soldiers' own; the names pick a body for it.
const bodies:Record<string,Kind>={검병:"egg",쌍도병:"maiden",철퇴병:"goblin",창병:"fox","우두 옥졸":"ox","마두 옥졸":"horse",야차:"yaksha","저승 판관":"judge",어둑시니:"eoduk",야광귀:"yagwang","도깨비 장사":"wrestler",두억시니:"dueok",장산범:"jangsan",불가사리:"bulga",이무기:"imugi"}
export const titles=["","달걀귀신","처녀귀신","도깨비","구미호","저승사자"]
export const nightRole=(_:number,i:number)=>{if(night.west)return [0,1,3,0,2][Math.floor(Math.random()*5+i)%5];const pool=hordes[night.hell-1];return pool[Math.floor(Math.random()*pool.length+i)%pool.length]}
export const kindOf=(f:Fighter):Kind=>night.west?westKind(f):f.officer?night.muk?"muk":(poses["king"+night.hell]?"king"+night.hell:"clerk"):bodies[f.unit?.name??""]??"egg"
const tall:Record<Kind,number>={egg:50,maiden:58,goblin:60,fox:44,clerk:104,child:34,crow:20,muk:128,crew:54,ox:114,horse:118,yaksha:100,judge:98,eoduk:124,yagwang:70,wrestler:120,dueok:128,jangsan:72,bulga:98,imugi:90}
for(let i=1;i<=10;i++)tall["king"+i]=146
function westKind(f:Fighter):Kind{const a=west!.figureOf(f,night.tale.n),k=f.officer?a+"!":a;tall[k]??=west!.tallOf(a,!!f.officer);if(!poses[k]&&poses[a])poses[k]=poses[a];return k}
// How it fights, whatever it looks like. In the second volume the two are one and the same.
const wayOf=(f:Fighter):Kind=>night.west?west!.wayOf(west!.figureOf(f,night.tale.n)):kindOf(f)
export const giants=new WeakSet<Fighter>()
type Cell={im:HTMLCanvasElement,x:number,y:number}
const poses:Partial<Record<Kind,Cell[]>>={}
const asked=new Map<Kind,Promise<void>>()
const common=["egg","maiden","goblin","fox","clerk","child","crow","muk","crew"]
async function warmOne(art:string){
 const im=new Image();im.src=west!.spriteOf(art);await im.decode().catch(()=>{});if(!im.naturalWidth){asked.delete(art);return}
 const w=im.naturalWidth/4,h=im.naturalHeight;tall[art]??=west!.tallOf(art,false)
 poses[art]=[0,1,2,3].map(i=>{const c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d")!.drawImage(im,-i*w,0);return {im:c,x:w/2,y:h}})
}
export function warmNight():Promise<void>{
 if(night.west){
  const need=west!.castArt(night.tale.n)
  // Only this crossing's people stay in memory; the last one's are put away.
  for(const k of Object.keys(poses))if(west!.isWest(k)&&!need.includes(k.replace("!",""))){delete poses[k];asked.delete(k);for(const t of torn.keys())if(t.startsWith(k))torn.delete(t)}
  void west!.warmNext(night.tale.n)
  return Promise.all(need.map(a=>{if(!asked.has(a))asked.set(a,warmOne(a));return asked.get(a)})).then(()=>{})
 }
 return Promise.all([...common,"ox","horse","yaksha","judge",...["dueok","jangsan","bulga","imugi"].slice(0,Math.max(0,night.hell-1)),...(night.trial?[{6:"yagwang",7:"eoduk",15:"wrestler"}[night.trial]!]:[]),"king"+night.hell,"king"+Math.min(10,night.hell+1)].map(kind=>{
 if(!asked.has(kind))asked.set(kind,(async()=>{
 const im=new Image();im.src="night-"+kind+".webp";await im.decode().catch(()=>{});if(!im.naturalWidth)return
 const w=im.naturalWidth/4,h=im.naturalHeight
 poses[kind]=[0,1,2,3].map(i=>{
  const c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d")!;g.drawImage(im,-i*w,0)
  g.globalCompositeOperation="difference";g.fillStyle="#fff";g.fillRect(0,0,w,h);g.globalCompositeOperation="destination-in";g.drawImage(im,-i*w,0)
  return {im:c,x:w/2,y:h}
 })
 })());return asked.get(kind)})).then(()=>{})}
// The body keeps every wound: one gash below four fifths of his strength, three below a half, a torn and dripping figure below a quarter.
const gashes=[[.52,.4,-.7,.3,0],[.44,.52,.5,.26,2],[.57,.34,-1.1,.24,0],[.5,.62,-.3,.3,2],[.46,.4,.9,.28,0],[.54,.7,.2,.3,2],[.5,.5,-.4,.8,3]]
const torn=new Map<string,HTMLCanvasElement>()
function hurtCell(kind:Kind,pose:number,stage:number,seed:number){
 const cell=poses[kind]?.[pose];if(!cell||!stage||!fx)return cell
 const side=seed%1<.5?1:-1,key=kind+pose+stage+side;let im=torn.get(key)
 if(!im){
  im=document.createElement("canvas");const w=im.width=cell.x*2,h=im.height=cell.y,g=im.getContext("2d")!;g.drawImage(cell.im,0,0);g.globalCompositeOperation="source-atop";g.imageSmoothingQuality="high"
  for(const [x,y,a,z,i] of gashes.slice(0,[0,2,4,7][stage])){const r=h*z*.7;g.save();g.translate(w*(.5+side*(x-.5)*.6),h*y);g.rotate(a);g.scale(side,i>2?1:i?.7:.36);const q=fx.width/4;g.drawImage(fx,i*q,beats.indexOf("cut")*q,q,q,-r/2,-r/2,r,r);g.restore()}
  torn.set(key,im)
 }
 return {im,x:cell.x,y:cell.y}
}
const woundOf=(f:Fighter)=>{const u=f.hp/f.maxHp;return u>.8?0:u>.5?1:u>.25?2:3}
// The third volume draws four stances: standing, stepping, striking and struck.
const stance=(pose:number,struck:boolean)=>struck?3:pose===3?2:pose===2?1:pose
function stand(c:Pen,kind:Kind,pose:number,t:number,seed:number,stage=0,struck=false){
 const cell=hurtCell(kind,night.west?stance(pose,struck):pose,stage,seed);if(!cell){c.fillStyle=ink;c.beginPath();c.ellipse(0,-4,11,17,0,0,7);c.fill();return}
 const k=tall[kind]/cell.y,floating=kind==="maiden"||kind==="clerk"||kind==="judge"
 c.save();c.translate(0,22+(floating?-5+2.6*Math.sin(t*2.6+seed):-Math.abs(Math.sin(t*8+seed))*2.2*Number(pose<2)));c.drawImage(cell.im,-cell.x*k,-cell.y*k,cell.x*2*k,cell.y*k);c.restore()
}
const winding=(f:Fighter)=>f.aiCd<.5&&f.dashTime<=0
const seeds=new WeakMap<Fighter,number>()
const seedOf=(f:Fighter)=>{let v=seeds.get(f);if(v===undefined)seeds.set(f,v=Math.random()*9);return v}
// Where the head sits in each drawing, as a share of its height: [x, y from the feet, x while crouched, y while crouched].
const faces:Record<string,number[]>={egg:[.08,.84,.12,.81],maiden:[.07,.8,.02,.76],goblin:[.1,.71,.09,.72],fox:[.46,.46,.46,.29]}
const growth=(f:Fighter)=>f===odd.f?odd.size:giants.has(f)?1.5:1
const poseOf=(f:Fighter,kind:Kind,seed:number)=>{const b=brains.get(f)
 if(f===odd.f)return odd.pose
 if(b&&!f.officer&&!night.west&&kind==="imugi"&&(b.m==="stalk"||b.m==="rest"))return b.m==="rest"?0:1
 if(b&&!f.officer)return b.m==="act"?3:b.m==="wind"?2:b.m==="rest"?(kind==="goblin"||kind==="dueok"||kind==="bulga"?3:kind==="yaksha"?2:1):Math.floor(s.time*(kind==="maiden"||kind==="judge"?1.6:kind==="ox"||kind==="horse"?3.2:kind==="dueok"||kind==="bulga"?2.4:kind==="imugi"||kind==="jangsan"?3:kind==="fox"?7:4.4)+seed)%2
 return f.dashTime>.02&&f.swing>0?3:winding(f)?2:Math.floor(s.time*(kind==="muk"||kind==="clerk"?2.2:5)+seed)%2}
export function paintGhost(c:Pen,f:Fighter,size:number){
 const seed=seedOf(f),art=kindOf(f),kind=wayOf(f),pose=poseOf(f,f.officer?art:kind,seed),b=f.officer&&night.west?undefined:brains.get(f),grow=growth(f)
 if(night.west){c.save();c.globalAlpha*=.2;c.fillStyle=west!.tones.ink;c.beginPath();c.ellipse(0,22/size,Math.min(30,tall[art]*.24)/size,Math.min(8,tall[art]*.06)/size,0,0,7);c.fill();c.restore()}
 c.save();c.scale(grow/size*(kind==="wrestler"?f.facing:1),grow/size);if(f.hitFlash>.02)c.rotate(-.2)
 if(b){
  if(kind==="goblin"&&b.m==="act"){const u=1-b.t/.62;c.translate(0,-70*Math.sin(Math.PI*Math.min(1,u)))}
  if(kind==="imugi"&&b.m==="stalk")c.transform(1+.05*Math.sin(s.time*5+seed),0,.1*Math.sin(s.time*5+seed+1),1+.07*Math.cos(s.time*5+seed),0,0)
  if(kind==="jangsan"&&b.m==="act"){const u=1-b.t/.46;c.translate(0,-46*Math.sin(Math.PI*Math.min(1,Math.max(0,u))))}
  if((kind==="dueok"||kind==="bulga")&&b.m==="wind"){const u=1-b.t/(kind==="bulga"?1.05:.85);c.scale(1+.08*u,1+.1*u);c.translate(1.3*u*Math.sin(s.time*52),0)}
  if(kind==="egg"&&b.m==="act"){c.translate(0,4);c.rotate(b.spin);c.translate(0,-4);c.scale(.82,.82)}
  if(kind==="yaksha"&&b.m==="act")c.scale(Math.cos(s.time*19),1)
  if(kind==="egg"&&b.m==="wind")c.translate(1.6*Math.sin(s.time*60),0)
  // Every stroke is drawn back before it falls: the whole figure leans away and trembles.
  if(night.west&&b.m==="wind"){c.translate(0,22);c.rotate(-.13);c.translate(.9*Math.sin(s.time*46),-22)}
  if(night.west&&b.m==="act"&&kind!=="yaksha"){c.translate(0,22);c.rotate(.07);c.translate(0,-22)}
  if(b.fade<1)c.globalAlpha*=b.fade
 }
 if(!night.west&&kind==="egg"&&b?.m==="act"&&fx){c.rotate(-b.spin);frame(c,"roll",Math.floor(Math.abs(b.spin)/1.2)%4,0,2,46)}
 else stand(c,art,pose,s.time,seed,woundOf(f),f.hitFlash>.02);if(!night.west)wearMask(c,f,kind,pose);c.restore()
}
// The strong ones hide behind a wooden mask. When it splits, the face that was erased comes back.
const masked=new WeakMap<Fighter,number>()
const maskOf=(f:Fighter)=>{if(f===odd.f||night.west)return -1;let v=masked.get(f);if(v===undefined&&giants.has(f))masked.set(f,v=night.tale.n%2);return v??-1}
function wearMask(c:Pen,f:Fighter,kind:Kind,pose:number){
 const m=maskOf(f),q=faces[kind];if(m<0||!q)return
 const k=tall[kind],r=k*(kind==="fox"?.34:.31);frame(c,"mask",m,(q[pose===2?2:0])*k,22-(q[pose===2?3:1])*k-1,r)
}
// What is left of a ghost: the drawing tears into strokes and a small fire comes out of it.
type Soul={x:number,y:number,t:number,big:number,vx:number,vy:number,kind:Kind,dir:number,angle:number}
let souls:Soul[]=[]
export function vanish(f:Fighter,angle:number){
 if(f.squash===0)return
 souls.push({x:f.x,y:f.y,t:s.time,big:f.mob?.6:f.officer?2.2:1,vx:Math.cos(angle)*70,vy:Math.sin(angle)*70,kind:kindOf(f),dir:f.facing,angle});if(rule()===6&&!f.mob)hells.push({k:"pool",x:f.x,y:f.y,a:0,r:27,t:s.time,warn:.5,live:3.4,hit:0});if(!f.mob)notes.push({x:f.x,y:f.y,t:s.time});if(souls.length>60)souls.shift()
}
function fire(c:Pen,x:number,y:number,r:number,t:number,tint=cyan){
 if(night.west)r*=.8
 if(frame(c,"fire",[0,1,2,1][Math.floor(t*9+Math.abs(x))%4],x,y-r*.7,r*6))return
 const sway=r*.35*Math.sin(t*7+x);c.beginPath();c.moveTo(x+sway,y-r*1.8);c.bezierCurveTo(x+r,y-r*.5,x+r,y+r*.75,x,y+r*.8);c.bezierCurveTo(x-r,y+r*.75,x-r*.75,y-r*.3,x+sway,y-r*1.8);c.fillStyle=tint;c.fill()
 c.beginPath();c.ellipse(x,y+r*.15,r*.36,r*.5,0,0,7);c.fillStyle=ink;c.fill()
}
export function paintSouls(c:Pen){
 for(const o of souls){const a=s.time-o.t
  if(a<.42){const u=a/.42,cell=poses[o.kind]?.[1],k=cell?tall[o.kind]/cell.y:1
   // Five torn strips of the figure slide apart along the cut.
   if(cell)for(let i=0;i<5;i++){c.save();c.globalAlpha=(1-u)**1.2;c.translate(o.x+o.vx*u*(.3+.25*i)*(i%2?1:-.4),o.y+22-(9+8*i)*u*(i%2?1:.3));c.scale(o.dir,1);c.rotate((i%2?1:-1)*.3*u);const h=cell.y/5;c.drawImage(cell.im,0,i*h,cell.x*2,h,-cell.x*k,-tall[o.kind]+i*h*k,cell.x*2*k,h*k);c.restore()}
  }
  if(a>.12)fire(c,o.x,o.y,(3.4+2.4*o.big)*Math.min(1,(a-.12)*5),s.time)
 }
}
// His shadow repeats every dash a beat later, along the same line.
type Step={t:number,x:number,y:number}
type Shade={shot:number,born:number,path:Step[],closed:boolean,body:HTMLCanvasElement,dir:number,angle:number,hit:Set<Fighter>,power:number}
let shades:Shade[]=[],traced=-1
const lag=.46
export let body:(tint:string)=>HTMLCanvasElement=()=>document.createElement("canvas")
export function shadowBody(make:typeof body){body=make}
const along=(d:Shade,t:number)=>{const p=d.path;let i=1;while(i<p.length-1&&p[i].t<t)i++;const a=p[i-1],b=p[i]??a,k=b.t>a.t?Math.max(0,Math.min(1,(t-a.t)/(b.t-a.t))):1;return {x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k}}
export function nightStep(dt:number,p:Fighter,foes:Fighter[],blade:Stats,blow:(f:Fighter,angle:number,power:number)=>void){
 const reach=blade.reach
 night.light=night.west?1:Math.max(.12,night.light-dt*(night.hell===10?.055:.03))
 hellStep(dt,p,foes);if(night.west){const kit=kitOf(p,reach,blade);west!.trials.step(dt,p,foes,blow,kit);west!.shots.step(dt,p,foes,blow,kit)}else woeStep(dt,p,foes,blow,reach,blade);oddStep(dt,p,foes);callStep(p);if(night.west)friendStep(dt,p,foes,blow);else maskStep(foes)
 for(const o of souls){const a=s.time-o.t;if(a<.45){o.x+=o.vx*dt*(1-a*2);o.y+=o.vy*dt*(1-a*2);continue}
  const dx=p.x-o.x,dy=p.y-o.y,d=Math.hypot(dx,dy)||1,v=Math.min(d,(120+620*(a-.45))*dt);o.x+=dx/d*v;o.y+=dy/d*v
  if(d<14){o.big=o.big||0;night.light=Math.min(1,night.light+.013*o.big);p.hp=Math.min(p.maxHp,p.hp+p.maxHp*(night.west?.45:1)*(o.big<1?.0008:.006*o.big));power+=o.big;o.t=-99}}
 souls=souls.filter(o=>o.t>0)
 if(p.shot!==traced&&p.dashTime>0&&p.power>0){traced=p.shot;for(const d of shades)d.closed=true;shades.push({shot:p.shot,born:s.time,path:[{t:s.time,x:p.x,y:p.y}],closed:false,body:body(pink),dir:p.facing,angle:p.dashAngle,hit:new Set(),power:.55+.45*(p.charge??0)})}
 const open=shades.at(-1);if(open&&!open.closed){open.path.push({t:s.time,x:p.x,y:p.y});if(p.dashTime<=0||p.hitFlash>0)open.closed=true}
 for(const d of shades){const t=s.time-lag;if(t<d.born||t>d.path[d.path.length-1].t)continue
  const at=along(d,t);for(const f of foes)if(f.hp>0&&!d.hit.has(f)&&Math.hypot(f.x-at.x,f.y-at.y)<f.r+14+reach*.42){if(!d.hit.size){AudioFX.slice();rumble(20,.15)}d.hit.add(f);blow(f,d.angle,d.power)}}
 shades=shades.filter(d=>s.time-lag<d.path[d.path.length-1].t+.3)
}
export function paintShades(c:Pen){
 paintHell(c)
 for(const d of shades){const t=s.time-lag,end=d.path[d.path.length-1].t;if(t<d.born)continue
  const at=along(d,Math.min(t,end)),from=d.path[0],gone=Math.max(0,(t-end)/.3),a=Math.hypot(at.x-from.x,at.y-from.y)>4?Math.atan2(at.y-from.y,at.x-from.x):d.angle
  c.save();c.globalAlpha=1-gone
  // One long tapering cut under the figure.
  c.save();c.translate(at.x,at.y);c.rotate(a);if(Math.cos(a)<0)c.scale(1,-1);frame(c,"cut",gone>.6?3:gone>0?2:t-d.born<.07?0:1,22,0,122);c.restore()
  c.translate(at.x,at.y);c.scale(d.dir,1);c.globalAlpha*=.85;c.drawImage(d.body,-96,-96,192,192);c.restore()
 }
}
// The broken gate of the other world stands at the top of every page; it is the way out.
let gate:HTMLCanvasElement|undefined
function warmGate(){
 if(night.west)return
 const n=night.hell,im=new Image();gate=undefined;framed=n;im.src="scene-"+n+".webp"
 // Only the ink is kept, so the ruled lines run on under the drawing as they do on a real page.
 void im.decode().then(()=>{if(framed!==n)return;const c=document.createElement("canvas");c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext("2d")!
  g.drawImage(im,0,0);g.globalCompositeOperation="source-in";g.fillStyle=ink;g.fillRect(0,0,c.width,c.height);gate=still(c)}).catch(()=>{})
}
let framed=0
// The whole place drawn on the page: pen lines round the walls, the middle left clear to walk on.
let floor:HTMLCanvasElement|undefined,floored=0
const drawnFloors=new Set([1,2,3,4,5,6,7,8,9,10])
function warmFloor(){
 if(night.west){warmPlate();return}
 const n=night.hell;if(floored===n)return;floored=n;floor=undefined;if(!drawnFloors.has(n))return
 const im=new Image();im.src="floor-"+n+".webp"
 void im.decode().then(()=>{if(floored!==n)return;const c=document.createElement("canvas");c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext("2d")!
  g.drawImage(im,0,0);g.globalCompositeOperation="source-in";g.fillStyle=ink;g.fillRect(0,0,c.width,c.height);floor=still(c)}).catch(()=>{floored=0})
}
function layFloor(c:Pen,k:number){if(!floor)return;c.save();c.globalAlpha=k;c.imageSmoothingQuality="high";c.drawImage(floor,0,0,380,580);c.restore()}
// Colours below are written before the page is turned over: a pale sheet becomes black paper, dark strokes become white gel pen.
// The drawing of this crossing lies faintly under the fight, as if the page had been turned over on it.
let plate:HTMLCanvasElement|undefined,plated=0
function warmPlate(){
 const t=night.tale,n=t.n;if(plated===n)return;plated=n;plate=undefined;const im=new Image();im.src="west-"+t.part.n+".webp"
 void im.decode().then(()=>{if(plated!==n)return;const i=(n-1)%9,w=im.naturalWidth/3,h=im.naturalHeight/3,c=document.createElement("canvas");c.width=540;c.height=720;const g=c.getContext("2d")!
  g.drawImage(im,i%3*w+4,Math.floor(i/3)*h+4,w-8,h-8,0,0,540,720)
  // The paper of the drawing is taken away and only its ink is left, faded out toward every edge.
  const d=g.getImageData(0,0,540,720),q=d.data;for(let k=0;k<q.length;k+=4){const x=k/4%540,y=Math.floor(k/4/540),l=(q[k]*.3+q[k+1]*.59+q[k+2]*.11)/255,e=Math.min(1,x/90,(540-x)/90,y/90,(720-y)/110);q[k+3]=255*Math.max(0,Math.min(1,(.8-l)*1.5))*e;q[k]=74;q[k+1]=52;q[k+2]=28}
  g.putImageData(d,0,0);plate=still(c)}).catch(()=>{plated=0})
}
function paintPlate(c:Pen){if(!plate)return;c.save();c.globalAlpha=.15;c.imageSmoothingQuality="high";c.drawImage(plate,30,82,320,427);c.restore()}
export function blackPage(c:Pen){
 if(night.west){
  c.fillStyle=sheetTone;c.fillRect(-60,-60,500,700);c.lineWidth=1;c.strokeStyle="#6b4a1e2e";c.beginPath();for(let y=10;y<640;y+=26){c.moveTo(-60,y);c.lineTo(440,y)}c.stroke()
  c.strokeStyle="#b5301f66";c.beginPath();c.moveTo(42,-60);c.lineTo(42,640);c.stroke();return
 }
 c.fillStyle=sheetTone;c.fillRect(-60,-60,500,700)
 c.lineWidth=1;c.strokeStyle="#1a160a30";c.beginPath();for(let y=10;y<640;y+=26){c.moveTo(-60,y);c.lineTo(440,y)}c.stroke()
 c.strokeStyle="#2bb8a599";c.beginPath();c.moveTo(42,-60);c.lineTo(42,640);c.stroke()
}
// The place itself, drawn straight onto the top of the page.
export function paintGate(c:Pen){
 if(night.west){paintPlate(c);if(s.player)west!.trials.paint(c,s.player,kitOf(s.player),true);return}
 if(drawnFloors.has(night.hell)){layFloor(c,.95);return}if(!gate)return;const w=318,h=w*gate.height/gate.width;c.save();c.globalAlpha=.62;c.imageSmoothingQuality="high";c.drawImage(gate,190-w/2,34,w,h);c.restore()}
const mouths=()=>gates.half>0?([[gates.top,24],[gates.bottom,556],[24,gates.left],[356,gates.right]] as const).filter(([x,y])=>x>0&&y>0):[]
// Where the border stops, a red pencil finishes it with broken strokes: past here there is no page.
function paintGaps(c:Pen,p:Fighter){
 const h=gates.half;c.save();c.strokeStyle=c.fillStyle=pink;c.lineWidth=2.4;c.lineCap="round";c.setLineDash([7,7])
 for(const [x,y] of mouths()){const flat=y===24||y===556,near=Math.max(0,1-Math.hypot(p.x-x,p.y-y)/120)
  c.globalAlpha=.1+.12*near;if(flat)c.fillRect(x-h,y-5,h*2,10);else c.fillRect(x-5,y-h,10,h*2)
  c.globalAlpha=.8+.2*near;c.beginPath();if(flat){c.moveTo(x-h+4,y);c.quadraticCurveTo(x,y+1.4,x+h-4,y-.6)}else{c.moveTo(x,y-h+4);c.quadraticCurveTo(x+1.4,y,x-.6,y+h-4)}c.stroke()}
 c.restore()
}
let veil:HTMLCanvasElement|undefined,ruled:HTMLCanvasElement|undefined,margin:HTMLCanvasElement|undefined
// By day the border is one brush line round the page, broken where the page is torn.
function edge(c:Pen){
 const run=(at:number,end:number)=>gates.half>0&&at>0?[[24,at-gates.half],[at+gates.half,end]].filter(([a,b])=>b>a):[[24,end]]
 c.save();c.strokeStyle=west!.tones.ink;c.lineCap="round";c.globalAlpha=.72;c.lineWidth=1.7;c.beginPath()
 for(const [y,g] of [[24,gates.top],[556,gates.bottom]])for(const [a,b] of run(g,356)){c.moveTo(a,y);c.quadraticCurveTo((a+b)/2,y+1.2,b,y-.4)}
 for(const [x,g] of [[24,gates.left],[356,gates.right]])for(const [a,b] of run(g,556)){c.moveTo(x,a);c.quadraticCurveTo(x+1.2,(a+b)/2,x-.4,b)}
 c.stroke();c.restore()
}
// Everything outside his light goes back to blank paper, rules and margin untouched, except eyes and fires.
export function paintDark(c:Pen,p:Fighter,foes:Fighter[]){
 if(night.west){edge(c);paintGaps(c,p);paintName(c);return}
 veil??=Object.assign(document.createElement("canvas"),{width:190,height:290});ruled??=Object.assign(document.createElement("canvas"),{width:190,height:290});margin??=Object.assign(document.createElement("canvas"),{width:190,height:290})
 const v=veil.getContext("2d")!;v.setTransform(.5,0,0,.5,0,0);v.globalCompositeOperation="copy";v.fillStyle=sheetTone;v.fillRect(0,0,380,580);v.globalCompositeOperation="destination-out"
 const hole=(x:number,y:number,r:number,k=1)=>{const g=v.createRadialGradient(x,y,r*.35,x,y,r);g.addColorStop(0,"rgba(0,0,0,"+k+")");g.addColorStop(.6,"rgba(0,0,0,"+.72*k+")");g.addColorStop(1,"rgba(0,0,0,0)");v.fillStyle=g;v.fillRect(x-r,y-r,r*2,r*2)}
 hole(p.x,p.y,((night.hell===10?90:130)+190*night.light)*(1+.018*Math.sin(s.time*6)))
 for(const [x,y] of mouths())hole(x,y,gates.half*1.7,.85)
 // The moon keeps the gate in sight, so the place never becomes plain black.
 hole(192,112,205,night.hell===10?.35:.62)
 for(const o of souls)if(s.time-o.t>.12)hole(o.x,o.y,34+22*o.big,.9)
 for(const d of shades)if(s.time-lag>d.born){const at=along(d,s.time-lag);hole(at.x,at.y,62,.8)}
 for(const f of foes)if(f.officer)hole(f.x,f.y-20,120,.85);else{const b=brains.get(f);if(b&&(b.m==="wind"||b.m==="act"))hole(f.x,f.y-6,50,.85)}
 for(const o of hells)if(s.time>o.t)hole(o.x,o.y,Math.max(46,o.r*1.2),.7)
 for(const h of halves)hole(h.x,h.y,h.r+44,.85*Math.max(0,1-(s.time-h.t)))
 for(const o of woes)hole(o.x,o.y,o.k==="wheel"||o.k==="mountain"?120:74,.85)
 if(relic&&!relic.done)hole(relic.x,relic.y,58,.8);else if(relic)hole(relic.x,relic.y,Math.min(300,(s.time-relic.t)*420),Math.max(0,1-(s.time-relic.t)*.8))
 if(odd.f)hole(odd.f.x,odd.f.y-20,84*Math.max(.8,odd.size),.8);if(sieve.on)hole(sieve.x,sieve.y,54,.8)
 // The veil stays small and goes down in one paste; only the ruled lines are laid over it at full sharpness.
 c.imageSmoothingEnabled=true;c.globalAlpha=.96;c.drawImage(veil,0,0,380,580)
 // Even in the dark the outline of the place stays faintly there.
 layFloor(c,night.hell===10?.16:.34);c.globalAlpha=.96
 for(const [m,tint] of [[ruled!,ink],[margin!,"#2bb8a5"]] as const){const g=m.getContext("2d")!;g.globalCompositeOperation="copy";g.drawImage(veil,0,0);g.globalCompositeOperation="source-in";g.fillStyle=tint;g.fillRect(0,0,190,290)}
 c.globalAlpha=.19;for(let y=10;y<580;y+=26)c.drawImage(ruled!,0,y/2-.25,190,.5,0,y-.5,380,1)
 c.globalAlpha=.6;c.drawImage(margin!,20.75,0,.5,290,41.5,0,1,580)
 c.globalAlpha=.96;const run=(at:number,end:number)=>gates.half>0&&at>0?[[24,at-gates.half],[at+gates.half,end]].filter(([a,b])=>b>a):[[24,end]]
 for(const [y,g] of [[24,gates.top],[556,gates.bottom]])for(const [a,b] of run(g,356))c.drawImage(ruled!,a/2,y/2-.3,(b-a)/2,.6,a,y-.65,b-a,1.3)
 for(const [x,g] of [[24,gates.left],[356,gates.right]])for(const [a,b] of run(g,556))c.drawImage(ruled!,x/2-.3,a/2,.6,(b-a)/2,x-.65,a,1.3,b-a)
 c.globalAlpha=1
 paintGaps(c,p)
 for(const f of foes){if(f.officer||f.hp<=0)continue
  const b=brains.get(f),kind=kindOf(f),hot=b?.m==="wind",q=faces[kind];if(!q||maskOf(f)>=0||b&&b.fade<.5||b?.m==="act"||kind==="egg"&&!hot)continue
  const g=growth(f),k=tall[kind]*g,x=f.x+f.facing*q[hot?2:0]*k,y=f.y+22*g-q[hot?3:1]*k;c.fillStyle=hot?pink:cyan
  // A faceless one has no eyes: a red crack opens down the egg.
  if(kind==="egg"){c.strokeStyle=pink;c.lineWidth=1.3*g;c.beginPath();c.moveTo(x-1,y-5*g);c.lineTo(x+1.4*g,y-1.4*g);c.lineTo(x-1*g,y+1.4*g);c.lineTo(x+1*g,y+5*g);c.stroke();continue}
  for(const e of kind==="fox"?[0]:[-2,2.2]){c.beginPath();c.ellipse(x+e*g,y,(hot?1.9:1.3)*g,(hot?1.3:.9)*g,0,0,7);c.fill()}}
 paintName(c)
}
export function turnOver(c:Pen,box?:{x:number,y:number}){if(!night.dark)return;c.save();c.globalAlpha=1;c.globalCompositeOperation="difference";c.fillStyle="#fff";if(box){const m=c.getTransform(),x=Math.round(m.a*box.x+m.c*box.y+m.e),y=Math.round(m.b*box.x+m.d*box.y+m.f);c.setTransform(1,0,0,1,0,0);c.fillRect(x-300,y-300,600,600)}else{c.setTransform(1,0,0,1,0,0);c.fillRect(0,0,c.canvas.width,c.canvas.height)}c.restore()}
export function dusk(){Object.assign(night,{on:true,light:.75,dark:!night.west});inks();underlay.black=night.dark;souls=[];shades=[];hells=[];traced=-1;document.body.classList.toggle("night",night.dark);document.body.classList.toggle("west",night.west);if(framed!==night.hell)warmGate();warmFloor();void warmBeats();return warmNight()}
export function dawn(){document.body.classList.remove("night","west");if(!night.on)return;night.on=night.dark=false;underlay.black=false;souls=[];shades=[];document.body.classList.remove("night")}

// Every hell changes one rule of the page. A dash passes through anything, so the answer is always to move.
type Trap={k:"rake"|"staff"|"blade"|"boil"|"pool"|"saw"|"nail"|"leaf"|"ink"|"slam",x:number,y:number,a:number,r:number,t:number,warn:number,live:number,hit:number}
// Which of the engine's ten rules this page plays by.
const rule=()=>night.west?0:night.hell
let hells:Trap[]=[],nextTrap=0,slide={x:0,y:0},was={x:0,y:0,dash:false}
export const rules=["","땅에서 칼날이 솟는다","솥이 끓어 넘친다","얼음 위라 미끄러진다","칼잎이 떨어진다","거울 속 내가 반대편을 벤다","귀신이 독을 남긴다","톱이 종이를 가로지른다","발밑에 못이 박힌다","바람이 등을 민다","빛이 빨리 사그라든다"]
export function freshHell(){hells=[];notes=[];if(night.west){freshFriends();west!.trials.fresh(night.tale.n,night.step,night.king);west!.shots.fresh();lastSafe=-9}freshName();freshWoes();nextTrap=s.time+1.6;slide={x:0,y:0};souls=[];shades=[]}
const inside=(p:Fighter)=>{p.x=Math.max(52,Math.min(328,p.x));p.y=Math.max(68,Math.min(512,p.y))}
// In the third volume a dash only covers him for its first third, and only one dash in every beat: hammering at the page is no shelter.
let lastSafe=-9,safeShot=-1,safeTill=-9
const safe=(p:Fighter)=>{if(p.dashTime<=0)return false;if(!night.west)return true;if(p.shot!==safeShot){safeShot=p.shot;if(s.time-lastSafe>.62){lastSafe=s.time;safeTill=s.time+.3}}return s.time<safeTill}
function hurt(p:Fighter,part:number){if(safe(p)||s.time-(p as Fighter&{seared?:number}).seared!<.55)return;(p as Fighter&{seared?:number}).seared=s.time;p.hp-=Math.ceil(p.maxHp*part*[1.5,1.9,2.4,3][hand().tier]*(night.west?1.7:1));p.hitFlash=.16;s.shake=Math.max(s.shake,4);AudioFX.crush(.4);rumble(hurtPattern,.8)}
// The heavy things of hell: a man in fair health is left with a tenth of his strength, a wounded one is finished.
let crushed=-9
export const crushedAt=()=>crushed
function crush(p:Fighter,x:number,y:number){
 const seen=p as Fighter&{seared?:number};if(safe(p)||p.hp<=0||s.time-seen.seared!<.55)return
 crushed=s.time;const spared=p.hp>p.maxHp*.45;p.hp=spared?Math.max(1,Math.ceil(p.maxHp*.1)):0
 // Thrown clear, and untouchable for a moment and a half, so one mistake is never counted twice.
 seen.seared=s.time+1;const a=Math.atan2(p.y-y,p.x-x);p.vx=Math.cos(a)*250;p.vy=Math.sin(a)*250;p.power=0;p.dragRate=2.4
 p.hitFlash=.34;s.hitstop=Math.max(s.hitstop,.14);s.shake=Math.max(s.shake,15);AudioFX.crush(1);rumble([70,30,90],1)
 if(spared)s.texts.push({x:p.x,y:p.y-36,text:"겨우 버텼다",color:pink,life:1.1})
}
// What the third volume's own trials need of the engine.
const kitOf=(p:Fighter,reach=0,blade?:Stats)=>({hurt,crush,mark,king:night.king,puff:(c:Pen,row:string,i:number,x:number,y:number,z:number)=>{frame(c,row,i,x,y,z)},
 pool:(burning:boolean,x:number,y:number,r:number)=>{hells.push({k:burning?"boil":"pool",x,y,a:0,r,t:s.time,warn:.25,live:burning?1.2:2.4,hit:0})},
 // A penalty he has earned: dashing does not save him from it.
 sting:(q:Fighter,part:number)=>{const d=q.dashTime;q.dashTime=0;hurt(q,part);q.dashTime=d},
 cut:(x:number,y:number,r:number)=>p.dashTime>0&&p.power>0&&!!blade&&(Math.hypot(p.x-x,p.y-y)<r+14+reach*.3||bladeContact(p,{x,y,beforeX:x,beforeY:y,r,hp:1,shot:0} as Fighter,blade)),
 figure:(c:Pen,art:string,i:number,x:number,y:number,face:number)=>{const cell=poses[art]?.[i];if(!cell)return;const z=62/cell.y;c.save();c.translate(x,y);c.scale(face,1);c.drawImage(cell.im,-cell.x*z,-cell.y*z,cell.x*2*z,cell.y*z);c.restore()}})
export const disarmed=()=>night.on&&night.west&&west!.trials.disarmed()
function hellStep(dt:number,p:Fighter,foes:Fighter[]){
 const h=rule(),t=s.time,rnd=Math.random
 if(!night.west&&t>nextTrap&&foes.length&&!woes.length){
  const pace=[0,2.5,2.4,9,1.5,9,9,3.4,2.3,9,9][h];nextTrap=t+pace*(.8+.4*rnd())
  if(h===1)for(let i=0;i<2;i++)hells.push({k:"blade",x:i?80+220*rnd():p.x,y:i?120+340*rnd():p.y,a:rnd()*3.1,r:120,t:t+i*.2,warn:.85,live:.4,hit:0})
  if(h===2)for(let i=0;i<3;i++)hells.push({k:"boil",x:i?70+240*rnd():p.x,y:i?110+370*rnd():p.y,a:0,r:36,t:t+i*.18,warn:1,live:.5,hit:0})
  if(h===4)for(let i=0;i<4;i++)hells.push({k:"leaf",x:i?60+260*rnd():p.x+20*(rnd()-.5),y:i?90+400*rnd():p.y,a:rnd()*6,r:19,t:t+i*.13,warn:.8,live:.25,hit:0})
  if(h===7)hells.push({k:"saw",x:rnd()<.5?40:340,y:Math.max(90,Math.min(490,p.y+80*(rnd()-.5))),a:0,r:21,t,warn:.9,live:1.25,hit:0})
  if(h===8)for(let i=0;i<3;i++)hells.push({k:"nail",x:p.x+46*Math.cos(i*2.09+t)*Number(i>0),y:p.y+46*Math.sin(i*2.09+t)*Number(i>0),a:0,r:22,t:t+i*.16,warn:.75,live:.7,hit:0})
 }
 for(const o of hells){const q=t-o.t-o.warn;if(o.k==="slam"||q<0||q>o.live)continue
  const x=o.k==="saw"?o.x+(o.x<190?1:-1)*300*q/o.live:o.x,dx=p.x-x,dy=p.y-o.y
  if(o.k==="blade"?Math.abs(dx*Math.sin(o.a)-dy*Math.cos(o.a))<15&&Math.abs(dx*Math.cos(o.a)+dy*Math.sin(o.a))<o.r:Math.hypot(dx,dy)<o.r+5)hurt(p,o.k==="pool"?.03:o.k==="leaf"?.045:.07)}
 hells=hells.filter(o=>t-o.t<o.warn+o.live+.25)
 const vx=(p.x-was.x)/Math.max(dt,.001),vy=(p.y-was.y)/Math.max(dt,.001)
 if(h===3){if(was.dash&&p.dashTime<=0){const v=Math.hypot(vx,vy)||1;slide={x:vx/v*190,y:vy/v*190}}if(p.dashTime<=0){p.x+=slide.x*dt;p.y+=slide.y*dt;const d=Math.exp(-2.1*dt);slide.x*=d;slide.y*=d;inside(p)}}
 if(h===9&&p.dashTime<=0){const a=Math.floor(t/4)*2.4;p.x+=Math.cos(a)*34*dt;p.y+=Math.sin(a)*34*dt;inside(p)}
 if(h===5)for(const d of shades){const u=t-lag;if(u<d.born||u>d.path[d.path.length-1].t)continue;const at=along(d,u);if(Math.hypot(380-at.x-p.x,580-at.y-p.y)<27)hurt(p,.06)}
 was={x:p.x,y:p.y,dash:p.dashTime>0}
}
// One thing drawn by hand: a light wash, hatching across it, a line around it.
function nib(c:Pen,p:Path2D,tone=pale,lean=.7,w=1.5){
 c.save();const a=c.globalAlpha;c.fillStyle=sheetTone;c.fill(p);c.globalAlpha=a*.28;c.fillStyle=tone;c.fill(p);c.globalAlpha=a
 c.save();c.clip(p);c.strokeStyle=tone;c.lineWidth=.8;c.rotate(lean);c.beginPath();for(let y=-60;y<60;y+=3.6){c.moveTo(-60,y);c.lineTo(60,y+1)}c.stroke();c.restore()
 c.strokeStyle=tone;c.lineWidth=w;c.lineJoin="round";c.stroke(p);c.restore()
}
// Every trap is a drawing of four beats: it gathers, breaks out, stands, and falls apart.
function paintHell(c:Pen){
 const t=s.time
 c.save();c.lineCap="round"
 for(const o of hells){const u=t-o.t;if(u<0)continue;const q=u-o.warn,warn=q<0,k=Math.min(1,u/o.warn),z=Math.max(0,q/o.live)
  c.save();c.translate(o.x,o.y)
  if(warn&&o.k!=="slam"){
   // A red pencil marks the spot first, stroke by stroke.
   c.save();c.strokeStyle=pink;c.globalAlpha=.3+.55*k;c.lineWidth=1.8
   if(o.k==="blade"||o.k==="saw"){const w=o.k==="saw"?300:o.r;if(o.k==="blade")c.rotate(o.a);const from=o.k==="saw"?0:-w*k,to=o.k==="saw"?(o.x<190?1:-1)*w*k:w*k;for(const e of [-1.6,1.4]){c.beginPath();c.moveTo(from,e);c.quadraticCurveTo((from+to)/2,e*3.2,to,-e);c.stroke()}}
   else for(let i=0;i<2;i++){c.beginPath();for(let j=0;j<=26*k;j++){const a=-1.5+j/26*6.6,r=o.r*(1+.05*Math.sin(j*1.9+i*2)+i*.05);c[j?"lineTo":"moveTo"](Math.cos(a)*r,Math.sin(a)*r*.72)}c.stroke()}
   c.restore()
  }
  if(o.k==="blade"){c.rotate(o.a);if(!warn){const f=z<.18?0:z<.4?1:z<.8?2:3;if(night.west)frame(c,"cut",f,0,0,o.r*2.3);else for(let i=-1;i<=1;i++)frame(c,"blade",f,i*o.r*.66,-18,o.r*.78)}}
  else if(o.k==="saw"){if(!warn){const side=o.x<190?1:-1;c.translate(side*300*Math.min(1,z),0);c.scale(side,1);frame(c,"saw",[0,1,2,1][Math.floor(t*16)%4],0,3*Math.sin(t*40),74)}}
  else if(o.k==="rake"||o.k==="staff"){if(!warn)frame(c,o.k,z<.14?0:z<.34?1:z<.8?2:3,0,o.k==="staff"?-26:-10,o.k==="staff"?96:92)}
  else if(o.k==="pool"){c.globalAlpha=warn?k:Math.min(1,(1-z)*4+.01);frame(c,"pool",warn?0:1+Math.floor(t*5+o.x)%3,0,-6,o.r*2.7)}
  else if(o.k==="boil"){c.globalAlpha=warn?.35+.65*k:Math.max(0,1-z*z*.8);frame(c,"boil",warn?k<.6?0:1:z<.6?2:3,0,-14,o.r*(warn?2.3:2.9))}
  else if(o.k==="nail"){if(!warn)frame(c,"nail",z<.14?0:z<.34?1:z<.8?2:3,0,-18,68)}
  else if(o.k==="ink"){if(night.west&&!warn&&z<.75)mark(c,0,0,o.r,1);c.globalAlpha=warn?.5*k:Math.max(0,1-z*z);frame(c,"ink",warn?0:z<.25?1:z<.6?2:3,0,-4,o.r*3)}
  else if(o.k==="slam"){c.globalAlpha=1-z;frame(c,"dust",Math.min(3,Math.floor(z*4)),0,-4,o.r*2.5)}
  else if(warn){c.translate(0,-150*(1-k*k));c.rotate(o.a+u*4);frame(c,"leaf",Math.floor(u*8)%2,0,0,38)}
  else{c.globalAlpha=1-z*z;frame(c,"leaf",z<.4?2:3,0,-6,50)}
  c.restore()}
 if(rule()===5)for(const d of shades){const u=t-lag,end=d.path[d.path.length-1].t,a=d.path[0],b=d.path[d.path.length-1];c.globalAlpha=.5;c.strokeStyle=ice;c.lineWidth=2;c.setLineDash([5,7]);c.beginPath();c.moveTo(380-a.x,580-a.y);c.lineTo(380-b.x,580-b.y);c.stroke();c.setLineDash([]);if(u>=d.born&&u<=end+.2){const at=along(d,Math.min(u,end));c.globalAlpha=.75;c.drawImage(mirrorBody(d),380-at.x-96,580-at.y-96,192,192)}}
 if(rule()===9){const a=Math.floor(t/4)*2.4;for(let i=0;i<7;i++){const q=(t*.42+i*.137)%1,x=190+Math.cos(a)*(q-.5)*440-Math.sin(a)*((i*97)%340-170),y=290+Math.sin(a)*(q-.5)*440+Math.cos(a)*((i*97)%340-170);c.save();c.globalAlpha=.6*Math.sin(q*3.14);c.translate(x,y);c.rotate(a);frame(c,"wind",Math.floor(t*7+i)%4,0,0,96);c.restore()}}
 c.restore();if(night.west&&s.player){const kit=kitOf(s.player);west!.trials.paint(c,s.player,kit,false);west!.shots.paint(c,kit)}else paintWoes(c);paintCall(c);pals(c)
}
const glass=new WeakMap<Shade,HTMLCanvasElement>()
const mirrorBody=(d:Shade)=>{let v=glass.get(d);if(!v)glass.set(d,v=body(ice));return v}
// The ones walking with him: the soul of this tale, and later the child and the crow.
const trail:{x:number,y:number}[]=[]
function pals(c:Pen){
 const p=s.player;if(!p)return
 if(night.west){paintFriends(c,p);return}
 const last=trail[0];if(!last||Math.hypot(last.x-p.x,last.y-p.y)>3){trail.unshift({x:p.x,y:p.y});if(trail.length>26)trail.pop()}
 const back=(i:number)=>trail[Math.min(trail.length-1,i)]??p,t=s.time,soul=back(9)
 fire(c,soul.x-20*p.facing,soul.y-20+3*Math.sin(t*3),4.6,t,moodTone())
 const pal=(kind:Kind,x:number,y:number,frame:number,k=1)=>{const cell=poses[kind]?.[frame%4];if(!cell)return;const z=tall[kind]*k/cell.y;c.save();c.translate(x,y);c.scale(p.facing,1);c.drawImage(cell.im,-cell.x*z,-cell.y*z,cell.x*2*z,cell.y*z);c.restore()}
 if(night.tale.n>=4){const q=back(20),moving=Math.hypot(q.x-p.x,q.y-p.y)>24;pal("child",q.x-26*p.facing,q.y+22,moving?Math.floor(t*7):0)}
 if(night.tale.n>=3)pal("crow",back(5).x-30*p.facing,back(5).y-34+4*Math.sin(t*2.4),Math.floor(t*9))
}
export {said}

// Drawn beats, one row per thing.
const beats=["boil","blade","saw","nail","leaf","pool","fire","ink","wind","dust","mask","hair","roll","cut"]
// The yellow book has a sheet of its own; only his own slash and the whipping hair are shared.
const dayBeats=["boil","nail","rake","staff","leaf","pool","fire","ink","wind","dust"]
// How far each row is lifted so that its foot stands on the spot, and how much it is grown.
const dayLift:Record<string,[number,number]>={boil:[.23,1],nail:[.18,1.45],staff:[.14,1.4],leaf:[.18,1.35],pool:[.27,1],dust:[.38,1]}
let fx:HTMLCanvasElement|undefined,iron:HTMLCanvasElement|undefined
const inked=async(src:string)=>{const im=new Image();im.src=src;await im.decode().catch(()=>{});if(!im.naturalWidth)return;const c=document.createElement("canvas");c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext("2d")!;g.drawImage(im,0,0);g.globalCompositeOperation="difference";g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation="destination-in";g.drawImage(im,0,0);return still(c)}
// For the yellow book the white drawings are turned to ink but red stays red, and the pale fires become real ones.
async function daylit(src:string){
 const im=new Image();im.src=src;await im.decode().catch(()=>{});if(!im.naturalWidth)return
 const c=document.createElement("canvas");c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext("2d")!;g.drawImage(im,0,0)
 const w=c.width,q=w/4,row=beats.indexOf("fire"),d=g.getImageData(0,0,w,c.height),v=d.data
 for(let i=0;i<v.length;i+=4){if(!v[i+3])continue
  const a=Math.max(v[i],v[i+1],v[i+2]),b=Math.min(v[i],v[i+1],v[i+2]),y=Math.floor(i/4/w/q)
  if(y===row){const l=(a+b)/510;v[i]=170+70*l;v[i+1]=38+118*l;v[i+2]=22+34*l;continue}
  const e=255-a-b;v[i]=Math.max(0,Math.min(255,v[i]+e+22));v[i+1]=Math.max(0,Math.min(255,v[i+1]+e+16));v[i+2]=Math.max(0,Math.min(255,v[i+2]+e+8))
 }
 g.putImageData(d,0,0);return still(c)
}
let lit=""
export async function warmBeats(){
 const want=night.west?"day":"dark";if(fx&&lit===want)return
 if(night.west)west!.trials.warm()
 const [a,b]=night.west?[await daylit("night-fx.webp"),undefined]:await Promise.all(["night-fx.webp","night-karma.webp"].map(inked))
 if(want===(night.west?"day":"dark")){fx=a;iron=b;lit=want;torn.clear()}
}
function frame(c:Pen,row:string,i:number,x:number,y:number,size:number){
 if(night.west){const n=dayBeats.indexOf(row);if(n>=0){const westFx=west!.trials.effects();if(!westFx)return true;const q=westFx.naturalWidth/4,[up,big]=dayLift[row]??[0,1];size*=big;y-=up*size;c.imageSmoothingQuality="high";c.drawImage(westFx,i*q,n*q,q,q,x-size/2,y-size/2,size,size);return true}}
 if(!fx)return false;const q=fx.width/4;c.imageSmoothingQuality="high";c.drawImage(fx,i*q,beats.indexOf(row)*q,q,q,x-size/2,y-size/2,size,size);return true
}
// What the white tiger of Jangsan calls out, in a voice that is not its own.
const lures=["이리 와 봐","거기 누구요","나 좀 도와주오"]
const rankOf=(f:Fighter)=>!f.officer&&(night.west?west!.isNamed(f.unit?.name??""):ranked.includes(f.unit?.name??""))
const hookLength=(u:number)=>u<.26?205*(u/.26):u<.42?205:205*Math.max(0,1-(u-.42)/.36)
// How each kind of ghost fights. Nobody just walks up: every one has its own way of coming at him.
type Brain={m:"stalk"|"wind"|"act"|"rest",t:number,a:number,x:number,y:number,tx:number,ty:number,spin:number,fade:number,hit:boolean,side:number,shot?:string}
const brains=new WeakMap<Fighter,Brain>()
const near=(a:number)=>Math.atan2(Math.sin(a),Math.cos(a))
const clampX=(x:number)=>Math.max(46,Math.min(334,x)),clampY=(y:number)=>Math.max(66,Math.min(514,y))
export function nightMove(f:Fighter,p:Fighter,dt:number,foes:Fighter[],i:number){
 if(f===odd.f)return
 if(pinned(f)){f.power=0;f.dashTime=0;f.swing=0;f.vx*=Math.exp(-dt*8);f.vy*=Math.exp(-dt*8);return}
 dt*=nightPace()
 const kind=wayOf(f),rnd=Math.random;let b=brains.get(f);if(!b)brains.set(f,b={m:"stalk",t:.25+i*.22+rnd()*.5+(f.mob?1:0),a:0,x:f.x,y:f.y,tx:0,ty:0,spin:0,fade:1,hit:false,side:rnd()<.5?1:-1})
 const dx=p.x-f.x,dy=p.y-f.y,d=Math.hypot(dx,dy)||1,big=giants.has(f),angry=big&&maskOf(f)<0,k=(f.mob?.35:big?1.45:1)*(.8+night.hell*.045)
 b.t-=dt;f.aiCd=b.m==="wind"?.1:1;f.power=0;f.dashTime=0;f.swing=b.m==="act"?1:0
 // A clean hit breaks what it was preparing.
 if(f.hitFlash>0||f.clashCd>0){if(b.m==="wind"&&!big){b.m="stalk";b.t=.5+.6*rnd()}if(b.m!=="act"){b.fade=1;return}}
 if(b.m==="stalk"){
  b.fade=Math.min(1,b.fade+dt*5);f.facing=dx<0?-1:1
  const t=s.time+i*1.7;let vx=0,vy=0
  // Pull toward the herd, and the captain the small ones trail behind.
  let hx=0,hy=0,hn=0,lead:Fighter|undefined,lr=1e9
  for(const m of foes){if(m===f||m.hp<=0)continue;const x=m.x-f.x,y=m.y-f.y,r=x*x+y*y;if(kind==="egg"&&r<16900&&wayOf(m)==="egg"){hx+=x;hy+=y;hn++}if(f.mob&&r<lr&&rankOf(m)){lr=r;lead=m}}
  if(lead&&lr<48400&&d>90){const x=lead.x-lead.facing*(30+i%3*16)-f.x,y=lead.y+((i%5)-2)*17-f.y,r=Math.hypot(x,y)||1,v=Math.min(108,r*2.4);vx=x/r*v;vy=y/r*v;f.facing=lead.facing}
  else if(kind==="egg"){const v=40+58*Math.max(0,Math.sin(t*3.1));vx=dx/d*v;vy=dy/d*v;if(hn){const r=Math.hypot(hx,hy)||1;vx+=hx/r*30;vy+=hy/r*30}}
  else if(kind==="maiden"){
   // Waits where the lamp does not reach, always behind his back.
   const dark=120+175*night.light,a=Math.atan2(-(p.aimY||0),-(p.aimX||1))+.5*b.side,gx=clampX(p.x+Math.cos(a)*Math.min(190,dark)),gy=clampY(p.y+Math.sin(a)*Math.min(190,dark)),x=gx-f.x,y=gy-f.y,r=Math.hypot(x,y)||1,v=Math.min(92,r*2);vx=x/r*v;vy=y/r*v}
  else if(kind==="goblin"){const v=d>96?66*Math.abs(Math.sin(t*3)):-20;vx=dx/d*v;vy=dy/d*v}
  else if(kind==="ox"){const w=(d-148)*.9,q=26*b.side;vx=(dx*w-dy*q)/d;vy=(dy*w+dx*q)/d}
  else if(kind==="horse"){const w=(d-165)*1.1,q=84*b.side;vx=(dx*w-dy*q)/d;vy=(dy*w+dx*q)/d}
  else if(kind==="yaksha"){
   // Runs to where he is about to be and stands in the way.
   const gx=clampX(p.x+(p.aimX||0)*86+p.vx*.3),gy=clampY(p.y+(p.aimY||0)*86+p.vy*.3),x=gx-f.x,y=gy-f.y,r=Math.hypot(x,y)||1,v=Math.min(126,r*2.6);vx=x/r*v;vy=y/r*v}
  else if(kind==="dueok"){const v=d>120?58:16;vx=dx/d*v;vy=dy/d*v}
  else if(kind==="bulga"){const v=d>92?70:0;vx=dx/d*v;vy=dy/d*v}
  else if(kind==="imugi"){const w=(d-190)*1.1,q=96*Math.sin(t*1.3)*b.side;vx=(dx*w-dy*q)/d;vy=(dy*w+dx*q)/d}
  else if(kind==="jangsan"){
   // Creeps round at the edge of the light, half unseen.
   const w=(d-158)*1.2,q=74*b.side;vx=(dx*w-dy*q)/d;vy=(dy*w+dx*q)/d;if(!night.west)b.fade=Math.min(b.fade,d>120?.42:1)}
  else if(kind==="judge"){
   // Walks his rounds along the edge of the page.
   const q=(s.time*.16*b.side+i*.37)%1,k4=(q<0?q+1:q)*4,e=k4%1,gx=k4<1?70+240*e:k4<2?310:k4<3?310-240*e:70,gy=k4<1?170:k4<2?170+290*e:k4<3?460:460-290*e,x=gx-f.x,y=gy-f.y,r=Math.hypot(x,y)||1,v=Math.min(104,r*2);vx=x/r*v;vy=y/r*v;f.facing=dx<0?-1:1}
  else{const w=(d-118)*1.3,q=112*b.side;vx=(dx*w-dy*q)/d;vy=(dy*w+dx*q)/d;f.facing=vx<0?-1:1}
  let busy=0
  for(const m of foes){if(m===f||m.hp<=0)continue;const x=f.x-m.x,y=f.y-m.y,r=Math.hypot(x,y),gap=rankOf(m)?44:f.mob?27:34;if(r>0&&r<gap){vx+=x/r*(gap-r)*2.4;vy+=y/r*(gap-r)*2.4}if(m.mob===f.mob){const q=brains.get(m)?.m;if(q==="wind"||q==="act")busy++}}
  f.vx=vx;f.vy=vy
  if(b.t<=0&&night.west&&d>84&&busy<7&&rnd()<(f.mob?.42:rankOf(f)?.62:.58)){const k=west!.shots.styleOf(west!.figureOf(f,night.tale.n));if(k){b.shot=k;b.m="wind";b.t=f.mob?.7:.55;b.a=Math.atan2(dy,dx);b.side*=-1;return}}
  if(b.t<=0){if(d<(kind==="goblin"?190:kind==="egg"?240:kind==="maiden"||kind==="horse"||kind==="judge"||kind==="imugi"?300:kind==="bulga"?112:kind==="dueok"?170:kind==="yaksha"?130:210)&&(busy<(f.mob?4+Math.floor(night.hell/4):3+Math.floor(night.hell/3))+(night.west?2:0)||rankOf(f)&&busy<7)){b.m="wind";b.t={egg:.55,maiden:.34,goblin:.5,fox:.85,ox:.8,horse:.75,yaksha:.5,judge:.85,dueok:.85,bulga:1.05,imugi:.95,jangsan:.6}[kind]??.5;if(angry)b.t*=.7;b.x=f.x;b.y=f.y;b.a=Math.atan2(dy,dx);b.side*=-1;if(kind==="jangsan"&&!night.west){b.fade=1;const q=lures[Math.floor(rnd()*lures.length)];s.texts.push({x:clampX(p.x-dx*.4),y:clampY(p.y-dy*.4)-30,text:q,color:"#8a8a92",life:1})}}else b.t=.3}
  return
 }
 if(b.m==="wind"){
  f.facing=dx<0?-1:1
  if(b.shot){f.vx=f.vy=0;if(b.t>0)return;west!.shots.fire(b.shot as never,f,p,f.mob?0:big||rankOf(f)?2:1);if(!f.mob)AudioFX.dash?.();b.shot=undefined;b.m="rest";b.t=(f.mob?1.5:.75)*(.7+.6*rnd());return}
  if(kind==="fox"){const w=(d-104)*3,q=230*b.side;f.vx=(dx*w-dy*q)/d;f.vy=(dy*w+dx*q)/d}else f.vx=f.vy=0
  if(kind==="maiden")b.fade=Math.max(0,b.t/.34)
  if(b.t>0)return
  b.m="act";b.hit=false;b.spin=0;b.a=Math.atan2(dy,dx);b.x=f.x;b.y=f.y
  if(kind==="egg"){b.t=big?1.5:.95;AudioFX.dash?.()}
  else if(kind==="maiden"){const v=Math.atan2(p.aimY||0,p.aimX||-dx)+Math.PI;f.x=clampX(p.x+Math.cos(v)*56);f.y=clampY(p.y+Math.sin(v)*56);if(Math.hypot(f.x-p.x,f.y-p.y)<34)f.x=clampX(p.x+(p.x>190?-58:58));b.a=Math.atan2(p.y-f.y,p.x-f.x);b.t=.66;b.fade=1}
  else if(kind==="goblin"){b.t=.62;b.tx=clampX(p.x+p.vx*.12);b.ty=clampY(p.y+p.vy*.12);hells.push({k:"slam",x:b.tx,y:b.ty+14,a:0,r:big?74:54,t:s.time+.6,warn:0,live:.45,hit:0})}
  else if(kind==="ox")b.t=.78
  else if(kind==="horse"){b.t=.55;AudioFX.dash?.()}
  else if(kind==="yaksha")b.t=1.7
  else if(kind==="dueok"){b.t=.78;b.tx=0}
  else if(kind==="bulga"){b.t=.55;b.tx=0}
  else if(kind==="imugi"){b.t=.62;b.tx=0;AudioFX.dash?.()}
  else if(kind==="jangsan"){b.t=.46;b.tx=clampX(p.x+p.vx*.1);b.ty=clampY(p.y+p.vy*.1);AudioFX.dash?.()}
  else if(kind==="judge"){b.t=.5;AudioFX.slice();for(let j=1;j<=6;j++)hells.push({k:"ink",x:clampX(f.x+Math.cos(b.a)*j*42),y:clampY(f.y+Math.sin(b.a)*j*42),a:0,r:23,t:s.time+j*.06,warn:.42,live:.7,hit:0})}
  else b.t=.36
 }
 if(b.m==="act"){
  if(kind==="egg"){
   // Folds into a ball and rolls; the edge of the page sends it back.
   const v=330*(big?.9:1);if(f.x<42&&Math.cos(b.a)<0||f.x>338&&Math.cos(b.a)>0){b.a=Math.PI-b.a;s.shake=Math.max(s.shake,2)}if(f.y<62&&Math.sin(b.a)<0||f.y>518&&Math.sin(b.a)>0){b.a=-b.a;s.shake=Math.max(s.shake,2)}
   f.vx=Math.cos(b.a)*v;f.vy=Math.sin(b.a)*v;b.spin+=dt*(f.vx<0?-1:1)*17*f.facing;f.facing=f.vx<0?-1:1
   if(!b.hit&&d<f.r+p.r+4){b.hit=true;hurt(p,.05*k);b.a+=Math.PI*.8}
  }else if(kind==="maiden"){
   f.vx=f.vy=0;f.facing=Math.cos(b.a)<0?-1:1
   if(b.t<.3&&!b.hit){b.hit=true;AudioFX.slice();if(d<92&&Math.abs(near(Math.atan2(dy,dx)-b.a))<.95)hurt(p,.055*k)}
  }else if(kind==="goblin"){
   const u=Math.min(1,1-b.t/.62);f.vx=f.vy=0;f.x=b.x+(b.tx-b.x)*u;f.y=b.y+(b.ty-b.y)*u;f.facing=b.tx<b.x?-1:1
   if(b.t<=0){s.shake=Math.max(s.shake,big?9:6);AudioFX.crush(.8);rumble([24,18,16],.45);if(d<(big?74:54))hurt(p,.075*k)}
  }else if(kind==="ox"){
   // The hook flies out, bites, and drags him back unless he dashes.
   f.vx=f.vy=0;f.facing=Math.cos(b.a)<0?-1:1;const u=.78-b.t,l=hookLength(u),x=f.x+Math.cos(b.a)*l,y=f.y-14+Math.sin(b.a)*l
   if(!b.hit&&u<.46&&p.dashTime<=0&&Math.hypot(p.x-x,p.y-y)<21){b.hit=true;hurt(p,.04*k);p.vx=(f.x-p.x)*3.1;p.vy=(f.y-p.y)*3.1;p.power=0;p.dragRate=1;s.texts.push({x:p.x,y:p.y-34,text:"갈고리!",color:pink,life:.7})}
  }else if(kind==="horse"){
   f.vx=Math.cos(b.a)*600;f.vy=Math.sin(b.a)*600;f.facing=f.vx<0?-1:1;if(!b.hit&&d<f.r+p.r+9){b.hit=true;hurt(p,.065*k);if(p.dashTime<=0){p.vx=f.vx*.5;p.vy=f.vy*.5}}
   if(f.x<44||f.x>336||f.y<64||f.y>516){f.x=clampX(f.x);f.y=clampY(f.y);s.shake=Math.max(s.shake,6);AudioFX.crush(.6);b.t=0;b.spin=1}
  }else if(kind==="yaksha"){
   const v=158;f.vx+=(dx/d*v-f.vx)*Math.min(1,dt*3.4);f.vy+=(dy/d*v-f.vy)*Math.min(1,dt*3.4);if(d<44)hurt(p,.045*k)
  }else if(kind==="dueok"){
   // Two fists, three times, each one a step further out.
   f.vx=f.vy=0;f.facing=Math.cos(b.a)<0?-1:1;const u=.78-b.t
   if(b.tx<3&&u>=b.tx*.24){const n=b.tx++,x=clampX(f.x+Math.cos(b.a)*(46+n*54)),y=clampY(f.y+8+Math.sin(b.a)*(46+n*54)),r=42+n*5
    hells.push({k:"slam",x,y,a:0,r:r+8,t:s.time,warn:0,live:.45,hit:0});s.shake=Math.max(s.shake,8);AudioFX.crush(1);rumble([26,18,16],.6);if(Math.hypot(p.x-x,p.y-y)<r)hurt(p,.075*k)}
  }else if(kind==="bulga"){
   // Comes down with its whole weight: the page around it jumps.
   f.vx=f.vy=0
   if(!b.tx){b.tx=1;s.shake=Math.max(s.shake,14);AudioFX.crush(1.2);rumble([50,30,30,20],1.2);for(let j=0;j<7;j++){const a=j*.9;hells.push({k:"slam",x:clampX(f.x+Math.cos(a)*66),y:clampY(f.y+12+Math.sin(a)*48),a:0,r:46,t:s.time+j*.02,warn:0,live:.5,hit:0})}
    if(d<112){hurt(p,.11*k);if(p.dashTime<=0){p.vx=dx/d*420;p.vy=dy/d*420;p.power=0}}}
  }else if(kind==="imugi"){
   // Goes through like a spear and leaves poison where its belly lay.
   f.vx=Math.cos(b.a)*560;f.vy=Math.sin(b.a)*560;f.facing=f.vx<0?-1:1;if(!b.hit&&d<f.r+p.r+8){b.hit=true;hurt(p,.07*k)}
   if(.62-b.t>=b.tx*.13){b.tx++;hells.push({k:"pool",x:clampX(f.x),y:clampY(f.y+10),a:0,r:25,t:s.time,warn:.45,live:2.4,hit:0})}
   if(f.x<42||f.x>338||f.y<62||f.y>518){f.x=clampX(f.x);f.y=clampY(f.y);b.t=0}
  }else if(kind==="jangsan"){
   const u=Math.min(1,1-b.t/.46);f.vx=f.vy=0;f.x=b.x+(b.tx-b.x)*u;f.y=b.y+(b.ty-b.y)*u;f.facing=b.tx<b.x?-1:1
   if(b.t<=0){AudioFX.slice();s.shake=Math.max(s.shake,6);claws.push({x:f.x+f.facing*20,y:f.y-6,v:f.facing,t:s.time});if(claws.length>6)claws.shift();if(d<58)hurt(p,.06*k)
    // The second leap follows the first at once.
    if(!b.spin){b.spin=1;b.t=.46;b.x=f.x;b.y=f.y;b.tx=clampX(p.x+p.vx*.16);b.ty=clampY(p.y+p.vy*.16);return}}
  }else if(kind==="judge"){f.vx=f.vy=0
  }else{
   f.vx=Math.cos(b.a)*560;f.vy=Math.sin(b.a)*560;f.facing=f.vx<0?-1:1;if(!b.hit&&d<f.r+p.r+5){b.hit=true;hurt(p,.05*k)}
  }
  if(b.t<=0){b.m="rest";b.t=(kind==="goblin"?.85:kind==="egg"?.6:kind==="yaksha"?1.5:kind==="horse"?(b.spin?1.7:.8):kind==="ox"?.9:kind==="bulga"?1.6:kind==="dueok"||kind==="imugi"?1.3:kind==="jangsan"?1.1:.5)*(angry?.5:1);b.spin=0}
  return
 }
 f.vx=f.vy=0;if(b.t<=0){b.m="stalk";b.t=(f.mob?2.2:1.15)*(.7+.7*rnd())*(angry?.6:1)*(night.west?.68:1)}
}
const claws:{x:number,y:number,v:number,t:number}[]=[]
// Hair that lashes out, and the two false foxes that run beside the real one.
export function paintTricks(c:Pen,foes:Fighter[]){
 paintClaws(c)
 for(const f of foes){const b=brains.get(f);if(!b||f.officer||f.hp<=0)continue;const kind=wayOf(f)
  if(b.shot){if(s.player)west!.shots.aim(c,b.shot as never,f,s.player,1-Math.max(0,b.t)/.7);continue}
  // Red pencil shows where it means to go, scratched twice like a note in a margin.
  if(b.m==="wind"&&(kind==="egg"||kind==="fox"||kind==="ox"||kind==="horse")){const p=s.player!,a=Math.atan2(p.y-f.y,p.x-f.x),k=1-Math.max(0,b.t)/(kind==="egg"?.55:kind==="ox"?.8:kind==="horse"?.75:.85),l=(kind==="egg"?150:kind==="ox"?190:kind==="horse"?260:120)*k;c.save();c.translate(f.x,f.y);c.rotate(a);c.strokeStyle=pink;c.globalAlpha=.7*k;c.lineCap="round";c.lineWidth=1.7;for(const e of [-1.5,1.6]){c.beginPath();c.moveTo(18,e);c.quadraticCurveTo(18+l*.5,e*4,18+l,-e);c.stroke()}c.beginPath();c.moveTo(18+l-9,-7);c.lineTo(19+l,0);c.lineTo(18+l-8,7);c.stroke();c.restore()}
  if(b.m==="wind"&&(kind==="dueok"||kind==="bulga"||kind==="imugi"||kind==="jangsan")){
   // The big ones are announced in full: where the blow will lie, hatched in red and filling up.
   const p=s.player!,a=Math.atan2(p.y-f.y,p.x-f.x),u=1-Math.max(0,b.t)/({dueok:.85,bulga:1.05,imugi:.95,jangsan:.6}[kind]);c.save();c.strokeStyle=pink;c.lineCap="round"
   if(kind==="imugi"){c.translate(f.x,f.y+6);c.rotate(a);c.lineWidth=2;c.globalAlpha=.75;for(const e of [-21,21]){c.beginPath();c.moveTo(24,e);c.lineTo(24+330*u,e*.96);c.stroke()}c.lineWidth=1.2;c.globalAlpha=.5;c.beginPath();for(let j=30;j<330*u;j+=13){c.moveTo(j,-19);c.lineTo(j+12,19)}c.stroke()}
   else for(const [x,y,r] of kind==="bulga"?[[f.x,f.y+10,112]]:kind==="jangsan"?[[p.x,p.y+8,46]]:[0,1,2].map(n=>[f.x+Math.cos(a)*(46+n*54),f.y+8+Math.sin(a)*(46+n*54),42+n*5])){
    c.save();c.translate(x,y);c.lineWidth=2;c.globalAlpha=.8;c.beginPath();c.ellipse(0,0,r,r*.8,0,0,7);c.stroke();c.beginPath();c.ellipse(0,0,r*u,r*.8*u,0,0,7);c.clip();c.lineWidth=1.3;c.globalAlpha=.5;c.beginPath();for(let j=-r*2;j<r*2;j+=9){c.moveTo(j,-r);c.lineTo(j+r*.8,r)}c.stroke();c.restore()}
   c.restore()}
  if(kind==="ox"&&b.m==="act"&&night.west){const l=hookLength(.78-b.t);if(l>14){c.save();c.translate(f.x,f.y-14);c.rotate(b.a);if(Math.cos(b.a)<0)c.scale(1,-1);for(const [w,tone] of [[4.4,ink],[2.4,"#d9b878"]] as const){c.strokeStyle=tone;c.lineWidth=w;c.beginPath();for(let j=8;j<=l-20;j+=6)c[j===8?"moveTo":"lineTo"](j,2.6*Math.sin(j*.16+s.time*24));c.stroke()}frame(c,"rake",1,l-22,0,58);c.restore()}}
  else if(kind==="ox"&&b.m==="act"&&iron){const l=hookLength(.78-b.t);if(l>14){c.save();c.translate(f.x,f.y-14);c.rotate(b.a);if(Math.cos(b.a)<0)c.scale(1,-1);for(let j=10;j<l-52;j+=22)c.drawImage(iron,912,728,96,44,j,-5,23,10.5);thing(c,11,l-26,0,66);c.restore()}}
  if(kind==="yaksha"&&b.m==="act"){for(let j=0;j<3;j++){const a=s.time*13+j*2.09;c.save();c.globalAlpha=.6;c.translate(f.x+Math.cos(a)*30,f.y+6+Math.sin(a)*13);frame(c,"wind",Math.floor(s.time*12+j)%4,0,0,62);c.restore()}}
  if(kind==="maiden"&&b.m==="act"){const u=1-b.t/.66,g=growth(f);c.save();c.translate(f.x,f.y-20*g);c.rotate(b.a);if(Math.cos(b.a)<0)c.scale(1,-1);frame(c,"hair",u<.52?0:u<.64?1:u<.84?2:3,50*g,0,118*g);c.restore()}
  if(kind==="fox"&&(!night.west||west!.doubles(kindOf(f)))&&(b.m==="wind"||b.m==="act"))for(const j of [1,2]){const p=s.player!,a=j*2.09,x=f.x-p.x,y=f.y-p.y,qx=p.x+x*Math.cos(a)-y*Math.sin(a),qy=p.y+x*Math.sin(a)+y*Math.cos(a),fade=b.m==="wind"?Math.min(1,(.85-b.t)*4):Math.max(0,b.t/.36)
   c.save();c.translate(qx,qy);c.scale(qx>p.x?-1:1,1);c.globalAlpha=.62*fade;const g=growth(f);c.scale(g,g);stand(c,night.west?kindOf(f):"fox",b.m==="act"?3:Math.floor(s.time*9)%2,s.time,j);c.restore()}
 }
}
function paintClaws(c:Pen){for(const q of claws){const t=(s.time-q.t)/.3;if(t<0||t>1)continue;c.save();c.translate(q.x,q.y);c.scale(q.v,1);c.globalAlpha=1-t*t;c.strokeStyle=ink;c.lineCap="round";for(let j=-1;j<=1;j++){c.lineWidth=(4.6-Math.abs(j))*(1-t*.6);c.beginPath();c.moveTo(-26+j*11,-30);c.quadraticCurveTo(12+j*11,-8,-4+j*11,32*Math.min(1,.4+t*3));c.stroke()}c.restore()}}
function maskStep(foes:Fighter[]){for(const f of foes)if(giants.has(f)&&f.hp>0&&f.hp<f.maxHp*.5&&maskOf(f)>=0){
 broken.push({x:f.x,y:f.y-44,t:s.time,m:maskOf(f),v:f.facing});masked.set(f,-1);const b=brains.get(f);if(b){b.m="rest";b.t=.9;b.fade=1}
 s.hitstop=Math.max(s.hitstop,.12);s.shake=9;AudioFX.crush(1);rumble([60,30,34,24,18],1.3);s.texts.push({x:f.x,y:f.y-62,text:"탈이 깨졌다!",color:pink,life:1.1})}}
let broken:{x:number,y:number,t:number,m:number,v:number}[]=[]
// Kings, and the one who eats names. Each calls out his own art.
const arts=["","명부 베기","가마솥 엎기","얼음 못자리","칼잎 소나기","거울 가르기","허물 벗기","산 가르기","못 박기","바람 자루","빛 거두기"]
let nextArt=0,artNo=0
export function kingStep(f:Fighter,p:Fighter){
 if(f.hp>f.maxHp*.34)f.rally=true // a king climbs back out until he is worn down
 const t=s.time,own=night.west?west!.artsOf(night.tale.n):undefined,h=own?own[0]:night.hell;if(t<nextArt||f.hp<=0||f.hitFlash>0)return
 const first=nextArt<t-20;nextArt=t+(f.hp<f.maxHp*.45?2.6:3.7)*(night.west?.62:1);if(first){nextArt=t+(night.west?.8:1.4);return}
 // Worn down to half, a master of this book throws as well as strikes.
 if(own&&(artNo%2||f.hp<f.maxHp*.5)){const k=west!.shots.styleOf(west!.figureOf(f,night.tale.n));if(k)west!.shots.fire(k,f,p,3)}
 const add=(k:Trap["k"],x:number,y:number,wait:number,r:number,warn=.8,live=.5,a=0)=>hells.push({k,x:clampX(x),y:clampY(y),a,r,t:t+wait,warn,live,hit:0})
 const a=Math.atan2(p.y-f.y,p.x-f.x),ring=(k:Trap["k"],n:number,r:number,size:number,step:number)=>{for(let i=0;i<n;i++)add(k,p.x+Math.cos(a+i*6.283/n)*r,p.y+Math.sin(a+i*6.283/n)*r,i*step,size)}
 artNo++;let name=own?own[1]:arts[h]
 if(night.muk){name=artNo%2?"이름 지우기":"먹물 걸음"
  if(artNo%2)for(let i=0;i<4+Math.floor(h/2);i++)add("ink",f.x+Math.cos(a+(i%2?1:-1)*.12*i)*(60+i*34),f.y+Math.sin(a+(i%2?1:-1)*.12*i)*(60+i*34),i*.1,27,.7,.8)
  else{add("ink",f.x,f.y,0,34,.05,.9);const v=Math.atan2(p.aimY||0,p.aimX||1)+Math.PI;f.x=clampX(p.x+Math.cos(v)*88);f.y=clampY(p.y+Math.sin(v)*88);f.vx=f.vy=0;add("ink",f.x,f.y,.02,40,.55,.7);f.aiCd=Math.max(f.aiCd,.75)}
 }else if(night.west){
  // Every one of these leaves a way out that has to be read: a gap in the ring, a hole in the curtain, the side the sweep has already passed.
  const hole=Math.floor(Math.random()*6)
  if(h===1)for(let i=-2;i<=2;i++)add("blade",p.x-Math.sin(a)*i*48,p.y+Math.cos(a)*i*48,(i&1?.75:0)+Math.abs(i)*.04,150,.75,.32,a)
  else if(h===12){const side=p.x>190?-1:1;for(let i=0;i<6;i++)for(let j=-1;j<=1;j++)add("rake",190-side*140+side*i*56,p.y+j*62,i*.13,31,.7,.34)}
  else if(h===2||h===5)for(let i=0;i<13;i++)add("boil",f.x+Math.cos(a+i*.62)*(34+i*16),f.y+Math.sin(a+i*.62)*(34+i*16),i*.075,33,.72,.5)
  else if(h===3||h===4||h===9){for(let r=0;r<3;r++)for(let i=0;i<7;i++)if(i!==(hole+r*2)%7)add("leaf",58+i*44,p.y-84+r*84,r*.42+Math.random()*.08,22,.8,.3,i)}
  else if(h===6)for(let i=0;i<7;i++){add("pool",f.x+Math.cos(a+(i-3)*.27)*104,f.y+Math.sin(a+(i-3)*.27)*104,i*.05,27,.6,2.8);if(i%2)add("pool",f.x+Math.cos(a+(i-3)*.27)*196,f.y+Math.sin(a+(i-3)*.27)*196,.3+i*.05,27,.6,2.4)}
  else if(h===8){for(let i=0;i<11;i++){const v=i*.571;if((i-hole+11)%11>1)add("nail",p.x+Math.cos(v)*78,p.y+Math.sin(v)*78,.02*i,25,.7,1.1)}add("nail",p.x,p.y,1,27,.6,.6)}
  else if(h===7)for(let i=0;i<8;i++){add("staff",p.x,72+i*62,i*.06,24,.75,.5);add("staff",64+i*36,p.y,.45+i*.05,24,.75,.5)}
  else{const v=a+1.57;for(let r=0;r<4;r++)for(let i=-2;i<=2;i++)if(i!==(hole+r)%5-2)add("ink",f.x+Math.cos(a)*(60+r*62)+Math.cos(v)*i*46,f.y+Math.sin(a)*(60+r*62)+Math.sin(v)*i*46,r*.26,25,.7,.5)}
 }else if(h===1)for(let i=-1;i<=1;i++)add("blade",f.x+Math.cos(a+i*.42)*130,f.y+Math.sin(a+i*.42)*130,Math.abs(i)*.16,118,.75,.45,a+i*.42)
 else if(h===2){ring("boil",6,84,34,.07);add("boil",p.x,p.y,.62,36,.8)}
 else if(h===3)for(let i=0;i<8;i++)add("leaf",f.x+Math.cos(a)*(40+i*36),f.y+Math.sin(a)*(40+i*36),i*.07,20,.6,.3,i)
 else if(h===4)for(let i=0;i<11;i++)add("leaf",p.x+(Math.random()-.5)*230,p.y+(Math.random()-.5)*230,i*.07,20,.75,.3,i)
 else if(h===5){add("blade",p.x,p.y,0,128,.8,.45,a+1.57);add("blade",380-p.x,580-p.y,0,128,.8,.45,a+1.57)}
 else if(h===6)for(let i=0;i<6;i++)add("pool",f.x+Math.cos(a)*(30+i*40),f.y+Math.sin(a)*(30+i*40),i*.08,26,.6,3)
 else if(h===7){hells.push({k:"saw",x:40,y:clampY(p.y-46),a:0,r:21,t,warn:.85,live:1.1,hit:0},{k:"saw",x:340,y:clampY(p.y+46),a:0,r:21,t:t+.3,warn:.85,live:1.1,hit:0})}
 else if(h===8)for(let i=0;i<10;i++)add("nail",p.x+Math.cos(i*.9)*(12+i*11),p.y+Math.sin(i*.9)*(12+i*11),i*.07,22,.7,.6)
 else if(h===9){ring("leaf",9,96,20,.05);slide={x:-Math.cos(a)*230,y:-Math.sin(a)*230}}
 else{night.light=Math.max(.12,night.light-.35);ring("ink",7,88,26,.08);add("blade",p.x,p.y,.5,126,.75,.45,a)}
 s.texts.push({x:f.x,y:f.y-74,text:name+"!",color:pink,life:1.1});AudioFX.charge?.()
}
// Calling names: the people he wrote down answer him.
let voices:{by:string[],t:number}|undefined
let power=0
const need=10
function callStep(p:Fighter){
 // Their voices mend him and feed the lamp.
 if(power<need||!(night.west?west!.friends(night.tale.n).length:progress.names.length))return
 power=0;const by=night.west?west!.friends(night.tale.n).map(a=>west!.calls[a]):[...progress.names].sort(()=>Math.random()-.5).slice(0,3).map(n=>book[n-1].name+" 여기 있소!")
 p.hp=Math.min(p.maxHp,p.hp+Math.ceil(p.maxHp*.06));night.light=Math.min(1,night.light+.35);voices={by,t:s.time};AudioFX.strikeAccent(.5,"heavy" as never,true);rumble([30,20,30],.6)
}
function paintCall(c:Pen){
 for(const o of broken){const u=(s.time-o.t)/.9;if(u>1)continue;for(const e of [-1,1]){c.save();c.globalAlpha=1-u*u;c.translate(o.x+e*44*u,o.y-30*u+90*u*u);c.rotate(e*2.4*u);c.scale(o.v,1);c.beginPath();c.moveTo(0,-30);c.lineTo(3,-8);c.lineTo(-3,4);c.lineTo(2,30);c.lineTo(e*o.v*40,30);c.lineTo(e*o.v*40,-30);c.closePath();c.clip();frame(c,"mask",o.m,0,0,27);c.restore()}}
 broken=broken.filter(o=>s.time-o.t<.9)
 if(voices){const u=s.time-voices.t;if(u>1.5)voices=undefined;else voices.by.forEach((n,i)=>{const v=u-i*.2;if(v<0)return;c.save();c.globalAlpha=Math.min(1,v*6,Math.max(0,(1.5-u)*3));c.font="700 17px Gaegu,sans-serif";c.textAlign="center";c.lineWidth=4;c.strokeStyle=sheetTone;c.fillStyle=ink;const x=[96,284,190][i],y=[318,336,300][i]-10*v,m=n;c.strokeText(m,x,y);c.fillText(m,x,y);c.restore()})}
}
// The name of this tale, torn into strokes. Every ghost put down gives some of them back.
let sign:{n:string,s:Script}|undefined,inkNow=0,notes:{x:number,y:number,t:number}[]=[],back=0,due=1
function freshName(){const n=night.tale.name;if(sign?.n!==n){const len=[...night.tale.name].length,size=len>5?24:30;sign={n,s:script(night.tale.name,190-size*len/2-6,193,size*len+12,size)}}due=Math.max(1,night.count);back=0;inkNow=sign.s.total*night.step/night.tale.lines.length;nextArt=0}
function paintName(c:Pen){
 if(!sign)return;const at=sign.s,per=at.total/night.tale.lines.length
 for(const o of notes){const u=(s.time-o.t)/.75;if(u<1){const e=u*u,x=o.x+(190-o.x)*e,y=o.y+(206-o.y)*e-46*Math.sin(u*3.14);c.save();c.translate(x,y);c.rotate(u*5);c.strokeStyle=ink;c.lineWidth=2.6;c.lineCap="round";c.beginPath();c.moveTo(-6,0);c.quadraticCurveTo(0,-4,7,1);c.stroke();c.restore()}else if(o.t>0){o.t=-9;back++;AudioFX.paper?.()}}
 notes=notes.filter(o=>o.t>0)
 const goal=per*(night.step+Math.min(1,back/due));inkNow+=(goal-inkNow)*.12
 c.save();c.strokeStyle=sheetTone;c.globalAlpha=.75;write(c,at,at.total,7);c.globalAlpha=.3;c.strokeStyle=ink;write(c,at,at.total,1);c.globalAlpha=1;c.strokeStyle=moodTone();write(c,at,inkNow,2.5);c.restore()
}

// A scratched pencil arrow: where a strong one is about to come from.
export function pencil(c:Pen,l:number,k=1){c.save();c.strokeStyle=pink;c.globalAlpha*=.75;c.lineCap="round";c.lineWidth=2;for(const e of [-2,2.2,.4]){c.beginPath();c.moveTo(26,e);c.quadraticCurveTo(26+l*.5*k,e*5,26+l*k,-e);c.stroke()}c.beginPath();c.moveTo(14+l*k,-10);c.lineTo(28+l*k,0);c.lineTo(15+l*k,10);c.stroke();c.restore()}

// ---- What the ten kings keep in their yards, after the old hell paintings. Whatever falls, falls on ghosts too.
type Woe={k:"ball"|"hands"|"plough"|"eagle"|"pestle"|"scale"|"mountain"|"wheel",x:number,y:number,a:number,t:number,n:number,vx:number,vy:number,hit:number}
let woes:Woe[]=[],nextWoe=0,woeNo=0,bitten=new Set<Fighter>(),held=0,holdX=0,holdY=0
const yard:Woe["k"][][]=[["ball"],["ball","hands"],["plough","hands"],["eagle","ball"],["pestle","scale"],["eagle","hands"],["ball","pestle"],["mountain","ball"],["scale","eagle"],["wheel","hands"]]
const every:Woe["k"][]=["ball","hands","plough","eagle","pestle","scale","mountain","wheel"]
export const woeNames:Record<Woe["k"],string>={ball:"쇠공 · 베어라",hands:"아귀의 손",plough:"저승 쟁기",eagle:"쇠부리 독수리",pestle:"쇠절구",scale:"죄의 저울이 기운다",mountain:"철산이 닫힌다",wheel:"바퀴 · 베어라"}
// Temple sounds that reach hell: one hangs on every other page, and a dash through it rings it.
let relic:{k:number,x:number,y:number,t:number,done:boolean}|undefined,slowed=0
const relics=["범종 · 지옥이 멎는다","법고 · 북소리가 귀신을 친다","목어 · 숨이 돌아온다","운판 · 귀신이 느려진다"]
export const nightPace=()=>s.time<slowed?.45:1
const met=new Set<string>()
let saved=false
// On the easiest road he is pulled out of the hole once a page: by the crow, once it travels with him.
export function caught(p:Fighter){
 if(!night.on||saved||hand().tier||p.hp<=0)return false
 saved=true;const x=p.x,y=p.y;p.x=Math.max(74,Math.min(306,p.x));p.y=Math.max(88,Math.min(492,p.y));p.beforeX=p.x;p.beforeY=p.y
 p.vx=(190-p.x)*.8;p.vy=(290-p.y)*.8;p.dashTime=0;p.power=0;p.hp=Math.max(1,p.hp-Math.ceil(p.maxHp*.2));p.hitFlash=.2;s.shake=Math.max(s.shake,9)
 hells.push({k:"slam",x:Math.max(24,Math.min(356,x)),y:Math.max(24,Math.min(556,y)),a:0,r:40,t:s.time,warn:0,live:.45,hit:s.time+9})
 AudioFX.fall();rumble([40,30,60],1);s.texts.push({x:190,y:300,text:night.west?west!.friends(night.tale.n).includes("sixear")?"오공이 끌어올렸다":"가까스로 매달렸다":night.tale.n>=3?"까막이가 끌어올렸다":"가까스로 매달렸다",color:gold,life:1.5});return true
}
function freshWoes(){
 saved=false
 if(!night.west&&night.tale.n===2&&!night.step)s.texts.push({x:190,y:330,text:"붉은 틈으로 밀어 넣어라",color:pink,life:2.4})
 halves=[];woes=[];woeNo=night.tale.n+night.step;held=0;slowed=0;nextWoe=s.time+(night.king?4:2.2);relic=undefined;odd={f:undefined,size:1,pose:0,hp:0,t:0,m:0,x:0,y:0,warned:0};sieve={x:0,y:0,on:false,up:false}
 if(!night.west&&night.tale.n>1&&night.step&&(night.tale.n+night.step)%4===0&&!night.trial){const i=(night.tale.n*3+night.step)%4;relic={k:i,x:i%2?88:292,y:210+(night.page*53)%190,t:0,done:false}}
 if(night.trial===6)sieve={x:270,y:400,on:true,up:false}
}
// A ball or a wheel can be cut: a dash through it parts the drawing along the blade, and both halves fly on into the ghosts.
type Half={i:number,size:number,rot:number,a:number,e:number,x:number,y:number,vx:number,vy:number,t:number,r:number,hit:Set<Fighter>}
let halves:Half[]=[]
// The same test that decides whether a ghost is cut decides it for iron: anything the blade covers, from any side.
const cuttable=(o:Woe,p:Fighter,reach:number,blade:Stats)=>{
 const r=o.k==="ball"?20:46;if(p.dashTime<=0||p.power<=0)return false
 return Math.hypot(p.x-o.x,p.y-o.y)<r+14+reach*.3||bladeContact(p,{x:o.x,y:o.y,beforeX:o.x-o.vx/60,beforeY:o.y-o.vy/60,r,hp:1,shot:0} as Fighter,blade)
}
// A thrown edge or a drawn burst parts iron as well.
export function cleaveNear(p:Fighter,x:number,y:number,r:number){
 if(!night.on)return
 for(const o of [...woes])if((o.k==="ball"&&s.time-o.t>.3||o.k==="wheel"&&s.time-o.t>pencilled)&&Math.hypot(o.x-x,o.y-y)<r+(o.k==="ball"?20:46)){cleave(o,p);woes.splice(woes.indexOf(o),1)}
}
function cleave(o:Woe,p:Fighter){
 const a=p.dashAngle,ball=o.k==="ball",v=ball?250:210
 for(const e of [-1,1])halves.push({i:ball?8:3,size:ball?54:104,rot:ball?o.a:o.a*o.n*4,a,e,x:o.x,y:o.y,vx:Math.cos(a)*v*.35-Math.sin(a)*e*v,vy:Math.sin(a)*v*.35+Math.cos(a)*e*v,t:s.time,r:ball?19:50,hit:new Set()})
 s.hitstop=Math.max(s.hitstop,.1);s.shake=Math.max(s.shake,8);AudioFX.slice();AudioFX.crush(1);rumble([18,14,40],.9)
}
function halfStep(dt:number,foes:Fighter[],blow:Blow){
 for(const h of halves){h.x+=h.vx*dt;h.y+=h.vy*dt;for(const f of foes)if(f.hp>0&&!h.hit.has(f)&&Math.hypot(f.x-h.x,f.y-h.y)<h.r*.7+f.r){h.hit.add(f);blow(f,Math.atan2(h.vy,h.vx),1.5)}}
 halves=halves.filter(h=>s.time-h.t<1)
}
function paintHalves(c:Pen){
 for(const h of halves){const u=s.time-h.t;c.save();c.globalAlpha=Math.min(1,(1-u)*2.4);c.translate(h.x,h.y);c.rotate(h.a+h.e*u*2.6)
  c.save();c.beginPath();c.rect(-h.size,h.e>0?0:-h.size,h.size*2,h.size);c.clip();c.rotate(h.rot-h.a);thing(c,h.i,0,h.i===8?-7:0,h.size);c.restore()
  // The fresh face of the cut: one hard stroke and a red one beside it.
  c.lineCap="round";c.strokeStyle=ink;c.lineWidth=2.6;c.beginPath();c.moveTo(-h.r,0);c.lineTo(h.r,0);c.stroke();c.strokeStyle=pink;c.lineWidth=1.5;c.beginPath();c.moveTo(-h.r*.8,h.e*3.4);c.lineTo(h.r*.7,h.e*3);c.stroke();c.restore()}
}
type Blow=(f:Fighter,a:number,power:number)=>void
const pencilled=.95
function strikeAll(foes:Fighter[],x:number,y:number,r:number,power:number,blow:Blow){for(const f of foes)if(f.hp>0&&!f.officer&&Math.hypot(f.x-x,f.y-y)<r+f.r)blow(f,Math.atan2(f.y-y,f.x-x),power)}
function woeStep(dt:number,p:Fighter,foes:Fighter[],blow:Blow,reach:number,blade:Stats){
 const t=s.time;halfStep(dt,foes,blow)
 for(const o of woes)if((o.k==="ball"&&t-o.t>.3||o.k==="wheel"&&t-o.t>pencilled)&&cuttable(o,p,reach,blade)){cleave(o,p);woes.splice(woes.indexOf(o),1);break}
 if(held>t){if(p.dashTime>0)held=0;else{p.x+=(holdX-p.x)*Math.min(1,dt*14);p.y+=(holdY-p.y)*Math.min(1,dt*14);p.vx=p.vy=0}}
 if(night.tale.n>1&&t>nextWoe&&foes.length&&!woes.length){
  const own=yard[night.hell-1] as Woe["k"][],n=woeNo++,k=n%3===2?every[(night.tale.n*5+n)%Math.min(8,3+night.hell)]:own[n%own.length]
  nextWoe=t+(night.king?7.5:Math.max(4.2,6-night.hell*.2))*(.85+.3*Math.random())
  const o:Woe={k,x:p.x,y:p.y,a:0,t,n:0,vx:0,vy:0,hit:0},left=p.x>190
  if(k==="ball"){o.x=left?48:332;o.y=96;const a=Math.atan2(p.y-o.y,p.x-o.x);o.vx=Math.cos(a)*178;o.vy=Math.sin(a)*178}
  if(k==="plough"){o.x=left?-70:450;o.vx=left?455:-455}
  if(k==="scale"){o.x=190;o.y=250;o.a=Math.random()<.5?-1:1}
  if(k==="mountain")o.x=190
  if(k==="eagle"){o.a=left?1:-1}
  if(k==="wheel"){o.a=Math.atan2(p.y-290,p.x-190)+Math.PI;o.n=Math.random()<.5?-1:1}
  woes.push(o);bitten.clear();if(!met.has(k)){met.add(k);s.texts.push({x:190,y:256,text:woeNames[k],color:pink,life:1.1})}
 }
 for(const o of woes){const u=t-o.t,q=u-pencilled
  if(o.k==="ball"){
   if(u<.5)continue
   o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=o.vx*dt/20;if(o.x<56&&o.vx<0||o.x>324&&o.vx>0){o.vx*=-1;s.shake=Math.max(s.shake,3)}if(o.y<74&&o.vy<0||o.y>506&&o.vy>0){o.vy*=-1;s.shake=Math.max(s.shake,3)}
   if(Math.hypot(p.x-o.x,p.y-o.y)<27)crush(p,o.x,o.y)
   if(t>o.hit){o.hit=t+.22;strikeAll(foes,o.x,o.y,18,.7,blow)}
  }else if(o.k==="hands"){
   for(let i=0;i<3;i++){const x=o.x+(i?(i===1?-58:58):0),y=o.y+(i?30:0);if(q>0&&q<1.5&&held<t&&o.hit<t&&p.dashTime<=0&&Math.hypot(p.x-x,p.y-y)<22){held=t+1.5;holdX=x;holdY=y;o.hit=t+9;hurt(p,.03);s.texts.push({x:p.x,y:p.y-34,text:"돌진해서 뿌리쳐라",color:pink,life:.9})}}
  }else if(o.k==="plough"){
   if(q<0)continue
   o.x+=o.vx*dt;if(Math.abs(p.y-o.y)<27&&Math.abs(p.x-o.x)<52){hurt(p,.08);if(p.dashTime<=0){p.vx=o.vx*.5;p.vy=(p.y<o.y?-1:1)*190}}
   for(const f of foes)if(f.hp>0&&!f.officer&&!bitten.has(f)&&Math.abs(f.y-o.y)<27+f.r&&Math.abs(f.x-o.x)<50){bitten.add(f);blow(f,o.vx<0?Math.PI:0,1.2)}
  }else if(o.k==="eagle"){
   if(u<.75){o.x+=(p.x-o.x)*Math.min(1,dt*7);o.y+=(p.y-o.y)*Math.min(1,dt*7)}
   else if(q>.14&&q<.4&&!o.hit){if(Math.hypot(p.x-o.x,p.y-o.y)<32){o.hit=1;hurt(p,.05);if(p.dashTime<=0){p.vx=o.a*430;p.vy=-250;p.power=0;p.dragRate=1}}}
  }else if(o.k==="pestle"){
   // Three blows, each aimed anew.
   const beat=u-o.n*1.15;if(beat<.6){o.x+=(p.x-o.x)*Math.min(1,dt*5);o.y+=(p.y-o.y)*Math.min(1,dt*5)}
   if(beat>.98&&o.hit<=o.n){o.hit=o.n+1;s.shake=Math.max(s.shake,10);AudioFX.crush(1);rumble([26,18,16],.6);if(Math.hypot(p.x-o.x,p.y-o.y)<46)crush(p,o.x,o.y);strikeAll(foes,o.x,o.y,46,1.5,blow);hells.push({k:"slam",x:o.x,y:o.y+6,a:0,r:54,t,warn:0,live:.45,hit:0})}
   if(beat>1.15&&o.n<2)o.n++
  }else if(o.k==="scale"){
   if(q<0)continue
   const lean=o.a*Math.min(1,q*2)*(q>2.6?-1:1);o.vx=lean;if(p.dashTime<=0){p.x+=lean*62*dt;inside(p)}for(const f of foes)if(!f.officer)f.x=clampX(f.x+lean*46*dt)
  }else if(o.k==="mountain"){
   if(q>.2&&!o.hit){o.hit=1;s.shake=12;AudioFX.crush(1);rumble([50,30,30],1);if(Math.abs(p.y-o.y)<54)crush(p,p.x,p.y<o.y?o.y+40:o.y-40);for(const f of foes)if(f.hp>0&&!f.officer&&Math.abs(f.y-o.y)<56)blow(f,f.x<190?0:Math.PI,1.6)}
  }else{
   if(q<0){o.x=190+Math.cos(o.a)*104;o.y=292+Math.sin(o.a)*168;continue}
   o.a+=o.n*dt*1.45;o.x=190+Math.cos(o.a)*104;o.y=292+Math.sin(o.a)*168;if(Math.hypot(p.x-o.x,p.y-o.y)<45)crush(p,o.x,o.y);if(t>o.hit){o.hit=t+.25;strikeAll(foes,o.x,o.y,36,.8,blow)}
  }
 }
 for(let i=woes.length-1;i>=0;i--){const o=woes[i],u=t-o.t;if(u>{ball:6,hands:2.6,plough:2.4,eagle:1.9,pestle:3.7,scale:6,mountain:2.1,wheel:5.6}[o.k])woes.splice(i,1)}
 if(relic&&!relic.done&&p.dashTime>0&&Math.hypot(p.x-relic.x,p.y-relic.y)<40){
  relic.done=true;relic.t=t;s.texts.push({x:190,y:268,text:relics[relic.k],color:gold,life:1.5});AudioFX.strikeAccent(.8,"heavy" as never,true);rumble([70,40,40],1.4);s.shake=6;woes=[];hells=[];held=0;nextWoe=t+5
  if(relic.k===0)for(const f of foes){const b=brains.get(f);if(b){b.m="rest";b.t=2.4;b.fade=1}}
  if(relic.k===1)for(const f of foes)if(f.hp>0&&!f.officer)blow(f,Math.atan2(f.y-relic.y,f.x-relic.x),1.4)
  if(relic.k===2)p.hp=Math.min(p.maxHp,p.hp+p.maxHp*.18)
  if(relic.k===3)slowed=t+5
  night.light=Math.min(1,night.light+.3)
 }
}
const thing=(c:Pen,i:number,x:number,y:number,size:number)=>{if(iron){const q=iron.width/4;c.imageSmoothingQuality="high";c.drawImage(iron,i%4*q,(i>>2)*q,q,q,x-size/2,y-size/2,size,size)}}
function mark(c:Pen,x:number,y:number,r:number,k:number){c.save();c.strokeStyle=pink;c.globalAlpha=.3+.6*Math.min(1,k);c.lineWidth=1.8;c.lineCap="round";for(let i=0;i<2;i++){c.beginPath();for(let j=0;j<=26*Math.min(1,k);j++){const a=-1.5+j/26*6.6,q=r*(1+.05*Math.sin(j*1.9+i*2)+i*.05);c[j?"lineTo":"moveTo"](x+Math.cos(a)*q,y+Math.sin(a)*q*.72)}c.stroke()}c.restore()}
function lane(c:Pen,y:number,h:number,k:number,from:number){c.save();c.strokeStyle=pink;c.globalAlpha=.35+.5*k;c.lineWidth=1.7;c.lineCap="round";for(const e of [-h,h]){c.beginPath();c.moveTo(from>0?344:36,y+e);c.quadraticCurveTo(190,y+e*1.06,from>0?344-308*k:36+308*k,y+e*.98);c.stroke()}c.restore()}
function paintWoes(c:Pen){
 const t=s.time;paintHalves(c)
 for(const o of woes){const u=t-o.t,q=u-pencilled,k=Math.min(1,u/pencilled);c.save()
  if(o.k==="ball"){if(u<.5)mark(c,o.x,o.y,24,u*2);c.globalAlpha=Math.min(1,u*2.4,(6-u)*3);c.translate(o.x,o.y);for(let i=1;i<4;i++){c.save();c.globalAlpha*=.42-.1*i;c.translate(-o.vx*.05*i,-o.vy*.05*i);frame(c,"fire",Math.floor(t*9+i)%3,0,-8,46-6*i);c.restore()}c.rotate(o.a);thing(c,8,0,-7,54)}
  else if(o.k==="hands"){for(let i=0;i<3;i++){const x=o.x+(i?(i===1?-58:58):0),y=o.y+(i?30:0);if(q<0){mark(c,x,y,20,k);if(k>.55){c.globalAlpha=(k-.55)*2.2;thing(c,9,x,y-4,48)}}else{const h=q<.14?q/.14:q>1.3?Math.max(0,1-(q-1.3)/.3):1;c.globalAlpha=Math.min(1,h*1.6);c.save();c.beginPath();c.rect(x-40,y-80,80,96);c.clip();thing(c,10,x+1.6*Math.sin(t*9+i*2),y-24+(1-h)*50,72);c.restore()}}}
  else if(o.k==="plough"){if(q<0)lane(c,o.y,26,k,-o.vx);else{for(let i=1;i<4;i++){c.globalAlpha=.5-.12*i;frame(c,"dust",i,o.x-Math.sign(o.vx)*(38+i*22),o.y+16,44)}c.globalAlpha=1;c.translate(o.x,o.y-10-3*Math.abs(Math.sin(t*14)));c.scale(Math.sign(o.vx),1);thing(c,4+Math.floor(t*9)%2,0,0,140)}}
  else if(o.k==="eagle"){if(q<.14)mark(c,o.x,o.y,27,k)
   const z=Math.max(0,(u-.75)/.5);c.globalAlpha=1;if(z<=0){c.translate(o.x-o.a*150+20*Math.sin(t*2),o.y-190+6*Math.sin(t*7));c.scale(o.a,1);thing(c,6,0,0,92)}else{const x=z<1?-150+150*z:(z-1)*210,y=z<1?-190*(1-z*z):-(z-1)*170;c.translate(o.x+o.a*x,o.y-16+y);c.scale(o.a,1);if(z<1)c.rotate(.45);thing(c,z<1.1?7:6,0,0,92);if(z>.9&&z<1.3)frame(c,"dust",Math.min(3,Math.floor((z-.9)*10)),0,24,52)}}
  else if(o.k==="pestle"){const beat=u-o.n*1.15;mark(c,o.x,o.y,48,beat/.7);const z=beat<.78?0:beat<.98?((beat-.78)/.2)**2:beat<1.08?1:1-(beat-1.08)*2;c.globalAlpha=Math.min(1,beat*2.4+(o.n?1:0));c.translate(o.x+(beat>.62&&beat<.78?2*Math.sin(t*70):0),o.y-92-150*(1-Math.max(0,z)));c.save();c.scale(1.25,1.25);thing(c,0,0,0,150);c.restore()}
  else if(o.k==="scale"){const lean=q<0?0:o.vx,fade=Math.min(1,u*2,(6-u)*2.5);c.globalAlpha=.92*fade;c.translate(190,252);c.rotate(lean*.2+.03*Math.sin(t*4));thing(c,2,0,0,170);c.rotate(-lean*.2);if(q>0){c.globalAlpha=.55*fade;for(let i=0;i<5;i++){const x=((t*90*lean+i*83)%340+340)%340-170;frame(c,"wind",Math.floor(t*8+i)%4,x,60+i*44-20,66)}}}
  else if(o.k==="mountain"){const z=q<0?0:q<.2?(q/.2)**2:q<.75?1:Math.max(0,1-(q-.75)/.4);if(q<0){lane(c,o.y,57,k,1);lane(c,o.y,57,k,-1)}c.globalAlpha=Math.min(1,u*2.5);const j=q<0?1.6*Math.sin(t*50)*k:0;for(const e of [-1,1]){c.save();c.translate(190+e*(182-108*z)+j,o.y-6);c.scale(-e,1);thing(c,1,0,-22,190);thing(c,1,-28,40,150);c.restore()}if(q>.2&&q<.6)for(let i=-2;i<3;i++)frame(c,"dust",Math.min(3,Math.floor((q-.2)*10)),190+i*9,o.y+i*26,60)}
  else{if(q<0)mark(c,o.x,o.y,46,k);c.globalAlpha=Math.min(1,u*1.6,(5.6-u)*2.5);c.translate(o.x,o.y);for(let i=1;i<4&&q>0;i++){c.save();c.globalAlpha*=.4-.09*i;c.translate(Math.sin(o.a)*o.n*17*i,-Math.cos(o.a)*o.n*21*i);frame(c,"dust",i,0,16,54);c.restore()}c.rotate(o.a*o.n*4);thing(c,3,0,0,104)}
  c.restore()}
 if(relic){const a=t-relic.t;c.save();if(!relic.done){const sway=.05*Math.sin(t*2.1);c.translate(relic.x,relic.y-34);c.rotate(relic.k===1?0:sway);thing(c,12+relic.k,0,30,70)}else if(a<1.5){c.translate(relic.x,relic.y);c.save();c.rotate(.3*Math.sin(a*22)*Math.max(0,1-a));c.globalAlpha=Math.max(0,1-a/1.2);thing(c,12+relic.k,0,-4,70);c.restore();c.strokeStyle=gold;for(let i=0;i<3;i++){const w=a*420-i*46;if(w<8)continue;c.globalAlpha=Math.max(0,.75-a*.55);c.lineWidth=2.6-i*.6;c.beginPath();for(let j=0;j<=40;j++){const g=j/40*6.283,v=w*(1+.012*Math.sin(j*2.3+i));c[j?"lineTo":"moveTo"](Math.cos(g)*v,Math.sin(g)*v*.82)}c.stroke()}}c.restore()}
 if(sieve.on){c.save();c.translate(sieve.x,sieve.y);if(!sieve.up){c.rotate(.12*Math.sin(t*3));thing(c,17,0,0,58);mark(c,0,6,30,1)}else{c.rotate(.05*Math.sin(t*5));thing(c,16,0,-22,66)}c.restore()}
}
// ---- The three played tales.
let odd:{f:Fighter|undefined,size:number,pose:number,hp:number,t:number,m:number,x:number,y:number,warned:number}={f:undefined,size:1,pose:0,hp:0,t:0,m:0,x:0,y:0,warned:0},sieve={x:0,y:0,on:false,up:false}
export const oddName=()=>({6:"야광귀",7:"어둑시니",15:"도깨비 장사"} as Record<number,string>)[night.trial]
export function meetOdd(f:Fighter){odd.f=f;odd.hp=f.hp;odd.size=night.trial===7?1.5:1;odd.t=s.time+1;f.r=night.trial===6?13:20}
const tell=(f:Fighter,text:string,tint=pink)=>{if(s.time<odd.warned)return;odd.warned=s.time+.8;s.texts.push({x:f.x,y:f.y-66*Math.min(1.5,odd.size),text,color:tint,life:.9})}
function oddStep(dt:number,p:Fighter,foes:Fighter[]){
 const f=odd.f;if(!f)return;if(f.hp<=0||!foes.includes(f)){odd.f=undefined;return}
 const t=s.time,lost=odd.hp-f.hp,dx=p.x-f.x,dy=p.y-f.y,d=Math.hypot(dx,dy)||1
 f.power=0;f.dashTime=0;f.aiCd=1
 const spare=(text:string)=>{f.hp=Math.min(f.maxHp,odd.hp-Math.ceil(lost*.06));tell(f,text)}
 if(night.trial===7){
  // Looked up at, it swells; looked down on, it shrinks.
  const above=p.y<f.y-14;odd.size=Math.max(.55,Math.min(2.5,odd.size+(above?-.62:.3)*dt));f.r=9+13*Math.min(1.7,odd.size)
  if(lost>0){if(odd.size>1.05)spare("너무 크다! 위에서 내려다봐라");else tell(f,"작아졌다!",cyan)}
  if(odd.m===0){const v=odd.size<.8?-74:46;f.vx=dx/d*v;f.vy=dy/d*v;odd.pose=odd.size<.8?3:0;if(t>odd.t&&odd.size>=.8&&d<150){odd.m=1;odd.t=t+.7;odd.pose=1}}
  else if(odd.m===1){f.vx=f.vy=0;odd.pose=2;if(t>odd.t){odd.m=2;odd.t=t+.55;const r=34*odd.size;odd.x=clampX(f.x+dx/d*Math.min(d,60));odd.y=clampY(f.y+dy/d*Math.min(d,60));hells.push({k:"slam",x:odd.x,y:odd.y,a:0,r:r+14,t,warn:0,live:.5,hit:0});s.shake=Math.max(s.shake,5*odd.size);AudioFX.crush(.8);if(Math.hypot(p.x-odd.x,p.y-odd.y)<r+10)hurt(p,.045*odd.size)}}
  else{f.vx=f.vy=0;odd.pose=1;if(t>odd.t){odd.m=0;odd.t=t+1.3}}
 }else if(night.trial===6){
  // A thief who cannot walk past a sieve without counting its holes.
  if(!sieve.up&&p.dashTime>0&&Math.hypot(p.x-sieve.x,p.y-sieve.y)<40){sieve.up=true;AudioFX.paper?.();s.texts.push({x:sieve.x,y:sieve.y-54,text:"체를 걸었다",color:gold,life:1})}
  if(odd.m===2){f.vx=f.vy=0;f.x+=(sieve.x-34-f.x)*Math.min(1,dt*9);f.y+=(sieve.y+4-f.y)*Math.min(1,dt*9);f.facing=1;odd.pose=2;const n=Math.floor((t-odd.x)*3.4);if(n>odd.y){odd.y=n;s.texts.push({x:f.x+18+8*Math.sin(n),y:f.y-44,text:["하나","둘","셋","넷","다섯","여섯","일곱","여덟","아홉","열","열하나","열둘","열셋","열넷"][n%14]+"…",color:cyan,life:.45})}
   if(t>odd.t){odd.m=3;odd.t=t+.7;sieve={x:sieve.x>190?96:284,y:180+Math.random()*250,on:true,up:false};tell(f,"처음부터 다시잖아!")}}
  else if(odd.m===3){f.vx=f.vy=0;odd.pose=3;if(t>odd.t){odd.m=0;odd.t=t}}
  else if(sieve.up){const x=sieve.x-34-f.x,y=sieve.y-f.y,r=Math.hypot(x,y)||1;f.vx=x/r*210;f.vy=y/r*210;f.facing=x<0?-1:1;odd.pose=0;if(r<16){odd.m=2;odd.t=t+4.4;odd.x=t;odd.y=0}}
  else{const a=Math.atan2(-dy,-dx)+.9*Math.sin(t*1.3),v=d<150?196:84;let vx=Math.cos(a)*v,vy=Math.sin(a)*v;vx+=(190-f.x)*(f.x<80||f.x>300?2.2:.15);vy+=(290-f.y)*(f.y<110||f.y>470?2.2:.15);f.vx=vx;f.vy=vy;f.facing=vx<0?-1:1;odd.pose=d<150?1:0}
  if(lost>0&&odd.m!==2&&odd.m!==3)spare("재빨리 피했다! 체를 걸어라")
 }else{
  // The wrestler: nothing moves him but a hook behind the left leg, the one bound with straw.
  const side=p.x>f.x+4
  if(odd.m===3){f.vx=f.vy=0;odd.pose=3;if(t>odd.t){odd.m=0;odd.t=t+1.2}}
  else if(odd.m===2){f.vx=f.vy=0;odd.pose=2;if(t>odd.t){odd.m=3;odd.t=t+2.3;s.shake=9;AudioFX.crush(1);rumble([50,26,30],1);hells.push({k:"slam",x:f.x,y:f.y+10,a:0,r:56,t,warn:0,live:.5,hit:0})}}
  else if(odd.m===1){odd.pose=1;f.vx=Math.cos(odd.x)*330;f.vy=Math.sin(odd.x)*330;if(d<44&&!odd.y){odd.y=1;hurt(p,.07);if(p.dashTime<=0){p.vx=(p.x<190?-1:1)*360;p.vy=-170;p.power=0;p.dragRate=1;tell(f,"으랏차!")}}if(t>odd.t){odd.m=0;odd.t=t+1.4}}
  else{const gx=p.x+58,x=gx-f.x,y=dy,r=Math.hypot(x,y)||1;f.vx=x/r*Math.min(72,r*2);f.vy=y/r*Math.min(72,r*2);odd.pose=0;if(t>odd.t&&d<190){odd.m=1;odd.t=t+.42;odd.x=Math.atan2(dy,dx);odd.y=0}}
  if(lost>0){if(odd.m===3||odd.m===2){}else if(side){odd.m=2;odd.t=t+.5;tell(f,"앗, 왼다리!",cyan)}else spare("꿈쩍도 않는다! 새끼줄 감긴 다리를 노려라")}
 }
 f.x=clampX(f.x);f.y=clampY(f.y);odd.hp=f.hp
}

// Where the life bar of a ghost hangs, and the name an officer carries over it.
export const headOf=(f:Fighter)=>f.y+18-tall[kindOf(f)]*growth(f)
const seenAt=new WeakMap<Fighter,number>()
export const nameOf=(f:Fighter)=>{if(f===odd.f)return f.unit?.name??"";if(!rankOf(f))return "";const at=seenAt.get(f);if(at===undefined)seenAt.set(f,s.time);return at===undefined||s.time-at<2.6?f.unit?.name??"":""}

// ---- The third volume: the companions walk with him, and one of them steps in now and then.
type Pal={art:string,x:number,y:number,face:number,m:number,t:number,fx:number,fy:number,tx:number,ty:number,still:boolean}
let company:Pal[]=[],nextHelp=0
function freshFriends(){company=[];nextHelp=s.time+4;plated===night.tale.n||warmPlate()}
function friendStep(dt:number,p:Fighter,foes:Fighter[],blow:Blow){
 const list=west!.friends(night.tale.n);if(company.length!==list.length)company=list.map((art,i)=>({art,x:p.x-34-i*20,y:p.y+14,face:1,m:0,t:0,fx:0,fy:0,tx:0,ty:0,still:true}))
 company.forEach((f,i)=>{
  if(f.m===1){
   // A leap onto the thickest of them, one swing of the staff, and back.
   const u=Math.min(1,(s.time-f.t)/.42);f.x=f.fx+(f.tx-f.fx)*u;f.y=f.fy+(f.ty-f.fy)*u;f.face=f.tx<f.fx?-1:1
   if(u>=1){f.m=2;f.t=s.time;hells.push({k:"slam",x:f.x,y:f.y+16,a:0,r:50,t:s.time,warn:0,live:.45,hit:0});s.shake=Math.max(s.shake,4);AudioFX.crush(.5);strikeAll(foes,f.x+f.face*16,f.y,46,1.15,blow)}
   return}
  if(f.m===2){if(s.time-f.t>.42)f.m=0;return}
  const side=p.facing>0?-1:1,gx=clampX(p.x+side*(36+i*26)),gy=clampY(p.y+(i?20:-6)),x=gx-f.x,y=gy-f.y,r=Math.hypot(x,y),v=r<10?0:Math.min(330,r*3.4);f.still=v<12
  if(r>0){f.x+=x/r*Math.min(r,v*dt);f.y+=y/r*Math.min(r,v*dt)}if(Math.abs(x)>6)f.face=x<0?-1:1;else f.face=p.facing
 })
 if(s.time>nextHelp&&company.length&&foes.length){
  nextHelp=s.time+7.5/company.length;const f=company[Math.floor(s.time)%company.length];if(f.m)return
  let best:Fighter|undefined,score=0;for(const a of foes){if(a.hp<=0||a.officer||Math.hypot(a.x-p.x,a.y-p.y)>230)continue;let n=0;for(const b of foes)if(b.hp>0&&Math.hypot(a.x-b.x,a.y-b.y)<52)n++;if(n>score){score=n;best=a}}
  if(best){f.m=1;f.t=s.time;f.fx=f.x;f.fy=f.y;f.tx=clampX(best.x-(best.x<f.x?-14:14));f.ty=best.y}
 }
}
function paintFriends(c:Pen,p:Fighter){
 for(const f of company){const cell=poses[f.art]?.[f.m===1?1:f.m===2?2:f.still?0:Math.floor(s.time*6)%2];if(!cell)continue
  const z=(f.art==="sixear"?62:70)/cell.y,u=f.m===1?Math.min(1,(s.time-f.t)/.42):0,up=54*Math.sin(Math.PI*u)
  c.save();c.globalAlpha=.18;c.fillStyle=ink;c.beginPath();c.ellipse(f.x,f.y+22,15,4,0,0,7);c.fill()
  // He never hides the one the player is steering.
  c.globalAlpha=f.m===0&&Math.hypot(f.x-p.x,f.y-p.y)<26?.45:1;c.translate(f.x,f.y+22-up-(f.still||f.m?0:Math.abs(Math.sin(s.time*9))*2));c.scale(f.face,1);if(f.m===1)c.rotate(-.5+u*.9);c.drawImage(cell.im,-cell.x*z,-cell.y*z,cell.x*2*z,cell.y*z);c.restore()}
}
