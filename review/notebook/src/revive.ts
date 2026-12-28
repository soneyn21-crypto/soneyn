import {state as s} from "./state"
import {AudioFX} from "./audio"
import {night} from "./night"
import {rumble} from "./haptics"
import {adFree,offer} from "./shopPlan"
import {shopOpen} from "./payment.js"
import {canWatch,watch,leftToday} from "./benefits"
import {flourishRing} from "./myth"
import {riseFX} from "./cinema"
import type {Fighter} from "./types"
// Falling is not always the end of the fight. He may be picked up where he lies: for an advertisement, which is always the
// player's own choice, or for a ticket bought with gems. In the ranked war everyone gets the same single chance, however it is paid.
export const reviveGems=10
let used=0,grace=0
export const freshLives=()=>{used=0;grace=0}
const allowed=()=>s.mode==="rush"&&!night.on?1:2
export const canRise=(p:Fighter|null)=>!!p&&(p.hp<=0||p.x<24||p.x>356||p.y<24||p.y>556)&&used<allowed()&&(canWatch("revive")||s.lives>0||s.diamonds>=reviveGems)
// For two seconds nothing can put him down again.
export function shelter(dt:number,p:Fighter|null){if(grace<=0||!p)return false;grace-=dt;p.hp=Math.max(p.hp,Math.ceil(p.maxHp*.6));return true}
export function standAgain(p:Fighter){Object.assign(p,{hp:Math.max(p.hp,Math.ceil(p.maxHp*.6)),x:Math.max(70,Math.min(310,p.x)),y:Math.max(90,Math.min(490,p.y)),vx:0,vy:0,dashTime:0});p.beforeX=p.x;p.beforeY=p.y;return true}
function rise(p:Fighter,foes:Fighter[]){
 used++;grace=2.2;riseFX()
 Object.assign(p,{x:Math.max(70,Math.min(310,p.x)),y:Math.max(90,Math.min(490,p.y)),vx:0,vy:0,power:0,dashTime:0,hitFlash:0,hp:Math.ceil(p.maxHp*.7)});p.beforeX=p.x;p.beforeY=p.y
 for(const f of foes){const dx=f.x-p.x,dy=f.y-p.y,d=Math.hypot(dx,dy)||1;f.power=0;f.dashTime=0;f.aiCd=Math.max(f.aiCd,1.1);if(d<150){f.vx=dx/d*330;f.vy=dy/d*330}}
 flourishRing(p.x,p.y);s.hitstop=0;s.shake=9;s.texts.push({x:p.x,y:p.y-52,text:"다시 일어섰다!",color:"#bb2334",life:1.5})
 AudioFX.strikeAccent(.8,"heavy" as never,true);rumble([40,30,70],1.2)
}
export function openRevive(p:Fighter,foes:Fighter[],save:()=>unknown,redraw:()=>void,go:()=>void,end:()=>void){
 document.querySelector("#revive")?.remove()
 const d=document.createElement("dialog");d.id="revive";d.className="paperInfo"
 const make=<K extends keyof HTMLElementTagNameMap>(tag:K,text="",cls="")=>{const e=document.createElement(tag);e.textContent=text;e.className=cls;return e}
 const press=(text:string,cls:string,run:()=>void)=>{const b=make("button",text,cls);b.type="button";b.onclick=run;return b}
 let done=false
 const close=(then:()=>void)=>{if(done)return;done=true;d.close();d.remove();then()}
 const up=()=>{rise(p,foes);save();redraw();go()}
 d.oncancel=e=>e.preventDefault()
 d.append(make("h3","쓰러졌다…"),make("p","여기서 바로 일어나 이어 싸울까요?"))
 if(canWatch("revive")){const b=press(adFree()?"바로 부활":"광고 보고 부활","go",async()=>{b.disabled=true;if(await watch("revive"))close(up);else b.disabled=false});d.append(b,make("small",(adFree()?"광고 제거 혜택 · ":"")+"오늘 "+leftToday("revive")+"번 남음"))}
 if(s.lives>0)d.append(press("부활권 쓰기 · "+s.lives+"장",canWatch("revive")?"":"go",()=>close(()=>{s.lives--;up()})))
 else if(s.diamonds>=reviveGems)d.append(press("보석 "+reviveGems+"개로 부활",canWatch("revive")?"":"go",()=>close(()=>{s.diamonds-=reviveGems;up()})))
 if(shopOpen&&!adFree()&&canWatch("revive"))d.append(press("광고 없이 바로 부활하기 〉","skip",()=>offer("clear")))
 d.append(press("그만 싸우기","quit",()=>close(end)))
 document.body.append(d);d.showModal();(document.activeElement as HTMLElement)?.blur()
}
