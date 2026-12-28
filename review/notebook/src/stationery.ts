import {state} from "./state"
import {ink,blue,red,penStroke} from "./ink"

function frame(w:number,h:number,color:string,selected:boolean,oval=false){
  const tile=document.createElement("canvas")
  tile.width=w*2;tile.height=h*2
  const c=tile.getContext("2d")!
  c.scale(2,2)
  const x=w-5,y=h-5
  if(state.rough){
    c.strokeStyle=color;c.lineWidth=1.85
    if(oval){c.beginPath();c.ellipse(w/2,h/2,w*.45,h*.38,-.16,0,7);c.stroke()}
    else{
      c.beginPath();c.moveTo(7,6);c.lineTo(x,3);c.lineTo(x-3,y);c.lineTo(4,y-2);c.lineTo(6,1);c.stroke()
      if(selected){c.beginPath();c.moveTo(10,y-7);c.lineTo(x-8,y-9);c.lineTo(18,y-4);c.stroke()}
    }
    return tile.toDataURL()
  }
  if(oval){
    for(let i=0;i<(state.master?3:2);i++){
      c.strokeStyle=color;c.lineWidth=1-i*.24
      c.beginPath();c.ellipse(w*.5,h*.5,w*.45-i,h*.44+i*.35,-.05*i,0,Math.PI*2.03)
      c.stroke()
    }
    return tile.toDataURL()
  }
  const edges=[[[2,5],[w*.6,4],[x+2,5]],[[x,2],[x+1,h*.4],[x,y+1]],[[x+3,y],[w*.3,y-1],[3,y]],[[4,y+2],[5,h*.7],[4,3]]]
  edges.forEach((p,i)=>penStroke(c,p,selected?1.9:1.1,color,46+i))
  if(state.master){
    c.save()
    c.lineWidth=.65;c.strokeStyle=color
    for(const [x0,y0,k,l] of [[5,5,1,1],[x,5,-1,1],[5,y,1,-1],[x,y,-1,-1]]){
      c.save();c.translate(x0,y0);c.scale(k,l)
      c.stroke(new Path2D("M-1 15L1 2L17 1M2 8L8 2M2 5L5 2M1 1L3 -2L5 1L3 4Z"));c.restore()
    }
    c.restore()
  }
  if(selected){
    c.save()
    c.strokeStyle=color
    for(let i=6;i<x;i+=2.1){
      c.lineWidth=.42+.22*Math.sin(i)
      c.globalAlpha=.45+Math.cos(i*2)*.22
      c.beginPath()
      c.moveTo(i,7+Math.sin(i))
      c.quadraticCurveTo(i-3,h*.47,Math.max(6,i-11),y-2+Math.cos(i))
      c.stroke()
    }
    c.restore()
    if(state.master){
      c.save();c.strokeStyle=color;c.lineWidth=.55;c.globalAlpha=.44;c.beginPath()
      for(let i=7;i<x-4;i+=3.25){c.moveTo(i,y-2);c.lineTo(i-4,y-7-Math.sin(i)*3)}
      c.stroke();c.restore()
    }
    penStroke(c,[[6,y+2],[w*.3,y+1],[x-2,y+2]],1,color,22)
  }
  return tile.toDataURL()
}
export function stationery(){
  const root=document.documentElement.style
  for(const [key,data] of Object.entries({
    stamp:frame(102,45,red,true),
    box:frame(94,54,ink,false),
    tab:frame(115,48,blue,true),
    selected:frame(78,54,red,true),
    circle:frame(85,64,blue,true,true),
    play:frame(320,66,blue,true),
    card:frame(176,219,blue,false),
    equipped:frame(176,219,red,false)
  }))root.setProperty("--"+key,'url("'+data+'")')
}
