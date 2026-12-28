import {state as s} from "./state"
import type {Fighter} from "./types"
import type {Struck} from "./swordqi"
import {night} from "./night"
import {AudioFX} from "./audio"
import {rumble} from "./haptics"

// What the four sold weapons do on a full pull. Each has one job, and none of them does another's.
type Pen=CanvasRenderingContext2D
type Kind="flare"|"red"|"blue"|"gash"|"bird"|"claw"|"stars"|"ship"|"whirl"|"s0"|"s1"|"s2"|"s3"|"s4"|"s5"|Deed
// The best weapons gold can buy have one short move each: a single stroke close by, drawn in four beats.
type Deed="dragon"|"viper"|"ring"|"heaven"|"flash"
// row on the sheet, how long it lives, its size, how far ahead of him it stands, how long and how wide it cuts (0 = round), its force
const deeds:Record<Deed,{row:number,life:number,R:number,ahead:number,long:number,force:number}>={
 dragon:{row:0,life:.5,R:62,ahead:64,long:0,force:.85},
 viper:{row:1,life:.42,R:24,ahead:0,long:186,force:.85},
 ring:{row:2,life:.46,R:84,ahead:0,long:0,force:.55},
 heaven:{row:3,life:.62,R:46,ahead:96,long:0,force:1.05},
 flash:{row:4,life:.4,R:28,ahead:0,long:170,force:.8}
}
const owner:Record<string,Deed>={moon:"dragon",serpent:"viper",skyji:"ring",yitian:"heaven",qing:"flash"}
const deedOf=(k:Kind)=>deeds[k as Deed]
// While a named move is on the page the plain pen burst and the swing step back, so that the move itself is seen.
export const deedLive=()=>casts.some(c=>c.spent===undefined&&(!!deedOf(c.k)?c.force>0:c.t<.55&&c.k!=="whirl"))
// The same red ring stands round a man who gets up again; it cuts nobody.
export function flourishRing(x:number,y:number){void load("deed-fx.webp");casts.push({k:"ring",x,y,a:0,t:0,life:.6,R:104,force:0,hit:new Set(),tick:1,v:0})}
export const mythLine=(id:string)=>lesser(id)?"완충 기술 "+names[id]+" · 재사용 "+waits[id]+"초":""
export const lesser=(id:string)=>id in owner
type Cast={k:Kind,x:number,y:number,a:number,t:number,life:number,R:number,force:number,hit:Set<Fighter>,tick:number,v:number,px?:number,py?:number,spent?:number}
const cell:Partial<Record<Kind,number>>={red:0,blue:1,gash:3,bird:3,claw:4,s0:0,s1:1,s2:2,s3:3,s4:4,s5:5}
const sheetOf=(k:Kind)=>deedOf(k)?"deed-fx.webp":k==="flare"?"fire-road.webp":k==="stars"?"star-chart.webp":k==="ship"?"night-ship.webp":k==="whirl"?"night-whirl.webp":k[0]==="s"?"gale-fx.webp":"myth-fx.webp"
const waits:Record<string,number>={myeonghong:1.6,hobaek:2.4,saingeom:6,sunsin:6,moon:7,serpent:6,skyji:7,yitian:7,qing:5}
export const mythic=(id:string)=>id in waits
let casts:Cast[]=[],ready=0,turn=0
const art:Record<string,HTMLCanvasElement[]|undefined>={}
// Two prints of every picture: as drawn, and turned over for the black pages.
async function load(name:string){
 if(name in art)return;art[name]=undefined
 const im=new Image();im.src=name;await im.decode().catch(()=>{});if(!im.naturalWidth){delete art[name];return}
 art[name]=[0,1].map(dark=>{const c=document.createElement("canvas");c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext("2d")!;g.drawImage(im,0,0)
  if(dark){g.globalCompositeOperation="difference";g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation="destination-in";g.drawImage(im,0,0)}return c})
}
export function warmMyth(id:string){if(!mythic(id)&&id!=="ganjang")return;if(lesser(id)){void load("deed-fx.webp");return}if(id==="sunsin"){void load("night-ship.webp");void load("night-whirl.webp")}else if(id==="saingeom")void load("star-chart.webp");else void load(id==="ganjang"?"gale-fx.webp":"myth-fx.webp");if(id==="myeonghong")void load("fire-road.webp")}
export function clearMyth(){casts=[];roads=[];ready=0}
// Fire that flies leaves its road burning: it runs out along the flight, blazes, sinks to embers and goes out as ash.
type Road={x:number,y:number,a:number,len:number,size:number,at:number[],tick:number,of?:Cast}
let roads:Road[]=[]
const STEP=22,BURN=.62,EMBER=1.15,ASH=1.9
function layRoads(dt:number,foes:Fighter[],strike:Struck){
 for(const r of roads){
  if(r.of){r.len=Math.max(r.len,Math.hypot(r.of.x-r.x,r.of.y-r.y));if(!casts.includes(r.of))r.of=undefined}
  while(r.at.length*STEP<r.len)r.at.push(s.time)
  r.tick-=dt;if(r.tick>0)continue;r.tick=.28
  const co=Math.cos(r.a),si=Math.sin(r.a)
  for(const f of foes){if(f.hp<=0)continue;const d=(f.x-r.x)*co+(f.y-r.y)*si,o=Math.abs((f.y-r.y)*co-(f.x-r.x)*si),t=s.time-(r.at[Math.floor(d/STEP)]??-9);if(d>0&&t<EMBER&&o<20*r.size+f.r)strike(f,r.a,.07)}
 }
 roads=roads.filter(r=>r.of||s.time-(r.at[r.at.length-1]??0)<ASH)
}
const smooth=(v:number)=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
function paintRoads(c:Pen){
 if(!roads.length)return
 const im=art["fire-road.webp"]?.[night.dark?1:0];if(!im){void load("fire-road.webp");return}
 const k=.44,beat=Math.floor(s.time/.085)
 for(const r of roads){
  c.save();c.translate(r.x,r.y);c.rotate(r.a);c.scale(1,Math.cos(r.a)<-.01?-1:1)
  // The far bank burns low and upside down, the near one tall.
  for(const bank of [-1,1])for(let i=0;i<r.at.length;i++){
   const t=s.time-r.at[i],d=i*STEP,w=Math.min(STEP,r.len-d)+.7;if(t<0||t>ASH||w<1)continue
   // The road runs out in small tongues at either end instead of stopping at a cut edge.
   const surge=t<.07?t/.07:1+.45*Math.exp(-(t-.07)*11),tall=k*r.size*surge*(bank<0?.5:1)*(.93+.07*Math.sin(s.time*21+i*1.9))
   for(const [row,v] of [[0,1-smooth((t-BURN)/.22)],[1,smooth((t-BURN+.1)/.2)*(1-smooth((t-EMBER)/.25))],[2,smooth((t-EMBER+.1)/.2)*(1-smooth((t-EMBER-.2)/(ASH-EMBER-.2)))]] as const){
    if(v<.02)continue
    // Drawn on twos: the flame jumps between three places of the same long drawing.
    const near=Math.min(d,r.len-d-w)<62,parts=near?5:1
    c.globalAlpha=v;c.save();c.translate(0,bank<0?4:6);c.scale(1,-bank*-1)
    for(let n=0;n<parts;n++){
     const e=d+w*n/parts,wide=w/parts+(parts>1?.5:0),low=near?.06+.94*Math.min(smooth((r.len-e)/64),smooth((e+5)/24)):1,h=tall*low
     const sx=(e/k+(row===0?beat%3*397:0)+(bank<0?211:0))%1200,a=Math.min(wide/k,1200-sx)
     c.drawImage(im,sx,310+row*160,a,163,e,-150*h,a*k,163*h);if(a<wide/k)c.drawImage(im,0,310+row*160,wide/k-a,163,e+a*k,-150*h,wide-a*k,163*h)
    }
    c.restore()
   }
  }
  c.restore()
 }
}
const names:Record<string,string>={myeonghong:"붉은 새",hobaek:"범 발톱",saingeom:"천문도",moon:"청룡 강림",serpent:"독사 찌르기",skyji:"붉은 회오리",yitian:"하늘 칼",qing:"푸른 섬광"}
export const mythName=(id:string)=>names[id]??(turn%2?"울돌목":"거북선")
export const mythWait=()=>Math.max(0,ready-s.time)
const put=(k:Kind,x:number,y:number,a:number,life:number,R:number,force:number,v=0)=>casts.push({k,x,y,a,t:0,life,R,force,hit:new Set(),tick:0,v})
export function castMyth(p:Fighter,id:string,q:number,foes:Fighter[]){
 if(!mythic(id)||q<.8)return
 if(ready>s.time+20)ready=0
 if(s.time<ready)return
 ready=s.time+waits[id];warmMyth(id)
 const a=Math.atan2(p.aimY??Math.sin(p.dashAngle),p.aimX??Math.cos(p.dashAngle)),x=p.x+Math.cos(a)*24,y=p.y+Math.sin(a)*24
 if(lesser(id)){
  const k=owner[id],d=deeds[k];let x=p.x+Math.cos(a)*d.ahead,y=p.y+Math.sin(a)*d.ahead
  // The sword from heaven looks for a head before it falls.
  if(k==="heaven"){const near=foes.filter(f=>f.hp>0&&Math.hypot(f.x-x,f.y-y)<74).sort((f,g)=>Math.hypot(f.x-x,f.y-y)-Math.hypot(g.x-x,g.y-y))[0];if(near){x=near.x;y=near.y}}
  put(k,x,y,a,d.life,d.R,d.force)
  AudioFX.strikeAccent(.45,"heavy" as never,true);rumble([18,14,34],.8);s.shake=Math.max(s.shake,4);return
 }
 if(id==="myeonghong"){
  // It bursts from the blade itself, then runs: one great bird down the middle, a lick of fire on either side.
  put("flare",p.x,p.y,a,.36,96,0)
  for(const off of [-.42,.42]){put("gash",p.x,p.y,a+off,.27,40,.62,900);roads.push({x:p.x,y:p.y,a:a+off,len:0,size:.72,at:[],tick:.3,of:casts[casts.length-1]})}
  put("bird",p.x,p.y,a,.52,64,.95,960);roads.push({x:p.x,y:p.y,a,len:0,size:1.1,at:[],tick:.3,of:casts[casts.length-1]})
 }
 else if(id==="hobaek"){put("claw",p.x+Math.cos(a)*78,p.y+Math.sin(a)*78,a,.5,104,2.6)}
 else if(id==="saingeom"){put("stars",p.x,p.y,0,3.4,96,1.2)}
 else if(turn++%2===0){let side=Math.cos(a)<0?-1:1;const near=foes.filter(f=>f.hp>0);if(Math.abs(Math.cos(a))<.35&&near.length)side=near.filter(f=>f.x>p.x).length*2>=near.length?1:-1
  put("ship",side>0?-70:450,Math.max(110,Math.min(500,p.y+Math.sin(a)*70)),side>0?0:Math.PI,1.25,74,1.5,440)}
 else{let mx=0,my=0,n=0;for(const f of foes)if(f.hp>0){mx+=f.x;my+=f.y;n++}put("whirl",n?mx/n:x,n?my/n:y,0,1.6,118,.42)}
 AudioFX.strikeAccent(.7,"heavy" as never,true);rumble([24,18,60],1.2);s.shake=Math.max(s.shake,7)
}
const soldier=(f:Fighter)=>!!f.unit&&!f.officer
const leap=(c:Cast)=>c.k==="ship"?1:Math.min(1,.22+c.t*9)
const flying=(c:Cast)=>c.v>0||c.k==="flare"||!!deedOf(c.k)
export function flyMyth(dt:number){
 for(const c of casts){
  if(!flying(c))continue
  if(c.spent!==undefined){c.spent+=dt;continue}
  c.px??=c.x;c.py??=c.y;c.t+=dt;const v=c.v*leap(c);c.x+=Math.cos(c.a)*v*dt;c.y+=Math.sin(c.a)*v*dt
  if(c.t>=c.life||c.x<-150||c.x>530||c.y<-120||c.y>700)c.spent=0
 }
 casts=casts.filter(c=>!(c.spent!>.3))
}
export function restMyth(dt:number){
 for(const c of casts)if(!flying(c))c.t+=dt
 casts=casts.filter(c=>flying(c)||c.t<c.life);layRoads(dt,[],()=>{})
}
const near=(f:Fighter,w:Cast)=>{const x=w.px??w.x,y=w.py??w.y,dx=w.x-x,dy=w.y-y,l=dx*dx+dy*dy,u=l?Math.max(0,Math.min(1,((f.x-x)*dx+(f.y-y)*dy)/l)):0;return Math.hypot(f.x-x-dx*u,f.y-y-dy*u)}
export function tickMyth(dt:number,foes:Fighter[],strike:Struck,iron?:(x:number,y:number,r:number)=>void){
 const p=s.player,born:(()=>void)[]=[]
 for(const c of casts){
  if(!flying(c))c.t+=dt
  if(c.k==="gash"||c.k==="bird"||c.k==="ship"){
   const wide=c.k==="ship"?78:c.R*.8
   for(const f of foes)if(f.hp>0&&!c.hit.has(f)&&near(f,c)<wide+f.r){c.hit.add(f);strike(f,c.a,c.force*(soldier(f)||c.k==="ship"?1:.5));AudioFX.slice();s.hitstop=Math.max(s.hitstop,.014)}
   c.px=c.x;c.py=c.y;iron?.(c.x,c.y,wide)
  }else if(deedOf(c.k)){
   const d=deedOf(c.k)
   if(!c.tick&&c.t>(c.k==="heaven"?.12:.05)){c.tick=1;iron?.(c.x+Math.cos(c.a)*d.long*.5,c.y+Math.sin(c.a)*d.long*.5,Math.max(d.R,d.long*.4));AudioFX.crush(.7);s.hitstop=Math.max(s.hitstop,.03);s.shake=Math.max(s.shake,6)
    const co=Math.cos(c.a),si=Math.sin(c.a)
    for(const f of foes)if(f.hp>0){
     const dx=f.x-c.x,dy=f.y-c.y,run=dx*co+dy*si,off=Math.abs(dy*co-dx*si)
     if(d.long?run>-f.r&&run<d.long+f.r&&off<d.R+f.r*.7:Math.hypot(dx,dy)<d.R+f.r)strike(f,c.k==="ring"?Math.atan2(dy,dx):c.a,c.force)
    }}
  }else if(c.k==="claw"){
   if(!c.tick&&c.t>.05){c.tick=1;iron?.(c.x,c.y,c.R*1.15);AudioFX.crush(1);s.hitstop=Math.max(s.hitstop,.05);s.shake=Math.max(s.shake,10)
    for(const f of foes)if(f.hp>0&&Math.hypot(f.x-c.x,f.y-c.y)<c.R+f.r){strike(f,c.a,c.force);hold(f,soldier(f)?1.7:.8)}}
  }else if(c.k==="stars"){
   if(p&&p.hp>0&&Math.hypot(p.x-c.x,(p.y-c.y)/.72)<c.R+p.r&&c.t<c.life-.2)p.hp=Math.min(p.maxHp,p.hp+p.maxHp*.018*dt)
   const beat=c.t>c.tick;if(beat)c.tick+=.6
   for(const f of foes)if(f.hp>0&&Math.hypot(f.x-c.x,(f.y-c.y)/.72)<c.R+f.r){const k=Math.exp(-dt*5);f.vx*=k;f.vy*=k;if(soldier(f))f.aiCd+=dt*.45;if(beat)strike(f,Math.atan2(f.y-c.y,f.x-c.x),c.force)}
  }else if(c.k==="whirl"){
   const beat=c.t>c.tick;if(beat){c.tick+=.3;rumble(14,.3)}
   for(const f of foes)if(f.hp>0){const dx=c.x-f.x,dy=c.y-f.y,d=Math.hypot(dx,dy)||1;if(d<c.R*1.35){const g=soldier(f)?1:.35;f.x+=(dx/d*120-dy/d*80)*dt*g*Math.min(1,d/26);f.y+=(dy/d*120+dx/d*80)*dt*g*Math.min(1,d/26)}if(beat&&d<c.R+f.r)strike(f,Math.random()*6.28,c.force)}
   if(beat)iron?.(c.x,c.y,c.R*.8)
  }
 }
 layRoads(dt,foes,strike)
 casts=casts.filter(c=>flying(c)?c.spent===undefined:c.t<c.life)
 for(const b of born)b()
}
// Pinned foes stop what they were doing. In the underworld a ghost loses its next move instead.
let held=new Map<Fighter,number>()
function hold(f:Fighter,t:number){held.set(f,s.time+t);f.aiCd=Math.max(f.aiCd,t);f.power=0;f.dashTime=0}
export const pinned=(f:Fighter)=>{const u=held.get(f);if(!u)return false;if(u<s.time||u>s.time+3||f.hp<=0){held.delete(f);return false}return true}
const sheet=(k:Kind)=>art[sheetOf(k)]?.[night.dark?1:0]
const dipper=[[-.173,-.084],[-.082,-.071],[-.038,-.016],[.014,.039],[.137,.079],[.091,.148],[-.004,.112]] as const
export function drawMyth(c:Pen,k:Kind,x:number,y:number,a:number,u:number,R:number,t:number,dark?:boolean){
 const name=sheetOf(k)
 const im=dark===undefined?sheet(k):art[name]?.[dark?1:0];if(!im){void load(name);return}
 const i=cell[k],q=im.width/3
 const stamp=(alpha:number,w:number,h=w)=>{c.globalAlpha=Math.max(0,Math.min(1,alpha));if(i===undefined)c.drawImage(im,-w/2,-h/2,w,h);else c.drawImage(im,i%3*q,Math.floor(i/3)*q,q,q,-w/2,-h/2,w,h)}
 c.save();c.imageSmoothingQuality="high";c.translate(x,y)
 if(k==="red"||k==="blue"){c.rotate(a);c.scale(1,R<0?-1:1);stamp(Math.min(1,u),Math.abs(R)*2.5)}
 else if(name==="gale-fx.webp"){
  // A clean edge: it leaps out long and thin, then opens, and drags two paler ones behind.
  c.rotate(a);c.scale(1,R<0?-1:1);const g=Math.abs(R)*2.5,w=1.3-.42*Math.min(1,u*2.5);for(const n of [2,1,0]){if(n&&u<.08*n)continue;c.save();c.translate(-n*30,0);stamp(Math.min(1,u*12,(1-u)*4)*[1,.36,.15][n],g*w,g/w);c.restore()}}
 else if(k==="gash"){c.rotate(a);const g=.6+.5*Math.min(1,u*3);for(const n of [2,1,0]){c.save();c.translate(-n*34,0);stamp((1-u)*3.2*[1,.4,.18][n],R*2.5*g,R*2.1*g);c.restore()}}
 else if(k==="bird"){c.rotate(a);const beat=1+.16*Math.sin(t*26);for(const n of [2,1,0]){c.save();c.translate(-n*36,0);stamp(Math.min(1,u*9)*(1-u)*3*[1,.38,.16][n],R*2.7,R*2.7*beat);c.restore()}}
 else if(deedOf(k)){
  // Four drawings, one after the other: it starts, stands at its height, bursts, and what is left of it fades.
  const d=deedOf(k),f=u<.14?0:u<.46?1:u<.72?2:3,cw=im.width/4,ch=im.height/5,left=Math.cos(a)<-.01
  if(k==="heaven"){const h=R*4.6,drop=f===0?-h*.35*(1-u/.14):0;c.globalAlpha=f===3?Math.max(0,(1-u)/.28):1;c.drawImage(im,f*cw,d.row*ch,cw,ch,-h*cw/ch/2,-h*.86+drop,h*cw/ch,h)}
  else{if(k!=="ring"){c.rotate(a);if(left)c.scale(1,-1)}else c.rotate(u*1.1)
   const w=d.long?d.long*1.42:R*(k==="ring"?2.9:3.7),h=w*ch/cw,x=d.long?-w*.12:-w/2,g=f===2?1.06:1;c.globalAlpha=f===3?Math.max(0,(1-u)/.28):1;c.scale(g,g);c.drawImage(im,f*cw,d.row*ch,cw,ch,x,-h/2,w,h)}
 }
 else if(k==="claw"){
  // Four cuts that arrive one after another, then bleed away.
  c.rotate(a);const w=R*2.5;for(let n=0;n<4;n++){const v=Math.max(0,Math.min(1,(u-n*.05)/.16)),fade=Math.min(1,(1-u)*2.6);if(!v)continue;c.save();c.beginPath();c.rect(-w/2,-w*.36+n*w*.18,w*v,w*.18);c.clip();stamp(fade,w);c.restore()}}
 else if(k==="flare"){
  // Fire thrown off the edge: its root stays on the blade.
  c.rotate(a);c.scale(1,Math.cos(a)<-.01?-1:1);const g=u<.24?u/.24:1+.16*(u-.24),w=R*2.5*(.45+.55*Math.min(1,g))*Math.max(1,g);for(const n of [1,0]){c.globalAlpha=Math.min(1,(1-u)*2.6)*[1,.35][n];c.drawImage(im,0,0,608,300,-8+n*20,-w*.27*(1+.1*n),w,w*.54*(1+.1*n))}}
 else if(k==="stars"){
  // An old star chart, inked onto the ground by an unseen hand; then the seven stars of the Dipper light one by one.
  const age=u*3.4,fade=Math.min(1,(1-u)*7),z=R*2.16,dim=dark??night.dark;c.scale(1,.74)
  c.save();const open=Math.min(1,age/.42);if(open<1){c.beginPath();c.moveTo(0,0);c.arc(0,0,z*.56,-1.57,-1.57+6.284*open);c.closePath();c.clip()}
  c.rotate(.05*Math.sin(t*.8));stamp(fade*.96,z)
  const gold=dim?"#2a6bdc":"#d6961a",ray=(x:number,y:number,r:number,turn:number)=>{c.save();c.translate(x,y);c.rotate(turn);for(let j=0;j<8;j++){c.rotate(Math.PI/4);const l=r*(j%2?.55:1);c.beginPath();c.moveTo(l*.12,-r*.07);c.lineTo(l,0);c.lineTo(l*.12,r*.07);c.closePath();c.fill()}c.restore()}
  dipper.forEach(([x,y],n)=>{const v=(age-.34-n*.09)/.2;if(v<=0)return;const pop=v<1?1+1.3*(1-v)**2:1+.16*Math.sin(t*7+n*1.3);c.globalAlpha=fade;c.fillStyle=dim?"#e8e4d4":"#1b1922";ray(x*z,y*z,z*.074*pop,.2+n);c.fillStyle=gold;ray(x*z,y*z,z*.058*pop,n)})
  c.restore();c.scale(1,1/.74)
  for(let n=0;n<7;n++){const v=(t*.55+n*.143)%1,e=n*2.4;c.globalAlpha=fade*(1-v)*Math.min(1,age*3);c.fillStyle=gold;ray(Math.cos(e)*R*.72,Math.sin(e)*R*.5-v*44,6.5*(1-v*.5),n)}}
 else if(k==="ship"){c.translate(0,3*Math.sin(t*12));if(Math.cos(a)<0)c.scale(-1,1);c.rotate(.03*Math.sin(t*9));const w=196;c.translate(0,-w*.18);stamp(1,w,w*im.height/im.width)}
 else{c.scale(1,.74);c.rotate(-t*6);const r=R*2.15*Math.min(1,u*5);stamp(Math.min(1,u*8,(1-u)*5),r)}
 c.restore()
}
// Over the swing of the blade, so that the drawing itself is what is seen.
export function paintDeeds(c:Pen){for(const o of casts)if(o.spent===undefined&&deedOf(o.k))drawMyth(c,o.k,o.x,o.y,o.a,o.t/o.life,o.R,s.time)}
export function paintMyth(c:Pen,floor:boolean){if(floor)paintRoads(c);for(const o of casts)if(o.spent===undefined&&!deedOf(o.k)&&(o.k==="stars"||o.k==="whirl")===floor)drawMyth(c,o.k,o.x,o.y,o.a,o.t/o.life,o.R,s.time)}
