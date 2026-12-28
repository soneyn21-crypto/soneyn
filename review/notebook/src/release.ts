import {deedLive} from "./myth"
import {EDGES} from "./edges"
import {fury,furyOutburst} from "./fury"
import {bladeInk} from "./bladeInk"
import {waveRadius} from "./engine"
import {ink,red,blue,paper,sweep} from "./ink"
import {currentEffect} from "./effectLoadout"
import {penColor} from "./effectInk"
import {currentSlash} from "./slashes"
import {state} from "./state"
// A gathered blow lets go of everything at once. Each trail throws its own things out of the blade
// on every side, and their front is the ring that really cuts.
type Pen=CanvasRenderingContext2D
type Live={x:number,y:number,a:number,R:number,q:number,at:number,id:string,shot:number,weapon:string}
let live:Live|undefined,seen=-1
const LIFE=.62,W="#fffdf4",K="#0c0c12",R="#d3101f",B="#0f3fc4"
const clamp=(v:number)=>Math.min(1,Math.max(0,v))
const noise=(n:number)=>{const v=Math.sin(n*91.7+47.3)*43758.5453;return v-Math.floor(v)}
// The wielder's named move bursts in the look of the worn cut, bigger than any plain release.
let move:Live|undefined
export function skillBurst(p:{shot:number,dashAngle:number},f:{x:number,y:number}){
 if(state.rough)return
 move={x:f.x,y:f.y,a:p.dashAngle,R:122,q:1,at:state.time+.03,id:currentSlash(),shot:p.shot+7,weapon:state.equippedWeapon}
 state.shake=Math.max(state.shake,9)
}
export function clearRelease(){live=move=undefined;seen=-1}
export function trackRelease(){
 const p=state.player
 if(!p||state.mode==="battle"||state.rough||p.shot===seen||!p.releaseRing||!p.charge||p.dashTime<=0)return
 seen=p.shot;live={x:p.releaseRing.x,y:p.releaseRing.y,a:p.dashAngle,R:p.releaseRing.r,q:p.charge,at:state.time-(.42-p.dashTime),id:currentSlash(),shot:p.shot,weapon:state.equippedWeapon}
}
export function paintOutburst(c:Pen){
 trackRelease()
 if(currentSlash()==="pen"&&deedLive()){live=move=undefined;return}
 if(move){const t=(state.time-move.at)/(LIFE*1.15);if(t>=1)move=undefined;else if(t>=0){c.save();c.translate(move.x,move.y);outburst(c,move.id,move.weapon,move.R,1,move.a,t,move.shot%50,-1);c.restore()}}
 const l=live;if(!l)return
 const t=(state.time-l.at)/LIFE
 if(t<0||t>=1){live=undefined;return}
 const wave=state.player&&state.player.shot===l.shot?waveRadius(state.player):0
 c.save();c.translate(l.x,l.y);outburst(c,l.id,l.weapon,l.R,l.q,l.a,t,l.shot%50,wave);c.restore()
}
// t runs 0..1. The front reaches R at about a third and what flies drifts on a little further.
export function outburst(c:Pen,id:string,weapon:string,size:number,q:number,aim:number,t:number,seed:number,wave=0){
 const go=1-(1-clamp(t/.36))**1.9,front=Math.max(wave,size*go)+size*.2*clamp((t-.3)/.7),out=clamp((t-.5)/.5),open=(1-out)**1.5
 const full=q>.8,n=(many:number)=>Math.round(many*(.45+.55*q)),rnd=(k:number)=>noise(k+seed*13.7)
 const pen=currentEffect("pen"),I=penColor(pen,ink),U=penColor(pen,blue),V=penColor(pen,red)
 const each=(count:number,fn:(a:number,d:number,i:number)=>void,lag=.34)=>{
  for(let i=0;i<count;i++){const a=aim+i/count*Math.PI*2+(rnd(i)-.5)*4.2/count,d=front*(1-lag*rnd(i+40));fn(a,d,i)}
 }
 const put=(a:number,d:number,turn:number,fn:()=>void)=>{c.save();c.rotate(a);c.translate(d,0);c.rotate(turn);fn();c.restore()}
 const lens=(from:number,to:number,wide:number,col:string,fat=.4)=>{const m=from+(to-from)*fat;c.beginPath();c.moveTo(from,0);c.lineTo(m,-wide);c.lineTo(to,0);c.lineTo(m,wide);c.closePath();c.fillStyle=col;c.fill()}
 // A spike whose point rides the front and whose root is dragged after it.
 const spikes=(count:number,wide:number,cols:string[],core=false,long=.62)=>each(count,(a,d,i)=>{c.save();c.rotate(a);const from=d*(1-long*(.55+.45*rnd(i+9))*(1-.72*out));lens(from,d*1.06,wide*(.6+.8*rnd(i+5))*open,cols[i%cols.length]);if(core&&i%2===0)lens(from+(d-from)*.2,d*1.02,wide*.32*open,W);c.restore()},.24)
 const say=(text:string,px:number,col:string)=>{c.font="700 "+Math.round(px)+"px Gaegu,sans-serif";c.textAlign="center";c.textBaseline="middle";c.lineJoin="round";c.lineWidth=px*.22;c.strokeStyle=W;c.strokeText(text,0,0);c.fillStyle=c.strokeStyle=col;c.lineWidth=px*.05;c.strokeText(text,0,0);c.fillText(text,0,0)}
 const big=.75+.5*q
 c.save();c.lineJoin="miter"
 if(id==="crows"){
  // The whole murder breaks out at once, wheeling as it goes.
  spikes(n(26),1.8,[K,K,R])
  each(n(30),(a,d,i)=>{const far=d*(1+.6*rnd(i+3)*t),s=(5.5+6.5*rnd(i+6)**2)*big*Math.min(1,t*7)*(1-.6*out)
   c.save();c.rotate(a+.55*t*(i%2?1:.6));c.translate(far,0);c.rotate(.5);crow(c,s,Math.sin(t*46+i*1.7));c.restore()},.72)
  each(n(20),(a,d,i)=>put(a+.4,d*.9,t*9+i,()=>{c.beginPath();c.ellipse(0,0,5*big*open,1.4*big,0,0,7);c.fillStyle=i%5?K:R;c.fill()}),.8)
 }else if(id==="plum"){
  spikes(n(12),2,[K,R])
  each(n(46),(a,d,i)=>{c.save();c.rotate(a+.7*t);c.translate(d*(1+.15*rnd(i)),0);c.rotate(t*8+i);c.scale(1,.45+.55*Math.abs(Math.sin(t*11+i)));const r=(4+4.5*rnd(i+4))*big*(1-.6*out)
   c.beginPath();c.moveTo(-r,0);c.quadraticCurveTo(-r*.2,-r*1.15,r,-r*.24);c.lineTo(r*.7,0);c.lineTo(r,r*.24);c.quadraticCurveTo(-r*.2,r*1.15,-r,0);c.fillStyle=i%5===3?W:R;c.fill();c.strokeStyle=i%5===3?R:K;c.lineWidth=.9;c.stroke();c.restore()},.7)
 }else if(id==="coins"){
  spikes(n(16),2.2,[K,B])
  each(n(26),(a,d,i)=>put(a,d,-a+rnd(i)*2,()=>{const r=(7+4*rnd(i+4))*big*(1-.5*out),k=.25+.75*Math.abs(Math.cos(t*17+i));c.scale(1,k);c.beginPath();c.arc(0,0,r,0,7);c.fillStyle=i%4===1?R:K;c.fill();c.beginPath();c.arc(0,0,r*.78,0,7);c.strokeStyle=W;c.lineWidth=1.3;c.stroke();c.fillStyle=W;c.fillRect(-r*.3,-r*.3,r*.6,r*.6)}),.5)
 }else if(id==="torn"){
  // The page bursts: sharp scraps with the ruled line still on them.
  spikes(n(10),4.5,[K],true)
  each(n(24),(a,d,i)=>put(a,d,t*7*(i%2?1:-1)+i,()=>{const s=(9+10*rnd(i+2))*big*(1-.55*out);c.scale(1,.35+.65*Math.abs(Math.cos(t*10+i)));c.beginPath();c.moveTo(-s,-s*.35);c.lineTo(s*.1,-s*.8);c.lineTo(s*1.25,.05*s);c.lineTo(0,s*.5);c.closePath();c.fillStyle="#fffef8";c.fill();c.strokeStyle=K;c.lineWidth=1.5;c.stroke();c.beginPath();c.moveTo(-s*.6,-.1*s);c.lineTo(s*.8,0);c.strokeStyle=i%3?B:R;c.lineWidth=.9;c.stroke()}),.55)
 }else if(id==="stars"){
  const count=n(18),pts:[number,number][]=[]
  each(count,(a,d)=>pts.push([Math.cos(a)*d,Math.sin(a)*d]),.36)
  c.strokeStyle=B;c.lineWidth=1.8*open+.2;c.beginPath();pts.forEach(([x,y],i)=>{const e=pts[(i+1)%count];c.moveTo(x,y);c.lineTo(...e);if(i%3===0){c.moveTo(0,0);c.lineTo(x,y)}});c.stroke()
  pts.forEach(([x,y],i)=>{const r=(i%4===0?22:13)*big*(1-.7*out);c.save();c.translate(x,y);c.beginPath();for(let j=0;j<8;j++){const e=j*Math.PI/4+t,k=j%2?r*.2:r;c.lineTo(Math.cos(e)*k,Math.sin(e)*k)}c.closePath();c.fillStyle=i%4===0?R:i%3?B:K;c.fill();c.restore()})
 }else if(id==="circuit"){
  // Signals race out along square traces and light the terminals.
  const count=n(18)
  for(let i=0;i<count;i++){const a=aim+i/count*Math.PI*2,step=size*(.3+.3*rnd(i)),side=(i%2?1:-1)*size*.1,d=front*(1-.2*rnd(i+3)),s=Math.min(d,step),e=clamp((d-step)/Math.abs(side))*side,f=Math.max(step,d)
   c.save();c.rotate(a);c.lineWidth=(i%3?2:3.4)*open+.2;c.strokeStyle=i%3?B:K;c.beginPath();c.moveTo(front*.8*out,0);c.lineTo(s,0);if(d>step){c.lineTo(step,e);c.lineTo(f,e)}c.stroke();const r=(i%3?3.4:5.4)*big*(1-.6*out);c.fillStyle=i%4===1?R:W;c.fillRect(f-r,e-r,r*2,r*2);c.lineWidth=1.6;c.strokeRect(f-r,e-r,r*2,r*2);c.restore()}
 }else if(id==="words"){
  spikes(n(18),4,[K,K,R],true)
  each(full?12:8,(a,d,i)=>{c.save();c.translate(Math.cos(a)*d*.92,Math.sin(a)*d*.92);const s=(1+1.2*(1-clamp(t*5)))*(1-.8*out);c.scale(s,s);c.rotate((rnd(i)-.5)*.5);say("일도양단"[i%4],34*big,i%4===3?R:K);c.restore()},.15)
 }else if(id==="protractor"){
  c.strokeStyle=B;c.lineWidth=2.4*open+.2;c.beginPath();c.arc(0,0,front,0,7);c.stroke();c.beginPath()
  for(let i=0;i<72;i++){const a=aim+i*Math.PI/36,k=i%6===0?.8:.92;c.moveTo(Math.cos(a)*front*k,Math.sin(a)*front*k);c.lineTo(Math.cos(a)*front*1.02,Math.sin(a)*front*1.02)}c.strokeStyle=K;c.lineWidth=1.5*open+.1;c.stroke()
  spikes(n(12),2.6,[R,K]);for(let i=0;i<6;i++){const a=aim+i*Math.PI/3;c.save();c.translate(Math.cos(a)*front*1.12,Math.sin(a)*front*1.12);c.scale(1-.7*out,1-.7*out);say(i*60+"°",20*big,i?K:R);c.restore()}
 }else if(id==="doodle"){
  each(n(12),(a,d,i)=>{c.save();c.rotate(a);c.beginPath();const from=d*.75*out,N=54;for(let j=0;j<=N;j++){const x=from+(d-from)*j/N,r=(4+9*j/N)*big*(1-.6*out);c.lineTo(x+Math.cos(j*.7)*r,Math.sin(j*.7)*r)}c.strokeStyle=[B,K,R][i%3];c.lineWidth=2;c.stroke();lens(d,d+20*big*open,3.5,[B,K,R][i%3],.2);c.restore()},.3)
 }else if(id==="eraser"){
  each(n(16),(a,d,i)=>{c.save();c.rotate(a);const from=d*(.25+.6*out),w=(9+8*rnd(i))*big*open;lens(from,d*1.08,w+1.6,K);lens(from+3,d*1.06,w,W);c.restore()},.2)
  each(n(40),(a,d,i)=>put(a,d,i+t*6,()=>{const r=(3+4*rnd(i))*big*(1-.6*out);c.beginPath();c.ellipse(0,0,r*1.5,r*.55,0,0,7);c.fillStyle=i%4?"#8f8d92":R;c.fill()}),.5)
 }else if(id==="claw"){
  // Five beasts strike outwards, three talons each.
  for(let i=0;i<(full?7:5);i++){c.save();c.rotate(aim+i*Math.PI*2/(full?7:5));for(const j of [-1,0,1]){c.save();c.rotate(j*.15);c.beginPath();const a=front*(.22+.62*out),b=front*(j?1:1.12),w=(j?7:10)*big*open;c.moveTo(a,0);c.quadraticCurveTo((a+b)/2,-w*2.6,b,w);c.quadraticCurveTo((a+b)/2,-w*.5,a,0);c.fillStyle=R;c.fill();c.strokeStyle=K;c.lineWidth=1.8*open+.1;c.stroke();c.restore()}c.restore()}
  spikes(n(12),2,[K])
 }else if(id==="brush"){
  each(n(22),(a,d,i)=>{c.save();c.rotate(a);const w=(3+13*rnd(i+2)**2)*big*open;lens(d*(.12+.75*out),d*1.12,w*.8,K,.42);if(i%3===0)lens(d*(.3+.6*out),d*.96,w*.2,W);lens(d*1.12,d*1.2+w,w*.2,i%4?K:R);c.restore()},.34)
 }else if(EDGES.has(id)){
  if(id==="flash"){spikes(n(9),7.5*big,[K],true,1.2);spikes(n(9),4*big,[K],false,1);spikes(n(28),2,[K,K,R])}
  else if(id==="rend"){
   for(let i=0;i<n(11);i++){c.save();c.rotate(aim+i*.571*11/n(11)+(rnd(i)-.5)*.2);const a=front*(.1+.75*out),b=front*(.95+.2*rnd(i)),w=17*big*open;for(const [k,col] of [[1,K],[.68,R]] as const){c.beginPath();c.moveTo(a,0);for(let j=1;j<7;j++){c.lineTo(a+(b-a)*(j/7),-w*k*1.25*Math.sin(Math.PI*j/7)**.7);c.lineTo(a+(b-a)*(j/7-.05),-w*k*.55*Math.sin(Math.PI*j/7)**.7)}c.lineTo(b,0);c.quadraticCurveTo((a+b)/2,w*.8*k,a,0);c.fillStyle=col;c.fill()}c.restore()}
   spikes(n(20),3,[R,K])
  }else if(id==="frost"){spikes(n(54),3.6*big,[B,B,K,B],true,.8)}
  else if(id==="storm"){
   // Straight cuts across the whole circle, one after another, all shutting together.
   for(let i=0;i<n(20);i++){const born=.02+.3*i/n(20);if(t<born)continue;const a=rnd(i)*Math.PI*2,off=(rnd(i+7)-.5)*size*1.35,half=Math.sqrt(Math.max(.05,1-(off/size)**2))*size*1.12*(1.5-.5*clamp((t-born)*14));c.save();c.rotate(a);c.translate(0,off);const w=(4+7*rnd(i+3))*open*big;lens(-half,half,w,[K,K,R,K,B][i%5],.5);lens(-half*.8,half*.8,w*.32,W,.5);c.restore()}
  }else{
   // The page cracks from the centre and the pieces lift.
   each(n(13),(a,d,i)=>{c.save();c.rotate(a);for(const [k,col] of [[1.35,K],[1.12,W],[.6,K]] as const){c.beginPath();const w=15*big*open*k,N=6;c.moveTo(d*.05,0);for(let j=1;j<N;j++)c.lineTo(d*j/N,(j%2?-1:.35)*w*(1-j/N*.45)*(.6+rnd(i*7+j)));c.lineTo(d*1.1,0);for(let j=N-1;j>0;j--)c.lineTo(d*j/N,((j%2?-1:.35)+.85)*w*(1-j/N*.45)*(.6+rnd(i*7+j)));c.closePath();c.fillStyle=col;c.fill()}c.restore()},.12)
   spikes(n(18),2.4,[R,K])
  }
 }else if(fury(id))furyOutburst(c,id,Math.max(size,wave),q,aim,t,seed,wave<0)
 else{
  // Ballpoint: great round cuts thrown out one behind the other, and a storm of loose strokes.
  spikes(n(34),3.2,[I,U,V,U])
  for(let i=0;i<(full?3:2);i++){const e=t-i*.09;if(e<=0)continue;const k=1-(1-clamp(e/.36))**1.9;c.save();c.rotate(aim+i*2.1+(i%2?1:-1)*(1.9-1.1*Math.min(1,e*2)));c.globalAlpha*=clamp((1-e)*2.2);sweep(c,size*k*(1-.16*i),i%2?-1:1,1,i%2?V:U,true,false);if(!i&&full)bladeInk(c,weapon,size*k,1,1);c.restore()}
 }
 c.restore()
}
function crow(c:Pen,s:number,flap:number){
 // Seen from above, beak first, wings beating on both sides.
 c.save();c.scale(s/10,s/10);const w=.62+.38*flap
 c.beginPath();c.moveTo(18,0);c.lineTo(10,-2.8)
 for(const k of [-1,1]){
  if(k>0)c.lineTo(-5,2.2)
  const tip=():void=>{c.lineTo(-13,23*w*k);c.lineTo(-7.5,17*w*k);c.lineTo(-11.5,16*w*k);c.lineTo(-5.5,11*w*k);c.lineTo(-8,9.5*w*k)}
  if(k<0){c.quadraticCurveTo(8,-14*w,-13,-25*w);tip();c.lineTo(-4,-2.4);c.lineTo(-17,-4);c.lineTo(-14,0);c.lineTo(-17,4)}
  else{c.lineTo(-8,9.5*w);c.lineTo(-5.5,11*w);c.lineTo(-11.5,16*w);c.lineTo(-7.5,17*w);c.lineTo(-13,25*w);c.quadraticCurveTo(8,14*w,10,2.8)}
 }
 c.closePath()
 c.lineJoin="round";c.strokeStyle=paper;c.lineWidth=1.8;c.stroke();c.fillStyle=K;c.fill()
 c.fillStyle=R;c.fillRect(9,-1.7,2.2,1.1);c.fillRect(9,.6,2.2,1.1);c.restore()
}
