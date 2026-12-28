import {blue,red,ink,paper,hatch} from "./ink"
import {state as s} from "./state"
type Pen=CanvasRenderingContext2D

// Draw at the same joint as the glove or boot, even during a lunge.
export function binding(c:Pen,slot:"gloves"|"boots",x:number,y:number,ax:number,ay:number){
 const tier=Number(s.kit[slot])
 if(!tier)return
 const boot=slot==="boots",tint=tier===1?blue:tier===2?red:ink
 c.save();c.translate(x,y);c.rotate(Math.atan2(ay-y,ax-x))
 const plate=new Path2D(boot?"M-1 -2L5 -2.6L6 1.9L-1 2Z":"M-1 -1.9L4 -2.4L5 2L-1 1.8Z")
 if(s.master&&!s.rough){
  // A tinted lace over the engraved greave, not a solid block.
  hatch(c,plate,.42,-.86,tint,9);hatch(c,plate,.6,.7,tint,9)
  c.strokeStyle=ink;c.lineWidth=.26;c.stroke(plate)
  c.strokeStyle=tint;c.lineWidth=.5
  for(let i=0;i<=tier;i++)c.stroke(new Path2D("M"+(.2+i*1.4)+" -2.1l.7 4"))
  c.restore();return
 }
 c.fillStyle=s.rough?paper:tint;c.fill(plate)
 c.strokeStyle=ink;c.lineWidth=s.rough?.87:.52;c.stroke(plate)
 c.lineWidth=s.rough?1:.6;c.strokeStyle=s.rough?tint:paper
 for(let i=0;i<tier;i++){const a=.1+i*1.55;c.stroke(new Path2D("M"+a+" -1.5l.9 2.9"))}
 c.restore()
}

export function pendant(c:Pen,wind:number){
 const tier=Number(s.kit.gem)
 if(!tier)return
 c.save();c.translate(-6,5);c.rotate(.24+.19*wind)
 c.strokeStyle=ink;c.lineWidth=s.rough?1.1:.72
 c.stroke(new Path2D("M-4 -1Q-3 2 0 2L4 -1"))
 const token=new Path2D("M0 1L3 4L0 8L-3 4Z")
 const tone=tier===1?blue:tier===2?red:ink
 if(s.master&&!s.rough){c.lineWidth=.34;c.fillStyle=paper;c.fill(token);hatch(c,token,.5,-.8,tone,10);hatch(c,token,.6,.7,tone,10);c.stroke(token)}
 else{c.fillStyle=tone;c.fill(token);c.stroke(token)}
 c.strokeStyle=paper;c.stroke(new Path2D("M0 3L1 4L0 5L-1 4Z"))
 c.strokeStyle=red;c.stroke(new Path2D("M0 8L-1 11M0 8L.7 12"))
 c.restore()
}

// This pennant is part of the equipped cape, not a separate unlock.
export function pennant(c:Pen,time:number){
 c.save()
 c.translate(-8,3);c.rotate(-.28)
 c.lineWidth=s.rough?1.4:s.master?.6:.9;c.strokeStyle=ink
 c.stroke(new Path2D("M0 0V-30"))
 c.fillStyle=ink;c.fill(new Path2D("M0 -33L-1.5 -29H1.5Z"))
 c.translate(0,-28);c.rotate(.075*Math.sin(time*6))
 const cloth=new Path2D("M0 0Q-6 2 -11 0L-19 1L-14 5L-19 11Q-10 8 0 11Z")
 c.fillStyle=paper;c.fill(cloth);c.strokeStyle=red;c.stroke(cloth)
 if(!s.rough)hatch(c,cloth,s.master?.62:1.1,.78,red,22)
 if(s.master){hatch(c,cloth,.7,-.6,red,22);c.save();c.clip(cloth);hatch(c,new Path2D("M-11 0H-19V12H-11Z"),.8,.2,ink,22);c.restore()}
 c.strokeStyle=ink;c.lineWidth=s.rough?1.2:s.master?.45:.7
 c.stroke(new Path2D("M-2 1V10M-8 2L-5 5L-8 8L-11 5Z"))
 c.restore()
}
