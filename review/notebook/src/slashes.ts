import {cuts} from "./goods"
import {dear} from "./cost"
import {ink,paper,blue,red,sweep} from "./ink"
import {penColor} from "./effectInk"
import {currentEffect} from "./effectLoadout"
import {bladeInk} from "./bladeInk"
import {paired,flows,along,clock,ease,side,sizeOf,strokesOf,SPAN,type Path,type Stroke} from "./forms"
import {state} from "./state"
import {fury,furyArc,furyStroke,warmFury} from "./fury"
import {EDGES,edgeTone,paintEdge} from "./edges"
import {onShelf} from "./volume"
import type {Fighter} from "./types"
type Pen=CanvasRenderingContext2D
type Owner={x:number,y:number,shot:number,dashTime:number,dashAngle:number,charge?:number,power:number,releaseRing?:{r:number}}
// Trails left by the weapon. Each one has its own drawing and its own way of appearing and leaving.
// [id, name, line under the name, price, grade]
export const SLASHES=([
 ["pen","볼펜 베기","무기 그대로의 펜 자국",0,0],
 ["first","첫 볼펜","처음 쓰던 둥근 참격",0,0],
 ["doodle","낙서 휘갈김","돌돌 말린 용수철 낙서",60,1],
 ["protractor","각도기","벤 각도가 숫자로 찍힘",60,1],
 ["eraser","지우개 자국","지나간 자리가 지워짐",70,1],
 ["claw","세 줄 발톱","붉게 갈라진 세 줄기",80,1],
 ["brush","일필휘지","굵은 먹 한 획과 먹물",140,2],
 ["plum","매화 가지","칼끝에 피는 매화",150,2],
 ["coins","엽전 세례","쏟아져 튀는 엽전",150,2],
 ["torn","찢어진 공책","종이가 길게 뜯겨 나감",160,2],
 ["crows","까마귀 떼","흩어지는 까마귀",240,3],
 ["stars","별자리","별과 별을 잇는 푸른 선",240,3],
 ["circuit","회로","신호가 흐르는 회로",260,3],
 ["words","일도양단","글자가 박힌다",280,3],
 ["flash","흑섬","흰 날이 가른 검은 획",0,4],
 ["rend","혈참","붉게 찢어발기는 일격",0,4],
 ["frost","청뢰","종잇장 같은 날 아홉 겹",0,4],
 ["storm","난참","한 번에 열두 번",0,4],
 ["rift","열공","공책이 갈라졌다 닫힌다",0,4],
 ...cuts.map(q=>[q.id,q.name,q.say,0,4] as const)
] as const).map(([id,name,line,price,statTier])=>({id:String(id),name:String(name),line:String(line),price:price?dear("cut",Number(price)):0,statTier:Number(statTier),atk:0,def:0}))
const known=new Set(SLASHES.map(s=>s.id))
// Won. Sold only after the store opens; the four drawn trails share one price.
export const slashWon=2900
const tones:Record<string,string>={bolt:"#4a6cf0",phoenix:"#e2561b",sumi:"#b3202c",wave:"#1f8f94",dragon:"#6b3fc4",marker:"#ff5f9e",crayon:"#e2561b",peacock:"#3f56a8",nib:"#17264f",graphite:"#3a3a40",white:"#7ea3d8",gold:"#9a6410",snow:"#7ea3d8",tusk:"#9a6410",crow:"#1d1d26",wisp:"#1f8f94"}
export const slashTone=(id:string):string|undefined=>tones[id]??edgeTone[id]
const swings=new Set(cuts.map(q=>q.id))
export const swinging=(id=currentSlash())=>swings.has(id)
export const slashReady=(id:string)=>onShelf("cut-"+id)&&(!swings.has(id)||fury(id))
export const premiumSlash=(id:string)=>swings.has(id)||EDGES.has(id)
export const currentSlash=()=>state.mode==="battle"||!known.has(state.equippedSlash)?"pen":state.equippedSlash

// The very first ballpoint swing, kept as it was: a wide round cut worn by the weapon itself.
// Straight thrusts have no round form and stay with the plain pen.
export const classic=(weapon:string)=>currentSlash()==="first"&&flows(weapon)

// While the travelling cut is on the page the weapon itself leaves no second copy.
let held=false
export const holdSlash=(on:boolean)=>{held=on}
export const slashHeld=()=>held

export const warmSlash=(id=currentSlash())=>warmFury(id)
const mod=(v:number)=>v-Math.floor(v)
const clamp=(v:number)=>Math.min(1,Math.max(0,v))
const A=1.38
const letters=["일","도","양","단"]

// Drawn around the fighter with +x as the direction of the blow. rx and ry are the real reach of the cut.
// u runs 0..1: the head races along the arc in the first third, then the drawing leaves in its own way.
export function paintSlash(c:Pen,id:string,rx:number,ry:number,sign:number,u:number,seed=1,trace?:Path){
 if(fury(id)){c.save();c.scale(1,sign*ry/rx);furyArc(c,id,rx,u);c.restore();return}
 if(id==="pen"&&!trace||u<0||u>=1)return
 const pen=currentEffect("pen"),K=penColor(pen,ink),B=penColor(pen,blue),R=penColor(pen,red)
 const head=1-(1-clamp(u/.32))**2.4,gone=clamp((u-.5)/.5),fade=Math.min(1,(1-u)*4.2)
 const rnd=(n:number)=>mod(Math.sin(n*12.9898+seed*4.137)*43758.5453)
 const at=(t:number,k=1)=>{
  if(trace){
   // The same marks, laid along the line this weapon really travels.
   const [x,y,a]=along(trace,t),d=(k-1)*.86*(trace.turn||1)
   return [(x+Math.sin(a)*d)*rx,sign*(y-Math.cos(a)*d)*rx] as const
  }
  const a=-A+2*A*t;return [Math.cos(a)*rx*k,sign*Math.sin(a)*ry*k] as const
 }
 const lean=(t:number)=>{const [x,y]=at(t),[p,q]=at(t+.01);return Math.atan2(q-y,p-x)}
 // unit used for marks so they keep their pen size on short and long weapons
 const m=Math.max(.8,Math.min(1.5,rx/70))
 function path(t0:number,t1:number,k=1,wob=0){
  c.beginPath()
  const n=Math.max(4,Math.ceil((t1-t0)*30))
  for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n;c.lineTo(...at(t,k+wob*Math.sin(i*2.7+seed)))}
 }
 // tapered crescent body between two edges
 function body(t0:number,t1:number,thick:number,rough=0,out=1){
  // Wide charged cuts keep a pen-like body so the soldiers behind stay readable.
  thick*=Math.min(1,82/rx)
  c.beginPath();const n=26
  for(let i=0;i<=n;i++){const q=i/n;c.lineTo(...at(t0+(t1-t0)*q,out+rough*(rnd(i+9)-.5)*.6))}
  for(let i=n;i>=0;i--){const q=i/n;c.lineTo(...at(t0+(t1-t0)*q,out-thick*Math.sin(Math.PI*q)**.7*(.5+.5*q)+rough*(rnd(i+70)-.5)))}
  c.closePath()
 }
 c.save();c.lineCap="round";c.lineJoin="round";c.globalAlpha*=fade
 if(id==="pen"){
  // Ballpoint on its own: a hard edge, a dozen quick strokes behind it, all thinning out at the tail.
  const tail=gone*.9
  body(tail,Math.max(tail,head),.36,.014);c.fillStyle=B;c.globalAlpha*=.26;c.fill();c.globalAlpha/=.26
  for(let j=0;j<15;j++){
   const k=1.03-j*.03-.012*rnd(j),t0=tail+(.03+.36*rnd(j+3))*(1-tail),t1=Math.max(t0,head-.09*rnd(j+7))
   if(t1-t0<.03)continue
   const wide=(j===0?4.6:1.1+2.3*rnd(j+11))*m,N=20
   c.beginPath()
   for(let i=0;i<=N;i++){const q=i/N,w=wide*.0062*Math.sin(Math.PI*Math.min(1,q*1.04))**.6*(.3+q),[x,y]=at(t0+(t1-t0)*q,k+w+.004*Math.sin(q*31+j));c.lineTo(x,y)}
   for(let i=N;i>=0;i--){const q=i/N,w=wide*.0062*Math.sin(Math.PI*Math.min(1,q*1.04))**.6*(.3+q),[x,y]=at(t0+(t1-t0)*q,k-w+.004*Math.sin(q*31+j));c.lineTo(x,y)}
   c.closePath();c.fillStyle=j===0||j%4===2?K:j%5===3?R:B;c.fill()
  }
  if(u<.42)for(let i=0;i<5;i++){
   const [x,y]=at(head,1+.05*i-.1),a=lean(Math.min(.98,head))+(rnd(i)-.5)*1.5,l=(6+12*rnd(i+5))*m*(1-u*2)
   c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.strokeStyle=i%2?R:K;c.lineWidth=1.1*m;c.stroke()
  }
 }
 if(id==="doodle"){
  c.beginPath()
  const end=head*150,start=gone*150
  for(let i=Math.floor(start);i<=end;i++){
   const t=i/150,[x,y]=at(t,.93),r=(5+6*Math.sin(Math.PI*t))*m,a=i*.62*sign
   c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)
  }
  c.strokeStyle=B;c.lineWidth=1.15*m;c.stroke()
  path(gone,Math.max(gone,head),1.02,.012);c.strokeStyle=K;c.lineWidth=1.5*m;c.stroke()
  if(u>.26){
   // A quick five-point star, the way it is drawn in a margin.
   const [x,y]=at(.98,1.02),r=9*m*Math.min(1,(u-.26)*9)
   c.beginPath();for(let i=0;i<=5;i++){const a=i*4*Math.PI/5-1.57+.2*Math.sin(seed);c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}
   c.strokeStyle=R;c.lineWidth=1.6*m;c.stroke()
  }
 }else if(id==="protractor"){
  path(0,head);c.strokeStyle=B;c.lineWidth=1.5*m;c.stroke()
  path(0,head,.8);c.lineWidth=.7*m;c.stroke()
  c.beginPath()
  for(let i=0;i<=32;i++){
   const t=i/32;if(t>head)break
   const long=i%8===0?.18:i%4===0?.13:.07
   c.moveTo(...at(t));c.lineTo(...at(t,1-long))
  }
  c.strokeStyle=K;c.lineWidth=.9*m;c.stroke()
  c.setLineDash([5*m,3*m]);c.beginPath();c.moveTo(...at(0,.95));c.lineTo(0,0);c.lineTo(...at(head,1.05));c.strokeStyle=R;c.lineWidth=1.2*m;c.stroke();c.setLineDash([])
  const [x,y]=at(.5,1.2)
  c.font="700 "+Math.round(19*m)+"px Gaegu,sans-serif";c.textAlign="center";c.textBaseline="middle"
  c.lineWidth=4;c.strokeStyle=paper;c.fillStyle=R
  const text=Math.round(head*158)+"°"
  c.save();c.translate(x,y);if(c.getTransform().a<0)c.scale(-1,1);c.rotate(upright(c));c.strokeText(text,0,0);c.fillText(text,0,0);c.restore()
 }else if(id==="eraser"){
  // Paper really disappears: ruled lines and ink under the band are rubbed away.
  body(0,head,.34,.03);c.fillStyle=paper;c.fill()
  c.strokeStyle=K;c.globalAlpha*=.5;c.lineWidth=.6*m
  for(let j=0;j<5;j++){path(.06+.05*rnd(j),Math.max(.07,head-.07*rnd(j+5)),.97-j*.055,.008);c.stroke()}
  c.globalAlpha*=2
  c.strokeStyle=K;c.lineWidth=1.9*m
  for(let i=0;i<15;i++){
   const t=(i+.5)/15;if(t>head)break
   const age=clamp(u-.3*t),[x,y]=at(t,1.03+age*(.22+.3*rnd(i))),r=(2.4+2.4*rnd(i+3))*m,a=rnd(i+8)*6+age*5
   c.strokeStyle=i%4===0?R:i%4===2?B:K
   c.beginPath();c.arc(x,y,r,a,a+2.6);c.stroke()
  }
  if(u<.62){
   // The two-coloured eraser itself runs at the head of the stroke.
   const [x,y]=at(head,.87),w=15*m,h=8*m
   c.save();c.translate(x,y);c.rotate(lean(Math.min(.97,head))+.35);c.fillStyle=R;c.fillRect(-w,-h,w*1.15,h*2);c.fillStyle=B;c.fillRect(w*.15,-h,w*.85,h*2)
   c.strokeStyle=K;c.lineWidth=1.3*m;c.strokeRect(-w,-h,w*2,h*2);c.fillStyle=paper;c.fillRect(-w*.62,-h*.35,w*.95,h*.7);c.restore()
  }
 }else if(id==="claw"){
  for(let j=0;j<3;j++){
   const late=j*.045,h=1-(1-clamp((u-late)/.26))**2.4;if(!h)continue
   const k=1.04-j*.2,off=.05*Math.abs(j-1)
   body(off,off+(1-2*off)*h,.115,.012,k);c.fillStyle=K;c.fill()
   body(off+.05,off+.05+(.9-2*off)*h*(1-gone*.5),.062,.01,k-.022);c.fillStyle=R;c.fill()
  }
 }else if(id==="brush"){
  body(gone*.5,head,.4,.035);c.fillStyle=K;c.fill()
  // dry bristles open up toward the end of the stroke
  c.strokeStyle=paper;c.lineWidth=1.1*m
  for(let j=0;j<9;j++){const s=.42+.3*rnd(j);if(head<s)continue;path(s,Math.min(head,s+.25+.3*rnd(j+4)),.95-j*.034,.004);c.stroke()}
  c.fillStyle=K
  for(let i=0;i<13;i++){
   const t=.35+.65*rnd(i);if(t>head)continue
   const f=clamp((u-.25)*2.2),[x,y]=at(t,1.03+.3*rnd(i+20)*f),r=(1+3.3*rnd(i+30)**2)*m
   c.beginPath();c.ellipse(x,y,r*1.5,r,lean(t),0,7);c.fill()
  }
  if(u>.3){
   // the calligrapher's seal
   const [x,y]=at(.9,.6),k=(1+1.2*(1-clamp((u-.3)*8)))*m
   c.save();c.translate(x,y);c.scale(k,k);c.rotate(upright(c)-.12);c.fillStyle=R;c.fillRect(-7,-7,14,14)
   c.strokeStyle=paper;c.lineWidth=1.3;c.beginPath();c.moveTo(-4,-3.5);c.lineTo(4,-3.5);c.moveTo(0,-3.5);c.lineTo(0,4);c.moveTo(-4,4);c.lineTo(4,4);c.moveTo(-3,.2);c.lineTo(3,.2);c.stroke();c.restore()
  }
 }else if(id==="plum"){
  c.strokeStyle=K
  for(const [w,k] of [[3.2,.97],[1,.93]] as const){path(gone*.4,head,k,.018);c.lineWidth=w*m*(k>.95?1:.8);c.stroke()}
  c.lineWidth=1.3*m
  for(let i=0;i<6;i++){const t=.1+i*.15;if(t>head)break;const a=lean(t)-(i%2?.9:-.8)*sign,[x,y]=at(t,.96),l=(10+8*rnd(i))*m;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.6,y+Math.sin(a)*l*.6-2,x+Math.cos(a+.3)*l,y+Math.sin(a+.3)*l);c.stroke()}
  for(let i=0;i<11;i++){
   const t=.05+i*.092,age=u-.3*t;if(t>head||age<0)continue
   const open=Math.min(1,age*7),off=i%3===0?1.08:i%3===1?.93:.82
   const [x,y]=at(t,off),r=(4.4+2.6*rnd(i))*m*open*(1+.18*Math.max(0,1-Math.abs(age-.16)*9))
   blossom(x,y,r,rnd(i+3)*6,clamp((u-.52-rnd(i)*.12)*3),i)
  }
 }else if(id==="coins"){
  path(gone,Math.max(gone,head),1,.006);c.strokeStyle=B;c.lineWidth=1.4*m;c.stroke()
  path(Math.min(1,gone+.1),Math.max(gone,head*.96),.9,.006);c.lineWidth=.7*m;c.stroke()
  for(let i=0;i<13;i++){
   const t=.04+.92*i/12;if(t>head)break
   const age=u-.3*t,[x,y]=at(t,.86+.2*rnd(i)+age*(.35+.35*rnd(i+2))),hop=-Math.sin(Math.min(1,age*1.7)*Math.PI)*13*m*rnd(i+7)
   const r=(5+2.4*rnd(i+1))*m,flat=.28+.72*Math.abs(Math.cos(age*11+i))
   c.save();c.translate(x,y+hop);c.rotate(rnd(i+4)*2);c.scale(1,flat)
   c.fillStyle=paper;c.strokeStyle=i%4===1?R:K;c.lineWidth=1.5*m
   c.beginPath();c.arc(0,0,r,0,7);c.fill();c.stroke()
   c.lineWidth=.6*m;c.beginPath();c.arc(0,0,r*.78,0,7);c.stroke()
   const q=r*.3;c.fillStyle=i%4===1?R:K;c.fillRect(-q,-q,q*2,q*2);c.restore()
  }
 }else if(id==="torn"){
  c.save();c.translate(0,2.2*m);body(0,head,.3,.05);c.fillStyle=K;c.globalAlpha*=.45;c.fill();c.restore()
  body(0,head,.29,.055);c.fillStyle="#fffef8";c.fill();c.strokeStyle=K;c.lineWidth=1*m;c.stroke()
  body(.05,head*.95,.15,.05,.93);c.fillStyle=K;c.fill()
  path(.06,Math.max(.07,head*.94),.965,.003);c.strokeStyle=B;c.lineWidth=.8*m;c.stroke()
  for(let i=0;i<9;i++){
   const t=.08+.88*rnd(i+2);if(t>head)continue
   const age=clamp(u-.3*t),[x,y]=at(t,1+age*(.3+.35*rnd(i))),s=(4+4*rnd(i+5))*m
   c.save();c.translate(x,y+age*age*16);c.rotate(rnd(i)*6+age*6);c.scale(1,.4+.6*Math.abs(Math.cos(age*8+i)))
   c.beginPath();c.moveTo(-s,-s*.4);c.lineTo(s*.2,-s*.7);c.lineTo(s,.1*s);c.lineTo(.1*s,s*.6);c.closePath()
   c.fillStyle="#fffef8";c.fill();c.strokeStyle=K;c.lineWidth=.9*m;c.stroke()
   c.beginPath();c.moveTo(-s*.6,-.1*s);c.lineTo(s*.7,0);c.strokeStyle=i%3?B:R;c.lineWidth=.6*m;c.stroke();c.restore()
  }
 }else if(id==="crows"){
  body(gone,Math.max(gone,head),.13,.02);c.fillStyle=K;c.globalAlpha*=.8;c.fill();c.globalAlpha/=.8
  for(let i=0;i<12;i++){
   const t=.03+.94*i/11;if(t>head)break
   const age=u-.3*t,out=clamp((u-.34)*1.5)
   const [x,y]=at(t,.84+.22*rnd(i)+out*(.3+.4*rnd(i+1)))
   crow(x,y-out*10*rnd(i+3),(7.5+4.5*rnd(i+6))*m*Math.min(1,age*9),lean(t)*.5+upright(c),Math.sin(age*34+i*1.7),i)
  }
 }else if(id==="stars"){
  const P=[0,1,2,3,4,5,6,7,8].map(i=>at(i/8,i%2?.8+.08*rnd(i):1.02-.05*rnd(i)))
  const reach=head*8,tail=gone*8
  c.strokeStyle=B;c.lineWidth=1.3*m
  c.beginPath()
  for(let i=0;i<8;i++){
   if(reach<i||tail>i+1)continue
   const f=Math.min(1,reach-i),g=clamp(tail-i),[x,y]=P[i],[p,q]=P[i+1]
   c.moveTo(x+(p-x)*g,y+(q-y)*g);c.lineTo(x+(p-x)*f,y+(q-y)*f)
  }
  c.stroke()
  path(0,head,.91);c.setLineDash([1.5*m,5*m]);c.lineWidth=1.1*m;c.stroke();c.setLineDash([])
  P.forEach(([x,y],i)=>{if(reach>=i-.1)star(x,y,(i%4===0?9.5:6)*m*(.8+.32*Math.sin(u*26+i*2)),i===8?R:B)})
  c.fillStyle=K;for(let i=0;i<16;i++){const t=rnd(i+3);if(t>head)continue;const [x,y]=at(t,.66+.52*rnd(i));c.fillRect(x,y,1.5*m,1.5*m)}
 }else if(id==="circuit"){
  c.lineCap="square"
  for(let j=0;j<4;j++){
   const pts:[number,number][]=[];let k=1.02-j*.1
   for(let i=0;i<=12;i++){const t=i/12;if(t>head)break;pts.push([t,k]);if((i+j)%3===1){k+=(i+j)%2?.05:-.05;pts.push([t,k])}}
   c.beginPath();for(const [t,q] of pts)c.lineTo(...at(t,q))
   c.strokeStyle=j===0?K:B;c.lineWidth=(j===0?2:1)*m;c.stroke()
   for(let i=1;i<pts.length;i+=4){const [x,y]=at(...pts[i]),r=(j===0?2.7:1.9)*m;c.fillStyle=paper;c.fillRect(x-r,y-r,2*r,2*r);c.lineWidth=1*m;c.strokeRect(x-r,y-r,2*r,2*r)}
   // red signals running through the lines
   const s=mod(u*2.3+j*.27),n=Math.floor(s*(pts.length-1));if(pts[n]){const [x,y]=at(...pts[n]);c.fillStyle=R;c.beginPath();c.arc(x,y,3.1*m,0,7);c.fill()}
  }
  if(u>.24){
   const [x,y]=at(.5,1.02),r=(9+13*clamp((u-.24)*2))*m
   c.strokeStyle=R;c.lineWidth=1.3*m;for(let i=0;i<4;i++){const a=i*Math.PI/2+.785;c.beginPath();c.moveTo(x+Math.cos(a-.35)*r,y+Math.sin(a-.35)*r);c.lineTo(x+Math.cos(a)*r*1.18,y+Math.sin(a)*r*1.18);c.lineTo(x+Math.cos(a+.35)*r,y+Math.sin(a+.35)*r);c.stroke()}
  }
 }else if(id==="words"){
  body(gone*.6,head,.17,.03);c.fillStyle=K;c.fill()
  path(.05+gone*.6,Math.max(.06+gone*.6,head*.93),.93,.004);c.strokeStyle=paper;c.lineWidth=1*m;c.stroke()
  c.textAlign="center";c.textBaseline="middle"
  for(let i=0;i<4;i++){
   const age=u-.07-i*.075;if(age<0)continue
   const [x,y]=at(.14+i*.24,1.02),k=1+1.5*(1-clamp(age*11))**2
   c.save();c.translate(x,y);c.scale(k,k);c.rotate(upright(c)+(i%2?.09:-.1))
   c.font="700 "+Math.round(27*m)+"px Gaegu,sans-serif"
   c.lineWidth=5.5*m;c.strokeStyle=paper;c.strokeText(letters[i],0,0)
   c.lineWidth=1.5*m;c.strokeStyle=c.fillStyle=i===3?R:K;c.strokeText(letters[i],0,0);c.fillText(letters[i],0,0);c.restore()
  }
 }
 c.restore()

 function blossom(x:number,y:number,r:number,a:number,fall:number,n:number){
  if(r<.4)return
  c.fillStyle=n%4===3?paper:R;c.strokeStyle=n%4===3?R:K;c.lineWidth=.7*m
  for(let j=0;j<5;j++){
   const q=a+j*1.2566,d=r*(.62+fall*(1.4+j*.5)),px=x+Math.cos(q)*d,py=y+Math.sin(q)*d+fall*fall*11
   c.beginPath();c.ellipse(px,py,r*.56,r*.46*(1-.5*fall*Math.abs(Math.sin(j+fall*9))),q+fall*4,0,7);c.fill();c.stroke()
  }
  if(!fall){c.fillStyle=n%4===3?R:paper;c.beginPath();c.arc(x,y,r*.27,0,7);c.fill()}
 }
 function crow(x:number,y:number,s:number,a:number,flap:number,n:number){
  c.save();c.translate(x,y);c.rotate(a);if(n%2)c.scale(-1,1);c.scale(s/10,s/10)
  const w=-9*flap
  c.fillStyle=K;c.beginPath();c.moveTo(12,-1);c.lineTo(8,-4);c.quadraticCurveTo(4,-5,2,-3)
  c.quadraticCurveTo(-3,w-4,-10,w-3);c.lineTo(-7,w*.6);c.lineTo(-10,w*.45);c.lineTo(-5,w*.2)
  c.lineTo(-13,3);c.lineTo(-8,3.5);c.lineTo(-11,6);c.quadraticCurveTo(0,5,6,1);c.closePath();c.fill()
  c.beginPath();c.moveTo(2,-2);c.quadraticCurveTo(6,w*.8-3,1,w-6);c.quadraticCurveTo(-3,w*.4,-2,-1);c.closePath();c.fill()
  c.fillStyle=R;c.beginPath();c.arc(8,-2.3,1,0,7);c.fill();c.restore()
 }
 function star(x:number,y:number,r:number,col:string){
  c.beginPath();for(let i=0;i<8;i++){const q=i*Math.PI/4,d=i%2?r*.27:r;c.lineTo(x+Math.cos(q)*d,y+Math.sin(q)*d)}
  c.closePath();c.fillStyle=col;c.fill();c.fillStyle=paper;c.beginPath();c.arc(x,y,r*.16,0,7);c.fill()
 }
}
// Letters and birds stay the right way up whatever direction the blow travels.
function upright(c:Pen){const m=c.getTransform();return -Math.atan2(m.b,m.a)}

export const warmStrip=(id=currentSlash())=>warmFury(id)
// One whole attack of one weapon in one trail. u runs 0..1 over half a second.
export function paintForm(c:Pen,id:string,weapon:string,R:number,sg:number,u:number,charge=0,shot=0,flip=1,foe=false,shift?:(i:number,s:Stroke)=>readonly [number,number]|undefined|null){
 if(u<0||u>=1)return
 if(id==="first"){
  if(flows(weapon)){
   const a=Math.sin(Math.PI*Math.min(1,u*1.5))
   // Whips round from the shoulder and stops across the front, always bulging at the target.
   const h=ease(u/.3),out=Math.max(0,(u-.5)/.5);c.save();c.globalAlpha*=1-out**1.6
   c.save();c.rotate(sg*(-3+1.75*h));sweep(c,R,sg,Math.min(1,.5+h*.6),blue,true,false);c.restore()
   if(u>.07){const k=ease((u-.07)/.3);c.save();c.globalAlpha*=.9;c.rotate(sg*(-2.7+1.5*k));sweep(c,R*.72,sg,Math.min(1,.3+k*.6),red,false,false);c.restore()}
   c.save();c.rotate(sg*(-.35+.35*h));bladeInk(c,weapon,R,sg,Math.max(.2,a));c.restore();c.restore();return
  }
  id="pen"
 }
 const list=strokesOf(weapon,charge,shot,foe)
 const one=(s:Stroke,i:number)=>{
  if(fury(id)){furyStroke(c,id,s,R,sg,u,i+shot,charge);paintEdge(c,"clean",weapon,s,R,sg,u,(shot*3+i*7)%50+1,slashTone(id));return}
  if(EDGES.has(id))paintEdge(c,id,weapon,s,R,sg,u,(shot*3+i*7)%50+1)
  // The other trails keep their own marks and time; each stroke simply starts when the weapon does.
  else{const v=Math.min(.999,(u-s.at)*(.24/s.run)**.5/(1-s.at*.6));c.save();if(s.w<.7)c.globalAlpha*=.85;paintSlash(c,id,R,R,sg,v,(shot*3+i*7)%50+1,s.path);c.restore()}
  // Whatever the picture, a hard ballpoint edge leads it.
  if(id!=="pen"&&!EDGES.has(id))paintEdge(c,"bone",weapon,s,R,sg,u,(shot*3+i*7)%50+1,slashTone(id))
 }
 for(const [i,s] of list.entries()){
  if(u<s.at)continue
  const d=shift?.(i,s);if(d===null)continue;c.save();if(d)c.translate(d[0],d[1]);one(s,i);c.restore()
 }
}

// Trails run on their own clock. A hit pause must not freeze the stroke halfway,
// and the beast is drawn over the crowd it bites.
type Live={owner:Owner,shot:number,at:number,angle:number,R:number,sg:number,id:string,weapon:string,charge:number,left?:([number,number]|undefined)[],pin?:[number,number],past?:boolean,stop?:number}
const live:Live[]=[]
export function clearSwing(owner?:object){for(let i=live.length-1;i>=0;i--)if(!owner||live[i].owner===owner)live.splice(i,1)}
// The cut stays on the page after the blade has passed (대표 2026-12-25: 잔상이 너무 빨리 사라져). The blow itself keeps its speed:
// only the time after the last stroke has landed runs slower, and from then on the mark lies where it was made, not on the runner.
// The sold and the bare cuts close fast by nature and need the most; the older drawn trails were already slow to go.
const linger=(id:string)=>fury(id)||EDGES.has(id)?.3:.5
const landedAt=(l:Live)=>l.id==="first"?.5:Math.min(.66,Math.max(...strokesOf(l.weapon,l.charge,l.shot,(l.owner as {isPlayer?:boolean}).isPlayer===false).map(s=>s.at+s.run)))
const setDown=(l:Live)=>{if(l.past)return;l.past=true;l.stop=(state.time-l.at)/SPAN;l.pin??=[l.owner.x,l.owner.y]}
export function leaveSwing(owner:object){for(const l of live)if(l.owner===owner)setDown(l)}
const fresh=(l:Live)=>!l.past&&state.time-l.at<SPAN
export const swingLive=()=>live.some(l=>fresh(l)&&(l.owner as {isPlayer?:boolean}).isPlayer!==false)
export const swingOf=(p:object)=>live.find(l=>l.owner===p&&fresh(l))
export function trackSwing(p:Owner,weapon:string,reach:number,mine:boolean){
 if(p.dashTime<=0||p.power<=0||live.some(l=>l.owner===p&&l.shot===p.shot))return
 // The last two marks go on fading under the new one.
 const mine0=live.filter(l=>l.owner===p);for(const l of mine0)setDown(l);if(mine0.length>2)live.splice(live.indexOf(mine0[0]),1)
 const f=p as unknown as Fighter,u=clock(f)
 live.push({owner:p,shot:p.shot,at:state.time-u*SPAN,angle:p.dashAngle,R:sizeOf(f,reach),sg:side(weapon,f),id:mine?currentSlash():"pen",weapon,charge:p.charge??0})
}
export function paintSwing(c:Pen){
 for(let i=live.length-1;i>=0;i--){
  const l=live[i],raw=(state.time-l.at)/SPAN,end=Math.min(landedAt(l),l.stop??9),u=raw<=end?raw:end+(raw-end)*linger(l.id)
  if(raw>end)l.pin??=[l.owner.x,l.owner.y]
  const [ox,oy]=l.pin??[l.owner.x,l.owner.y]
  if(u>=1||u<0){live.splice(i,1);continue}
  // Two blades cut on the run: every finished stroke stays where it was made while the next one is already further on.
  const co=Math.cos(l.angle),si=Math.sin(l.angle),left=l.left??=[]
  // A stroke that had not begun when the blow was put away never appears.
  const shift=paired(l.weapon)||l.stop!==undefined?(i:number,s:Stroke)=>{if(l.stop!==undefined&&s.at>=l.stop)return null;if(!paired(l.weapon))return;if(!l.pin&&u<s.at+s.run*.8){left[i]=undefined;return}const at=left[i]??=[ox,oy],dx=at[0]-ox,dy=at[1]-oy;return [dx*co+dy*si,dy*co-dx*si] as const}:undefined
  c.save();c.translate(ox,oy);c.rotate(l.angle)
  paintForm(c,l.id,l.weapon,l.R,l.sg,u,l.charge,l.shot,Math.cos(l.angle)<-.01?-1:1,(l.owner as {isPlayer?:boolean}).isPlayer===false,shift);c.restore()
 }
}
