import {fetchArt} from "./fetchArt"
import {handwrite} from "./handwriting"
import {onRules,setVerse} from "./verse"
import {passing,skippable} from "./skip"
import {tales,threads,omens,footnotes} from "./nightTales"
import {script,write} from "./hangul"
import {saveKey} from "./receipts"
import {AudioFX} from "./audio"
import {owner,keepName} from "./owner"
// Volume two as a book: ten hells of twelve tales, one battle per line, 650 pages in all.
export type Mood="희"|"노"|"애"|"락"
export type Part={n:number,hell:string,place:string,king:string,day:string,first:number}
export type Tale={n:number,part:Part,step:number,title:string,name:string,mood:Mood,lines:string[],source:string,first:number,king:boolean,link:string,goal:string}
export const parts:Part[]=[],book:Tale[]=[]
const links=threads.split("\n").map(r=>r.split("|").slice(1))
export const omenOf=(n:number)=>{const [,title,text]=omens.split("\n")[n-1].split("|");return {title,text}}
let at=1
for(const row of tales.split("\n")){
 if(row[0]==="#"){const [n,hell,place,king,day]=row.slice(1).split("|");parts.push({n:+n,hell,place,king,day,first:at});continue}
 const [title,name,mood,...rest]=row.split("|"),part=parts.at(-1)!,step=book.length%12+1
 book.push({n:book.length+1,part,step,title,name,mood:mood as Mood,lines:rest.slice(0,-1),source:rest.at(-1)!,first:at,king:step===12,link:links[book.length][0],goal:links[book.length][1]});at+=rest.length-1
}
export const lastPage=at-1
export const taleAt=(page:number)=>{let lo=0;for(let i=0;i<book.length&&book[i].first<=page;i++)lo=i;return book[lo]}
export const moodInk:Record<Mood,string>={희:"#ffcf6b",노:"#ff4a63",애:"#7fb6ff",락:"#46f0d8"}
const key=saveKey+".v2"
// `page` is always the page of the difficulty in hand; `pages` keeps the other three.
export const progress={page:1,names:[] as number[],stroke:0,tier:0,pages:[1,1,1,1]}
try{Object.assign(progress,JSON.parse(localStorage.getItem(key)??"{}"))}catch{}
progress.pages[progress.tier]=progress.page
export const openTier=(i:number)=>i===0||progress.pages[i-1]>lastPage||progress.pages[i]>1
export function pickTier(i:number){progress.pages[progress.tier]=progress.page;progress.tier=i;progress.page=progress.pages[i];keep()}
export const keep=()=>{progress.pages[progress.tier]=progress.page;try{localStorage.setItem(key,JSON.stringify(progress));return true}catch{return false}}
export const said=(line:string)=>{const m=/^([^:“”]{1,9}): (.+)$/.exec(line);return m?{who:m[1],text:m[2]}:{who:"",text:line}}
const make=<K extends keyof HTMLElementTagNameMap>(tag:K,cls="",text="")=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e}
function sheet(id:string){document.getElementById(id)?.remove();const d=make("dialog","nightSheet");d.id=id;d.oncancel=e=>e.preventDefault();document.body.append(d);d.showModal();onRules(d);return d}
// One tap finishes the line, the next one moves on.
const pen=handwrite
// Everything the tale on this page and the one after it will show.
export function warmTale(page:number){
 const t=taleAt(page),names=["tale-"+Math.ceil(t.n/6)+".webp","tale-"+Math.ceil(Math.min(120,t.n+1)/6)+".webp"]
 const next=book[Math.min(book.length-1,book.indexOf(t)+1)]
 for(const [q,first] of [[t,t.step===1],[next,next.part!==t.part]] as [Tale,boolean][]){
  if(q.part.n<11)names.push("floor-"+q.part.n+".webp","scene-"+q.part.n+".webp")
  if(first)names.push("hell-"+q.part.n+".webp","omen-"+Math.ceil(q.part.n/6)+".webp")
 }
 return fetchArt(...names)
}
export function openPart(part:Part,go:()=>void){
 if(passing())return go()
 const d=sheet("nightPart"),art=make("div","nightPlate");art.style.backgroundImage="url(hell-"+part.n+".webp),url(opening-night.webp)"
 const day=make("p","nightDay",part.day),name=make("h2","",part.hell+"지옥"),king=make("p","nightKing",part.place+" · "+part.king);d.append(art,day,name,king,make("small","","화면을 누르면 들어갑니다"));skippable(d,go)
 let ready=false;setTimeout(()=>ready=true,500);d.onclick=()=>{if(!ready)return;d.close();d.remove();go()}
}
export function openTale(t:Tale,go:()=>void){
 if(passing())return go()
 const d=sheet("nightTale");d.style.setProperty("--mood",moodInk[t.mood])
 const p=make("p","nightLetter"),foot=make("small","",""),head=make("h3","",t.title),goal=make("p","nightGoal",t.goal),art=panel(t);goal.classList.add("wait")
 d.append(make("span","nightNo",t.n+" / 120"),art,head,p,goal,foot)
 // First the road that led here, then the place itself, then the reason to draw the blade.
 let step=0,finish=()=>{};const say=()=>{finish=pen(p,step?t.lines[0]:t.link,()=>{foot.textContent=step?"누르면 싸우러 갑니다":"누르면 다음";if(step){goal.classList.remove("wait");ready=true}done=true},step?84:76,step?"neat":"flow")}
 let done=false,ready=false;head.classList.add("wait");art.classList.add("wait");say();skippable(d,go,()=>finish())
 d.onclick=()=>{if(!done){finish();return}if(!step){step=1;done=false;foot.textContent="";head.classList.remove("wait");art.classList.remove("wait");AudioFX.paper?.();say();return}if(ready){d.close();d.remove();go()}}
}
// One page about the tale itself: where it was told, and what is only a tale.
export function openNote(t:Tale,go:()=>void){
 const text=footnotes[t.n];if(!text||passing())return go()
 const d=sheet("nightNote"),p=make("p","nightLetter"),foot=make("small","",""),head=make("h3","","「"+t.title+"」 이야기");d.style.setProperty("--mood",moodInk[t.mood]);d.append(head,p,foot)
 let done=false;const finish=pen(p,text,()=>{done=true;foot.textContent="누르면 다음"},64,"neat");skippable(d,go,finish);d.onclick=()=>{if(!done){finish();return}d.close();d.remove();go()}
}
// Between tales the other story goes on: what the ink ghost did while nobody watched.
export function openOmen(n:number,go:()=>void){
 if(passing())return go()
 const o=omenOf(n),d=sheet("nightOmen"),art=make("div","nightArt"),p=make("p","nightLetter"),foot=make("small")
 art.style.backgroundImage="url(omen-"+Math.ceil(n/6)+".webp)";art.style.backgroundPosition=(n-1)%6%3*50+"% "+Math.floor((n-1)%6/3)*100+"%"
 let done=false;d.append(make("span","nightNo","묵귀"),art,make("h3","",o.title),p,foot);const finish=pen(p,o.text,()=>{done=true;foot.textContent="누르면 다음"},80);skippable(d,go,finish)
 d.onclick=()=>{if(!done){finish();return}d.close();d.remove();go()}
}
// Six tales share one sheet of drawings; a tale shows its own panel.
export function panel(t:Tale){
 const a=make("div","nightArt"),n=Math.ceil(t.n/6),i=(t.n-1)%6,src="tale-"+n+".webp"
 const set=()=>{a.style.backgroundImage="url("+src+")";a.style.backgroundPosition=i%3*50+"% "+Math.floor(i/3)*100+"%"}
 void fetchArt(src).then(set)
 return a
}
// Parting: the player writes the name down with a finger. Any stroke will do; what counts is that they did it.
export function partWith(t:Tale,last:string,go:()=>void){
 const d=sheet("nightPartWith");d.style.setProperty("--mood",moodInk[t.mood])
 const p=make("p","nightLetter"),cv=make("canvas") as HTMLCanvasElement,foot=make("small");cv.width=720;cv.height=300;d.append(panel(t),p,cv,foot)
 const c=cv.getContext("2d")!,s=script(t.name,24,30,672,Math.min(210,672/Math.max(2.4,t.name.length))),w=s.size*.072
 // `want` is how much ink the finger has asked for, `ink` how much has flowed: the strokes always come in order.
 let want=0,ink=0,open=false,ended=false,px=0,py=0,down=false,moved=0,last_=0,raf=0
 const paint=()=>{c.clearRect(0,0,720,300);c.strokeStyle="#ffffff26";write(c,s,s.total,w*.8);c.strokeStyle="#fffdf4";const tip=write(c,s,ink,w)
  if(tip&&!ended){c.fillStyle=moodInk[t.mood];c.globalAlpha=.55+.35*Math.sin(performance.now()/160);c.beginPath();c.arc(tip[0],tip[1],w*.95,0,7);c.fill();c.globalAlpha=1}}
 const flow=(now:number)=>{const dt=Math.min(.05,(now-last_)/1000||.016);last_=now;if(!d.open)return;if(ink<want){ink=Math.min(want,ink+Math.max(1500,(want-ink)*6)*dt);AudioFX.pen("neat")}else AudioFX.pen("")
  paint();if(ink>=s.total-.5){complete();return}raf=requestAnimationFrame(flow)}
 const complete=()=>{if(ended)return;ended=true;AudioFX.pen("");ink=s.total;paint();cancelAnimationFrame(raf);cv.classList.add("lit");AudioFX.strikeAccent(.5,"short",true);foot.textContent="이름을 되찾았다";if(!progress.names.includes(t.n))progress.names.push(t.n);keep();setTimeout(()=>{d.onclick=()=>{d.close();d.remove();openNote(t,go)};foot.textContent="누르면 다음으로"},650)}
 const point=(e:PointerEvent)=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*720/r.width,(e.clientY-r.top)*300/r.height]}
 cv.onpointerdown=e=>{if(!open||ended)return;e.stopPropagation();down=true;moved=0;cv.setPointerCapture(e.pointerId);[px,py]=point(e)}
 cv.onpointermove=e=>{if(!down||ended)return;const [x,y]=point(e),l=Math.hypot(x-px,y-py);moved+=l;want=Math.min(s.total,want+l*Math.max(1.15,s.total/2600));px=x;py=y}
 cv.onpointerup=cv.onpointercancel=()=>{down=false}
 // A tap writes the next letter.
 cv.onclick=e=>{if(open&&!ended){e.stopPropagation();if(moved<40)want=s.ends.find(v=>v>want+1)??s.total}}
 cv.style.visibility="hidden";const finish=pen(p,last,()=>{open=true;cv.style.visibility="";raf=requestAnimationFrame(flow);foot.textContent="손가락으로 이름을 써 주세요"})
 d.onclick=()=>{if(!open)finish()}
}
// The last name in the book is the reader's own, taken from the cover; whoever left the cover blank writes it here.
export function openMine(go:()=>void){
 const d=sheet("nightPartWith");d.style.setProperty("--mood","#ff5a6e")
 const p=make("p","nightLetter"),cv=make("canvas") as HTMLCanvasElement,foot=make("small"),ask=make("input","nightAsk") as HTMLInputElement,sure=make("button","nightGo","이 이름으로");cv.width=720;cv.height=300;ask.maxLength=6;ask.autocomplete="off";ask.setAttribute("aria-label","이름");ask.hidden=sure.hidden=true;cv.style.visibility="hidden"
 d.append(panel(book[0]),p,ask,sure,cv,foot)
 const c=cv.getContext("2d")!;let want=0,ink=0,last=0,down=false,px=0,py=0,moved=0,s=script("",0,0,1,1),done=false,open=false
 const leave=()=>{d.close();d.remove();go()}
 const plain=()=>{c.clearRect(0,0,720,300);c.fillStyle="#fffdf4";c.textAlign="center";c.textBaseline="middle";c.font="700 150px Gaegu,sans-serif";const k=Math.min(1,660/c.measureText(owner.name).width);c.font="700 "+150*k+"px Gaegu,sans-serif";c.fillText(owner.name,360,150)}
 const end=()=>{if(done)return;done=true;AudioFX.pen("");AudioFX.strikeAccent(.5,"short",true);cv.classList.add("lit");foot.textContent="이름을 되찾았다";setTimeout(()=>{foot.textContent="누르면 다음으로";d.onclick=leave},650)}
 const flow=(now:number)=>{if(!d.open||done)return;const dt=Math.min(.05,(now-last)/1000||.016);last=now;if(ink<want){ink=Math.min(want,ink+Math.max(1500,(want-ink)*6)*dt);AudioFX.pen("neat")}else AudioFX.pen("")
  c.clearRect(0,0,720,300);const w=s.size*.072;c.strokeStyle="#ffffff26";write(c,s,s.total,w*.8);c.strokeStyle="#fffdf4";write(c,s,ink,w);if(ink>=s.total-.5){end();return}requestAnimationFrame(flow)}
 const begin=()=>{ask.remove();sure.remove();open=true;cv.style.visibility="";s=script(owner.name,24,30,672,Math.min(210,672/Math.max(2.4,owner.name.length)));foot.textContent="손가락으로 내 이름을 써 주세요"
  // Letters the pen has no strokes for are set down whole.
  if(/^[가-힣 ]+$/.test(owner.name))requestAnimationFrame(flow);else{plain();end()}}
 const point=(e:PointerEvent)=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*720/r.width,(e.clientY-r.top)*300/r.height]}
 cv.onpointerdown=e=>{if(!open||done)return;e.stopPropagation();down=true;moved=0;cv.setPointerCapture(e.pointerId);[px,py]=point(e)}
 cv.onpointermove=e=>{if(!down||done)return;const [x,y]=point(e),l=Math.hypot(x-px,y-py);moved+=l;want=Math.min(s.total,want+l*Math.max(1.15,s.total/2600));px=x;py=y}
 cv.onpointerup=cv.onpointercancel=()=>{down=false}
 cv.onclick=e=>{if(open&&!done){e.stopPropagation();if(moved<40)want=s.ends.find(v=>v>want+1)??s.total}}
 sure.onclick=e=>{e.stopPropagation();const v=ask.value.trim();if(!v){ask.focus();return}keepName(v);begin()}
 const finish=pen(p,"왕이 붓을 내밀었다. “이름을 대라. 마지막이다.” 아무도 답하지 못했다. 그때 억수가 물었다. “자네, 이름이 뭐라 했지?”",()=>{if(owner.name)begin();else{ask.hidden=sure.hidden=false;foot.textContent="내 이름을 적어 주세요"}},78)
 d.onclick=()=>{if(!open&&ask.hidden)finish()}
}
export function openNames(go:(page:number)=>void,close:()=>void,again?:()=>void){
 const d=sheet("nightNames"),shut=()=>{d.close();d.remove()};d.oncancel=e=>{e.preventDefault();shut();close()}
 const top=make("header"),now=taleAt(Math.min(progress.page,lastPage));top.append(make("h2","","내가 적은 이름"),make("p","",progress.names.length+"명 · "+progress.page+" / "+lastPage+"판"))
 const cont=make("button","nightGo",now.part.hell+"지옥 · "+now.title+"  ▶");cont.onclick=()=>{shut();go(progress.page)};top.append(cont);d.append(top)
 const list=make("div","nightList");d.append(list)
 for(const part of parts){
  const box=make("section");box.append(make("h3","",part.hell+"지옥"));const row=make("div")
  for(const t of book.filter(t=>t.part===part)){
   const has=progress.names.includes(t.n),b=make("button",has?"":"blank",has?t.name:t.first<=progress.page?"…":"　");b.style.setProperty("--mood",moodInk[t.mood]);b.disabled=t.first>progress.page
   b.onclick=()=>{const r=sheet("nightRead");r.style.setProperty("--mood",moodInk[t.mood]);r.append(panel(t),make("h3","",t.title),make("p","nightLetter",t.lines[0]))
    if(has)r.append(make("p","nightLetter last",t.lines.at(-1)!),make("small","",t.source));if(has&&footnotes[t.n])r.append(make("p","nightFoot",footnotes[t.n]));for(const p of r.querySelectorAll<HTMLElement>("p"))setVerse(p,p.textContent!);const again=make("button","nightGo","이 이야기 다시 걷기"),back=make("button","nightBack","닫기");again.onclick=()=>{r.close();r.remove();shut();go(t.first)};back.onclick=()=>{r.close();r.remove()};r.append(again,back)}
   row.append(b)}
  box.append(row);list.append(box)
 }
 if(again&&progress.pages.some(n=>n>lastPage)){const film=make("button","nightGo","마지막 장 다시 보기  ▶");film.onclick=()=>{shut();again()};d.append(film)}
 const back=make("button","nightBack","공책 덮기");back.onclick=()=>{shut();close()};d.append(back)
 cont.focus({preventScroll:true})
}
