// Direction and density follow each panel's pose. Never draw inside the face.
const poses:Record<number,[number,number,number,number,number]>={
 390:[.51,.53,78,.27,.11],391:[.46,.54,64,.24,-.14],
 384:[.58,.51,24,.14,.09],386:[.52,.51,66,.31,.07],387:[.62,.48,92,.34,-.08],
 378:[.47,.58,24,.12,0],379:[.55,.45,105,.38,.21],
 380:[.34,.52,94,.35,.08],381:[.61,.61,43,.18,0],
 382:[.62,.6,72,.34,-.17],383:[.51,.53,50,.21,.03]
}
export function inkPressure(c:CanvasRenderingContext2D,id:number,w:number,h:number){
 const pose=poses[id];if(!pose)return
 const [x,y,count,alpha,curve]=pose
 let seed=id
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 c.save();c.scale(w,h)
 const pulse=matchMedia("(prefers-reduced-motion: reduce)").matches?0:Math.sin(performance.now()*.012)
 for(let i=0;i<count;i++){
   const a=rnd()*Math.PI*2,dx=Math.cos(a),dy=Math.sin(a)
   const reach=Math.min(((dx>0?1:0)-x)/dx,((dy>0?1:0)-y)/dy)
   const depth=(.12+rnd()*.32)*(1+pulse*.045)
   c.save();c.translate(x,y);c.rotate(a)
   for(let j=0;j<3;j++){
     const start=reach*(1-depth*(1-j*.16)),off=j*.004,wide=(.0009+rnd()*.004)/(j+1)
     c.globalAlpha=alpha*(.55+rnd()*.45)
     c.fillStyle=i%11===0&&id===379?"#ac182b":i%3===0?"#14388c":"#101124"
     c.beginPath();c.moveTo(start,off)
     c.quadraticCurveTo((start+reach)/2,off+curve*depth*.34,reach,off+wide)
     c.lineTo(reach,off-wide);c.quadraticCurveTo((start+reach)/2,off+curve*depth*.34-wide,start,off);c.fill()
   }
   c.restore()
 }
 c.restore()
}

export function surge(c:CanvasRenderingContext2D,beat:number,shout:boolean){
 if(beat<=0||beat>1)return
 const still=matchMedia("(prefers-reduced-motion: reduce)").matches
 const t=still?.55:1-beat*beat
 c.save();c.globalAlpha*=Math.min(1,beat*3)*.85
 for(let i=0;i<53;i++){
   const a=shout?-Math.PI*.85+i*.044:-2.96+i*.054
   const radius=(32+t*(shout?123:83))*(.94+.08*Math.sin(i*83))
   const len=(shout?33:19)*(1+.6*Math.cos(43*i))
   c.save();c.rotate(a);c.translate(radius,0)
   c.fillStyle=i%13===0?"#a91d2b":i%3?"#173475":"#19192a"
   c.beginPath()
   if(shout){c.moveTo(-len,-1);c.lineTo(0,0);c.lineTo(-len,1.2)}
   else {c.moveTo(0,0);c.quadraticCurveTo(0,len*.7,-9,len);c.quadraticCurveTo(-2,len*.6,-2,0)}
   c.fill();c.restore()
 }
 c.restore()
}
