import {state as s} from "./state"
import {shopOpen} from "./payment.js"
// Regulars of the notebook shop. Standing follows what was actually paid. It speeds things up and never adds combat power.
const won=(n:number)=>n.toLocaleString("ko-KR")+"원"
export const ranks=[
 {at:0,name:"손님",daily:0,idle:12,gift:0},
 {at:990,name:"단골",daily:20,idle:14,gift:3},
 {at:9900,name:"오랜 단골",daily:40,idle:16,gift:10},
 {at:29900,name:"큰손",daily:60,idle:18,gift:20},
 {at:59900,name:"물주",daily:80,idle:20,gift:40},
 {at:99000,name:"전설의 물주",daily:100,idle:24,gift:80}
]
type Book=typeof s.trialBook&{paid?:number,gifts?:number}
const book=()=>s.trialBook as Book
export const paidTotal=()=>book().orders.reduce((n,o)=>n+o.price,0)+(book().paid??0)
export function pay(n:number){if(n>0)book().paid=(book().paid??0)+Math.round(n)}
export const level=()=>shopOpen?ranks.reduce((k,r,i)=>paidTotal()>=r.at?i:k,0):0
export const patron=()=>ranks[level()]
export const giftWaiting=()=>ranks.slice((book().gifts??0)+1,level()+1).reduce((n,r)=>n+r.gift,0)
export function patronStrip(save:()=>void,redraw:()=>void){
 const b=document.createElement("button"),k=level(),next=ranks[k+1],total=paidTotal()
 b.type="button";b.id="patron"
 const name=document.createElement("b"),line=document.createElement("span"),bar=document.createElement("i")
 name.textContent=ranks[k].name;line.textContent=giftWaiting()?"선물 도착":next?won(next.at-total)+" 더 쓰면 "+next.name:"가장 높은 등급"
 bar.style.setProperty("--done",String(next?(total-ranks[k].at)/(next.at-ranks[k].at):1))
 b.append(name,line,bar);b.onclick=()=>open(save,redraw);return b
}
function open(save:()=>void,redraw:()=>void){
 const d=document.createElement("dialog");d.id="patronBook";d.className="paperInfo"
 const k=level(),wait=giftWaiting()
 d.innerHTML="<h3>단골 장부</h3><p>지금 <b>"+ranks[k].name+"</b> · 누적 "+won(paidTotal())+"</p><table><thead><tr><th>등급</th><th>누적</th><th>출석 금화</th><th>방치</th><th>강화권</th></tr></thead><tbody>"
  +ranks.map((r,i)=>"<tr"+(i===k?' data-me="1"':"")+"><th>"+r.name+"</th><td>"+(r.at?won(r.at):"·")+"</td><td>"+(r.daily?"+"+r.daily+"%":"·")+"</td><td>"+r.idle+"시간</td><td>"+(r.gift?r.gift+"장":"·")+"</td></tr>").join("")
  +"</tbody></table><small>강화권은 등급마다 한 번 받습니다. 공격력과 체력은 오르지 않습니다.</small>"
 if(wait){const g=document.createElement("button");g.type="button";g.textContent="강화권 "+wait+"장 받기";g.onclick=()=>{s.tickets+=giftWaiting();book().gifts=level();save();redraw();d.close()};d.append(g)}
 const x=document.createElement("button");x.type="button";x.textContent="닫기";x.onclick=()=>d.close();d.append(x)
 d.onclose=()=>d.remove();document.body.append(d);d.showModal()
}
