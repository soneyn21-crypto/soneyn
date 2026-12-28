import {fxSheets as files} from './fxSheets'
import {boldPrint} from './boldPrint'
import {penColor} from './effectInk'
import {state} from './state'
export type Name=keyof typeof files
const frames:Record<Name,{w:number,h:number}>={finish:{w:328,h:328},soldier:{w:340,h:320},crush:{w:296,h:296},slash:{w:304,h:304},thrust:{w:300,h:300},chain:{w:300,h:300}}
const sheets=Object.fromEntries(Object.entries(files).map(([k,v])=>{const i=new Image();i.src=v;return [k,i]})) as Record<Name,HTMLImageElement>
const cells=new Map<string,HTMLCanvasElement>()
// One frame, printed in the current style: engraved for the master edition, bold line otherwise.
export function sprite(name:Name,n:number,pen='default'){
 const im=sheets[name];if(!im.naturalWidth)return
 const key=[name,n,state.master,pen].join(),old=cells.get(key);if(old)return old
 const {w,h}=frames[name],cv=document.createElement('canvas');cv.width=w;cv.height=h
 cv.getContext('2d')!.drawImage(im,n*w,0,w,h,0,0,w,h)
 if(pen!=='default')recolour(cv,pen)
 const out=state.master||name!=='soldier'?cv:boldPrint(cv,w,h,170)
 cells.set(key,out);return out
}
// A bought pen writes the same drawing in its own ink.
function recolour(cv:HTMLCanvasElement,pen:string){
 const c=cv.getContext('2d')!,px=c.getImageData(0,0,cv.width,cv.height),d=px.data
 const rgb=(v:string)=>[1,3,5].map(i=>parseInt(v.slice(i,i+2),16))
 const [black,blue,red]=['#1c1c24','#194897','#bb2334'].map(v=>rgb(penColor(pen,v)))
 for(let i=0;i<d.length;i+=4){
  if(!d[i+3])continue
  const r=d[i],b=d[i+2],hi=Math.max(r,d[i+1],b),lo=Math.min(r,d[i+1],b),light=(hi+lo)/510
  const t=hi-lo<34?black:r>b?red:blue
  for(let k=0;k<3;k++)d[i+k]=t[k]+(255-t[k])*light*light
 }
 c.putImageData(px,0,0)
}
// Seconds each stage of the finishing blow stays on the page:
// crack, spread, slash, tear, burst, scraps, falling, scratches.
const beats=[.045,.06,.09,.12,.1,.13,.17,.22]
export const finishTime=beats.reduce((a,b)=>a+b)
const step=(beats:number[],age:number)=>{let n=0;while(n<7&&age>=beats[n])age-=beats[n++];return n}
export const finishFrame=(age:number)=>step(beats,age)
// Ordinary heavy hits run through their eight drawings faster than a finishing blow.
const quick=[.025,.035,.045,.06,.055,.07,.08,.09]
export const hitTime=quick.reduce((a,b)=>a+b)
export const hitFrame=(age:number)=>step(quick,age)
// Which drawing belongs to each weapon school: pole, blunt, twin, saber, chain.
export const strikes:(Name|undefined)[]=['thrust','crush','slash','slash','chain']
