export type IllustrationMode="rough"|"detail"|"master"

// Story panels contain transparent pen strokes over the notebook's own paper.
// Work from the unaltered detail frame every time, never from a previous style.
export function styleIllustration(canvas:HTMLCanvasElement,mode:IllustrationMode){
 if(mode==="detail")return
 const ctx=canvas.getContext("2d")!,w=canvas.width,h=canvas.height
 if(mode==="rough")return looseLines(canvas,ctx)
 const frame=ctx.getImageData(0,0,w,h),p=frame.data
 // Master edition uses denser blue-black shadows and a finer counter-hatch.
 // Keep the red accents and paper highlights, including the feathered edges.
 const waves=Float32Array.from({length:w},(_,x)=>Math.sin(x*.049)*2+Math.cos(x*.17)*.42)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=(x+y*w)*4,a=p[i+3]/255
  if(!a)continue
  const red=p[i]>p[i+2]+22
  const strokes=((x+y+waves[x])%5<1.5?.27:0)+((h+x-y+waves[x])%7<1?.21:0)
  const shade=a*(1-a)
  p[i+3]=255*(a+shade*(.53+strokes))
  if(red){
   p[i]=Math.min(194,p[i]*1.12)
   p[i+1]*=.69
  }else{
   p[i]*=.57
   p[i+1]=p[i+1]*.79+shade*52
   p[i+2]=Math.min(149,p[i+2]*.94+shade*221+strokes*24)
  }
 }
 ctx.putImageData(frame,0,0)
}

// Trace only the strongest outlines; hatch in long, slightly wandering strokes.
// Sample pigment on the small guide but stroke at display resolution.
function looseLines(canvas:HTMLCanvasElement,ctx:CanvasRenderingContext2D){
 const guide=document.createElement("canvas")
 const w=guide.width=Math.min(245,canvas.width)
 const h=guide.height=Math.round(canvas.height*w/canvas.width)
 const pen=guide.getContext("2d")!
 pen.imageSmoothingQuality="high"
 pen.drawImage(canvas,0,0,w,h)
 const p=pen.getImageData(0,0,w,h).data
 const layer=[new Path2D(),new Path2D(),new Path2D()]
 const shadows=[new Path2D(),new Path2D(),new Path2D()]
 const color=(i:number)=>p[i]>p[i+2]+26?2:p[i+2]>p[i]+34?1:0
 const wobble=Float32Array.from({length:w+h},(_,i)=>Math.sin(i*.47)*.32+.13*Math.sin(i*1.3))
 for(let y=0;y<h-1;y++)for(let x=0;x<w-1;x++){
  const k=(x+y*w)*4,r=k+4,b=k+w*4,q=b+4
  const a=p[k+3],v=p[r+3],u=p[b+3],z=p[q+3]
  const hi=Math.max(a,v,u,z),lo=Math.min(a,v,u,z)
  if(hi<65)continue
  const ink=color(hi===a?k:hi===v?r:hi===u?b:q)
  const dx=x+wobble[y],dy=y+wobble[x]
  if(a>125&&(x+y)%4===0){
   const l=a>172?1.39:.77
   shadows[color(k)].moveTo(dx-l,dy+l)
   shadows[color(k)].lineTo(dx+l,dy-l)
  }
  if(hi-lo<36)continue
  const path=layer[ink]
  let fresh=true
  const edge=(x:number,y:number)=>{
   if(fresh)path.moveTo(dx+x,dy+y)
   else path.lineTo(dx+x,dy+y)
   fresh=!fresh
  }
  const threshold=lo>=(ink===0?103:83)?172:ink===0?103:83
  if((a>threshold)!==(v>threshold))edge((threshold-a)/(v-a),0)
  if((v>threshold)!==(z>threshold))edge(1,(threshold-v)/(z-v))
  if((u>threshold)!==(z>threshold))edge((threshold-u)/(z-u),1)
  if((a>threshold)!==(u>threshold))edge(0,(threshold-a)/(u-a))
 }
 ctx.clearRect(0,0,canvas.width,canvas.height)
 ctx.save()
 ctx.scale(canvas.width/w,canvas.height/h)
 ctx.lineCap="round"
 for(const [i,color] of ["#1c1c24","#194897","#bb2334"].entries()){
  ctx.strokeStyle=color
  ctx.lineWidth=.39;ctx.globalAlpha=.71;ctx.stroke(shadows[i])
  ctx.lineWidth=i===2?.9:.68;ctx.globalAlpha=.94;ctx.stroke(layer[i])
 }
 ctx.restore()
}
