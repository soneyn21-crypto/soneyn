import {currentEffect} from "./effectLoadout"
import {penColor,penMaterial} from "./effectInk"
import {blue,ink,paper,red} from "./ink"
import {trailGrades} from "./registry"
import {state} from "./state"
import {onShelf} from "./volume"
import {dashSheets} from "./arcSheets"
type Pen=CanvasRenderingContext2D
export const trailLines:Record<string,string>={wisp:"색연필 · 꼬리를 끄는 푸른 불",crow:"먹 · 흩어지는 밤 깃",plain:"곧게 그은 펜 선",shadow:"좌우로 갈라지는 분신",storm:"지나온 길에 꽂히는 번개",scarlet:"꽃잎이 되어 흩날림",sumi:"굵게 끌리는 먹과 불꽃",tide:"발밑에서 말려 오르는 물결",marker:"형광펜 · 넓게 겹친 발톱 자국",crayon:"크레파스 · 거칠게 번지는 불",peacock:"색연필 · 흩날리는 꽁지깃",nib:"만년필 · 굵기가 살아 있는 획",graphite:"4B 연필 · 문질러 날린 가루",white:"수정액 · 덮고 지나간 눈",gold:"금펜 · 반짝이며 말린 구름",plane:"접은 종이 · 뒤따르는 편대"}
const mod=(v:number)=>v-Math.floor(v)
type Sample={x:number,y:number,shot:number,owner:object}
type Echo={x:number,y:number,at:number,img:HTMLCanvasElement}
type History={key:string,owner:object,frames:Echo[],last:number,pool:HTMLCanvasElement[]}
const tracks=new WeakMap<HTMLCanvasElement,History>()
const palette:Record<string,string>={plain:ink,shadow:blue,storm:blue,scarlet:red,tide:blue,sumi:ink,marker:"#f0609a",crayon:"#d9571f",peacock:"#4b5fb0",nib:"#1b2b58",graphite:"#4a4a50",white:"#8fb0de",gold:"#94621a",plane:blue,wisp:"#1f8f94",crow:"#1d1d26"}
export const deskTrails=new Set(["marker","crayon","peacock","nib","graphite","white","gold","plane","wisp","crow"])
export const trailReady=(id:string)=>onShelf(id)&&(!deskTrails.has(id)||!!dashSheets[id])
const streaks=new Map<string,HTMLImageElement>()
function streak(id:string){
 if(!dashSheets[id])return
 let im=streaks.get(id)
 if(!im){im=new Image();im.src=dashSheets[id];streaks.set(id,im)}
 return im.naturalWidth?im:undefined
}
function snapshot(h:History,paint:(c:Pen)=>void,id:string){
 const img=h.pool.pop()??document.createElement("canvas")
 if(img.width!==384)img.width=img.height=384
 const c=img.getContext("2d")!
 c.setTransform(2,0,0,2,192,192);c.clearRect(-96,-96,192,192)
 c.save();paint(c);c.restore()
 if(id!=="plain"){
   c.save();c.globalCompositeOperation="source-atop"
   c.fillStyle=palette[id];c.globalAlpha=id==="shadow"?.55:.38;c.fillRect(-96,-96,192,192)
   c.restore()
 }
 return img
}
// Fixed poses on the actual path. Motion is measured in game seconds, independent of refresh rate.
export function dashTrail(c:Pen,id:string,t:number,angle=0,power=1,paint?:(ctx:Pen)=>void,progress=.48,sample?:Sample){
 const u=Math.min(1,Math.max(0,progress)),grade=trailGrades[id]??0
 const fade=Math.min(1,(1-u)*5)*Math.min(1,u*16)
 if(!fade)return
 const pen=sample?.owner===state.player&&state.mode!=="battle"?currentEffect("pen"):"default"
 const dx=Math.cos(angle),dy=Math.sin(angle),color=penColor(pen,palette[id]??ink)
 const count=id==="shadow"?6:id==="plain"?3:2
 const life=.148+grade*.012,step=life/count
 if(paint){
   const key=id+":"+sample?.shot,owner=sample?.owner??c.canvas
   let h=tracks.get(c.canvas)
   if(!h||h.key!==key||h.owner!==owner||u<h.last){
     h={key,owner,frames:[],last:0,pool:h?[...h.pool,...h.frames.map(f=>f.img)]:[]}
     tracks.set(c.canvas,h)
   }
   h.last=u
   const at=u*.42,x=sample?.x??0,y=sample?.y??0
   while(h.frames.length&&at-h.frames[0].at>life)h.pool.push(h.frames.shift()!.img)
   const last=h.frames[h.frames.length-1]
   if(!last||at-last.at>=step*.89){
     h.frames.push({x,y,at,img:snapshot(h,paint,id)})
   }
   const frames=h.frames
   function ghost(img:HTMLCanvasElement,xx:number,yy:number,age:number,n=0){
     c.save()
     if(id==="shadow"){const off=(n%2?1:-1)*20*Math.sin(Math.PI*Math.min(1,.18+age));xx-=dy*off;yy+=dx*off}
     c.globalAlpha*=fade*(id==="shadow"?.62:.52)*(1-age)**1.38
     c.translate(xx,yy)
     c.drawImage(img,-96,-96,192,192)
     c.restore()
   }
   if(sample&&frames.length>1){
     for(const f of frames){
       if(Math.hypot(x-f.x,y-f.y)<7)continue
       ghost(f.img,f.x-x,f.y-y,(at-f.at)/life,frames.indexOf(f))
     }
   }else if(!sample||frames.length===1&&at>step){
     // A preview has no world path. Use the same opacity envelope and timing.
     for(let j=count;j>0;j--){
       const k=j/(count+1),r=k*(55+60*power)*Math.min(1,at/life)
       ghost(frames[Math.max(0,frames.length-j)].img,-dx*r,-dy*r,k,j)
     }
   }
 }
 c.save();c.rotate(angle);c.globalAlpha*=fade*(id==="plain"||id==="shadow"?.45:.86)
 const span=(29+power*61)*Math.min(1,u*5),seed=sample?.shot??3
 const rnd=(n:number)=>mod(Math.sin(n*12.9898+seed*4.137)*43758.5453)
 c.lineCap="round";c.lineJoin="round"
 const art=state.rough&&!deskTrails.has(id)?undefined:streak(id)
 if(art){
  // Heel at the fighter, always the right way up, stretching while it fades.
  const n=u<.46?0:1,w=(48+span*1.02)*(n?1.06+.1*u:1),h=w*230/422*(id==="tide"?.98:.86)
  c.globalAlpha*=n?.92:1
  if(dx<0)c.scale(1,-1)
  c.drawImage(art,n*422,0,422,230,-w+9,-h/2+(id==="tide"?3:0),w,h)
 }else if(id==="storm"){
  // The bolt stays struck along the path and re-forks a few times while it fades.
  const beat=Math.floor(u*9),pts:[number,number][]=[[-13,0]]
  for(let i=1;i<=7;i++)pts.push([-13-(span*1.06-13)*i/7,(i%2?1:-1)*(3+9*rnd(i+beat*11))*(i===7?.2:1)])
  const bolt=(w:number,col:string)=>{c.beginPath();for(const q of pts)c.lineTo(...q);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
  bolt(5.2,color);bolt(1.9,paper)
  c.strokeStyle=color;c.lineWidth=1.15;c.beginPath()
  for(const i of [2,3,5]){const [x,y]=pts[i],s=y>0?1:-1;c.moveTo(x,y);c.lineTo(x-7-5*rnd(i+beat),y+s*(6+4*rnd(i)));c.lineTo(x-4-13*rnd(i+3),y+s*(12+6*rnd(i+beat*3)))}
  c.stroke()
  // Red sparks at the launching foot.
  const [x,y]=pts[7];c.strokeStyle=penColor(pen,red);c.lineWidth=1.3;c.beginPath()
  for(let i=0;i<6;i++){const a=i*1.047+beat,r=5+5*rnd(i+beat);c.moveTo(x+Math.cos(a)*3,y+Math.sin(a)*3);c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}
  c.stroke()
 }else if(id==="scarlet"){
  c.strokeStyle=color;c.lineWidth=.9;c.beginPath()
  for(let i=0;i<=40;i++){const q=i/40;c.lineTo(-14-span*q,Math.sin(q*13-u*9)*(3+8*q))}
  c.stroke()
  for(let i=0;i<14;i++){
   const q=(i+rnd(i))/14,x=-12-span*1.05*q,y=(rnd(i+5)-.5)*(10+24*q)+Math.sin(u*9+i)*3,r=(3.3+2.6*rnd(i+9))*(1.05-.35*q)
   c.save();c.translate(x,y);c.rotate(rnd(i+2)*6+u*7*(i%2?1:-1));c.scale(1,.35+.65*Math.abs(Math.cos(u*8+i)))
   c.beginPath();c.moveTo(-r,0);c.quadraticCurveTo(-r*.2,-r,r,-r*.22);c.lineTo(r*.62,0);c.lineTo(r,r*.22);c.quadraticCurveTo(-r*.2,r,-r,0)
   c.fillStyle=i%5===4?paper:color;c.fill();c.strokeStyle=penColor(pen,i%5===4?red:ink);c.lineWidth=.6;c.stroke();c.restore()
  }
 }else if(id==="sumi"){
  // One loaded brush stroke: solid at the heel, split bristles at the far end.
  c.fillStyle=color;c.beginPath();c.moveTo(-9,-7)
  for(let i=0;i<=12;i++){const q=i/12;c.lineTo(-9-span*.95*q,-8+4.6*q+(rnd(i)-.5)*3.4)}
  for(let i=0;i<4;i++){const y=-3+i*2.6;c.lineTo(-9-span*(1.02+.16*rnd(i+20)),y);c.lineTo(-9-span*(.7+.14*rnd(i+30)),y+1.2)}
  for(let i=12;i>=0;i--){const q=i/12;c.lineTo(-9-span*.95*q,8-3.6*q+(rnd(i+40)-.5)*3.4)}
  c.closePath();c.fill()
  // Red flame tongues lick out of the ink.
  c.fillStyle=penColor(pen,red)
  for(let i=0;i<6;i++){
   const q=.08+i*.14,x=-11-span*q,s=i%2?1:-1,h=(8+6*rnd(i))*(.72+.28*Math.sin(u*30+i*2))
   c.beginPath();c.moveTo(x+5,s*5.5);c.quadraticCurveTo(x-1,s*(5+h*.7),x-9,s*(5+h));c.quadraticCurveTo(x-5,s*(5+h*.35),x-7,s*4.5);c.closePath();c.fill()
  }
  c.fillStyle=color
  for(let i=0;i<9;i++){const r=.8+2*rnd(i+3)**2;c.beginPath();c.arc(-16-span*1.12*rnd(i+50),(rnd(i+60)-.5)*31,r,0,7);c.fill()}
 }else if(id==="tide"){
  const crest=(x:number)=>Math.sin(x*.115+u*11)*4.4
  c.beginPath();for(let x=-10;x>=-span;x-=3)c.lineTo(x,7+crest(x))
  for(let x=-span;x<=-10;x+=3)c.lineTo(x,13.5+crest(x)*.4)
  c.closePath();c.fillStyle=color;c.globalAlpha*=.8;c.fill();c.globalAlpha/=.8
  // Rolling crests with paper foam, growing toward the heel.
  for(let i=0;i<4;i++){
   const q=mod(i/4+u*.9),x=-15-(span-12)*q,r=(10.5-6*q)*Math.min(1,q*8),y=7+crest(x)-r*.55
   if(r<1)continue
   c.beginPath();c.moveTo(x-r*1.5,y+r);c.quadraticCurveTo(x-r*.9,y-r*1.1,x+r*.2,y-r);c.quadraticCurveTo(x+r*1.15,y-r*.7,x+r*.85,y+r*.1)
   c.quadraticCurveTo(x+r*.5,y-r*.45,x,y-.2*r);c.quadraticCurveTo(x-r*.5,y+.2*r,x-r*.2,y+r);c.closePath()
   c.fillStyle=color;c.fill();c.strokeStyle=penColor(pen,ink);c.lineWidth=.7;c.stroke()
   c.fillStyle=paper;for(let j=0;j<3;j++){c.beginPath();c.arc(x+r*(.86-.42*j),y-r*(.18+.33*j),r*.2,0,7);c.fill()}
  }
  c.strokeStyle=color;c.lineWidth=.8
  for(let i=0;i<8;i++){const q=rnd(i),h=mod(u*2.2+rnd(i+4));c.beginPath();c.arc(-12-span*q,4-22*Math.sin(h*Math.PI)*rnd(i+6)-3,1.1+1.2*rnd(i+8),0,7);c.stroke()}
 }else{
  // Straight pen lines. The fencer's shadow leaves almost none: its split figures are the drawing.
  for(let j=0;j<(id==="shadow"?2:state.rough?3:5);j++){
   const side=j%2?1:-1,y=side*(5+j*2.1),end=-span*(.55+.42*Math.sin(7*j+1)**2)
   c.beginPath();c.moveTo(-17-j*3,y);c.lineTo(end,y+Math.sin(j)*1.4)
   c.strokeStyle=color;c.lineWidth=j===0?1.25:.65;if(!j)penMaterial(c,pen,span);c.stroke()
  }
 }
 c.restore()
}
