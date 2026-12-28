import {state} from "./state"
import {canEquip,currentEffect,effectCatalog,effectTrialState,equipEffect,tryEffect} from "./effectLoadout"
import {previewEffect} from "./effectPreview"

const slotNames:Record<string,string>={pen:"필선",impact:"타격",sound:"효과음",digits:"피해 숫자",theme:"테마"}

export function effectButton(){
 const button=document.createElement("button")
 button.id="openEffects"
 button.type="button"
 button.textContent="▶ 전투 연출"
 button.setAttribute("aria-haspopup","dialog")
 button.onclick=openEffects
 return button
}

function openEffects(){
 if(document.getElementById("effectShop"))return
 const available=effectCatalog.filter(item=>item.ready)
 if(!available.length)return
 const dialog=document.createElement("dialog")
 dialog.id="effectShop"
 dialog.setAttribute("aria-labelledby","effectTitle")
 dialog.innerHTML=`
   <header><h2 id="effectTitle">전투 연출</h2><button id="closeEffects" type="button">닫기</button></header>
   <div class="effectPicker">
     <button type="button" aria-label="이전 연출">‹</button>
     <select id="effectSelect" aria-label="전투 연출 선택"></select>
     <button type="button" aria-label="다음 연출">›</button>
   </div>
   <canvas id="effectCanvas" width="760" height="580" role="img" aria-describedby="effectDescription"></canvas>
   <div class="effectLegend"><span></span><button type="button" id="effectPlayback"></button></div>
   <p id="effectDescription"></p>
   <footer></footer>
   <p role="status"></p>`
 const select=dialog.querySelector("select")!
 const canvas=dialog.querySelector("canvas")!
 const description=dialog.querySelector<HTMLElement>("#effectDescription")!
 const status=dialog.querySelector<HTMLElement>("[role=status]")!
 const playback=dialog.querySelector<HTMLButtonElement>("#effectPlayback")!
 const actions=dialog.querySelector("footer")!
 const [previous,next]=dialog.querySelectorAll<HTMLButtonElement>(".effectPicker button")
 for(const slot of new Set(available.map(item=>item.slot))){
   const group=document.createElement("optgroup")
   group.label=slotNames[slot]??slot
   for(const item of available.filter(item=>item.slot===slot))group.append(new Option(item.name,item.id))
   select.append(group)
 }
 select.value=(available.find(item=>item.tier!=="기본")??available[0]).id
 let stop:(()=>void)|undefined
 function pause(){
   stop?.()
   stop=undefined
   playback.textContent="다시 보기"
 }
 function play(){
   pause()
   canvas.hidden=false
   stop=previewEffect(canvas,select.value)
   playback.textContent="멈추기"
 }
 function show(){
   pause()
   const item=available.find(effect=>effect.id===select.value)!
   const slot=slotNames[item.slot]??item.slot
   dialog.querySelector("span")!.textContent=slot+" · "+item.tier
   description.textContent=item.description
   canvas.setAttribute("aria-label",slot+" · "+item.name+" 미리보기")
   status.textContent=""
   actions.replaceChildren()
   {
     const use=document.createElement("button")
     const owned=canEquip(item.id)
     const current=currentEffect(item.slot)
     const equipped=current===item.id||current==="default"&&item.id==="default-"+item.slot
     use.type="button"
     use.id=owned?"equipEffect":"tryEffect"
     use.textContent=equipped?"장착 중":owned?"장착하기":"한 판 체험"
     use.disabled=equipped
     if(!owned){
       const remaining=Math.max(0,item.wins-(state.trialBook.bosses??0))
       const trial=effectTrialState(item.id)
       use.disabled=trial!=="available"
       use.textContent={pending:"체험 예약됨",used:"체험 완료",busy:"다른 연출 예약 중",available:"한 판 체험"}[trial]
       const note=trial==="pending"||trial==="available"?" · 체험은 다음 스토리 한 판":""
       status.textContent="장수전 "+remaining+"승 더 하면 장착"+note
     }
     use.onclick=()=>{
       if(!dialog.open||select.value!==item.id||use.disabled)return
       const done=owned?equipEffect(item.id):tryEffect(item.id)
       if(!done){status.textContent="지금은 적용할 수 없습니다.";return}
       use.disabled=true
       use.textContent=owned?"장착 중":"체험 예약됨"
       status.textContent=owned?item.name+" 장착 완료":"다음 스토리 한 판에 "+item.name+" 적용"
     }
     actions.append(use)
   }
   if(matchMedia("(prefers-reduced-motion: reduce)").matches){
     canvas.hidden=true
     playback.textContent="미리보기"
   }else play()
 }
 select.onchange=show
 function move(step:number){
   select.selectedIndex=(select.selectedIndex+step+select.length)%select.length
   show()
 }
 previous.onclick=()=>move(-1)
 next.onclick=()=>move(1)
 playback.onclick=()=>stop?pause():play()
 dialog.querySelector<HTMLButtonElement>("#closeEffects")!.onclick=()=>dialog.close()
 dialog.onclose=()=>{pause();dialog.remove()}
 document.body.append(dialog)
 dialog.showModal()
 show()
}
