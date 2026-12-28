import {state as s} from "./state"
import {WEAPONS,ARMORS,SHIELDS,SKINS,TRAILS} from "./registry"
import {SLASHES} from "./slashes"
import {TOOLS,PAGES} from "./desk"
import {kitPieces} from "./growth"
import {horses} from "./relics"
import {campaignEnd} from "./story"
import {myNumber,read,sign,tidy,type Load,type Parcel} from "./parcel"
import {unveil,type Find} from "./unveil"
import {gold} from "./currency"
import {saveKey} from "./keys"
import {AudioFX} from "./audio"
// Where a parcel is opened. What it holds goes straight on the shelves; it never touches the ledger of purchases.
const nameIn=(list:readonly {id:string,name:string}[],id:string)=>list.find(v=>v.id===id)?.name
export function contents(p:Load){
 if(p.all)return ["전부 해금","무기 · 외형 · 탈것 전부","1권과 2권, 모든 난이도","금화 999,999","보석 99,999개","강화권 9,999장"]
 return [...(p.w??[]).map(i=>nameIn(WEAPONS,i)),...(p.l??[]).map(i=>nameIn(SKINS,i)),...(p.m??[]).map(i=>horses[+i]?.[0]),...(p.c??[]).map(i=>nameIn(SLASHES,i)),
  ...(p.k??[]).map(i=>i==="clear"?"광고 제거":i==="scrawl"?"낙서 화풍":""),p.g?gold(p.g,true):"",p.d?"보석 "+p.d.toLocaleString("ko-KR")+"개":"",p.t?"강화권 "+p.t.toLocaleString("ko-KR")+"장":""].filter((v):v is string=>!!v)
}
export function everything(){
 for(const [items,owned] of [[WEAPONS,s.ownedWeapons],[ARMORS,s.ownedArmor],[SHIELDS,s.ownedShields],[SKINS,s.ownedSkins],[TRAILS,s.ownedTrails],[kitPieces,s.ownedParts]] as const)for(const v of items)owned.add(v.id)
 horses.forEach((_,i)=>s.ownedHorses.add(String(i)))
 for(const v of SLASHES)s.ownedTrails.add("cut-"+v.id)
 for(const v of TOOLS){s.ownedTrails.add("hit-"+v.id);s.ownedTrails.add("digits-"+v.id)}
 for(const v of PAGES)s.ownedTrails.add("page-"+v.id)
 for(const v of ["cape","wings","mount"])s.ownedParts.add(v)
 // One past the end is how a finished route is written down, and it is what opens volume two.
 s.routes=s.routes.map(()=>campaignEnd+1);s.unlocked=campaignEnd+1;s.pendingRoute=-1
 s.coins=Math.max(s.coins,999999);s.diamonds=Math.max(s.diamonds,99999);s.tickets=Math.max(s.tickets,9999)
 s.trialBook.bosses=Math.max(650,s.trialBook.bosses??0);s.xp=Math.max(s.xp,44900)
}
function take(p:Parcel):Find[]{
 if(p.all){everything();return []}
 const finds:Find[]=[]
 for(const id of p.w??[])if(nameIn(WEAPONS,id)){s.ownedWeapons.add(id);finds.push({kind:"weapon",id})}
 for(const id of p.l??[])if(nameIn(SKINS,id)){s.ownedSkins.add(id);finds.push({kind:"look",id})}
 for(const id of p.m??[])if(horses[+id]){s.ownedHorses.add(id);finds.push({kind:"mount",id})}
 for(const id of p.c??[])if(nameIn(SLASHES,id)){s.ownedTrails.add("cut-"+id);finds.push({kind:"cut",id})}
 const some=(n?:number)=>Math.max(0,Math.min(9999999,Math.floor(n??0)))
 s.coins+=some(p.g);s.diamonds+=some(p.d);s.tickets+=some(p.t)
 return finds
}
// Browsers that live inside another app keep their own saves, so nothing received there reaches the notebook being played.
const inside=()=>/KAKAOTALK|NAVER\(|Instagram|FBAN|FBAV|Line\//i.test(navigator.userAgent)
const kakao=()=>/KAKAOTALK/i.test(navigator.userAgent)
// A present closed without being taken waits here and is shown again the next time the game opens.
const waitKey=saveKey+".waiting",doneKey=saveKey+".opened"
const hold=(code:string)=>{try{code?localStorage.setItem(waitKey,code):localStorage.removeItem(waitKey)}catch{}}
const linkOf=(code:string)=>location.origin+"/#gift="+code
const untouched=()=>s.unlocked<=1&&!s.coins&&!s.diamonds&&s.routes.every(n=>n<=1)
async function copy(text:string,b:HTMLButtonElement){
 try{await navigator.clipboard.writeText(text)}catch{const t=document.createElement("textarea");t.value=text;(b.closest("dialog")??document.body).append(t);t.select();document.execCommand("copy");t.remove()}
 b.textContent="복사했습니다"
}
export function openPostbox(save:()=>unknown,redraw:()=>void,code=""){
 document.querySelector("#postbox")?.remove()
 const d=document.createElement("dialog");d.id="postbox";d.className="paperInfo"
 const make=<K extends keyof HTMLElementTagNameMap>(tag:K,text="")=>{const e=document.createElement(tag);e.textContent=text;return e}
 const head=make("h3","선물 받기"),box=make("textarea"),list=make("div"),note=make("output"),me=make("small"),go=make("button","받기"),shut=make("button","닫기")
 box.rows=3;box.placeholder="받은 코드를 붙여 넣기";box.value=code;box.setAttribute("aria-label","선물 코드");me.append(make("span","내 번호 "),make("b",myNumber()));list.className="things";note.setAttribute("aria-live","polite");go.type=shut.type="button"
 let ready:Parcel|undefined,turn=0
 const copyIt=make("button","코드 복사"),fresh=make("p","하던 게임이 따로 있으면 거기서 받으세요.")
 copyIt.type="button";copyIt.hidden=fresh.hidden=true;copyIt.onclick=()=>void copy(linkOf(tidy(box.value)),copyIt)
 const show=(p:Parcel)=>{ready=p;copyIt.hidden=fresh.hidden=!untouched();head.textContent="선물이 왔습니다!";box.hidden=me.hidden=true;list.replaceChildren(...contents(p).map(t=>make("p",t)));note.textContent=""}
 const look=async(loud:boolean)=>{const mine=++turn,r=await read(box.value);if(mine!==turn||!d.isConnected)return;if("parcel" in r)show(r.parcel);else if(loud)note.textContent=r.why}
 box.oninput=()=>{note.textContent="";if(box.value.length>90)void look(true)}
 go.onclick=async()=>{
  if(!ready)return void look(true)
  const p=ready;go.disabled=true
  const again=await read(box.value);if(!("parcel" in again)){note.textContent=again.why;return}
  const finds=take(p)
  if(!save()){note.textContent="저장하지 못했습니다. 다른 창을 닫고 다시 열어 주세요.";return}
  sign(p);hold("");AudioFX.win();d.close()
  if(p.all){try{sessionStorage.setItem(doneKey,"1")}catch{}location.replace(location.pathname);return}
  redraw();if(finds.length)unveil(finds,save,redraw)
 }
 shut.onclick=()=>d.close();d.onclose=()=>d.remove()
 d.append(head)
 if(inside()&&code){
  head.textContent="아직 받기 전입니다"
  const how=make("div"),here=make("button","여기서 하던 게임이면 바로 받기");how.className="steps";here.type="button";here.className="quiet"
  for(const t of ["1. 코드 복사 누르기","2. 평소 하던 게임 열기","3. 설정 → 선물 코드 넣기"])how.append(make("p",t))
  copyIt.hidden=false
  if(kakao()){const out=make("button","인터넷 앱으로 열기");out.type="button";out.onclick=()=>{location.href="kakaotalk://web/openExternal?url="+encodeURIComponent(linkOf(code))};d.append(how,copyIt,out)}
  else d.append(how,copyIt)
  here.onclick=()=>{d.replaceChildren(head,box,list,fresh,note,go,copyIt,shut,me);head.textContent="선물 받기";void look(true)};d.append(shut,here)
  document.body.append(d);d.showModal();return
 }
 d.append(box,list,fresh,note,go,copyIt,shut,me)
 document.body.append(d);d.showModal();if(code)void look(true);else box.focus({preventScroll:true})
}
// A present can arrive as a link; the code stays behind the # and is never sent anywhere.
export function knock(save:()=>unknown,redraw:()=>void){
 const lobbyReady=()=>!document.querySelector("dialog[open]")&&(document.body.classList.contains("lobby")||document.body.classList.contains("cover"))
 const when=(then:()=>void)=>{const wait=()=>lobbyReady()?then():void setTimeout(wait,500);wait()}
 try{if(sessionStorage.getItem(doneKey)){sessionStorage.removeItem(doneKey);when(received);return}}catch{}
 const linked=/[#&]gift=([\w.-]+)/.exec(location.hash)?.[1]
 if(linked){history.replaceState(null,"",location.pathname+location.search);if(!inside())hold(linked);when(()=>openPostbox(save,redraw,linked));return}
 let kept="";try{kept=localStorage.getItem(waitKey)??""}catch{}
 if(kept)void read(kept).then(r=>{if("parcel" in r)when(()=>openPostbox(save,redraw,kept));else hold("")})
}
// Said out loud after the pages turn, with what is really in the purse now.
function received(){
 const d=document.createElement("dialog"),h=document.createElement("h3"),box=document.createElement("div"),b=document.createElement("button")
 d.id="postbox";d.className="paperInfo";h.textContent="모두 받았습니다!";box.className="things"
 for(const t of [gold(s.coins),"보석 "+s.diamonds.toLocaleString("ko-KR")+"개","강화권 "+s.tickets.toLocaleString("ko-KR")+"장"]){const p=document.createElement("p");p.textContent=t;box.append(p)}
 b.type="button";b.textContent="좋아요";b.onclick=()=>d.close();d.onclose=()=>d.remove();d.append(h,box,b);document.body.append(d);d.showModal()
}
