import {saveKey} from "./keys"
// The book is written in Korean. Other languages are laid over it at the last moment, where words reach the eye:
// page text, canvas lettering and the pen. The rules of the game never see a translated word.
export type Tongue="ko"|"en"
export const tongues:[Tongue,string,string][]=[["ko","한국어","첫 장을 펼친다"],["en","English","Open the first page"]]
const key=saveKey+".lang"
let stored="";try{stored=localStorage.getItem(key)??""}catch{}
// A language joins the first page only when every line of it is written. ?tongue=1 shows the ones still being worked on.
export const offered=new URLSearchParams(location.search).get("tongue")==="1"?tongues:tongues.slice(0,1)
export const chosen=()=>tongues.some(t=>t[0]===stored)
export const guess=():Tongue=>/^ko/i.test(navigator.language)?"ko":"en"
export const tongue:Tongue=chosen()?stored as Tongue:"ko"
export function choose(t:Tongue){try{localStorage.setItem(key,t)}catch{}stored=t}
type Pack={exact:Record<string,string>,rules:[string,string][]}
let words:Map<string,string>|undefined,rules:[RegExp,string][]=[],known:RegExp|undefined
const korean=/[가-힣]/,seen=new Map<string,string>()
// Anything that still had to be guessed at, for the proof-reader.
export const loose=new Map<string,string>()
const figures=/\d[\d,]*(?:\.\d+)?/g,edge=/( ·　|\s+·\s+|\n|　+|\s+[|/]\s+|\s{2,}|\s*[〉▶◀‹›↓↑Ⅱ✓]\s*)/
function exact(t:string){
 const hit=words!.get(t);if(hit!==undefined)return hit
 const nums=t.match(figures);if(!nums)return
 const form=words!.get(t.replace(figures,"#"));if(form===undefined)return
 let i=0;return form.replace(/#(\d?)/g,(_,n)=>nums[n?+n-1:i++]??"")
}
function part(t:string):string{
 const core=t.trim();if(!korean.test(core))return t
 const put=(s:string)=>t.replace(core,()=>s),hit=exact(core);if(hit!==undefined)return put(hit)
 for(const [r,to] of rules){const m=r.exec(core);if(m)return put(to.replace(/\$(\d)/g,(_,n)=>part(m[+n]??"")))}
 const bits=core.split(edge);if(bits.length>1)return put(bits.map((b,i)=>i%2?b:part(b)).join(""))
 // 아는 낱말만 바꿔 끼운 글에 한글이 남으면('Wu장퀀', '명Swords') 반쯤 바뀐 글이 된다. 그럴 땐 원문을 그대로 둔다.
 const out=core.replace(known!,w=>words!.get(w)??w);loose.set(core,out);return korean.test(out)?t:put(out)
}
export function tr(text:string){
 if(!words||!korean.test(text))return text
 let out=seen.get(text);if(out===undefined){out=part(text);if(seen.size>6000)seen.clear();seen.set(text,out)}
 return out
}
const first=new WeakMap<Node,[string,string]>()
const outside=new Set(["SCRIPT","STYLE","TEXTAREA"])
function turn(n:Text){
 const was=n.data;if(!korean.test(was))return;const home=n.parentElement;if(!home||outside.has(home.tagName)||home.closest("[translate=no]"))return
 const now=tr(was);if(now!==was){first.set(n,[was,now]);n.data=now}
}
const labels=["aria-label","placeholder","title","alt"]
function mark(e:Element){for(const a of labels){const v=e.getAttribute(a);if(v&&korean.test(v)){const t=tr(v);if(t!==v)e.setAttribute(a,t)}}}
function sweep(root:Node){
 if(root.nodeType===3){turn(root as Text);return}if(root.nodeType!==1)return
 mark(root as Element);const w=document.createTreeWalker(root,5);for(let n=w.nextNode();n;n=w.nextNode())n.nodeType===3?turn(n as Text):mark(n as Element)
}
// What the page says in its own words, for code that compares labels.
export const original=(e:Element)=>[...e.childNodes].map(n=>{const f=first.get(n);return f&&f[1]===(n as Text).data?f[0]:n.textContent??""}).join("")
export async function speak(){
 if(tongue==="ko")return
 const pack=await (await fetch("lang-"+tongue+".json")).json() as Pack
 words=new Map(Object.entries(pack.exact));rules=pack.rules.map(([a,b])=>[new RegExp("^(?:"+a+")$"),b])
 known=new RegExp([...words.keys()].filter(k=>!k.includes("#")).sort((a,b)=>b.length-a.length).slice(0,9000).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"g")
 document.documentElement.lang=tongue;document.documentElement.classList.add("foreign")
 const pen=CanvasRenderingContext2D.prototype
 for(const m of ["fillText","strokeText"] as const){const was=pen[m];pen[m]=function(t:string,x:number,y:number,w?:number){w===undefined?was.call(this,tr(String(t)),x,y):was.call(this,tr(String(t)),x,y,w)}}
 const wide=pen.measureText;pen.measureText=function(t:string){return wide.call(this,tr(String(t)))}
 sweep(document.documentElement);document.title=tr(document.title)
 new MutationObserver(list=>{for(const r of list){if(r.type==="characterData")turn(r.target as Text);else if(r.type==="attributes")mark(r.target as Element);else r.addedNodes.forEach(sweep)}}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:labels})
}
// The first page anyone sees. The phone's own language is already underlined.
export function askTongue(then:()=>void){
 const d=document.createElement("dialog");d.id="tongueSheet";d.setAttribute("translate","no");const like=chosen()?tongue:guess()
 d.oncancel=e=>{if(!chosen())e.preventDefault()}
 for(const [t,name,line] of like==="ko"?tongues:[...tongues].reverse()){const b=document.createElement("button");b.type="button";b.lang=t;b.className=t===like?"like":"";const n=document.createElement("b"),l=document.createElement("span");n.textContent=name;l.textContent=line;b.append(n,l);b.onclick=()=>{const same=t===tongue;choose(t);d.close();d.remove();same?then():location.reload()};d.append(b)}
 document.body.append(d);d.showModal();(d.querySelector(".like") as HTMLElement).focus({preventScroll:true})
}
