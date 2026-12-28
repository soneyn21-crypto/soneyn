import {arms} from "./goods"
import {broadContact,family,strokes as thrusts,spearSlope,setShape} from "./engine"
import {schoolOf,type School} from "./affinity"
import {state} from "./state"
import type {Fighter} from "./types"
// How each weapon moves. A form is one or more pen strokes in units of the weapon's real reach:
// +x is the direction of the blow, -y is overhead. The weapon, the trail and the bought trail all follow the same line.
type P=[number,number]
type Raw={p:P[],at?:number,run?:number,w?:number,beast?:boolean,sharp?:boolean}
export type Form={name:string,line:string,up?:boolean,strokes:Raw[],shock?:[number,number,number,number]}
const arc=(a:number,b:number,rx=1,ry=rx,x=0,y=0,n=9):P[]=>Array.from({length:n},(_,i)=>{const q=a+(b-a)*i/(n-1);return [x+Math.cos(q)*rx,y+Math.sin(q)*ry]})
const line=(a:number,from=-.75,to=1.32,y=0):P[]=>[[from*Math.cos(a)-y*Math.sin(a),from*Math.sin(a)+y*Math.cos(a)],[(from+to)/2*Math.cos(a)-y*Math.sin(a),(from+to)/2*Math.sin(a)+y*Math.cos(a)],[to*Math.cos(a)-y*Math.sin(a),to*Math.sin(a)+y*Math.cos(a)]]
const flip=(r:Raw[]):Raw[]=>r.map(q=>({...q,p:q.p.map(([x,y])=>[x,-y] as P)}))
// One kind of weapon, one way of cutting. Swords cut alike, glaives cut alike; inside a kind only pace, reach, rhythm and trait differ.
// Each kind has three blows that follow one another, and each blow tells the body how to carry it.
type Act="step"|"rise"|"lunge"|"spin"|"leap"|"cross"|"draw"
type Shock=[number,number,number,number]
type Move={s:Raw[],act:Act,shock?:Shock}
type Kind={name:string,line:string,moves:Move[]}
// Two blades never land together: left, right, left, right, each a little further on than the last.
const lash=(n:number,draw:(side:number,grow:number,i:number)=>P[],run=.1,step=.075):Raw[]=>Array.from({length:n},(_,i)=>({at:i*step*.98,run,w:.72+.26*i/(n-1),p:draw(i%2?1:-1,i/(n-1),i)}))
const round=arc(-2.35,2.15,1.2,1.2,.04,0,13),back=arc(2.35,-2.15,1.2,1.2,.04,0,13),whole=arc(-3.95,2.2,1.2,1.2,0,0,17)
const kinds:Partial<Record<School,Kind>>={
 sword:{name:"검 세 수",line:"비껴 베고, 올려 베고, 파고들어 찌른다",moves:[
  {act:"step",s:[{run:.19,p:[[-.72,-1.06],[0,-1],[.78,-.4],[1.32,.5]]}]},
  {act:"rise",s:[{run:.19,p:[[-.6,.9],[.2,.98],[.95,.35],[1.42,-.62]]}]},
  {act:"lunge",s:[{run:.12,w:.6,p:[[-.3,-.75],[.45,-.62],[1.02,-.12]]},{at:.09,run:.15,w:.95,p:line(0,-.6,1.62)}]}]},
 saber:{name:"발도 세 수",line:"휘어 베고, 되감아 베고, 돌아 벤다",moves:[
  {act:"draw",s:[{run:.18,p:arc(-2.05,1.35,1.14,1.06,.05,0,10)}]},
  {act:"rise",s:[{run:.18,p:arc(2.05,-1.35,1.14,1.06,.05,0,10)}]},
  {act:"spin",s:[{run:.27,w:1.04,p:arc(-3.8,1.5,1.14,1.08,.04,0,14)}]}]},
 twin:{name:"쌍수 난격",line:"달려가며 왼쪽 오른쪽을 쉬지 않고 갈라 나간다",moves:[
  {act:"cross",s:lash(8,(d,g,i)=>[[-.35+.1*(i%3),-1.04*d],[.5,-.98*d],[1.1,-.3*d],[1.28+.34*g,(.46+.12*(i%3))*d]])},
  {act:"spin",s:lash(6,(d,g)=>arc(-2.25*d,1.05*d,1.06+.16*g,1.02+.12*g,.04,0,9),.1,.15)},
  {act:"lunge",s:[...lash(4,(d,g)=>[[-.4,.9*d],[.45,.92*d],[1.12,.25*d],[1.35+.2*g,-.62*d]]),...lash(4,(d,g)=>line(-.2*d,-.5,1.45+.3*g,.16*d)).map(q=>({...q,at:q.at!+.3}))]}]},
 short:{name:"근접 난타",line:"바싹 붙어 세 번, 네 번 할퀴고 친다",moves:[
  {act:"cross",s:[-.3,.3,0].map((y,i)=>({at:i*.075,run:.1,w:.68,p:line(0,-.35,1.25+.16*Math.floor(i/2),y)}))},
  {act:"step",s:[-.3,0,.3].map((y,i)=>({at:i*.04,run:.14,w:.6,p:[[-.1,-.9+y*.6],[.6,-.45+y],[.98,.15+y],[.8,.7+y*.7]] as P[]}))},
  {act:"rise",s:[{run:.12,w:.75,p:[[-.4,.9],[.5,.8],[1.1,.1],[1.2,-.6]]},{at:.1,run:.12,w:.75,p:[[-.4,-.9],[.5,-.8],[1.1,-.1],[1.2,.6]]},{at:.2,run:.12,w:.8,p:line(0,-.3,1.5)}]}]},
 pole:{name:"장창 난격",line:"멀리서 곧게, 연달아 꿰뚫는다",moves:[{act:"lunge",s:[]}]},
 sweep:{name:"초승달 베기",line:"길고 무겁게, 둥근 달을 크게 그린다",moves:[
  {act:"step",s:[{run:.3,w:1.12,p:round}]},{act:"rise",s:[{run:.3,w:1.12,p:back}]},{act:"spin",s:[{run:.38,w:1.15,p:whole}]}]},
 ji:{name:"방천 세 수",line:"찌르고, 둥글게 쓸고, 크게 돈다",moves:[
  {act:"lunge",s:[{run:.13,w:.8,p:line(0,-.7,1.42)},{at:.1,run:.29,w:1.1,p:round}]},{act:"rise",s:[{run:.29,w:1.1,p:back},{at:.24,run:.14,w:.8,p:line(0,-.7,1.42)}]},{act:"spin",s:[{run:.37,w:1.12,p:whole}]}]},
 blunt:{name:"내려찍기",line:"가장 느리고 가장 무겁게, 땅을 울린다",moves:[
  {act:"leap",shock:[1,.28,58,.17],s:[{run:.27,w:1.08,p:[[-.95,.1],[-.85,-.85],[-.1,-1.42],[.72,-1.12],[1.05,-.35],[1.02,.32]]}]},
  {act:"rise",shock:[.85,.5,50,.14],s:[{run:.27,w:1.05,p:[[-1,.3],[-.35,.9],[.55,.85],[1.15,.15],[1.05,-.8],[.6,-1.3]]}]},
  {act:"spin",shock:[1.05,.3,66,.24],s:[{run:.34,w:1.08,p:arc(-4.2,.5,1.15,1.15,0,0,14)}]}]},
 chain:{name:"유성 세 수",line:"멀리 던져 감고, 돌리고, 내리꽂는다",moves:[
  {act:"step",shock:[1.65,0,46,.12],s:[{run:.34,w:.9,p:[[-.4,-.5],[.35,-.72],[1.15,-.5],[1.75,0],[1.2,.55],[.55,.42]]}]},
  {act:"spin",s:[{run:.36,w:.9,p:arc(-3.6,2,1.34,1.3,0,0,15)}]},
  {act:"leap",shock:[1.55,.3,54,.18],s:[{run:.28,w:.95,p:[[-.8,-.5],[-.1,-1.35],[.95,-1.1],[1.6,-.3],[1.55,.35]]}]}]}
}
const table:Record<string,Form>={
 fan:{name:"회오리 부채",line:"세 겹 바람이 퍼져 밀어낸다",strokes:[{w:.45,beast:false,p:arc(-.8,.8,.55,.55)},{at:.05,w:.62,beast:false,p:arc(-.9,.9,.9,.9)},{at:.08,run:.2,w:1,p:line(0,-.7,1.5)}],shock:[.9,0,62,.13]},
 baton:{name:"북 두드리기",line:"좌우로 네 번 두드린다",strokes:[0,1,2,3].map(i=>({at:i*.075,run:.13,w:.5,beast:i===3,p:(i%2?[[.1,.95],[.62,.72],[.98,.12]]:[[.1,-.95],[.62,-.72],[.98,-.12]]) as P[]}))},
}
const kin:Record<string,string>={tonfa:"baton"}
// The sold blades keep the blows of their kind and close each one with the stroke they are named for.
const closing:Record<string,Raw[]>={
 myeonghong:[{at:.1,run:.14,w:.7,p:[[-.4,-1.15],[.5,-.85],[1.15,-.2],[1.6,.5]]},{at:.17,run:.14,w:.7,p:[[-.4,1.1],[.5,.8],[1.15,.15],[1.6,-.55]]}],
 saingeom:[{at:.13,run:.16,w:.9,p:[[-.6,1.1],[.35,.95],[1.1,.25],[1.55,-.7]]}],
 sunsin:[{at:.18,run:.14,w:.85,p:[[-.3,-.7],[.5,-.35],[1.2,0],[1.85,.12]]}]
}
const wide=arc(-2.3,1.9,1.2,1.12,.06,0,11),sold:Record<string,Kind>={}
for(const a of arms){
 const k=kinds[schoolOf.get(a.id)!]!,end=closing[a.id]
 sold[a.id]={name:a.form[0],line:a.form[1],moves:end?[{act:"draw",s:[{run:.22,w:1,p:wide},...end]},{act:"rise",s:flip([{run:.22,w:1,p:wide},...end])},{act:"spin",s:[{run:.28,w:1.04,p:whole},...end.slice(-1)]}]:k.moves}
}
const kindOf=(id:string):Kind|undefined=>sold[id]??(table[kin[id]??id]?undefined:kinds[schoolOf.get(id)??"sword"]??kinds.sword)
const moveOf=(id:string,shot=0,foe=false):Move|undefined=>{const k=kindOf(id);return k&&k.moves[foe?0:Math.abs(shot)%k.moves.length]}
export const formOf=(id:string):Form=>{const k=kindOf(id);return k?{name:k.name,line:k.line,up:true,strokes:k.moves[0].s,shock:k.moves[0].shock}:table[kin[id]??id]}
export const actOf=(id:string,shot:number):Act=>moveOf(id,shot)?.act??"step"
// Where the weapon has to be cocked before the coming blow, seen from the line of the blow.
export const cock=(id:string,shot:number)=>{const p=(moveOf(id,shot)?.s??formOf(id).strokes)[0]?.p[0];return p?Math.atan2(p[1],p[0]):undefined}

// Same cadence as the thrust physics.
export const marks=(odd:boolean)=>odd?[0,.054,.139,.19,.29]:[0,.08,.129,.224,.28]
function spear(id:string,q:number,odd:boolean):Raw[]{
 const n=thrusts(q),spread=Math.atan(spearSlope(q)),at=marks(odd),out:Raw[]=[]
 for(let i=0;i<n;i++){
  const last=i===n-1,a=n===1||n===5&&last?0:[0,-.96,.71,-.43,.18][i]*(odd?1:-1)*spread,t=at[i]*2
  const run=n===1?.2:.14,to=last?1.36:1.12
    out.push({at:t,run,w:last?.88:!i&&n>2?.8:.5,beast:last||!i&&n>2,p:line(a,last||!i&&n>2?-.85:-.2,to)})
 }
 return out
}

// Centripetal-ish smoothing, then an even walk along the line.
export type Path={x:Float32Array,y:Float32Array,a:Float32Array,n:number,len:number,turn:number}
const paths=new WeakMap<P[],Path>()
export function walk(p:P[],sharp=false):Path{
 const old=paths.get(p);if(old)return old
 const fine:P[]=[]
 if(sharp){
  for(let i=0;i<p.length-1;i++)for(let j=0;j<14;j++)fine.push([p[i][0]+(p[i+1][0]-p[i][0])*j/14,p[i][1]+(p[i+1][1]-p[i][1])*j/14])
 }else for(let i=0;i<p.length-1;i++){
  const a=p[i-1]??[2*p[0][0]-p[1][0],2*p[0][1]-p[1][1]],b=p[i],c=p[i+1],d=p[i+2]??[2*c[0]-b[0],2*c[1]-b[1]]
  for(let j=0;j<14;j++){const t=j/14,s=t*t,q=s*t;fine.push([0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*s+(3*b[k]-a[k]-3*c[k]+d[k])*q)) as P)}
 }
 fine.push(p[p.length-1])
 const sum=[0];for(let i=1;i<fine.length;i++)sum.push(sum[i-1]+Math.hypot(fine[i][0]-fine[i-1][0],fine[i][1]-fine[i-1][1]))
 const n=64,len=sum[sum.length-1],x=new Float32Array(n+1),y=new Float32Array(n+1),a=new Float32Array(n+1);let k=0,turn=0
 for(let i=0;i<=n;i++){
  const want=len*i/n;while(k<sum.length-2&&sum[k+1]<want)k++
  const f=(want-sum[k])/(sum[k+1]-sum[k]||1);x[i]=fine[k][0]+(fine[k+1][0]-fine[k][0])*f;y[i]=fine[k][1]+(fine[k+1][1]-fine[k][1])*f
 }
 for(let i=0;i<=n;i++){const p=Math.max(0,i-1),q=Math.min(n,i+1);let v=Math.atan2(y[q]-y[p],x[q]-x[p]);if(i){while(v-a[i-1]>Math.PI)v-=2*Math.PI;while(v-a[i-1]<-Math.PI)v+=2*Math.PI;turn+=v-a[i-1]}a[i]=v}
 const out={x,y,a,n,len,turn:Math.sign(Math.round(turn*8))};paths.set(p,out);return out
}
export function along(p:Path,t:number){
 // Past either end the line simply carries on straight.
 if(t<0){const d=t*p.len;return [p.x[0]+Math.cos(p.a[0])*d,p.y[0]+Math.sin(p.a[0])*d,p.a[0]] as const}
 if(t>1){const d=(t-1)*p.len,e=p.a[p.n];return [p.x[p.n]+Math.cos(e)*d,p.y[p.n]+Math.sin(e)*d,e] as const}
 const q=t*p.n,i=Math.min(p.n-1,Math.floor(q)),f=q-i
 return [p.x[i]+(p.x[i+1]-p.x[i])*f,p.y[i]+(p.y[i+1]-p.y[i])*f,p.a[i]+(p.a[i+1]-p.a[i])*f] as const
}
export type Stroke={path:Path,at:number,run:number,w:number,beast:boolean}
export const SPAN=.5
const spears=new Map<string,Raw[]>()
export function strokesOf(id:string,charge=0,shot=0,foe=false):Stroke[]{
 let raw=moveOf(id,shot,foe)?.s??formOf(id).strokes
 if(!raw.length){const key=[id,thrusts(charge),Math.round(charge*6),shot%2].join();raw=spears.get(key)??spear(id,charge,!!(shot%2));spears.set(key,raw)}
 return raw.map(r=>({path:walk(r.p,r.sharp),at:r.at??0,run:r.run??.24,w:r.w??1,beast:r.beast!==false}))
}
// Overhead forms stay overhead whichever way the fighter faces. The rest alternate sides.
export const side=(id:string,f:Fighter)=>{const form=formOf(id);return form.up||!form.strokes.length?(Math.cos(f.dashAngle)<-.01?-1:1):f.shot%2?1:-1}
export const ease=(t:number)=>1-(1-Math.min(1,Math.max(0,t)))**2.1
// One clock and one size for the arm, the ink and the hit area.
const clocks=new WeakMap<object,{shot:number,at:number}>()
export function clock(f:Fighter){
 let k=clocks.get(f)
 if(!k||k.shot!==f.shot){k={shot:f.shot,at:state.time-(.42-f.dashTime)};clocks.set(f,k)}
 return (state.time-k.at)/SPAN
}
export const sizeOf=(f:Fighter,reach:number)=>{const base=12+reach,ring=f.charge&&f.releaseRing?f.releaseRing.r*.92:0;return Math.max(base*1.14,Math.min(ring,base*1.42))}
// Ink stays sharp for a moment after the stroke, then tears. It cuts exactly as long as it is sharp.
export const sharp=(s:Stroke)=>s.at+s.run*1.25+.1
// Where the point of the weapon is right now, as an angle from the blow and a share of the reach.
export function hand(f:Fighter,id:string){
 const u=clock(f),foe=!f.isPlayer,list=strokesOf(id,f.charge,f.shot,foe),end=Math.max(...list.map(s=>s.at+s.run))
 let now=list[0];for(const s of list)if(u>=s.at)now=s
 const h=ease((u-now.at)/now.run),[x,y]=along(now.path,h),sg=side(id,f)
 return {angle:Math.atan2(y*sg,x),far:Math.hypot(x,y),h,settle:Math.max(0,(u-now.at-now.run)/.3),q:Math.min(1,Math.max(0,u/end)),act:foe?"step" as const:actOf(id,f.shot)}
}
export const pulling=()=>state.drag.active&&Math.hypot(state.drag.startX-state.drag.curX,state.drag.startY-state.drag.curY)>=12
const within=(px:number,py:number,ax:number,ay:number,bx:number,by:number)=>{const d=ax*by-ay*bx;if(Math.abs(d)<1e-5)return false;const u=(px*by-py*bx)/d,v=(ax*py-ay*px)/d;return u>=0&&v>=0&&u+v<=1.06}
const near=(px:number,py:number,ax:number,ay:number,bx:number,by:number)=>{
 const dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(px-ax-dx*t,py-ay-dy*t)
}
// The ink on the page and the arm that is drawing it, nothing wider. An enemy only wounds with the fresh end
// of the stroke: ink that has been lying there for a moment is a picture, not a blade.
export function touches(u:number,list:Stroke[],R:number,sg:number,angle:number,dx:number,dy:number,r:number,foe=false){
 const c=Math.cos(angle),n=Math.sin(angle),x=(dx*c+dy*n)/R,y=(dy*c-dx*n)*sg/R,body=r/R
 for(const s of list){
  if(u<s.at||u>(foe?s.at+s.run*1.05+.03:sharp(s)))continue
  const h=ease((u-s.at)/s.run),wide=body*(foe?.55:.62)+(foe?.09:.15)*s.w,edge=body*(foe?.5:.6)+.03,last=Math.max(1,Math.ceil(h*24))
  for(let i=foe?Math.max(0,last-9):0;i<last;i++){
   const [ax,ay]=along(s.path,h*i/last),[bx,by]=along(s.path,h*(i+1)/last)
   // The ink lies just inside the path; a straight thrust never cuts behind its own back.
   if(!(foe&&bx<-.1&&!s.path.turn)&&near(x,y,ax*.93,ay*.93,bx*.93,by*.93)<=wide)return true
   // For the player everything the blade has swept is cut: whoever stands between him and the ink was passed through.
   if(!foe&&s.path.turn&&within(x,y,ax,ay,bx,by))return true
   // The shaft counts only where it is now, and never behind a straight thrust.
   if(i>last-4&&ax*ax+ay*ay>.12&&near(x,y,0,0,bx,by)<=edge)return true
  }
 }
 return false
}
// The first ballpoint swing keeps the round reach it was drawn with.
setShape((p,f,w)=>p.isPlayer&&state.equippedSlash==="first"&&state.mode!=="battle"&&flows(w.id??"han")?broadContact(p,f,w):touches(clock(p),strokesOf(w.id??"han",p.charge,p.shot,!p.isPlayer),sizeOf(p,w.reach),side(w.id??"han",p),p.dashAngle,f.x-p.x,f.y-p.y,f.r,!p.isPlayer))
export const paired=(id:string)=>schoolOf.get(id)==="twin"
export const flows=(id:string)=>family(id)!=="창"

// Heavy arms shake the ground where they land. It never adds damage, it only buys a breath.
let shaken=-1,wind:{x:number,y:number,r:number,at:number,a:number,gust:boolean}|undefined
export const groundMark=()=>wind&&state.time-wind.at<.42?wind:undefined
export function tickForms(foes:Fighter[],reach:number){
 const p=state.player,id=state.equippedWeapon,s=p&&(moveOf(id,p.shot)?moveOf(id,p.shot)!.shock:formOf(id).shock)
 if(!p||state.mode==="battle"||!s||p.dashTime<=0||p.power<.3||shaken===p.shot||.42-p.dashTime<s[3])return
 shaken=p.shot
 const R=sizeOf(p,reach),sg=side(id,p),c=Math.cos(p.dashAngle),n=Math.sin(p.dashAngle),lx=s[0]*R,ly=s[1]*R*sg
 const x=p.x+c*lx-n*ly,y=p.y+n*lx+c*ly,r=s[2]*(1+.35*(p.charge??0)),gust=id==="fan"
 wind={x,y,r,at:state.time,a:p.dashAngle,gust}
 if(!gust)state.shake=Math.max(state.shake,3+4*p.power)
 for(const f of foes){
  if(!f||f.hp<=0)continue
  const dx=f.x-x,dy=f.y-y,d=Math.hypot(dx,dy)||1
  if(d>r+f.r)continue
  const k=(f.officer||!f.unit?.name?.length?.35:1)*(gust?150:95)
  if(gust){f.vx+=c*k;f.vy+=n*k}else{f.vx+=dx/d*k;f.vy+=dy/d*k}
  if(f.unit&&!f.officer)f.aiCd=Math.max(f.aiCd,.4)
 }
}
export function clearForms(){shaken=-1;wind=undefined}
