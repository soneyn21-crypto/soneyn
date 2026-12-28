import {progress as xpProgress} from "./progression"
import {state} from "./state"
import {progress as second,keep as keepSecond} from "./nightBook"
import {west} from "./thirdGate"
import {numberText} from "./soulText"

// Training of the second volume. Levels gained in volume one are normalised away down here, so strength starts anew:
// each page put behind and each name given back is worth points, and every volume after this one gets a table of its own.
export type Way="might"|"guard"|"life"
export const ways:[Way,string,string][]=[["might","무력","주는 피해"],["guard","방어력","받는 피해"],["life","체력","버티는 힘"]]
export const summit=100
type Kept=typeof second&{soul?:Partial<Record<Way,number>>,base?:number}
// Every volume keeps its own table: the third book starts from nothing again.
export const soul={on:false,book:2}
const book=()=>(soul.book===3&&west?west.progress:second) as Kept
const keep=()=>soul.book===3&&west?west.keep():keepSecond()
export const costAt=(level:number)=>1+Math.floor(level/8)
const spentOn=(level:number)=>{let n=0;for(let i=0;i<level;i++)n+=costAt(i);return n}
// 대표 2026-12-25: no separate training screen. Whatever is earned down here is put to use at once, evenly,
// might first, then guard, then life, and a save that had chosen its own levels keeps whichever is higher.
let shared:{at:number,lv:Record<Way,number>}|undefined
function evenly(points:number){
 if(shared?.at===points)return shared.lv
 const lv:Record<Way,number>={might:0,guard:0,life:0};let left=points
 for(;;){const w=ways.map(x=>x[0]).reduce((a,b)=>lv[b]<lv[a]?b:a);if(lv[w]>=summit||left<costAt(lv[w]))break;left-=costAt(lv[w]);lv[w]++}
 shared={at:points,lv};return lv
}
export const levelOfWay=(w:Way)=>Math.max(0,Math.min(summit,Math.max(book().soul?.[w]??0,evenly(earned())[w])))
// Levels gained since this volume was first opened count too, so hunting always helps.
const levelNow=()=>xpProgress(state.xp).level
const climbed=()=>{const lv=levelNow(),kept=book();if(kept.base===undefined||lv<kept.base){kept.base=lv;keep()}return lv-kept.base}
export const earned=()=>climbed()+book().pages.reduce((n,p)=>n+Math.max(0,p-1),0)+book().names.length*(soul.book===3?3:2)
export const spare=()=>Math.max(0,earned()-ways.reduce((n,[w])=>n+spentOn(levelOfWay(w)),0))
const share:Record<Way,number>={might:.02,guard:.01,life:.01}
export const gain=(w:Way,level=levelOfWay(w))=>1+share[w]*level
// The level an even-handed traveller has on this page. The dead grow a little slower than he does.
export const expected=(page:number,tier:number)=>8*(Math.sqrt(1+.114*(page+650*tier))-1)
export const foeGrowth=(page:number,tier:number)=>1+.018*Math.min(summit,expected(page,tier))
export const soulMight=()=>soul.on?gain("might"):1
export const soulWard=(page:number,tier:number)=>foeGrowth(page,tier)/(gain("guard")*gain("life"))
export function openSoul(redraw:()=>void){
 document.getElementById("soulSheet")?.remove()
 const d=document.createElement("dialog");d.id="soulSheet";d.className="paperInfo"
 const draw=()=>{
  const left=spare(),h=document.createElement("h3"),p=document.createElement("p"),x=document.createElement("button");h.textContent="저승 수련";p.textContent="남은 점수 "+left
  const rows=ways.map(([w,name,line])=>{
   const row=document.createElement("div"),b=document.createElement("b"),s=document.createElement("small"),one=document.createElement("button"),many=document.createElement("button"),level=levelOfWay(w),price=costAt(level)
   row.className="soulRow";b.textContent=name+" "+level;s.textContent=line+" "+numberText(w,gain(w,level))
   const raise=(times:number)=>{for(let i=0;i<times;i++){const now=levelOfWay(w);if(now>=summit||spare()<costAt(now))break;book().soul={...book().soul,[w]:now+1}}keep();draw();redraw()}
   one.type=many.type="button";one.textContent=level>=summit?"완성":"+1 · "+price+"점";many.textContent="+10";one.disabled=many.disabled=level>=summit||left<price;one.onclick=()=>raise(1);many.onclick=()=>raise(10)
   row.append(b,s,one,many);return row})
  const tip=document.createElement("small");tip.className="soulTip";tip.textContent="한 판에 1점, 레벨 업에 1점, 되찾은 이름에 2점"
  x.type="button";x.className="later";x.textContent="닫기";x.onclick=()=>d.close();d.replaceChildren(h,p,...rows,tip,x)
 }
 draw();d.onclose=()=>d.remove();document.body.append(d);d.showModal()
}
export function soulButton(redraw:()=>void){
 const b=document.createElement("button");b.type="button";b.id="soulOpen";const n=spare();b.textContent="저승 수련"+(n?" · 점수 "+n:"")+" 〉";b.classList.toggle("ready",ways.some(([w])=>levelOfWay(w)<summit&&n>=costAt(levelOfWay(w))));b.onclick=()=>openSoul(redraw);return b
}
