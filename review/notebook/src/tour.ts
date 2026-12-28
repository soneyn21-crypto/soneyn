// The first walk round the lobby. One red-pen ring at a time, one line each; a touch anywhere moves on.
// It opens by itself once, the first time the whole lobby is shown after the opening pages,
// and again whenever the player asks for it in the settings. An old save never has it sprung on it.
import {saveKey} from "./receipts"
// Kept under the save's own name, so the private build and the public one never share it.
const KEY=saveKey+".tour"
// [what to ring, its name, what it is for]. A stop whose button is not on the page is passed over.
const stops:[string,string,string][]=[
  ["#continue","출정","여기서 이야기를 이어 갑니다."],
  ['nav [data-mode="solo"]',"스토리","쪽을 넘기며 장수를 꺾습니다."],
  ['nav [data-mode="rush"]',"전쟁","몰려오는 대군을 벱니다."],
  ['nav [data-mode="battle"]',"일기토","일대일로 겨룹니다."],
  ["#gear","장비","무기·외형·탈것을 바꿉니다."],
  ["#store","상점","금화로 새 장비를 얻습니다."],
  ["#loadout","지금 차림","누르면 바로 갈아입습니다."],
  ["#openBenefits","출석 · 보상","들를 때마다 보상을 받습니다."],
  ["#level","난이도","네 단계 중에서 고릅니다."],
  [".volumeTabs","공책","다른 권을 펼칩니다."],
  ["#resetBtn","설정","화풍과 소리를 바꾸고 이 안내를 다시 봅니다."],
]
const NS="http://www.w3.org/2000/svg"
let root:HTMLDivElement|undefined
const mark=(v:string)=>{try{localStorage.setItem(KEY,v)}catch{}}
const marked=()=>{try{return localStorage.getItem(KEY)}catch{return null}}
// The opening lobby leaves a note that the walk is owed; only a save that began after this was written has one.
export const oweTour=()=>{if(!marked())mark("due")}
export const tourDue=()=>marked()==="due"
export const touring=()=>!!root

// A ring as a hand draws it: twice round, never quite on itself, the same every time for the same box.
function ring(x:number,y:number,w:number,h:number){
  let seed=Math.round(x*7+y*13+w*3+h)||1
  const rnd=()=>(seed=seed*16807%2147483647)/2147483647-.5
  const cx=x+w/2,cy=y+h/2,rx=w/2+9,ry=h/2+8,pts:string[]=[]
  for(let i=0;i<=52;i++){
    const a=-2.5+i/52*Math.PI*4.15,lap=i/52,k=Math.abs(Math.cos(a))**.72,q=Math.abs(Math.sin(a))**.72
    const px=cx+Math.sign(Math.cos(a))*k*(rx+lap*3+rnd()*2.4),py=cy+Math.sign(Math.sin(a))*q*(ry+lap*2.5+rnd()*2.4)
    // At the edge of the screen the pen runs along it instead of off it.
    pts.push((i?"L":"M")+Math.min(innerWidth-3,Math.max(3,px)).toFixed(1)+" "+Math.min(innerHeight-3,Math.max(3,py)).toFixed(1))
  }
  return pts.join("")
}
export function closeTour(){
  if(!root)return
  root.remove();root=undefined;removeEventListener("resize",place);removeEventListener("keydown",key,true)
}
let at=0,list:[HTMLElement,string,string][]=[]
const key=(e:KeyboardEvent)=>{e.preventDefault();e.stopPropagation();e.key==="Escape"?closeTour():step(1)}
function step(by:number){at+=by;if(at>=list.length)closeTour();else place()}
function place(){
  if(!root)return
  const [target,name,line]=list[at]
  target.scrollIntoView({block:"nearest"})
  const r=target.getBoundingClientRect(),W=innerWidth,H=innerHeight
  const x=Math.max(4,r.left),y=Math.max(4,r.top),w=Math.min(W-4,r.right)-x,h=Math.min(H-4,r.bottom)-y
  const svg=root.querySelector("svg")!,[shade,pen]=[...svg.querySelectorAll("path")]
  svg.setAttribute("viewBox","0 0 "+W+" "+H)
  // The page dims and the thing itself stays lit.
  shade.setAttribute("d","M0 0H"+W+"V"+H+"H0Z M"+(x-7)+" "+(y-6)+"v"+(h+12)+"h"+(w+14)+"v"+(-h-12)+"Z")
  pen.setAttribute("d",ring(x,y,w,h))
  const len=pen.getTotalLength();pen.style.strokeDasharray=String(len);pen.style.animation="none";pen.getBoundingClientRect();pen.style.setProperty("--len",String(len));pen.style.animation=""
  const note=root.querySelector<HTMLElement>(".tourNote")!
  note.querySelector("strong")!.textContent=name
  note.querySelector("p")!.textContent=line
  note.querySelector("small")!.textContent=(at+1)+" / "+list.length+(at?"":" · 아무 곳이나 누르면 다음")
  // The note goes where there is more room, clear of the ring.
  note.style.top=note.style.bottom=""
  const tall=note.offsetHeight,below=H-(y+h)-26,above=y-26
  if(below>=tall||below>=above)note.style.top=Math.min(H-tall-8,y+h+20)+"px";else note.style.top=Math.max(8,y-tall-20)+"px"
}
export function tour(){
  closeTour()
  list=stops.flatMap(([q,name,line])=>{const e=document.querySelector<HTMLElement>(q);return e&&e.offsetParent&&e.getBoundingClientRect().width?[[e,name,line] as [HTMLElement,string,string]]:[]})
  mark("done")
  if(list.length<3)return
  at=0
  root=document.createElement("div");root.id="tour";root.setAttribute("role","dialog");root.setAttribute("aria-label","기능 둘러보기")
  const svg=document.createElementNS(NS,"svg"),shade=document.createElementNS(NS,"path"),pen=document.createElementNS(NS,"path")
  shade.setAttribute("fill-rule","evenodd");shade.setAttribute("class","tourShade");pen.setAttribute("class","tourPen");svg.append(shade,pen)
  const note=document.createElement("div");note.className="tourNote"
  const skip=document.createElement("button");skip.type="button";skip.className="tourSkip";skip.textContent="건너뛰기"
  // The way out sits on the slip itself, so it never lies over the thing being shown.
  note.append(document.createElement("strong"),document.createElement("p"),document.createElement("small"),skip)
  root.append(svg,note)
  skip.onpointerdown=e=>e.stopPropagation()
  skip.onclick=e=>{e.stopPropagation();closeTour()}
  root.onpointerdown=e=>{e.preventDefault();step(1)}
  document.body.append(root)
  addEventListener("resize",place);addEventListener("keydown",key,true)
  place()
}
