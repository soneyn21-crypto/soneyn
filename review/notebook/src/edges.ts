import {schoolOf} from "./affinity"
import {along,ease,type Stroke} from "./forms"
import {state} from "./state"
type Pen=CanvasRenderingContext2D
// Bare ballpoint cuts: no picture, only shapes that come to a point. Raw black, red and blue on white.
// A cut lands at full size, holds for a breath, then shuts like a blade. It never fades.
const K="#0c0c12",R="#d3101f",B="#0f3fc4",W="#fffdf4"
export const EDGES=new Set(["flash","rend","frost","storm","rift"])
export const edgeTone:Record<string,string>={flash:K,rend:R,frost:B,storm:K,rift:R}
const clamp=(v:number)=>Math.min(1,Math.max(0,v))
const noise=(n:number)=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)}
// What each family of weapon does to a cut: weight, how much lies on the inner side, extra needles.
function manner(weapon:string){
 const s=schoolOf.get(weapon)??"sword"
 return {point:s==="pole",slam:s==="blunt",links:s==="chain",
  heft:({blunt:1.34,sweep:1.2,ji:1.16,saber:1.04,sword:.94,pole:.8,chain:.9,ward:.84,twin:.8,short:.78} as Record<string,number>)[s]??1,
  wind:({sweep:9,ji:8,saber:7,pole:9,twin:4,short:4} as Record<string,number>)[s]??6}
}
export function paintEdge(c:Pen,id:string,weapon:string,s:Stroke,size:number,sg:number,u:number,seed:number,tone=R){
 const t=u-s.at;if(t<0)return
 const m=manner(weapon),bend=Math.abs(s.path.a[s.path.n]-s.path.a[0]),h=ease(t/s.run),after=clamp((t-s.run)/.27),shut=clamp((after-.3)/.7),open=(1-shut)**1.7
 if(shut>=1)return
 const turn=s.path.turn||1,straight=!s.path.turn||m.point,w=Math.min(1.15,s.w+.12)*m.heft*(bend>3.2?.6:1),rnd=(n:number)=>noise(n+seed*17.3)
 const spot=(q:number)=>{const [x,y]=along(s.path,q),[p,r]=along(s.path,q-.045),[f,g]=along(s.path,q+.045);return [(x*2+p+f)/4,(y*2+r+g)/4,Math.atan2(g-r,f-p)]}
 const at=(q:number,o:number):[number,number]=>{const [x,y,a]=spot(q);return [(x+Math.sin(a)*o*turn)*size,(y-Math.cos(a)*o*turn)*size*sg]}
 // The point runs past the end of the swing, the tail is pulled after it.
 const front=h+.05+.17*after**.5,back=-.13+.62*shut
 // One sharp-ended body. Teeth on the inner side are swept back like torn ink.
 function blade(q0:number,q1:number,o:number,out:number,inn:number,peak=.7,teeth=0,salt=0){
  if(q1-q0<.02)return
  const N=Math.min(64,28+Math.round(bend*6)),prof=(q:number)=>q<peak?(q/peak)**.85:((1-q)/(1-peak))**.8
  c.beginPath()
  for(let i=0;i<=N;i++){const q=i/N;c.lineTo(...at(q0+(q1-q0)*q,o+out*prof(q)))}
  for(let i=N;i>=0;i--){
   const q=i/N,d=inn*prof(q)
   if(teeth&&i%2&&i>3&&i<N-1)c.lineTo(...at(q0+(q1-q0)*(q-.05-.09*rnd(i+salt)),o-d-teeth*prof(q)*(.35+rnd(i*3+salt))))
   else c.lineTo(...at(q0+(q1-q0)*q,o-d))
  }
  c.closePath()
 }
 const fill=(col:string)=>{c.fillStyle=col;c.fill()}
 const needle=(q0:number,q1:number,o:number,wide:number,col:string)=>{blade(q0,q1,o,wide/2,wide/2,.62);fill(col)}
 // A straight splinter in page units, sharp at both ends.
 function spike(x:number,y:number,a:number,len:number,wide:number,col:string,lead=.25){
  const cx=Math.cos(a),cy=Math.sin(a);c.beginPath();c.moveTo(x-cx*len*lead,y-cy*len*lead);c.lineTo(x-cy*wide,y+cx*wide);c.lineTo(x+cx*len,y+cy*len);c.lineTo(x+cy*wide,y-cx*wide);c.closePath();fill(col)
 }
 const heading=(q:number)=>{const [x,y]=at(q-.02,0),[p,r]=at(q+.02,0);return Math.atan2(r-y,p-x)}
 // Lines of rushing air: long, thin, outside the cut and ahead of it.
 function gale(n:number,cols:string[],spread=.3){
  for(let i=0;i<n;i++){
   const long=.28+.42*rnd(i),end=front+.16*rnd(i+9)-.1,o=(straight?(i%2?1:-1)*(.1+spread*rnd(i+4)):.1*rnd(i+2)+(i%3?spread*rnd(i+4):-.24-.3*rnd(i+4)))*w
   needle(Math.max(back,end-long),end,o,(.012+.026*rnd(i+6))*open,cols[i%cols.length])
  }
 }
 // Splinters thrown off along the travel of the blade.
 function chips(n:number,cols:string[],far=.5){
  const go=clamp((t-s.run*.35)/.3);if(go<=0)return
  for(let i=0;i<n;i++){
   const q=.25+.8*rnd(i+31);if(q>h+.06)continue
   const [x,y]=at(q,(.08+far*go*(.4+rnd(i+33)))*(straight&&i%2?-1:1)),a=heading(q)+(rnd(i+35)-.5)*1.1
   spike(x,y,a,size*(.08+.2*rnd(i+37))*(1-.6*shut),size*(.008+.016*rnd(i+39))*open,cols[i%cols.length])
  }
 }
 const spans:[number,number][]=m.links?[0,1,2,3].map(i=>{const L=(front-back)/4;return [back+L*i-.03,back+L*(i+1)+.05]}):[[back,front]]
 const both=straight?.55:.12
 c.save();c.lineJoin="miter"

 if(id==="clean"){
  // The everyday blow of a sold cut: one keen line of the blade, white at its heart, closed by a dark edge. What the cut is made of lies thinly behind it (fury.ts).
  gale(3,[tone,K,tone],.2)
  for(const [a,b] of spans){blade(a,b,.03*w,.062*w*(both>.3?.9:1)*open,.088*w*open,.74);fill(K);blade(a+.03,b-.012,.03*w,.045*w*(both>.3?.9:1)*open,.064*w*open,.76);fill(W);blade(a+.1,b-.03,.052*w,.012*w*open,.018*w*open,.8);fill(tone)}
 }else if(id==="bone"){
  // Laid over the drawn trails: speed lines, one keen black edge and its glint.
  gale(m.wind,[K,tone,K],.34)
  for(const [a,b] of spans){blade(a,b,.03*w,.05*w*(both>.3?1:.8)*open,.085*w*open,.76,.05*w*open);fill(K);blade(a+.06,b+.03,.035*w,.02*w*open,.022*w*open,.82);fill(W)}
  needle(back+.16,front+.1,.13*w,.016*open,tone)
 }else if(id==="flash"){
  // 흑섬: a slab of black, split by a white edge.
  gale(m.wind,[K,K,R])
  for(const [i,[a,b]] of spans.entries()){
   blade(a,b,0,.24*w*both*open,.27*w*open,.72,.17*w*open,i*40);fill(K)
   for(let j=0;j<6;j++)needle(a+(b-a)*(.12+.3*rnd(j+50)),a+(b-a)*(.6+.35*rnd(j+53)),-(.05+.2*rnd(j+56))*w*open,.013*open,W)
   blade(a+.05,b+.02,.012*w,.036*w*open,.03*w*open,.8);fill(W)
  }
  needle(back+.1,front+.09,(straight?.17:.075)*w,.02*open,R)
 }else if(id==="rend"){
  // 혈참: red torn open, black claws on its rim.
  gale(m.wind,[R,K,R],.36)
  for(const [i,[a,b]] of spans.entries()){
   blade(a-.04,b+.05,.015,.3*w*both*open,.3*w*open,.68,.3*w*open,i*31);fill(K)
   blade(a,b,0,.22*w*both*open,.25*w*open,.72,.21*w*open,i*31+7);fill(R)
   blade(a+(b-a)*.3,b-.01,-.03*w,.025*w*open,.075*w*open,.75);fill(K)
   blade(a+.1,b+.03,.03*w,.03*w*open,.014*w*open,.82);fill(W)
  }
  chips(16,[R,R,K],.55)
 }else if(id==="frost"){
  // 청뢰: not one cut but a sheaf of them, each as thin as paper.
  gale(m.wind+4,[B,B,K],.42)
  for(let i=0;i<9;i++){
   const o=(straight?(i-4)*.062:.14-i*.062)*w*(1+.5*shut),a=back+.34*rnd(i+60),b=front+.24*rnd(i+63)-.04*Math.abs(i-3)
   blade(a,b,o,.02*w*open,(.028+.034*rnd(i+65))*w*open,.55+.35*rnd(i+66));fill(i===3?K:i%5===4?K:B)
  }
  blade(back+.06,front+.1,straight?0:.02*w,.04*w*open,.04*w*open,.8);fill(W)
  needle(back+.2,front+.14,(straight?.05:.065)*w,.018*open,B);needle(back+.2,front+.12,(straight?-.05:-.025)*w,.018*open,K)
  chips(9,[B,K],.45)
 }else if(id==="storm"){
  // 난참: the first cut is only the signal; a dozen more cross it before it closes.
  for(const [i,[a,b]] of spans.entries()){
   blade(a,b,0,.1*w*open*(straight?1:.5),.15*w*open,.74,.1*w*open,i*23);fill(K)
   blade(a+.05,b+.02,.008,.018*w*open,.02*w*open,.8);fill(W)
  }
  const n=m.slam?9:m.point?8:12
  for(let i=0;i<n;i++){
   const born=s.run*(.25+.95*i/n);if(t<born)continue
   const q=m.point?.45+.6*rnd(i+80):.12+.9*((i*.618+rnd(1))%1);if(q>h+.12)continue
   const [x,y]=at(q,(rnd(i+82)-.5)*.3),a=heading(q)+(i%2?1:-1)*(m.point?.3+.35*rnd(i+84):.55+.75*rnd(i+84)),pop=1+.5*(1-clamp((t-born)/.05))
   const len=size*(.55+.65*rnd(i+86))*w*(1-.35*shut)*pop,wide=size*(.018+.026*rnd(i+88))*open,col=i%4===1?R:i%4===3?B:K
   c.save();spike(x,y,a,len,wide,col,.62);if(i%2===0)spike(x,y,a,len*.8,wide*.34,W,.5);c.restore()
  }
  gale(5,[K,R,B],.4)
 }else{
  // 열공: the page itself is cut. White lips curl back from a black gap, then it snaps shut.
  gale(m.wind,[K,R])
  for(const [i,[a,b]] of spans.entries()){
   const gap=open*(1+.35*clamp(after*3))
   blade(a-.03,b+.03,.02,.36*w*(straight?.8:.7)*gap,.36*w*gap,.6,.1*w*gap,i*19);fill(K)
   blade(a-.02,b+.02,.02,.325*w*(straight?.8:.7)*gap,.315*w*gap,.6,.09*w*gap,i*19);fill(W)
   blade(a+.02,b,0,.15*w*(straight?.8:.7)*gap,.17*w*gap,.62);fill(K)
   for(let j=0;j<7;j++)needle(a+(b-a)*(.18+.4*rnd(j+70)),a+(b-a)*(.5+.42*rnd(j+73)),(.1-.24*rnd(j+76))*w*gap,.011*open,j%3?R:W)
   needle(a+.05,b+.08,(straight?.33:.3)*w*gap,.014*open,R)
  }
  chips(12,[W,K,R],.6)
 }
 // Where the weapon type speaks for itself.
 if(m.point&&h>.7){
  // A thrust bursts forward from the tip.
  const [x,y]=at(1.0,0),a=heading(1),g=clamp((h-.7)/.3)
  for(let i=0;i<9;i++)spike(x,y,a+(i-4)*.17*(1+.2*rnd(i+90)),size*(.2+.42*rnd(i+91))*(i===4?1.5:1)*g,size*.021*open,i===4?K:i%3===1?R:id==="frost"?B:K,.05)
 }
 if(m.slam&&after>0&&s.beast){
  // A heavy head drives needles out of the ground.
  const [x,y]=at(1,0),g=clamp(after*5)
  for(let i=0;i<14;i++)spike(x,y,i*.4488+rnd(i+95)*.3,size*(.3+.5*rnd(i+96))*g,size*.032*open,i%4===1?(id==="frost"?B:R):K,.02)
  for(let i=0;i<6;i++)spike(x,y,i*1.047+.2,size*.3*g,size*.018*open,W,.02)
 }
 c.restore()
}

// The mark left on whoever is cut: one line straight through the body, open for a blink.
type Mark={x:number,y:number,a:number,at:number,len:number,id:string,tone:string,heavy:boolean,point:boolean}
const marks:Mark[]=[]
export function clearMarks(){marks.length=0}
export function markCut(x:number,y:number,angle:number,weapon:string,id:string,force:number,tone=edgeTone[id]??K){
 if(marks.length>9)marks.shift()
 const m=manner(weapon),k=marks.length
 marks.push({x,y,a:angle+(m.point?(k%3-1)*.12:(k%2?1:-1)*(.62+.35*noise(state.time*60+k))),at:state.time,len:(58+66*Math.min(1,force))*Math.min(1.25,m.heft),id,tone,heavy:m.slam,point:m.point})
}
export function paintMarks(c:Pen){
 for(let i=marks.length-1;i>=0;i--){
  const m=marks[i],t=(state.time-m.at)/.24
  if(t>=1||t<0){marks.splice(i,1);continue}
  const go=ease(t/.2),shut=clamp((t-.38)/.62),open=(1-shut)**1.8,tone=m.tone,L=m.len*(go+.25*shut)
  const lens=(len:number,wide:number,col:string,lead=-.42)=>{c.beginPath();c.moveTo(len*lead,0);c.lineTo(len*.08,-wide);c.lineTo(len*(1+lead),0);c.lineTo(-len*.06,wide*.8);c.closePath();c.fillStyle=col;c.fill()}
  c.save();c.translate(m.x,m.y);c.rotate(m.a)
  const lead=m.point?-.25:-.46
  lens(L*1.16,m.len*.075*open,tone===K?R:K,lead);lens(L,m.len*.056*open,tone,lead);lens(L*.9,m.len*.024*open,W,lead)
  for(let j=0;j<(m.heavy?11:7);j++){
   const a=m.heavy?j*.571:(j%2?1:-1)*(.25+.9*noise(j+m.at))+(j%3===0?Math.PI:0),far=m.len*(.16+.34*noise(j*3+m.at))*go
   c.save();c.rotate(a);c.translate(far*.4,0);lens(m.len*(.16+.26*noise(j*7+m.at)),m.len*.017*open,j%3===1?R:j%3===2&&m.id==="frost"?B:K,0);c.restore()
  }
  c.restore()
 }
}
