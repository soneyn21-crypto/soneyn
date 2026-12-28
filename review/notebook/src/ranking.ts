import {saveKey} from "./receipts"
// Guests rank under a nickname. The key stays on this device; the server keeps only its hash.
declare const DUEL_HOST:string,DUEL_CLIENT:string
type Row=[string,number,number]
type Board={week?:string,me?:{name:string,wave?:number,kills?:number,rank?:number}|null,top?:Row[],error?:string,run?:string,removed?:boolean}
const slot=saveKey+".rank"
type Note={key?:string,name?:string,run?:string}
function note():Note{try{return JSON.parse(localStorage.getItem(slot)??"{}") as Note}catch{return {}}}
function keep(n:Note){try{localStorage.setItem(slot,JSON.stringify(n))}catch{}}
async function ask(op:string,more:object={}):Promise<Board>{
 const n=note();if(!n.key){n.key=crypto.randomUUID();keep(n)}
 if(!DUEL_HOST||!DUEL_CLIENT)return {error:"offline"}
 const stop=new AbortController(),timer=setTimeout(()=>stop.abort(),6000)
 try{
  const r=await fetch("https://"+DUEL_HOST+"/rest/v1/rpc/notebook_rank_v1",{method:"POST",headers:{apikey:DUEL_CLIENT,"Content-Type":"application/json"},body:JSON.stringify({key:n.key,op,...more}),signal:stop.signal})
  return r.ok?await r.json() as Board:{error:"offline"}
 }catch{return {error:"offline"}}finally{clearTimeout(timer)}
}
const trouble:Record<string,string>={form:"한글, 영어, 숫자로 2~10자",word:"쓸 수 없는 말이 들어 있어요",taken:"이미 누가 쓰는 별명이에요",wait:"별명은 하루에 한 번 바꿀 수 있어요",full:"지금은 새 별명을 만들 수 없어요",offline:"순위 서버에 연결하지 못했어요"}
// Called when an endless war begins and ends. A run without a nickname simply is not ranked.
export function warBegins(){const n=note();delete n.run;keep(n);if(n.name)void ask("start").then(b=>{if(b.run){const m=note();m.run=b.run;keep(m)}})}
export async function warEnds(wave:number,kills:number):Promise<string>{
 const n=note();if(!n.name||!n.run)return ""
 const run=n.run;delete n.run;keep(n)
 const b=await ask("submit",{run,wave_n:wave,kills_n:kills})
 return b.me?.rank?"이번 주 "+b.me.rank+"위":""
}
// The button appears only once the ranking server has answered.
let alive:Promise<boolean>|undefined
export function rankingReady(){
 return alive??=ask("top").then(b=>{if(b.error)alive=undefined;return !b.error})
}
export function openRanking(){
 const d=document.createElement("dialog");d.id="ranking";d.className="paperInfo"
 d.innerHTML='<h3>무한 전쟁 · 이번 주 순위</h3><p class="mine"></p><ol></ol><form class="nick" autocomplete="off"><input maxlength="10" aria-label="별명" placeholder="별명 2~10자"><button type="submit">정하기</button></form><small role="status"></small><button type="button" class="gone" hidden>순위 기록 지우기</button><button type="button" class="shut">닫기</button>'
 const q=<T extends HTMLElement>(s:string)=>d.querySelector<T>(s)!
 const say=(t:string)=>{q("small").textContent=t}
 function show(b:Board){
  if(b.error){say(trouble[b.error]??trouble.offline);return}
  const me=b.me,n=note();if(me?.name&&n.name!==me.name){n.name=me.name;keep(n)}
  q(".mine").textContent=me?.rank?me.name+" · "+me.rank+"위 · "+me.wave+"파 "+me.kills!.toLocaleString("ko-KR")+"명":me?me.name+" · 이번 주 기록 없음":"별명을 정하면 다음 전쟁부터 순위에 올라요"
  q("ol").replaceChildren(...(b.top??[]).map(([name,wave,kills],i)=>{const li=document.createElement("li"),no=document.createElement("b"),who=document.createElement("span"),how=document.createElement("i");no.textContent=String(i+1);who.textContent=name;who.translate=false;how.textContent=wave+"파 · "+kills.toLocaleString("ko-KR")+"명";li.append(no,who,how);if(me&&name===me.name)li.dataset.me="1";return li}))
  if(!b.top?.length){const li=document.createElement("li");li.className="none";li.textContent="아직 아무도 없어요. 첫 줄을 차지하세요";q("ol").append(li)}
  q<HTMLInputElement>("input").value=me?.name??"";q("[type=submit]").textContent=me?"바꾸기":"정하기";q(".gone").hidden=!me
  say("매주 월요일 0시에 새로 시작")
 }
 q<HTMLFormElement>(".nick").onsubmit=e=>{e.preventDefault();const nick=q<HTMLInputElement>("input").value.trim();if(!/^[가-힣A-Za-z0-9 ]{2,10}$/.test(nick))return say(trouble.form);say("확인하는 중");void ask("name",{nick}).then(show)}
 q(".gone").onclick=()=>{const b=q(".gone");if(b.dataset.sure!=="1"){b.dataset.sure="1";b.textContent="한 번 더 누르면 별명과 기록이 지워져요";return}void ask("remove").then(r=>{if(r.removed){try{localStorage.removeItem(slot)}catch{}d.close();openRanking()}else say(trouble.offline)})}
 q(".shut").onclick=()=>d.close();d.onclose=()=>d.remove()
 document.body.append(d);d.showModal();q<HTMLElement>(".shut").focus();say("불러오는 중");void ask("top").then(show)
}
