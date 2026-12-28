import {sheetImage} from "./sheetImage"
import {dear} from "./cost"
import {volume,pointsAt} from "./volume"
import {canWatch,watch} from "./benefits"
import {adFree} from "./shopPlan"
import {headArt} from "./arcSheets"
import {affinity,traitText} from "./affinity"
import {cartoonPart,linePart} from "./marginArt"
import {newCrown} from "./legendTrail"
import {lineHelm} from "./lineHelm"
import {penSurface,ink,red,blue,paper,hatch} from "./ink"
import {battles} from "./story"
import {state as s} from "./state"
export const caps=volume.caps
export function restorePoints(){
 let returned=0
 for(const [key] of traits){
  const n=s.points[key]
  if(n==null)continue
  const paid=Number.isSafeInteger(n)?Math.max(0,n):0
  s.points[key]=Math.min(caps[key],paid)
  returned+=paid-s.points[key]
 }
 return returned
}
export const traits=[
 ["might","무력","공격 +1"],["guard","통솔","방어 +1"],["life","체력","체력 +300"],
 ["speed","민첩","돌진 속도 +0.5%"],["skill","기교","공격 간격 −0.5%"],["force","기세","밀기 +1%"],
 ["range","사거리","무기 도달 거리 +0.4"],["wit","지략","예측 +0.01초 · 파진 +1/30초"]
] as const
export const parts=[
 ["helm","투구","백련 투구","통솔","guard",4,"M6 29Q6 9 19 8L21 3L24 8Q35 12 35 26L26 23L23 34H16L14 23ZM9 18H31L22 21L20 29L18 20Z"],
 ["gloves","장갑","철린 장갑","무력","might",3,"M11 32L4 21Q3 17 8 18L12 21V8Q14 4 17 8V16L18 5Q22 2 23 7V17L25 7Q29 5 29 10V19L31 12Q35 10 35 15L32 29L29 35H11ZM11 28L31 26"],
 ["boots","신발","비연화","민첩","speed",5,"M8 5H25L23 21L34 28Q38 34 30 34H7L9 22ZM8 10L23 13M8 17L22 20"],
 ["gem","장신구","호부","기세","force",4,"M5 5Q19 30 35 5L22 20L29 28L20 37L11 28L18 20ZM15 28L20 24L25 28L20 33Z"]
] as const
export const amount=(key:string)=>s.points[key]||0
export const free=(level:number)=>Math.max(0,pointsAt(level)-traits.reduce((n,[k])=>n+amount(k),0))
export const levelOf=(key:string)=>Number(s.kit[key]||0)
export function bonus(key:string,kit=s.kit){
 const part=parts.find(p=>p[4]===key)
 return amount(key)+(part?powerOf(parts.indexOf(part),Number(kit[part[0]]||0)):0)
}
export function growthPanel(level:number,refresh:()=>void){
 const pane=document.createElement("section")
 pane.id="growth"
 const pending:Record<string,number>={}
 let step=1
 function paint(){
   const spent=Object.values(pending).reduce((n,v)=>n+v,0)
   const left=free(level)-spent
   pane.innerHTML='<header><b>남은 포인트 '+left+'</b></header>'
   const head=pane.querySelector("header")!
   for(const n of [1,10,50,999]){
    const pick=document.createElement("button")
    pick.textContent=n===999?"MAX":n+"점";pick.setAttribute("aria-pressed",String(step===n))
    pick.onclick=()=>{step=n;paint()};head.append(pick)
   }
   for(const [key,title,desc] of traits){
     const row=document.createElement("div"),added=pending[key]||0
     const total=amount(key)+added
     const detail=key==="life"?"체력 +"+(total*300).toLocaleString("ko-KR"):key==="wit"?"예측 +"+(total*.01).toFixed(2)+"초 · 파진 +"+(total/30).toFixed(2)+"초":traitText(s.equippedWeapon,key,total,desc).split(" · ")[0]
     row.innerHTML="<span>"+title+" "+amount(key)+(added?" → "+(amount(key)+added):"")+" / "+caps[key]+"<small>"+detail+"</small></span>"
     for(const delta of [-1,1]){
       const btn=document.createElement("button")
       btn.textContent=delta>0?"+":"−"
       btn.dataset.stat=key;btn.setAttribute("aria-label",title+(delta>0?" 올리기":" 내리기"))
       btn.disabled=delta>0?left<1||amount(key)+added>=caps[key]:!added
       btn.onclick=()=>{if(btn.isConnected){pending[key]=added+(delta>0?Math.min(step,left,caps[key]-total):-Math.min(step,added));paint()}}
       row.append(btn)
     }
     pane.append(row)
   }
   if(left>0){
    // Point by point round the table until nothing is left or everything is full.
    const even=document.createElement("button");even.type="button";even.id="evenStats";even.textContent="고르게 나누기"
    even.onclick=()=>{if(!even.isConnected)return;let rest=left;while(rest>0){let moved=false;for(const [key] of traits)if(rest>0&&amount(key)+(pending[key]||0)<caps[key]){pending[key]=(pending[key]||0)+1;rest--;moved=true}if(!moved)break}paint()}
    pane.append(even)
   }
   const bar=document.createElement("div");bar.className="statFooter"
   const commit=document.createElement("button"),reset=document.createElement("button")
   commit.textContent=spent?spent+"점 확정":"배분 확정";commit.disabled=!spent;commit.id="commitStats"
   commit.onclick=()=>{
     if(!commit.isConnected||spent>free(level)||traits.some(([k])=>amount(k)+(pending[k]||0)>caps[k]))return
     for(const [key,value] of Object.entries(pending))s.points[key]=amount(key)+value
     refresh()
   }
   const cost=s.resets*10
   reset.id="resetStats";reset.textContent=cost?"초기화 · "+cost+" 보석":"첫 초기화 무료"
   reset.disabled=!!spent||!traits.some(([k])=>amount(k))||s.diamonds<cost&&!canWatch("reset")
   reset.onclick=()=>{
     const d=document.createElement("dialog");d.className="paperInfo"
     d.innerHTML="<h3>스탯을 초기화할까요?</h3><p>확정한 포인트를 모두 돌려받습니다.</p><p>이번 "+(cost?cost+" 보석":"무료")+" · 다음 "+(cost+10)+" 보석</p>"
     const cancel=document.createElement("button"),yes=document.createElement("button")
     cancel.textContent="취소";yes.textContent="초기화 확정";yes.id="confirmReset";yes.disabled=s.diamonds<cost
     cancel.onclick=()=>d.close()
     yes.onclick=()=>{
       if(!d.open||!reset.isConnected||s.diamonds<cost||s.resets*10!==cost)return
       s.diamonds-=cost;s.resets++;s.points={};d.close();refresh()
       document.getElementById("gearSummary")!.dispatchEvent(new Event("change"))
     }
     if(cost&&canWatch("reset")){const free=document.createElement("button");free.type="button";free.textContent=adFree()?"무료로 초기화 · 오늘 1번":"광고 보고 무료로 초기화";free.onclick=async()=>{free.disabled=true;if(!await watch("reset")){free.disabled=false;return}s.points={};d.close();refresh();document.getElementById("gearSummary")!.dispatchEvent(new Event("change"))};d.append(free)}
     d.append(cancel,yes);d.onclose=()=>d.remove();document.body.append(d);d.showModal()
   }
   bar.append(commit,reset)
   const note=document.createElement("small")
   note.textContent="보유 보석 "+s.diamonds.toLocaleString("ko-KR")+" · "+affinity(s.equippedWeapon).title+" 적용"
   pane.append(note,bar)
 }
 paint();return pane
}

declare const PARTS_ART:string,CROWNS_ART:string
const kitImages=[PARTS_ART,CROWNS_ART].map(data=>sheetImage(data))
export const crowns=["여포 봉익관","관우 청룡건","장비 흑호투","조운 백은투","마초 사자투","하후돈 독안투","제갈량 윤건","조조 면류관","주유 적학관","황충 백령투","전위 흑표투","허저 호피건","유비 쌍검관","손책 소패투","장료 현월투","손상향 비연관"]
const names=[["한군 철투","적영 찰투","용린 전투구"],["한군 가죽장갑","정예 철린갑수","용문 완갑"],["한군 행전","정예 기병화","비룡 전투화"],["한군 옥패","비연패","백호부"]]
export const partName=(i:number,tier:number)=>!tier?"비어 있음":tier>3?crowns[tier-4]:names[i][tier-1]
export const powerOf=(i:number,n:number)=>n>3?12:parts[i][5]*n
export const kitPieces=parts.flatMap(([key,label,,stat],i)=>Array.from({length:i?3:crowns.length+3},(_,j)=>{
 const n=j+1
 return {i,n,key,label,id:key+"-"+n,name:partName(i,n),stat:stat+" +"+powerOf(i,n),grade:n>3?4:n,
    price:dear("part",n>3?620:[0,60,185,460][n]+i*10),stage:n===7?battles.findIndex(b=>b.entry.number===41&&b.number===5)+1:[0,1+i,20+i*5,100+i*20][n]||0}
}))
export function slotArt(c:CanvasRenderingContext2D,i:number,tier:number){
 if(!tier){
   c.strokeStyle="#1c1c2477";c.lineWidth=1.6;c.save();c.scale(3,3);c.stroke(new Path2D(parts[i][6]));c.restore();return
 }
 if(s.rough)return cartoonPart(c,i,tier)
 if(!i&&s.master&&headArt["h"+tier]){const put=()=>c.drawImage(heads.get(tier)!,-3,-3,126,126);void headDecoded(tier).then(put);return}
 if(tier>12){c.save();c.translate(60,76);c.scale(3.1,3.1);newCrown(c,tier);c.restore();return}
 if(!s.master&&!i){const k=tier===4?1.95:tier===3?2.3:2.75;c.save();c.translate(tier===3||tier===4?72:62,tier===4?84:72);c.scale(k,k);lineHelm(c,tier);c.restore();return}
 if(!s.master&&i){c.save();c.translate(60,60);c.scale(1.95,1.95);linePart(c,i,tier);c.restore();return}
 const source=kitImages[tier>3?1:0]
 const paint=()=>{
   const image=penSurface(source)
   const idx=tier-4
   const x=tier>3?idx%3*418:[0,340,615,934][i]
   const y=tier>3?Math.floor(idx/3)*418:[0,0,395,763][tier]
   const width=tier>3?418:[340,275,319,320][i],height=tier>3?418:[0,395,368,491][tier]
   const k=114/Math.max(width,height),r=image.width/1254
   c.drawImage(image,x*r,y*r,width*r,height*r,60-width*k/2,60-height*k/2,width*k,height*k)
 }
 if(source.naturalWidth)paint()
 else void source.decode().then(paint)
}
// Each helmet is drawn on a head turned with the body, collar included. Chin at (250,253) of a 335 x 335 cell.
const heads=new Map<number,HTMLImageElement>()
export function wornHead(c:CanvasRenderingContext2D,tier:number){
 if(!s.master||s.rough||!headArt["h"+tier])return false
 let im=heads.get(tier);if(!im){im=new Image();im.src=headArt["h"+tier];heads.set(tier,im)}
 if(!im.naturalWidth)return false
 const k=.083;c.save();c.imageSmoothingQuality="high";c.drawImage(im,2.4-250*k,-9.2-253*k,335*k,335*k);c.restore();return true
}
export const headDecoded=(tier:number)=>{if(!headArt["h"+tier])return Promise.resolve();let im=heads.get(tier);if(!im){im=new Image();im.src=headArt["h"+tier];heads.set(tier,im)}return im.decode().catch(()=>{})}
export function wornHelm(c:CanvasRenderingContext2D,tier:number,vermillion=false){
 if(tier>12){c.save();c.translate(1,-14);if(s.master&&!s.rough)c.scale(.66,.66);newCrown(c,tier,true);c.restore();return}
 if(!s.master&&!s.rough&&tier){c.save();c.translate(1,-14);lineHelm(c,tier,true);c.restore();return}
 const source=kitImages[tier>3?1:0]
 if(!tier||!source.naturalWidth)return
 const idx=tier-4,im=penSurface(source),r=im.width/1254
 const x=idx<0?0:idx%3*418,y=idx<0?[0,0,395,763][tier]:Math.floor(idx/3)*418
 const w=idx<0?340:418,h=idx<0?[0,395,368,491][tier]:418
 const [mid,brim,scale]=idx<0?[[0,0,0],[174,174,.082],[166,209,.085],[175,316,.08]][tier]:
 [[209,311,.095],[207,242,.098],[208,266,.088],[196,264,.09],[205,190,.099],[203,202,.102],[214,212,.094],[210,218,.091],[210,210,.115]][idx]
 c.save()
 c.translate(1,-14)
 const factor=[1,.98,.91,.87,.86,.82,.8,.88,.8,.86,.82,.86,.85][tier]??1
 // The engraved bodies are drawn with a natural head, so the helmet is fitted to that neck.
 const fit=s.master?.64:1
 c.scale(factor*fit,factor*fit)
 c.drawImage(im,x*r,y*r,w*r,h*r,-mid*scale,-3-brim*scale,w*scale,h*scale)
 const openings=[
   "", "M-5 -2Q0 -5 7 -3L7 3", "M-3 -2Q2 -5 8 -2L7 4", "M-3 -5Q3 -8 7 -4Q8 0 7 4",
   "M-7 -4L-2 -5L0 -2L3 -5L7 -4L7 3","M-7 -3Q0 -6 7 -3L7 3","M-7 -2Q0 -6 7 -2L7 3",
   "M-7 -4L0 -2L7 -4L7 3","M-7 -3Q0 -7 7 -3L7 3","M-7 -3L0 -4L7 -3L7 3",
   "M-7 -3Q0 -5 7 -3L7 3","M-7 -3Q0 -4 7 -3L7 3","M-7 -2Q0 -5 7 -2L7 3"
 ]
 const face=new Path2D(openings[tier]+(tier===3?"Q5 8 1 8Q-3 7 -4 5Z":tier<3?"Q4 9 1 9Q-3 8 -4 6Z":"Q5 8 0 9Q-6 8 -7 3Z"))
 c.fillStyle=paper;c.fill(face)
 if(vermillion)hatch(c,face,.48,-.7,red,14)
 c.lineWidth=s.master?.42:.65;c.strokeStyle=ink;c.stroke(face)
 c.clip(face)
 if(s.master){
   // Shadow under the brim and a jaw line, like the other engraved heads.
   c.fillStyle=ink;c.fill(new Path2D("M-12 -9H12V-2.9Q2 -4 -12 -2.4Z"))
 }else hatch(c,new Path2D("M-10 -8H10V-3Q-5 -4 -4 7L-9 6Z"),.83,-.84,ink,14)
 if(tier===9){
   c.lineWidth=1.25;c.stroke(new Path2D("M-9 -5L4 2L9 -1"))
   c.fillStyle=ink;c.beginPath();c.ellipse(3,1,2.8,2.4,.3,0,7);c.fill()
 }
 c.restore()
}
