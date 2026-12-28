// What the demons of the third volume throw. Every crowd has a trade of its own, and anything in the air can be cut by a dash.
import type {Fighter} from "./types"
import {state as s} from "./state"
import {AudioFX} from "./audio"
import type {Kit} from "./westTrials"
type Pen=CanvasRenderingContext2D
type Blow=(f:Fighter,a:number,power:number)=>void
export const shots=(()=>{
type Style="arrow"|"spear"|"trident"|"axe"|"fire"|"water"|"icicle"|"web"|"poison"|"rock"|"charm"|"bolt"|"star"|"oil"
const trade:Record<string,Style[]>={}
for(const line of `arrow soldier patrol bandit robber womansoldier lotusmob
spear shrimp crab patrol soldier weaselmob
trident yaksha rivermob bullking
axe giant bandit bashanhu robber mistmob
fire flamemob firemob redboy yunliwu wuliyun jiruhuo kuairufeng xinghongxin xinhongxing goldmane
water fishmob catfishmob snakeheadmob rivermob crab mandarinfish yihailong whitedragon tuolong
icicle goldfish fishmob mandarinfish
web spiderling sevenspider
poison snakescholar redpython scorpion centipede ninehead spiderling
rock bear bull shibagong guzhigong elephant fuyunsou sixlions yellowlion
charm templemonk soulreaper mistmob wolfpriest qingfeng mingyue lingkongzi xingxian jingxigui lingli foxqueen jademien ninetail huaqi weaselmob
bolt heavenking starlord deerpriest goatpriest tigerpriest wangguard
star starlord nezha whitedeer bellmob
oil oilmob bishu bichen flamemob`.split("\n")){const [k,...arts]=line.split(" ");for(const a of arts)(trade[a]??=[]).push(k as Style)}
const cell:Record<Style,number>={arrow:0,spear:1,trident:2,axe:3,fire:4,water:6,icicle:7,web:8,poison:9,rock:10,charm:11,bolt:12,star:14,oil:15}
const pace:Record<Style,[number,number,number,number]>={ // speed, reach of the hit, share of life, size on the page
 arrow:[330,9,.035,58],spear:[300,11,.05,74],trident:[285,12,.055,74],axe:[215,15,.06,58],fire:[190,14,.05,58],water:[230,14,.04,50],icicle:[350,10,.05,56],web:[210,16,.02,50],poison:[0,30,.045,46],rock:[0,38,.08,62],charm:[165,13,.05,46],bolt:[0,30,.075,150],star:[150,13,.05,56],oil:[0,32,.055,52]}
type Shot={k:Style,x:number,y:number,vx:number,vy:number,t:number,wait:number,big:number,a:number,ex:number,ey:number,sx:number,sy:number,gone:number}
let air:Shot[]=[],slow=0,sheet:HTMLImageElement|undefined,puffs:{k:Style,x:number,y:number,t:number,big:number}[]=[]
const warm=()=>{if(!sheet){sheet=new Image();sheet.src="west-"+"shots"+".webp"}}
const styleOf=(art:string):Style|undefined=>{const l=trade[art];return l&&l[Math.floor(Math.random()*l.length)]}
const lob=(k:Style)=>k==="poison"||k==="rock"||k==="oil"
const add=(k:Style,x:number,y:number,a:number,wait:number,big:number,ex=0,ey=0)=>{const v=pace[k][0]*(big>1?1.12:1);air.push({k,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:s.time+wait,wait,big,a,ex:Math.max(56,Math.min(324,ex)),ey:Math.max(76,Math.min(504,ey)),sx:x,sy:y,gone:0});if(air.length>70)air.shift()}
// rank 0 one of the crowd, 1 a soldier, 2 someone with a name, 3 the master of the place
function fire(k:Style,f:Fighter,p:Fighter,rank:number){
 const x=f.x,y=f.y-14,a=Math.atan2(p.y-y,p.x-x),big=rank>1?1.35:1,n=[1,1,3,5][rank]
 if(k==="bolt"){for(let i=0;i<[1,2,4,7][rank];i++)add(k,0,0,0,.75+i*.2,big,p.x+(i?120*(Math.random()-.5):0)+p.vx*.1*i,p.y+(i?120*(Math.random()-.5):0));return}
 if(lob(k)){for(let i=0;i<[1,1,3,5][rank];i++)add(k,x,y,0,i*.14,big,p.x+(i?(i%2?1:-1)*54*Math.ceil(i/2):0),p.y+(i?30*(Math.random()-.5):0));return}
 if(k==="arrow"&&rank)for(let i=0;i<[0,3,5,7][rank];i++)add(k,x-Math.sin(a)*(i-1)*7,y+Math.cos(a)*(i-1)*7,a+(i-(rank===1?1:2))*.09,i*.07,big)
 else if(k==="star"||k==="charm"&&rank>1){const m=[1,3,7,11][rank];for(let i=0;i<m;i++)add(k,x,y,rank>1?i/m*6.283+a:a+(i-1)*.32,rank>1?.12:0,big)}
 else for(let i=0;i<n;i++)add(k,x,y,a+(i-(n-1)/2)*.24,i*.05,big)
}
function step(dt:number,p:Fighter,foes:Fighter[],blow:Blow,kit:Kit){
 const t=s.time;if(slow>t&&p.dashTime<=0){p.vx*=Math.exp(-6*dt);p.vy*=Math.exp(-6*dt)}
 for(const o of air){const u=t-o.t;if(o.gone)continue;const [,r,part]=pace[o.k],R=r*o.big
  if(o.k==="bolt"||lob(o.k)){
   const fall=o.k==="bolt"?0:.85;if(u<fall)continue
   o.gone=t;puffs.push({k:o.k,x:o.ex,y:o.ey,t,big:o.big});if(o.k!=="poison"){s.shake=Math.max(s.shake,o.big>1?7:4);AudioFX.crush(.4)}
   if(Math.hypot(p.x-o.ex,p.y-o.ey)<R+6)kit.hurt(p,part*o.big);if(o.k!=="rock"&&o.k!=="bolt")kit.pool(o.k==="oil",o.ex,o.ey,R*.8);continue}
  if(u<0)continue
  if((o.k==="charm"||o.k==="fire")&&u<.9){const want=Math.atan2(p.y-o.y,p.x-o.x),d=Math.atan2(Math.sin(want-o.a),Math.cos(want-o.a));o.a+=Math.max(-1.5*dt,Math.min(1.5*dt,d));const v=Math.hypot(o.vx,o.vy);o.vx=Math.cos(o.a)*v;o.vy=Math.sin(o.a)*v}
  o.x+=o.vx*dt;o.y+=o.vy*dt
  if(o.x<30||o.x>350||o.y<34||o.y>546){o.gone=t;continue}
  if(kit.cut(o.x,o.y,8*o.big)){o.gone=t;puffs.push({k:o.k,x:o.x,y:o.y,t,big:-1});AudioFX.slice();continue}
  if(Math.hypot(p.x-o.x,p.y-o.y)<R+9){o.gone=t;kit.hurt(p,part*o.big);puffs.push({k:o.k,x:o.x,y:o.y,t,big:o.big});if(o.k==="web"){const free=slow<t;slow=t+1.3;if(free)s.texts.push({x:p.x,y:p.y-38,text:"거미줄!",color:"#b3261e",life:.7})}}
 }
 air=air.filter(o=>!o.gone);puffs=puffs.filter(o=>t-o.t<.42)
}
function paint(c:Pen,kit:Kit){
 const t=s.time,im=sheet?.complete&&sheet.naturalWidth?sheet:undefined,q=im?im.naturalWidth/4:0
 const put=(i:number,x:number,y:number,z:number,a=0,up=1)=>{if(!im)return;c.save();c.translate(x,y);if(a){c.rotate(a);if(Math.cos(a)<0&&up)c.scale(1,-1)}c.drawImage(im,i%4*q,(i>>2)*q,q,q,-z/2,-z/2,z,z);c.restore()}
 c.save();c.imageSmoothingQuality="high"
 for(const o of air){const u=t-o.t,z=pace[o.k][3]*o.big
  if(o.k==="bolt"){kit.mark(c,o.ex,o.ey,pace.bolt[1]*o.big,Math.max(0,1+u/.75));continue}
  if(lob(o.k)){if(u<0)continue;const v=Math.min(1,u/.85);kit.mark(c,o.ex,o.ey,pace[o.k][1]*o.big,v*1.2);put(cell[o.k],o.sx+(o.ex-o.sx)*v,o.sy+(o.ey-o.sy)*v-90*Math.sin(v*3.14),z,u*7,0);continue}
  if(u<0)continue
  put(o.k==="fire"?4+Math.floor(t*10)%2:cell[o.k],o.x,o.y,z,o.k==="axe"?t*15:o.k==="charm"?o.a+.25*Math.sin(t*14):o.a,o.k==="axe"?0:1)}
 for(const o of puffs){const u=(t-o.t)/.42;c.globalAlpha=1-u*u
  if(o.k==="bolt"&&o.big>0){put(12,o.x,o.y-74,170*o.big);put(13,o.x,o.y+2,92*o.big*(.7+.5*u))}
  else if(o.big<0){for(const e of [-1,1]){c.save();c.beginPath();c.rect(0,e>0?o.y:0,380,e>0?580:o.y);c.clip();put(cell[o.k],o.x+18*u,o.y+e*20*u,pace[o.k][3],e*u);c.restore()}}
  else kit.puff(c,o.k==="fire"||o.k==="oil"?"boil":"dust",Math.min(3,Math.floor(u*4)),o.x,o.y+4,64*o.big)}
 c.restore()
}
const aim=(c:Pen,k:Style,f:Fighter,p:Fighter,u:number)=>{if(k==="bolt"||lob(k))return;const a=Math.atan2(p.y-f.y+14,p.x-f.x);c.save();c.translate(f.x,f.y-14);c.rotate(a);c.strokeStyle="#b3261e";c.globalAlpha=.55*u;c.lineWidth=1.5;c.setLineDash([5,6]);c.beginPath();c.moveTo(18,0);c.lineTo(18+110*u,0);c.stroke();c.restore()}
return {warm,styleOf,fire,step,paint,aim,fresh:()=>{air=[];puffs=[];slow=0;warm()},count:()=>air.length}
})()
