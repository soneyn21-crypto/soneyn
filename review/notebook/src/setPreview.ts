import {original} from "./lang"
import {gold} from "./currency"
import {collections,checklist,paintSetEffect} from "./regalia"
import {kitPieces} from "./growth"
import {gate} from "./spoils"
import {SKINS,ARMORS,WEAPONS} from "./registry"
import {state} from "./state"
import {person} from "./art"
import {dashTrail} from "./trails"
import {findOfficer} from "./officers"
import {AudioFX} from "./audio"

type SetInfo=typeof collections[number]
const tabs=["skins","parts","armor","weapons"]
const ids=(set:SetInfo)=>[set[0],"helm-"+set[1],set[2],set[3]]
const clamp=(v:number)=>Math.max(0,Math.min(1,v))
const ease=(v:number)=>{const x=clamp(v);return x*x*(3-2*x)}

function duel(c:CanvasRenderingContext2D,set:SetInfo,time:number){
 const look=SKINS.find(x=>x.id===set[0])!.look
 const foe=findOfficer("조인")
 const t=clamp((time-.35)/.42),age=time-.66
 const x=65+184*(1-(1-t)**2),y=128-9*Math.sin(t*Math.PI)
 const swing=ease((t-.45)*3.6),rest=ease(age-.08)
 const stride=Math.sin(t*Math.PI)
 c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,380,212)
 c.save()
 c.strokeStyle="#19489755";c.lineWidth=.8
 c.stroke(new Path2D("M16 159Q130 154 360 158M50 162L198 159M266 161L349 161"))
 for(const pos of [43,338]){
   c.save();c.translate(pos,154);c.scale(pos===43?1:-1,1)
   c.strokeStyle=pos===43?"#19489777":"#bb233477"
   c.stroke(new Path2D("M0 0L-5 -102M-5 -96Q9 -85 36 -90L24 -82L37 -69Q11 -64 -4 -72M-2 -87L14 -74M1 -88L16 -75M4 -88L18 -76"))
   c.restore()
 }
 c.save()
 const fall=ease(age/.35)
 c.globalAlpha=1-ease(age/.44)
 c.translate(284+fall*29,131+fall*13);c.rotate(1.5*fall);c.scale(-1.12,1.12)
 person(c,0,3,foe.weapon,.08,0,undefined,foe.armor,"bare","",foe)
 c.restore()
 const pose={angle:-.58-t*.6+1.75*swing-1.1*rest,length:.78+stride*.27,width:.85,coil:Math.sin(clamp(time/.35)*Math.PI),stride,trail:Math.sin(swing*Math.PI),echo:0,sign:1,critical:false}
 paintSetEffect(c,set,{shot:1,x,y,dashTime:t>0?.42*(1-t):0,dashAngle:0},-1)
 c.save();c.translate(x,y)
 const paint=(p:CanvasRenderingContext2D)=>{
   p.save();p.scale(1.35,1.35);p.rotate(stride*.2)
   person(p,look,0,set[3],.1,Math.sin(time*8),pose)
   p.restore()
 }
 if(t>0&&t<1){
   c.save()
   dashTrail(c,"plain",time,0,1,paint,t);c.restore()
 }
 paint(c);c.restore()
 if(age>=0&&age<.22){
   c.save();c.translate(274,123);c.globalAlpha=1-age/.22;c.rotate(-.38)
   c.fillStyle="#bb2334";c.fill(new Path2D("M-87 1L-7 -2L-15 -22L1 -6L20 -31L9 -5L85 -2L11 2L19 16L1 6L-17 21L-8 4Z"));c.restore()
 }
 // Same stamp and duration as the battlefield, offset above the fighter.
 c.save();c.translate(-3,-95)
 paintSetEffect(c,set,{shot:0,x,y,dashTime:0,dashAngle:0},age)
 c.restore();c.restore()
}

export function setButton(item?:string){
 const selected=item?collections.find(set=>ids(set).includes(item)):collections[0]
 if(!selected)return
 const button=document.createElement("button")
 button.type="button";button.className="setPlay"
 button.textContent=item?"▶ "+selected[4]+" 세트 연출 보기":"▶ 명장 세트 미리보기"
 button.onclick=()=>openPreview(selected,!!item)
 return button
}
function openPreview(initial:SetInfo,nested:boolean){
 const d=document.createElement("dialog")
 d.id="setPreview";d.setAttribute("aria-label","명장 세트 미리보기")
 d.innerHTML='<header><b>명장 세트 미리보기</b><button aria-label="미리보기 닫기">닫기</button></header><section></section><select aria-label="명장 선택"></select><h3></h3><canvas width="760" height="424"></canvas><div class="playControls"><button id="again">다시 보기</button><button id="playSpeed">0.5배속</button></div><strong></strong><div class="setParts"></div><small>네 부위를 모으면 해당 스킨에 연출이 열려요. 다른 무기로 바꿔도 유지됩니다.</small>'
 const ctx=d.querySelector("canvas")!.getContext("2d")!
 const picker=d.querySelector("select")!
 collections.forEach((set,i)=>picker.add(new Option(set[4]+" · "+set[6],String(i))))
 picker.onchange=()=>select(collections[picker.selectedIndex])
 const parts=d.querySelector(".setParts")!
 let current=initial,frame=0,speed=.5
 function play(){
   cancelAnimationFrame(frame)
   const start=performance.now()
   let hit=false
   function animate(now:number){
     if(!d.open)return
     const time=(now-start)*.001*speed
     if(!hit&&time>=.66){hit=true;AudioFX.playClash(current[3])}
     duel(ctx,current,Math.min(time,1.29))
     if(time<1.29)frame=requestAnimationFrame(animate)
   }
   animate(start)
 }
 const speedButton=d.querySelector<HTMLButtonElement>("#playSpeed")!
 speedButton.onclick=()=>{speed=speed===1?.5:1;speedButton.textContent=speed+"배속";play()}
 d.querySelector<HTMLButtonElement>("#again")!.onclick=play
 d.querySelector("button")!.onclick=()=>d.close()
 d.onclose=()=>{cancelAnimationFrame(frame);d.remove()}
 function select(set:SetInfo){
   current=set
   picker.selectedIndex=collections.indexOf(set)
   d.querySelector("section")!.replaceChildren()
   const start=Math.floor(picker.selectedIndex/4)*4
   for(const entry of collections.slice(start,start+4)){
     const tab=document.createElement("button");tab.textContent=entry[4];tab.onclick=()=>select(entry)
     d.querySelector("section")!.append(tab)
   }
   d.querySelectorAll("section button").forEach(b=>b.setAttribute("aria-pressed",String(original(b)===set[4])))
   const checks=checklist(set),count=checks.filter(x=>x[1]).length
   d.querySelector("h3")!.textContent=set[6]+"　·　"+set[5]+" 낙인"
   d.querySelector("strong")!.textContent=count===4?"수집 완료 · 전용 연출 해금":"수집 "+count+" / 4"
   parts.replaceChildren()
   checks.forEach(([name,owned],i)=>{
     const id=ids(set)[i]
     const item=[SKINS,kitPieces,ARMORS,WEAPONS][i].find(v=>v.id===id)!
     const lock=gate(tabs[i],id,item.price)
     const at=lock?.stage??("stage" in item?item.stage:0)
     const cost=lock?.cost??item.price
     const cond=[Math.max(state.unlocked,...state.routes)<=at?"P."+at+" 클리어":"",lock?.need&&lock.progress<lock.need?lock.name+" 인장 "+lock.progress+"/"+lock.need:""].filter(Boolean)
     const row=document.createElement("button")
     row.title=owned?"보유":nested?"교환 조건":"장비 상세 보기"
     row.disabled=owned||nested
     const title=document.createElement("span"),status=document.createElement("span")
     title.textContent=(owned?"✓ ":"")+name
     status.textContent=owned?"보유":(cond.length?cond.join(" · ")+"\n":"")+gold(cost)+(nested?"":" 〉")
     row.append(title,status)
     row.onclick=()=>{
       d.close()
       document.querySelector<HTMLButtonElement>('.shop-tab[data-tab="'+tabs[i]+'"]')!.click()
       if(i===3)document.querySelector<HTMLButtonElement>('[data-family="전체"]')?.click()
       if(i===0)document.querySelector<HTMLButtonElement>('[data-series-tab="전체"]')?.click()
       if(!document.querySelector('[data-item="'+id+'"]'))document.querySelector<HTMLButtonElement>('.showLocked[aria-expanded=false]')?.click()
       const target=document.querySelector<HTMLButtonElement>('[data-item="'+id+'"]')
       target?.scrollIntoView({block:"center"});target?.click()
     }
     parts.append(row)
   })
   play()
 }
 document.body.append(d);d.showModal();select(initial)
}
