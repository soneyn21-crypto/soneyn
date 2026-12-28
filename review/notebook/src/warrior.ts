import {plumeHelm} from "./wardrobe"
import {layInk} from "./ink"
import {wornHelm} from "./growth"
import {ink,paper,red} from "./ink"
import {protection} from "./forge"

export function warrior(c:CanvasRenderingContext2D,wind:number,run:number,coil:number,armor:string,helm=0,riding=false,orbitAngle?:number){
  const detail=Math.hypot(c.getTransform().a,c.getTransform().b)>2.6
  const flick=wind*2-run*3
  let seed=35
  const jitter=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)-.5
  function brush(d:string,w=1,fill=false,col=ink){
    const p=new Path2D(d)
    c.save()
    c.fillStyle=c.strokeStyle=col
    if(fill)layInk(c,p)
    const base=c.globalAlpha
    c.lineWidth=w
    c.stroke(p)
    if(detail){
      for(let i=0;i<7;i++){
        c.save()
        c.translate(jitter()*w*2.8,jitter()*w*2.8)
        c.globalAlpha=base*(.46+jitter()*.55)
        c.lineWidth=.09+(i%3)*.055
        c.stroke(p)
        c.restore()
      }
    }
    c.restore()
  }
  if(!riding){
  c.save()
  c.translate(-2,22)
  c.scale(1,.13)
  brush("M-25 2Q-4 -11 25 0L-13 4L18 8L-18 6Z",.6,true,ink+"66")
  c.restore()
  c.save()
  for(let i=0;i<13;i++){
    const y=22+jitter()*3
    brush("M"+(-19+jitter()*12)+" "+y+"L"+(15+jitter()*12)+" "+(y-1+jitter()),.18,false,ink+"77")
  }
  c.translate(-4,4)
  c.rotate(-run*.36)
  c.scale(.88,1.05)
  brush("M0 0Q-5 7 -13 7L-16 16L-22 18L-16 18L-12 15L-7 11L-6 14L1 6Z",1.1,true)
  brush("M-2 4Q-6 9 -14 9L-16 14L-13 11L-12 14L-11 10Q-5 11 -2 4",.3,true,paper)
  brush("M0 3Q-10 7 -16 5L-10 7L-20 9L-14 8",.62)
  c.restore()
  c.save()
  c.translate(-1,4)
  c.rotate(run*.48)
  c.scale(.91,1.06)
  brush("M-3 2L4 0L15 6L16 15L21 17L14 17L10 11L8 13L6 9Z",1,true)
  brush("M0 3Q8 4 13 8L14 13L11 9L10 11L8 7Z",.35,true,paper)
  brush("M4 2L15 6L18 12M5 4L12 8M13 15L19 17",.42)
  c.restore()
  }
  c.save()
  c.translate(-3,3)
  if(!riding)brush("M0 1Q-7 8 -5 15L-2 10L-3 14L2 6L6 11L3 3Z",.6,true)
  if(!riding)brush("M-2 3L-6 11M1 4L-3 10",.35,false,paper)
  c.rotate(flick*.043)
  brush("M0 -1C-10 4 -12 -2 -19 2L-13 1Q-21 4 -24 11Q-18 5 -13 6L-16 9Q-6 8 2 2Z",.8,true)
  brush("M-1 1C-8 6 -14 1 -20 7M-5 4L-13 6",.32,false,paper)
  brush("M-5 0C-16 -4 -21 2 -25 0M-3 4Q-16 11 -21 9",.44)
  c.restore()
  brush("M-2 -9Q-6 -13 -15 -9L-19 -5L-11 -6L-9 -2L-6 -5L-7 4L-1 6L4 1L4 -6Z",1.25,true)
  brush("M-3 -8L1 -3L-2 2L-1 -3L-6 -8M-9 -8L-15 -7",.42,false,paper)
  brush("M-6 -9L1 1L3 -7L-3 -2L-9 -8",.42,false,paper)
  brush("M-11 -9L-2 0M-9 -8L-1 0M-8 -7L-6 -2",.32,false,paper)
  brush("M-12 -9L-7 -9L-1 -2L-5 3L-7 -4ZM2 -6L3 -2L-3 3L-1 -1Z",.3,true,paper)
  brush("M-11 -9L-5 -6L-2 0L-8 -6L-4 1M-4 3L2 -4L-1 1",.36)
  brush("M-5 5Q-12 11 -20 10L-14 9L-18 8L-9 6ZM0 5L10 10L7 7",.25,true,paper)
  if(armor)protection(c,armor,15)
  brush("M-8 3Q-3 5 4 1L3 4L-6 6Z",.5,true)
  brush("M-7 4L3 2",.38,false,paper)
  brush("M-9 -9L-14 -3L-7 0L-13 -1L-16 -4Z",.86,true)
  const x=orbitAngle==null?-4-4*coil:12*Math.cos(orbitAngle),y=orbitAngle==null?-1-8*coil:-4+12*Math.sin(orbitAngle)
  brush("M3 -6L9 -2L"+x+" "+y+"L6 -3L2 -5Z",1.4,true)
  brush("M-8 -5L-6 -1L"+x+" "+y,.95)
  c.save()
  c.translate(.8,-2+coil*2)
  c.scale(.84,.86)
  if(!helm){c.translate(0,-14);plumeHelm(c,wind+run)}
  else wornHelm(c,helm)
  c.restore()
  c.save()
  c.rotate(wind*.05)
  brush("M-15 -2C-37 -13 -9 -12 -16 -24C-12 -15 -31 -13 -15 -2M13 4C31 1 11 -5 19 -16C15 -5 32 4 13 4",.24,true,ink+"88")
  brush("M-12 -2Q-29 -7 -19 -15M14 4Q27 2 18 -8M24 6Q15 0 23 -9",.21)
  c.restore()
  brush("M-21 -4Q-27 -8 -19 -16Q-24 -10 -21 -4M17 4Q24 1 20 -9Q26 -1 17 4",.38)
  for(let i=0;i<22;i++){
    const u=(i%2?1:-1)*(18+5*jitter()),v=jitter()*36
    c.fillStyle=i%6?ink:red
    c.beginPath();c.arc(u,v,.12+.54*(.5+jitter())**3,0,7);c.fill()
  }
  c.translate(x,y)
}
