import {loan} from "./loan"
import {state} from "./state"
import {hitSheets,numeralArt,numeralWidths} from "./arcSheets"
type Pen=CanvasRenderingContext2D
// Everything that belongs on a desk and really marks a notebook. One tool restyles the whole fight.
// [id, tool, name, dash that goes with it, dark edge for numerals]
export const TOOLS=([
 ["sumi","붓펜","먹룡","sumi","#111116"],
 ["marker","형광펜","형광 호랑이","marker","#b3235f"],
 ["crayon","크레파스","불사자","crayon","#8d1f12"],
 ["peacock","색연필","공작","peacock","#233a78"],
 ["nib","만년필","청학","nib","#0e1c40"],
 ["graphite","4B 연필","회색 늑대","graphite","#26262b"],
 ["white","수정액","백여우","white","#1f4c9b"],
 ["gold","금펜","기린","gold","#5b3705"]
] as const).map(([id,tool,name,dash,edge])=>({id:String(id),tool:String(tool),name:String(name),dash:String(dash),edge:String(edge)}))
export const PAGES=([["line","줄공책","늘 쓰던 그 공책"],["grid","모눈종이","5밀리 눈금 종이"],["script","원고지","붉은 칸이 이어진 종이"],["exam","갱지","거친 시험지"],["kraft","크라프트지","누런 포장지 뒷면"]] as const).map(([id,name,line])=>({id:String(id),name:String(name),line:String(line)}))
export const deskWon={set:4900,hit:1000,digits:1000,page:1000,dash:1500,mount:3300}
const toolIds=new Set(TOOLS.map(t=>t.id)),pageIds=new Set(PAGES.map(p=>p.id))
export const toolReady=(id:string)=>!!hitSheets[id]
export type Slot="hit"|"digits"|"page"
export function deskOwned(slot:Slot,id:string){return loan.on||id==="pen"||id==="line"||state.ownedTrails.has(slot+"-"+id)}
export function currentDesk(slot:Slot){
 const id=state.desk[slot]
 if(state.mode==="battle"||!id||!deskOwned(slot,id))return ""
 return slot==="page"?pageIds.has(id)&&id!=="line"?id:"":toolIds.has(id)&&toolReady(id)?id:""
}
const images=new Map<string,HTMLImageElement>()
function art(key:string,src?:string){
 let im=images.get(key)
 if(!im&&src){im=new Image();im.src=src;images.set(key,im)}
 return im?.naturalWidth?im:undefined
}
// Four drawings: spark, burst, torn ring, remains.
const hitMarks=[.035,.12,.2,.34]
export const toolHitTime=hitMarks[3]
export function paintToolHit(c:Pen,id:string,age:number,size:number){
 const im=art("hit"+id,hitSheets[id]);if(!im||age<0||age>=toolHitTime)return
 let n=0;while(age>=hitMarks[n])n++
 const s=im.naturalHeight,t=(age-(hitMarks[n-1]??0))/(hitMarks[n]-(hitMarks[n-1]??0)),k=size*[.72,1.02+.08*t,1.1+.1*t,1.2+.08*t][n]
 c.save();if(n===3)c.globalAlpha*=1-t;c.drawImage(im,n*s,0,s,s,-k,-k,2*k,2*k);c.restore()
}
// Every tool has its own hand-lettered numerals: ten drawings and a comma on one strip.
export const numeralReady=(id:string)=>!!numeralArt[id]
// Digits land one after another. `age` runs the landing; leave it out for a still.
export function inkNumber(c:Pen,id:string,text:string,x:number,y:number,size:number,age=9,wild=0){
 const im=art("num"+id,numeralArt[id]),ws=numeralWidths[id];if(!im||!ws)return false
 const H=im.naturalHeight,cell=im.naturalWidth/11,k=size/(H-16),gap=17
 const at=[...text].map(ch=>ch===","?10:+ch),total=at.reduce((n,i)=>n+ws[i]-gap,0)+gap
 let left=x-total*k/2
 at.forEach((i,n)=>{
  const w=ws[i],u=Math.min(1,Math.max(0,wild?1:(age-n*.014)/.13)),lift=wild*Math.sin(n*2.4+at.length)*.07,grow=1+wild*(n?-.04*(n%2):.09),hop=grow*(u<1?1+(.34+.2*wild)*(1-u)**2-.13*Math.sin(Math.PI*u):1)
  if(u>0){c.save();c.translate(left+w*k/2,y+lift*size);c.rotate(lift);c.scale(hop,hop);c.drawImage(im,i*cell,0,w,H,-w*k/2,-H*k+8*k,w*k,H*k);c.restore()}
  left+=(w-gap)*k
 })
 return true
}
export function warmTool(id:string){art("hit"+id,hitSheets[id]);art("num"+id,numeralArt[id])}
export function warmDesk(){
 syncPage();art("numpen",numeralArt.pen);art("numpenblue",numeralArt.penblue);if(state.trialBook.style==="ink")art("numpenblack",numeralArt.penblack)
 for(const id of new Set([currentDesk("hit"),currentDesk("digits")]))if(id){
  art("hit"+id,hitSheets[id]);art("num"+id,numeralArt[id])
 }
}
// Printed once per size; the page itself never moves.
const sheets=new Map<string,HTMLCanvasElement>()
export function layPage(c:Pen,id:string,w:number,h:number){
 const key=[id,w,h].join();let cv=sheets.get(key)
 if(!cv){
  if(sheets.size>3)sheets.clear()
  cv=document.createElement("canvas");cv.width=w*2;cv.height=h*2;const g=cv.getContext("2d")!;g.scale(2,2)
  const rnd=(n:number)=>{const v=Math.sin(n*12.9898+4.1)*43758.5453;return v-Math.floor(v)}
  const tone=({grid:"#fbfaf1",script:"#fbf6e6",exam:"#e9e2d2",kraft:"#e4cfa9"} as Record<string,string>)[id]
  g.fillStyle=tone;g.fillRect(0,0,w,h)
  const line=(x:number,y:number,p:number,q:number,color:string,wd:number)=>{g.strokeStyle=color;g.lineWidth=wd;g.beginPath();g.moveTo(x,y);g.lineTo(p,q);g.stroke()}
  if(id==="grid"){
   for(let x=0,i=0;x<=w;x+=9.5,i++)line(x,0,x,h,i%5?"#4b8f8a26":"#3d807b4f",i%5?.6:.9)
   for(let y=0,i=0;y<=h;y+=9.5,i++)line(0,y,w,y,i%5?"#4b8f8a26":"#3d807b4f",i%5?.6:.9)
  }else if(id==="script"){
   const s=19;for(let y=14;y<h;y+=s+7){for(const e of [y,y+s])line(0,e,w,e,"#b8404a55",.8);for(let x=0;x<=w;x+=s)line(x,y,x,y+s,"#b8404a42",.7)}
   line(w/2,0,w/2,h,"#b8404a66",1.2)
  }else{
   // Fibres and flecks pressed into cheap paper.
   for(let i=0;i<w*h/95;i++){const x=rnd(i)*w,y=rnd(i+.37)*h,a=rnd(i+.71)*6.3,l=1.5+rnd(i+.13)*(id==="exam"?5:8);line(x,y,x+Math.cos(a)*l,y+Math.sin(a)*l,i%3?(id==="exam"?"#7d705a2b":"#7c55253a"):"#fff8e63d",.55)}
   if(id==="exam"){for(let y=36;y<h;y+=26)line(0,y,w,y,"#2f478a21",1)}
   else for(let y=0;y<h;y+=5.2)line(0,y,w,y,"#8a5f2c14",1.6)
  }
  sheets.set(key,cv)
 }
 c.drawImage(cv,0,0,w,h)
}
// In a fight the whole notebook page changes, not just the frame, so there is no seam.
let shown=""
export function syncPage(){
 const id=currentDesk("page"),shell=document.querySelector<HTMLElement>(".app-shell")
 if(!shell||shown===id)return
 shown=id
 if(!id){delete document.body.dataset.sheet;shell.style.removeProperty("--sheet");return}
 const cv=document.createElement("canvas");cv.width=760;cv.height=1640
 const g=cv.getContext("2d")!;g.scale(2,2);layPage(g,id,380,820)
 shell.style.setProperty("--sheet","url("+cv.toDataURL("image/webp",.86)+")");document.body.dataset.sheet=id
}
