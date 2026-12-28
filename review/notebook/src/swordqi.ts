import {state as s} from "./state"
import type {Fighter} from "./types"
import {legendary} from "./registry"
import {paintForm,warmStrip} from "./slashes"
import {AudioFX} from "./audio"
import {rumble} from "./haptics"
import {drawMyth,castMyth,tickMyth,restMyth,paintMyth,clearMyth,mythic,warmMyth,flyMyth} from "./myth"

// The edge that leaves the blade. Only the legendary swords throw one, and only when the pull was gathered first.
type Wave={x:number,y:number,a:number,v:number,cut:string,t:number,life:number,R:number,force:number,sign:number,hit:Set<Fighter>,turn:number,burst:boolean,side?:number,lean?:number,px?:number,py?:number,spent?:number}
export type Struck=(f:Fighter,angle:number,power:number)=>void
let waves:Wave[]=[]
const styles:Record<string,[string,number,number,number,number,number,boolean][]>={
 // cut, angle offset, speed, radius, force, turning, bursts at the end
 jeokso:[["phoenix",0,1150,60,1.5,0,true]],
 yongyeon:[["wave",0,1000,54,1.45,0,false]]
}
export const throws=(id:string)=>legendary.has(id)
export function clearQi(){waves=[];clearMyth()}
// Gan Jiang cuts blue, Mo Ye cuts red. Their edges leave from either side in turn, left, right, left, right,
// clean as a new blade, and every one bends its own way at its own speed before it strikes home.
function gale(p:Fighter,q:number){
 const a=Math.atan2(p.aimY??Math.sin(p.dashAngle),p.aimX??Math.cos(p.dashAngle)),full=q>=.5,n=full?Math.round(6+4*q):4,rnd=Math.random;warmMyth("ganjang")
 for(let i=0;i<n;i++){
  const d=i%2?1:-1,open=d*(full?.18+.5*rnd():.1+.22*rnd())
  waves.push({x:p.x,y:p.y,a:a+open,v:(full?1020:860)+420*rnd(),cut:"s"+((i%2)*3+Math.floor(rnd()*3)),t:-.001-i*(full?.036:.05),life:full?.3+.12*rnd():.17,R:full?33+20*rnd():23+7*rnd(),force:full?.32:.08,sign:d,hit:new Set(),turn:-open*(full?6.5+3*rnd():7),burst:false,side:d*(10+14*rnd()),lean:(rnd()-.5)*1.1})
 }
 AudioFX.slice();if(full){rumble([14,10,14,10,14,10,40],1.1);s.shake=Math.max(s.shake,7)}
}
export function throwQi(p:Fighter,id:string,q:number,foes:Fighter[]=[]){
 if(id==="ganjang"){gale(p,q);return}
 if(mythic(id)){castMyth(p,id,q,foes);return}
 const rows=styles[id];if(!rows||q<.5)return
 const a=Math.atan2(p.aimY??Math.sin(p.dashAngle),p.aimX??Math.cos(p.dashAngle))
 for(const [cut,off,v,R,force,turn,burst] of rows){void warmStrip(cut);waves.push({x:p.x+Math.cos(a)*20,y:p.y+Math.sin(a)*20,a:a+off,v,cut,t:0,life:.42+.4*q,R:R*(.7+.3*q),force:force*(.55+.45*q),sign:off<0?-1:1,hit:new Set(),turn,burst})}
 AudioFX.slice();rumble([30,16,60],1.1);s.shake=Math.max(s.shake,6)
}
// Between two waves of men nobody is there to be cut, yet fire on the ground burns down and a chart fades as always.
export const restQi=(dt:number)=>restMyth(dt)
// How near a man stood to the whole stretch an edge flew since it last asked.
export function passed(f:{x:number,y:number},w:{x:number,y:number,px?:number,py?:number}){
 const x=w.px??w.x,y=w.py??w.y,dx=w.x-x,dy=w.y-y,l=dx*dx+dy*dy,u=l?Math.max(0,Math.min(1,((f.x-x)*dx+(f.y-y)*dy)/l)):0
 return Math.hypot(f.x-x-dx*u,f.y-y-dy*u)
}
// An edge in flight keeps its own time. The page may catch its breath on a blow, slow down while the next stroke is drawn,
// or wait for the next wave: what has left the blade flies on to its end at full speed. Here it only moves; tickQi asks whom it met.
export function flyQi(dt:number){
 flyMyth(dt)
 for(const w of waves){
  if(w.spent!==undefined){w.spent+=dt;continue}
  const wait=w.t<0;w.t+=dt;if(w.t<0)continue
  if(wait&&s.player){const o=w.side??0;w.x=s.player.x+Math.cos(w.a)*12-Math.sin(w.a)*o;w.y=s.player.y+Math.sin(w.a)*12+Math.cos(w.a)*o}
  w.px??=w.x;w.py??=w.y;w.a+=w.turn*dt;w.x+=Math.cos(w.a)*w.v*dt;w.y+=Math.sin(w.a)*w.v*dt
  if(w.t>=w.life||w.x<10||w.x>370||w.y<10||w.y>570)w.spent=0
 }
 // One that ended while nobody was there to be asked about is simply gone.
 waves=waves.filter(w=>!(w.spent!>.3))
}
export function tickQi(dt:number,foes:Fighter[],strike:Struck,iron?:(x:number,y:number,r:number)=>void){
 tickMyth(dt,foes,strike,iron)
 for(const w of waves){
  if(w.t<0)continue
  // The water dragon bends toward whoever is still standing.
  if(w.cut==="wave"&&!w.turn){let best:Fighter|undefined,d=230;for(const f of foes)if(f.hp>0&&!w.hit.has(f)){const n=Math.hypot(f.x-w.x,f.y-w.y);if(n<d){d=n;best=f}}
   if(best){const want=Math.atan2(best.y-w.y,best.x-w.x),turn=Math.atan2(Math.sin(want-w.a),Math.cos(want-w.a));w.a+=Math.max(-5.2*dt,Math.min(5.2*dt,turn))}}
  for(const f of foes)if(f.hp>0&&!w.hit.has(f)&&passed(f,w)<w.R*.72+f.r){w.hit.add(f);strike(f,w.a,w.force);if(w.force>.5){AudioFX.slice();s.hitstop=Math.max(s.hitstop,.018)}else if(!(w.hit.size%3))AudioFX.slice()}
  w.px=w.x;w.py=w.y
  iron?.(w.x,w.y,w.R*.7)
  if(w.spent!==undefined){
   if(w.burst){for(const f of foes)if(f.hp>0&&Math.hypot(f.x-w.x,f.y-w.y)<92)strike(f,Math.atan2(f.y-w.y,f.x-w.x),w.force*.6);AudioFX.crush(.9);s.shake=Math.max(s.shake,10);marks.push({x:Math.max(24,Math.min(356,w.x)),y:Math.max(24,Math.min(556,w.y)),a:w.a,at:s.time,cut:w.cut})}}
 }
 waves=waves.filter(w=>w.spent===undefined)
}
let marks:{x:number,y:number,a:number,at:number,cut:string}[]=[]
type Pen=CanvasRenderingContext2D
export function paintQi(c:Pen,burst:(c:Pen,id:string,weapon:string,R:number,q:number,a:number,t:number,seed:number)=>void){
 const id=s.equippedWeapon;paintMyth(c,false)
 for(const w of waves){
  if(w.t<0||w.spent!==undefined)continue
  const u=w.t/w.life
  if(w.cut[0]==="s"){drawMyth(c,w.cut as "s0",w.x,w.y,w.a+(w.lean??0),u,w.R*w.sign,0);continue}
  const fade=Math.min(1,(1-u)*4)
  // The crescent itself, and two paler ones it leaves behind.
  for(const k of [2,1,0]){const back=k*17;if(w.t*w.v<back)continue
   c.save();c.globalAlpha=fade*[1,.42,.2][k];c.translate(w.x-Math.cos(w.a)*back,w.y-Math.sin(w.a)*back);c.rotate(w.a);const g=1+.18*u;c.scale(g,g)
   paintForm(c,w.cut,"saber",w.R*1.15,w.sign,.3+.05*k,0,0);c.restore()}
 }
 marks=marks.filter(m=>{const t=(s.time-m.at)/.55;if(t<0||t>=1)return false;c.save();c.translate(m.x,m.y);burst(c,m.cut,id,96,1,m.a,t,3);c.restore();return true})
}
