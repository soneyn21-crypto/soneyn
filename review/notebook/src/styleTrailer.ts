import {previewIllustration} from "./album"

export async function styleTrailer(){
 const card=document.createElement("section")
 card.id="styleTrailer"
 card.innerHTML=`<small>첫 번째 공책　/　공책게임: 무명전</small>
   <h2>같은 장면, 세 가지 화풍</h2>
   <div></div><strong></strong>
   <aside>화풍 3종 · 세밀화 기본 제공</aside>`
 const frames=await Promise.all((["detail","rough","master"] as const).map(async mode=>{
   const frame=document.createElement("canvas")
   frame.width=760;frame.height=524
   await previewIllustration(frame,mode)
   return frame
 }))
 document.body.append(card)
 for(const [i,frame] of frames.entries()){
   card.querySelector("strong")!.textContent=["세밀화","낙서","명화"][i]
   card.querySelector("div")!.replaceChildren(frame)
   frame.animate([{opacity:.25},{opacity:1}],{duration:320})
   await new Promise(resolve=>setTimeout(resolve,2450))
 }
 card.remove()
}
