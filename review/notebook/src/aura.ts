import {arms,coats} from "./goods"
import {coatOf} from "./coats"
import {state} from "./state"
type Pen=CanvasRenderingContext2D
// Something always drifts round the finest things a man can wear: drawn scraps, few and slow, never a glow.
// Sheet of nine: ink drop, snow, gold petal, bamboo leaf, spark, ash, violet smoke, goblin fire, spray.
let sheet:HTMLImageElement|undefined
const picture=()=>{if(!sheet){sheet=new Image();sheet.src="motes.webp"}return sheet}
const rising=new Set([4,6,7]),falling=new Set([1,2,3,5])
const mounts:Record<number,number>={18:0,21:3,22:3,23:8,24:4,25:5,26:7,27:6}
const wants=(look:number)=>{const out:[number,number][]=[],id=coatOf(look)
 if(state.showSkin){const m=coats.find(q=>q.id===id)?.mote;if(m!==undefined)out.push([m,6])}
 const w=arms.find(q=>q.id===state.equippedWeapon)?.mote;if(w!==undefined&&!out.some(q=>q[0]===w))out.push([w,3])
 const h=state.mount?mounts[state.horse]:undefined;if(h!==undefined&&!out.some(q=>q[0]===h))out.push([h,3]);return out}
export const warmAura=()=>{void picture().decode().catch(()=>{})}
// Half of them pass behind him, half in front. Speed stretches the ring into a wake.
export function paintAura(c:Pen,look:number,front:boolean,vx:number,vy:number,t=state.time){
 if(state.rough)return
 const list=wants(look);if(!list.length)return
 const im=picture();if(!im.naturalWidth)return
 const q=im.naturalWidth/3,v=Math.min(1,Math.hypot(vx,vy)/420),a=Math.atan2(vy,vx)
 let n=0;for(const [m,count] of list)for(let i=0;i<count;i++,n++){
  if((i%2===0)===front)continue
  const life=(t*(.2+.03*(i%3))+i*.381+m*.17)%1,s=Math.sin(life*Math.PI),turn=i*2.4+t*.5*(i%2?1:-1)
  const r=27+9*(i%3),up=rising.has(m)?14-46*life:falling.has(m)?-34+52*life:-22+16*Math.sin(turn)
  const x=Math.cos(turn)*r-Math.cos(a)*v*46*life,y=up+Math.sin(turn)*7-Math.sin(a)*v*46*life,z=(m===6||m===7?17:13)*(.75+.3*(i%3)/2)
  c.save();c.globalAlpha*=.85*Math.min(1,s*1.7);c.translate(x,y);c.rotate(rising.has(m)?.25*Math.sin(t*2+i):turn*.8);c.imageSmoothingQuality="high"
  c.drawImage(im,m%3*q,Math.floor(m/3)*q,q,q,-z/2,-z/2,z,z);c.restore()
 }
}
