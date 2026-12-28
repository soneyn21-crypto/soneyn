import {state as s} from "./state"
import {myNumber} from "./parcel"
import {gold} from "./currency"
import {saveKey} from "./keys"
import {AudioFX} from "./audio"
// Inviting a friend. Nothing is asked of any server: the link carries the inviter's number, and the friend's thank-you
// code (inviter-friend-checksum) is sent back as plain text and typed in. It cannot stop a determined cheat, so the
// prizes are small and stop at ten friends.
type Prize={g?:number,d?:number,t?:number}
export const inviteRules={max:10,wins:5,welcome:{g:3000,t:3} as Prize,friend:{d:30,t:2} as Prize,bonus:{3:{d:100},10:{d:300,t:10}} as Record<number,Prize>}
type Book={by:string,friends:string[],bonus:number[]}
const key=saveKey+".invite",abc="ABCDEFGHJKMNPQRSTUVWXYZ23456789",good=(v:string)=>/^[A-Z2-9]{6}$/.test(v)
function book():Book{try{const v=JSON.parse(localStorage.getItem(key)??"{}");return {by:good(v.by)?v.by:"",friends:Array.isArray(v.friends)?v.friends.filter(good):[],bonus:Array.isArray(v.bonus)?v.bonus:[]}}catch{return {by:"",friends:[],bonus:[]}}}
const keep=(b:Book)=>{try{localStorage.setItem(key,JSON.stringify(b));return true}catch{return false}}
function sum(by:string,me:string){let h=2166136261;for(const c of by+">"+me+"#mumyeong-invite-1"){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}let v="";for(let i=0;i<5;i++){v+=abc[h%abc.length];h=Math.floor(h/abc.length)}return v}
const words=(p:Prize)=>[p.g?gold(p.g,true):"",p.d?"보석 "+p.d.toLocaleString("ko-KR")+"개":"",p.t?"강화권 "+p.t.toLocaleString("ko-KR")+"장":""].filter(Boolean).join(" · ")
const give=(p:Prize)=>{s.coins+=p.g??0;s.diamonds+=p.d??0;s.tickets+=p.t??0}
// One past the last battle won: five wins is six.
const reached=()=>s.unlocked>inviteRules.wins
export const inviteLink=()=>location.origin+"/#invite="+myNumber()
export function inviteThanks(){const b=book();return b.by&&reached()?b.by+"-"+myNumber()+"-"+sum(b.by,myNumber()):""}
// A notebook that has already been played cannot be invited afterwards.
export function inviteAccept(id:string):"ok"|"bad"|"self"|"already"|"old"{
 if(!good(id))return "bad";if(id===myNumber())return "self"
 const b=book();if(b.by)return "already";if(s.unlocked>1)return "old"
 b.by=id;if(!keep(b))return "bad";give(inviteRules.welcome);return "ok"
}
export function inviteRedeem(text:string):{why:string}|{n:number,got:Prize[]}{
 const m=/([A-Z2-9]{6})-([A-Z2-9]{6})-([A-Z2-9]{5})/.exec(text.toUpperCase());if(!m)return {why:"고마워 코드가 아닙니다. 받은 글을 그대로 넣어 주세요."}
 const [,by,who,check]=m,me=myNumber()
 if(sum(by,who)!==check)return {why:"코드가 잘렸거나 맞지 않습니다."}
 if(by!==me)return {why:who===me?"내가 받은 코드입니다. 초대해 준 친구에게 보내 주세요.":"다른 친구에게 갈 코드입니다."}
 const b=book();if(b.friends.includes(who))return {why:"이미 받은 친구입니다."}
 if(b.friends.length>=inviteRules.max)return {why:"열 명을 모두 채웠습니다."}
 b.friends.push(who);const n=b.friends.length,got=[inviteRules.friend],extra=inviteRules.bonus[n]
 if(extra&&!b.bonus.includes(n)){b.bonus.push(n);got.push(extra)}
 if(!keep(b))return {why:"저장하지 못했습니다. 다른 창을 닫고 다시 열어 주세요."}
 for(const p of got)give(p);return {n,got}
}
async function send(text:string,b:HTMLButtonElement,done:string){
 try{if(navigator.share&&matchMedia("(pointer:coarse)").matches){await navigator.share({text});return}}catch(e){if((e as Error)?.name==="AbortError")return}
 try{await navigator.clipboard.writeText(text)}catch{const t=document.createElement("textarea");t.value=text;(b.closest("dialog")??document.body).append(t);t.select();document.execCommand("copy");t.remove()}
 const was=b.textContent;b.textContent=done;setTimeout(()=>{if(b.isConnected)b.textContent=was},1600)
}
const make=<K extends keyof HTMLElementTagNameMap>(tag:K,text="")=>{const e=document.createElement(tag);e.textContent=text;return e}
export function openInvite(save:()=>unknown,redraw:()=>void){
 document.querySelector("#invite")?.remove()
 const d=make("dialog");d.id="invite";d.className="paperInfo"
 const count=make("p"),list=make("div"),share=make("button","초대 링크 보내기"),mine=make("div"),box=make("input"),take=make("button","받기"),note=make("output"),shut=make("button","닫기"),row=make("div")
 count.className="count";list.className="things";row.className="code";mine.className="mine";share.type=take.type=shut.type="button"
 box.placeholder="고마워 코드 넣기";box.setAttribute("aria-label","고마워 코드");box.autocomplete="off";box.spellcheck=false;box.maxLength=24;note.setAttribute("aria-live","polite")
 const line=(label:string,p:Prize,got=false)=>{const e=make("p"),a=make("span",label),b=make("b",words(p));e.append(a,b);if(got)e.className="got";return e}
 const paint=()=>{
  const b=book(),R=inviteRules,thanks=inviteThanks()
  count.replaceChildren(make("span","초대한 친구 "),make("b",String(b.friends.length)),make("span"," / "+R.max))
  list.replaceChildren(line("친구 선물",R.welcome),line("내 선물(1명)",R.friend),...Object.entries(R.bonus).map(([n,p])=>line(n+"명 초대",p,b.friends.length>=+n)))
  mine.replaceChildren()
  if(thanks){const t=make("button","고마워 코드 보내기");t.type="button";t.onclick=()=>void send("무명전 고마워 코드: "+thanks+"\n친구 초대 창에 넣으면 선물을 받아!",t,"복사했습니다");mine.append(make("p","초대해 준 친구에게 보내 주세요."),t)}
  else if(b.by)mine.append(make("p","다섯 판을 이기면 친구에게 보낼 고마워 코드가 나옵니다."))
 }
 share.onclick=()=>void send("공책게임: 무명전 같이 하자! 이 링크로 시작하면 선물을 받아.\n"+inviteLink(),share,"복사했습니다")
 const redeem=()=>{
  const out=inviteRedeem(box.value);if("why" in out){note.textContent=out.why;return}
  if(!save()){note.textContent="저장하지 못했습니다. 다른 창을 닫고 다시 열어 주세요.";return}
  box.value="";note.textContent="친구 "+out.n+"명째! "+out.got.map(words).join(" · ");AudioFX.win();paint();redraw()
 }
 take.onclick=redeem;box.onkeydown=e=>{if(e.key==="Enter")redeem()}
 shut.onclick=()=>d.close();d.onclose=()=>d.remove()
 row.append(box,take);d.append(make("h3","친구 초대"),count,list,share,mine,row,note,shut);paint()
 document.body.append(d);d.showModal();share.blur()
}
// An invitation arrives as a link. The number stays behind the # and is never sent anywhere.
export function inviteKnock(save:()=>unknown,redraw:()=>void){
 const id=/[#&]invite=([A-Za-z0-9]{6})\b/.exec(location.hash)?.[1];if(!id)return
 history.replaceState(null,"",location.pathname+location.search)
 if(inviteAccept(id.toUpperCase())!=="ok"||!save())return
 const ready=()=>!document.querySelector("dialog[open]")&&(document.body.classList.contains("lobby")||document.body.classList.contains("cover"))
 const show=()=>{
  if(!ready())return void setTimeout(show,500)
  const d=make("dialog"),box=make("div"),b=make("button","좋아요");d.id="invite";d.className="paperInfo";box.className="things"
  for(const t of words(inviteRules.welcome).split(" · "))box.append(make("p",t))
  b.type="button";b.onclick=()=>d.close();d.onclose=()=>d.remove();d.append(make("h3","친구가 보낸 선물!"),box,b);document.body.append(d);d.showModal();AudioFX.win();redraw()
 }
 show()
}
