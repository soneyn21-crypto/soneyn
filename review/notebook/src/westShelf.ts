// Volume three on paper: the chapter plate, then each crossing with its own drawn panel.
// Reached only through thirdGate.ts: the public build carries none of it.
import {fetchArt} from "./fetchArt"
import {handwrite} from "./handwriting"
import {onRules,setVerse} from "./verse"
import {passing,skippable} from "./skip"
import {saveKey} from "./receipts"
import {AudioFX} from "./audio"
import {masters} from "./westFoes"
import {chapters,book,crossingAt,lastPage,ending,type Chapter,type Crossing,type Mood} from "./westBook"
export const westInk:Record<Mood,string>={희:"#b8862b",노:"#b3261e",애:"#3d5a80",락:"#2f7d6b"}
const key=saveKey+".v3"
// Same shape as the second volume's: `names` holds the crossings already put behind him.
export const westProgress={page:1,names:[] as number[],stroke:0,tier:0,pages:[1,1,1,1]}
try{const p=JSON.parse(localStorage.getItem(key)||"{}");Object.assign(westProgress,p)
 const whole=(n:unknown)=>typeof n==="number"&&n>=1&&n<=lastPage+1?n|0:1
 westProgress.tier=[0,1,2,3].includes(westProgress.tier)?westProgress.tier:0;westProgress.pages=[0,1,2,3].map(i=>whole(westProgress.pages?.[i]));westProgress.page=whole(westProgress.page);if(!Array.isArray(westProgress.names))westProgress.names=[]}catch{}
westProgress.pages[westProgress.tier]=westProgress.page
export const keepWest=()=>{westProgress.pages[westProgress.tier]=westProgress.page;try{localStorage.setItem(key,JSON.stringify(westProgress));return true}catch{return false}}
const make=<K extends keyof HTMLElementTagNameMap>(tag:K,cls="",text="")=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e}
function sheet(id:string){document.getElementById(id)?.remove();const d=make("dialog","nightSheet westSheet");d.id=id;d.oncancel=e=>e.preventDefault();document.body.append(d);d.showModal();onRules(d);return d}
// Nine crossings share one sheet of drawings, three by three.
export const westSheet=(c:Chapter)=>"west-"+c.n+".webp"
export function westPanel(t:Crossing){
 const a=make("div","nightArt westArt"),i=t.step-1,src=westSheet(t.chapter)
 void fetchArt(src).then(()=>{a.style.backgroundImage="url("+src+")";a.style.backgroundPosition=i%3*50+"% "+Math.floor(i/3)*50+"%"})
 return a
}
export function warmWest(page:number){
 const t=crossingAt(page),next=book[Math.min(book.length-1,book.indexOf(t)+1)]
 return fetchArt(...new Set([westSheet(t.chapter),westSheet(next.chapter)]))
}
export function openChapter(c:Chapter,go:()=>void){
 if(passing())return go()
 const d=sheet("westChapter"),art=make("div","nightPlate westPlate");art.style.backgroundImage="url("+westSheet(c)+")"
 d.append(art,make("p","nightDay",c.year),make("h2","",c.n+"장 "+c.title),make("p","nightKing",c.road+" · "+c.foe),make("small","","화면을 누르면 들어갑니다"));skippable(d,go)
 let ready=false;setTimeout(()=>ready=true,500);d.onclick=()=>{if(!ready)return;d.close();d.remove();go()}
}
export function openCrossing(t:Crossing,go:()=>void){
 if(passing())return go()
 const d=sheet("westCrossing");d.style.setProperty("--mood",westInk[t.mood])
 const p=make("p","nightLetter"),foot=make("small","",""),head=make("h3","",t.title),goal=make("p","nightGoal",t.goal),art=westPanel(t);goal.classList.add("wait")
 d.append(make("span","nightNo",t.n+" / "+book.length),art,head,p,goal,foot)
 let step=0,done=false,ready=false,finish=()=>{}
 const say=()=>{finish=handwrite(p,step?t.lines[0]:t.link,()=>{foot.textContent=step?"누르면 싸우러 갑니다":"누르면 다음";if(step){goal.classList.remove("wait");ready=true}done=true},step?84:76,step?"neat":"flow")}
 head.classList.add("wait");art.classList.add("wait");say();skippable(d,go,()=>finish())
 d.onclick=()=>{if(!done){finish();return}if(!step){step=1;done=false;foot.textContent="";head.classList.remove("wait");art.classList.remove("wait");AudioFX.paper?.();say();return}if(ready){d.close();d.remove();go()}}
}
// A run of lines, one tap each. The picture stays; the pen writes the next line over a clean sheet.
function read(id:string,no:string,title:string,mood:string,art:HTMLElement|undefined,lines:string[],last:string,go:()=>void,note=""){
 const d=sheet(id);d.style.setProperty("--mood",mood);d.classList.add("westRead")
 const p=make("p","nightLetter"),foot=make("small"),src=make("p","westNote",note);src.hidden=true
 d.append(make("span","nightNo",no),...(art?[art]:[]),make("h3","",title),p,src,foot)
 let i=0,done=false,finish=()=>{}
 const say=()=>{done=false;foot.textContent="";finish=handwrite(p,lines[i],()=>{done=true;const end=i===lines.length-1;if(end&&note)src.hidden=false;foot.textContent=end?last:"누르면 다음"},78,i?"neat":"flow")}
 say();if(lines.length>1)skippable(d,go,()=>finish());d.onclick=()=>{if(!done){finish();return}if(++i<lines.length){AudioFX.paper?.();say();return}d.close();d.remove();go()}
}
const keepStep=(t:Crossing)=>{if(!westProgress.names.includes(t.n))westProgress.names.push(t.n);keepWest()}
// Who came to fetch the beaten one. Half of them had somebody above.
const fetched=(boss:string)=>masters[boss]?boss+"의 주인은 "+masters[boss]+"였다. ":""
export function openLast(t:Crossing,boss:string,go:()=>void){
 keepStep(t);read("westLast",t.n+" / "+book.length,t.title,westInk[t.mood],westPanel(t),[t.lines.at(-1)!],"누르면 다음 고비",go,fetched(boss)+"원작 「"+t.source+"」")
}
// A crossing nobody has to fight through: only read.
export function openScene(t:Crossing,go:()=>void){
 const show=()=>{keepStep(t);read("westScene",t.n+" / "+book.length,t.title,westInk[t.mood],westPanel(t),[t.link,...t.lines],"누르면 다음 고비",go,"원작 「"+t.source+"」")}
 void warmWest(t.first);t.step===1?openChapter(t.chapter,show):show()
}
export function openCoda(go:()=>void){read("westCoda","","다음 공책에서","#b3261e",undefined,ending.slice(0,-1),"누르면 공책을 덮습니다",go)}
// The road so far: every crossing walked, to be read or fought again.
export function openRoad(go:(page:number)=>void,close:()=>void){
 const d=sheet("nightNames"),shut=()=>{d.close();d.remove()};d.oncancel=e=>{e.preventDefault();shut();close()}
 const now=crossingAt(Math.min(westProgress.page,lastPage)),top=make("header"),cont=make("button","nightGo",now.chapter.n+"장 · "+now.title+"  ▶")
 cont.onclick=()=>{shut();go(Math.min(westProgress.page,lastPage))};top.append(make("h2","","지나온 고비"),make("p","",westProgress.names.length+" / "+book.length+"고비 · "+Math.min(westProgress.page,lastPage)+" / "+lastPage+"판"),cont);d.append(top)
 const list=make("div","nightList");d.append(list)
 for(const c of chapters){
  const box=make("section"),row=make("div");box.append(make("h3","",c.n+"장 "+c.title),row)
  for(const t of book.filter(t=>t.chapter===c)){
   const has=westProgress.names.includes(t.n),open=t.first<=westProgress.page,b=make("button",has?"":"blank",has?t.title:open?"…":"\u3000");b.style.setProperty("--mood",westInk[t.mood]);b.disabled=!open
   b.onclick=()=>{const r=sheet("nightRead");r.style.setProperty("--mood",westInk[t.mood]);r.append(westPanel(t),make("h3","",t.title),make("p","nightLetter",t.lines[0]));if(has)r.append(make("p","nightLetter last",t.lines.at(-1)!),make("small","",t.source))
    for(const p of r.querySelectorAll<HTMLElement>("p"))setVerse(p,p.textContent!);const again=make("button","nightGo","이 고비 다시 넘기"),back=make("button","nightBack","닫기");again.onclick=()=>{r.close();r.remove();shut();go(t.first)};back.onclick=()=>{r.close();r.remove()};r.append(again,back)}
   row.append(b)}
  list.append(box)
 }
 const back=make("button","nightBack","공책 덮기");back.onclick=()=>{shut();close()};d.append(back);cont.focus({preventScroll:true})
}
