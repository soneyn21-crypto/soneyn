import {still} from "./swift"
import {state} from "./state"
export const ink="#1c1c24",blue="#194897",red="#bb2334",paper="#faf7eb"
type Pen=CanvasRenderingContext2D

// Separate line art into paper and the three ink densities once per source.
const loose=new WeakMap<HTMLImageElement,HTMLCanvasElement>()
const studies=new WeakMap<HTMLImageElement,HTMLCanvasElement>()
const surfaces=new WeakMap<HTMLImageElement,HTMLCanvasElement>()
export function releasePrint(img:HTMLImageElement){surfaces.delete(img)}
const drawer=(rough:boolean,full:boolean)=>rough?loose:full?surfaces:studies
// Develops a print a band of rows at a time, so it can be done in one go or in small sips between two pictures of a fight.
function developer(pixels:ImageData,rough:boolean,full:boolean,story:boolean){
 const d=pixels.data
 // Separate line weight from broad tones. Never sample another row or transparent RGB.
 const raw=d.slice(),w=pixels.width,h=pixels.height
 const wave=Float32Array.from({length:w},(_,x)=>1.35*Math.sin(x*.071)+.41*Math.sin(x*.204))
 const lum=(j:number)=>255-(255-raw[j+1])*raw[j+3]/255
 return (from:number,to:number)=>{
 for(let i=from*w*4,end=Math.min(h,to)*w*4;i<end;i+=4){
    if(!d[i+3])continue
    const r=d[i],g=d[i+1],b=d[i+2]
    let density=Math.max(0,Math.min(1,(239-Math.min(r,g,b))/211))
    if(!density){d[i+3]=0;continue}
    const x=(i>>2)%w,y=Math.floor((i>>2)/w)
    const edge=Math.min(1,(Math.abs(lum(i)-lum(x?i-4:i))+Math.abs(lum(i)-lum(y?i-4*w:i)))/116)
    const u=x+y+wave[x]+wave[y%w]*.42,v=x+h-y+wave[x]*.53
    const drag=((x*127+y*181+(x*y%71))%37)/37
    const stripe=(p:number,pitch:number)=>Math.abs(p/pitch-Math.round(p/pitch))*2
    const slope=stripe(u,rough?9:full?4.7:6.8),cross=stripe(v,full?6.3:9.2)
    if(rough){
      density=Math.max(edge>.44&&g<178?.91:0,slope<.31&&g<165?.85:g<73?.47:0)
    }else if(!full){
      const shade=slope<density*.96?.9:cross<density*.92-.52?.66:.075
      density=Math.max(density*edge, density<.14?0:Math.min(.99,shade*(.35+density)+density**3*.37))
    }else{
      // Retain fine marks in the engravings, split continuous shadows into two directions.
      const teeth=(slope<.39?.21:-.135)+(cross<.32?.15:-.071)+(drag-.5)*.13
      density=Math.min(1,density*(1+teeth*(1-edge)))
    }
    const blue=Math.min(density,Math.max(0,(b-r)/83))
    const red=story&&r-Math.max(g,b)<45?0:Math.min(density,Math.max(0,(r-Math.max(g,b))/99))
    const black=density-blue-red
    if(!density){d[i+3]=0;continue}
    d[i+3]*=density
    d[i]=(28*black+25*blue+187*red)/density
    d[i+1]=(28*black+72*blue+35*red)/density
    d[i+2]=(36*black+151*blue+52*red)/density
  }
 }
}
export function penSurface(img:HTMLImageElement,rough=state.rough,full=state.master,story=false){
 const cache=drawer(rough,full),cached=cache.get(img)
 if(cached)return cached
 const canvas=document.createElement("canvas")
 canvas.width=img.naturalWidth;canvas.height=img.naturalHeight
 const ctx=canvas.getContext("2d")!
 ctx.drawImage(img,0,0)
 const pixels=ctx.getImageData(0,0,canvas.width,canvas.height)
 developer(pixels,rough,full,story)(0,canvas.height)
 ctx.putImageData(pixels,0,0)
 cache.set(img,still(canvas))
 return canvas
}
// The same print made ahead: opened away from the drawing thread and developed three thousandths of a second at a time.
const developing=new WeakMap<HTMLImageElement,Promise<void>>()
export function warmPen(img:HTMLImageElement,rough=state.rough,full=state.master):Promise<void>{
 const cache=drawer(rough,full);if(cache.get(img))return Promise.resolve()
 const old=developing.get(img);if(old)return old
 const job=(async()=>{
  await img.decode();const open=await createImageBitmap(img),w=open.width,h=open.height
  const dark=document.createElement("canvas");dark.width=w;dark.height=h
  const g=dark.getContext("2d",{willReadFrequently:true})!;g.drawImage(open,0,0);open.close()
  const pixels=g.getImageData(0,0,w,h),step=developer(pixels,rough,full,false)
  for(let y=0;y<h;){
   if(cache.get(img))return
   const until=performance.now()+3;while(y<h&&performance.now()<until){step(y,y+8);y+=8}
   await new Promise(r=>setTimeout(r,4))
  }
  const print=await createImageBitmap(pixels),canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;canvas.getContext("2d")!.drawImage(print,0,0);print.close()
  if(!cache.get(img))cache.set(img,still(canvas))
 })().catch(()=>{}).finally(()=>developing.delete(img))
 developing.set(img,job);return job
}

export function hatch(c:Pen,p:Path2D,space:number,angle:number,tint=ink,extent=90){
  c.save()
  c.clip(p)
  if(state.rough)space*=2.35
  else if(state.master)space*=.88
  c.rotate(angle)
  c.strokeStyle=tint
  c.lineWidth=space*.22
  c.beginPath()
  for(let i=-extent;i<extent;i+=space){
    const offset=Math.sin(i*71)*space*.32
    c.moveTo(-extent,i+offset)
    c.quadraticCurveTo(0,i+Math.sin(i*7)*space*.8,extent,i+offset+space*.27)
    if(Math.sin(i*42)>.25){c.moveTo(-extent*.6,i+.27);c.lineTo(extent*.3,i+offset)}
  }
  c.stroke()
  if(!state.master){c.restore();return}
  // A lighter second pass curves around the contour and breaks at the highlight.
  c.globalAlpha*=.52;c.lineWidth=space*.14
  c.rotate(1.17);c.beginPath()
  for(let i=-extent;i<extent;i+=space*1.7){
    const end=Math.cos(19*i)*extent*.23
    c.moveTo(-extent,i)
    c.quadraticCurveTo(-extent*.4,i+space*2.2,end,i+.2)
  }
  c.stroke()
  c.restore()
}

export function drawBow(c:Pen){
 c.save();c.lineCap="round"
 const limb=new Path2D("M-5 -23Q-8 -18 -1 -14Q6 -9 1 0Q6 10 -1 14Q-8 18 -5 23")
 c.lineWidth=state.rough?2.6:3.2;c.strokeStyle=ink;c.stroke(limb)
 if(!state.rough){c.strokeStyle=blue;c.lineWidth=1.6;c.stroke(limb);c.strokeStyle=paper;c.lineWidth=.52;c.stroke(limb)}
 c.strokeStyle=ink;c.lineWidth=1;c.stroke(new Path2D("M-5 -23L-14 0L-5 23M-15 0H16"))
 c.fillStyle=red;c.fill(new Path2D("M20 0L12 -3L14 0L12 3ZM-10 0L-16 -3L-14 0L-16 3Z"))
 c.restore()
}
export function sweep(c:Pen,radius:number,sign:number,amount:number,tint:string,heavy:boolean,thrust:boolean){
  if(amount<=.01)return
  if(state.rough){c.save();c.scale(radius,sign*radius);c.strokeStyle=tint;c.globalAlpha*=Math.min(1,amount*1.5);c.lineWidth=.044;c.stroke(new Path2D(thrust?"M0 -.06L1.2 0L.4 .07":"M.05 -.97Q1 -.74 1 0M.5 -1Q1.15 -.58 1.08 -.1"));c.restore();return}
  c.save()
  c.scale(radius,sign*radius)
  c.globalAlpha*=Math.min(1,amount*1.4)
  if(thrust){
    c.fillStyle=ink
    c.fill(new Path2D("M-.32 -.11Q.75 -.18 1.38 0Q.6 .14 -.45 .06L.35 0Z"))
    c.fillStyle=paper
    c.fill(new Path2D("M-.12 -.08L1.38 0L-.22 .04L.53 -.01Z"))
    c.fillStyle=tint
    c.fill(new Path2D("M-.23 -.045L1.26 0L.23 .03Z"))
    c.restore()
    return
  }
  const width=(heavy?.41:.31)*(.65+.35*amount)
  const arc=(1.3+1.45*amount)*(heavy?1.07:1)
  function point(t:number,depth:number){
    const a=t*arc
    // Small correlated pen skips keep adjacent hatch lines together.
    const tooth=Math.sin(33*t+radius*.13)+.57*Math.sin(81*t+sign)+.31*Math.cos(153*t)
    const r=1.08-.27*t*t+Math.sin(Math.PI*t)*tooth*(heavy?.036:.023)-depth*width*Math.sin(Math.PI*t)**.82
    return [Math.cos(a)*r,Math.sin(a)*r] as const
  }
  function band(start:number,stop:number,depth:number,thick:number,color:string){
    c.fillStyle=color
    c.beginPath()
    for(let i=0;i<=30;i++){
      const u=i/30
      c.lineTo(...point(start+(stop-start)*u,depth-thick*Math.sin(u*Math.PI)*.16))
    }
    for(let i=30;i>=0;i--){
      const u=i/30
      c.lineTo(...point(start+(stop-start)*u,depth+thick*Math.sin(u*Math.PI)))
    }
    c.closePath();c.fill()
  }
  band(0,1,0,1.03,ink)
  band(.015,.98,.07,.83,paper)
  band(.04,.89,.15,.57,paper)
  for(let i=0;i<37;i+=state.master?1:2){
    const k=.12+i*.018
    band(.013+(i%9)*.019,.78+i%7*.031,k+Math.sin(i*81)*.036,.009+i%5*.006,i%5? tint:ink)
  }
  band(.08,.81,.26,.21,paper)
  band(.12,.94,-.17,.045,ink)
  band(.34,1,-.28,.023,tint)
  for(let i=0;i<24;i+=state.master?1:3){
    const start=.025+(i*13%23)*.017
    band(start,.65+i%8*.046,.48+i*.028,.012+(i%3)*.014,i%4===0?paper:tint)
  }
  for(let i=0;i<8;i++){
    const t=.45+i*.06
    band(t,t+.13,-.25-(i%4)*.12,.045,i%2?ink:tint)
  }
  c.restore()
}

export function penStroke(c:Pen,points:number[][],weight:number,color:string,seed:number,grade=state.rough?1:state.master?3:2){
  let n=seed
  const jitter=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)-.5
  c.save()
  const alpha=c.globalAlpha
  c.strokeStyle=color
  c.lineCap="round"
  const passes=grade===1?2:grade===3?9:5
  for(let pass=0;pass<passes;pass++){
    const draft=pass<2&&grade!==1
    const spread=draft?1.7:.74
    const offsetX=jitter()*weight*spread,offsetY=jitter()*weight*spread
    c.globalAlpha=alpha*(draft?.29:.81)
    c.lineWidth=(grade===1?.74: draft?.13:grade===3?.21+jitter()*.1:.34+jitter()*.12)*weight
    c.beginPath()
    let [x,y]=points[0]
    c.moveTo(x+offsetX,y+offsetY)
    for(let k=1;k<points.length;k++){
      const [u,v]=points[k]
      const wobble=spread*weight
      c.quadraticCurveTo((x+u)/2+offsetX+jitter()*wobble,(y+v)/2+offsetY+jitter()*wobble,
        u+offsetX+jitter()*wobble*.35,v+offsetY+jitter()*wobble*.35)
      x=u;y=v
    }
    c.stroke()
  }
  c.restore()
}

export function scrawl(c:Pen,clip:Path2D,tint:string,seed:number){
  c.save()
  c.clip(clip)
  c.strokeStyle=tint
  c.globalAlpha*=.72
  c.lineWidth=.23
  c.beginPath()
  for(let i=0;i<85;i++){
    const x=Math.sin(i*23+seed)*18-11,y=Math.cos(i*7.4)*21-14
    c.moveTo(x,y)
    c.bezierCurveTo(x-10,y+8,x+4,y-8,x+14,y-4)
    c.quadraticCurveTo(x-3,y+3,x-6,y-1)
  }
  c.stroke()
  c.restore()
}

export function pitSketch(){
  const tile=document.createElement("canvas")
  tile.width=tile.height=160
  const c=tile.getContext("2d")!
  c.translate(80,80)
  c.scale(2.5,2.5)
  const tear=new Path2D("M-15 -2L-12 -6L-13 -10L-6 -11L-3 -15L2 -13L9 -14L10 -9L15 -6L13 0L16 5L11 8L8 14L3 12L-3 16L-7 12L-13 11L-12 6Z")
  c.fillStyle=ink
  c.fill(tear)
  hatch(c,tear,1.5,-.7,paper,26)
  c.strokeStyle=ink;c.lineWidth=1.1;c.stroke(tear)
  for(const d of ["M-13 -10L-18 -19L-11 -16L-6 -20L-3 -15L-6 -11Z","M10 -9L20 -12L23 -7L18 -1L13 0L15 -6Z","M-12 6L-20 9L-15 15L-9 14L-7 12L-13 11Z","M3 12L8 14L11 8L14 19L7 17L2 21Z"]){
    const flap=new Path2D(d)
    c.fillStyle=paper;c.fill(flap)
    c.strokeStyle=ink;c.lineWidth=.62;c.stroke(flap)
    hatch(c,flap,2.6,.6,ink,30)
  }
  c.strokeStyle=red;c.lineWidth=.85
  c.stroke(new Path2D("M-21 -7L-24 -11M-20 -3L-27 -4M16 10L21 14"))
  return tile
}

// Reusable nib impressions for large path fills. Work in object space so the
// direction of the pen follows each rotating plate, cloak and moving weapon.
const deposits=new Map<string,CanvasPattern>()
export function layInk(c:Pen,path:Path2D){
 const tint=c.fillStyle
 if(tint!==ink&&tint!==blue&&tint!==red){c.fill(path);return}
 const grade=state.rough?1:state.master?3:2
 const key=grade+tint
 let marks=deposits.get(key)
 if(!marks){
   const swatch=document.createElement("canvas")
   swatch.width=swatch.height=144
   const g=swatch.getContext("2d")!
   g.fillStyle=g.strokeStyle=tint
   g.globalAlpha=grade===1?.26:grade===2?.38:.44
   g.fillRect(0,0,144,144)
   for(const sign of grade===2?[1]:[1,-1]){
     g.save()
     if(sign<0){g.translate(144,0);g.scale(-1,1)}
     const step=grade===1?24:grade===2?16:9
     for(let j=-144;j<=144;j+=step){
       const seed=Math.cos(j*1.32)
       g.lineWidth=step*(sign>0?.82:.5)+seed
       g.globalAlpha=sign>0?.9:.62
       g.beginPath();g.moveTo(j,-2)
       g.bezierCurveTo(j+46+seed*step*.35,48,j+94-seed*step*.38,96,j+146,146)
       g.stroke()
       g.globalAlpha=.55;g.lineWidth=1.5;g.beginPath()
       g.moveTo(j+step*.5,0);g.lineTo(j+82+seed*15,77+seed*15);g.stroke()
     }
     g.restore()
   }
   marks=c.createPattern(swatch,"repeat")!
   marks.setTransform(new DOMMatrix().scale(grade===1?.17:grade===2?.134:.114))
   deposits.set(key,marks)
 }
 c.fillStyle=marks;c.fill(path);c.fillStyle=tint
}
