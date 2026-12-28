// Re-ink a detailed picture as the plain bold-line edition: flat paper, open hatching, one outline.
export function boldPrint(im:CanvasImageSource,W:number,H:number,size:number){
 const k=Math.min(1,size/Math.max(W,H)),pad=3
 const w=Math.round(W*k),h=Math.round(H*k)
 const cv=document.createElement('canvas');cv.width=w;cv.height=h
 const g=cv.getContext('2d',{willReadFrequently:true})!
 g.imageSmoothingQuality='high';g.drawImage(im,0,0,w,h)
 const px=g.getImageData(0,0,w,h),d=px.data
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=(x+y*w)*4
  if(d[i+3]<90){d[i+3]=0;continue}
  const [r,q,b]=[d[i],d[i+1],d[i+2]],light=(r+q+b)/3,hue=Math.max(r,q,b)-Math.min(r,q,b)
  const line=(x+y)%5<2
  let c=[255,253,244]
  if(hue>38&&light<225)c=r>b?(light<175||line?[187,35,52]:c):(light<165||line?[25,72,151]:c)
  else if(light<88)c=[28,28,36]
  else if(light<158&&line)c=[28,28,36]
  d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=255
 }
 g.putImageData(px,0,0)
 const ink=document.createElement('canvas');ink.width=w;ink.height=h
 const n=ink.getContext('2d')!;n.drawImage(cv,0,0);n.globalCompositeOperation='source-in';n.fillStyle='#1c1c24';n.fillRect(0,0,w,h)
 const out=document.createElement('canvas');out.width=w;out.height=h
 const o=out.getContext('2d')!,t=pad*.75
 // Keep the outline inside the original frame so fitted positions stay exact.
 o.translate(w/2,h/2);o.scale(1-2*t/w,1-2*t/h);o.translate(-w/2,-h/2)
 for(let j=0;j<12;j++)o.drawImage(ink,t*Math.cos(j*Math.PI/6),t*Math.sin(j*Math.PI/6))
 o.drawImage(cv,0,0);return out
}
