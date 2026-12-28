import {tr} from "./lang"
// Story text is set like verse under its picture: centred, a new line for every sentence, long sentences in even lines.
const probe=document.createElement("canvas").getContext("2d")!
export function verses(to:HTMLElement,text:string){
 const st=getComputedStyle(to),room=to.clientWidth-parseFloat(st.paddingLeft)-parseFloat(st.paddingRight)-6;probe.font=st.font
 const gap=parseFloat(st.letterSpacing)||0,wide=(s:string)=>probe.measureText(s).width+gap*s.length,out:string[]=[]
 // Two short sentences may share a line when both fit on it whole.
 for(const s of text.replace(/([」』”’])(?=[가-힣])/g,"$1\u2060").split(/(?<=[.!?…][”’"』」]?)\s+/)){const joined=out.length?out.at(-1)+" "+s:s;if(out.length&&room>0&&wide(joined)<=room)out[out.length-1]=joined;else out.push(s)}
 return out
}
export const verse=(line="")=>{const e=document.createElement("span");e.className="verse";e.textContent=line;return e}
export function setVerse(to:HTMLElement,text:string){text=tr(text);to.replaceChildren(...verses(to,text).flatMap((l,i)=>i?[" ",verse(l)]:[verse(l)]))}
// The letters sit on the ruled lines of the sheet, wherever the picture above leaves them.
export function onRules(sheet:HTMLElement){
 const set=()=>{for(const p of sheet.querySelectorAll<HTMLElement>(".nightLetter")){const off=p.offsetTop%32;p.style.translate="0 "+(off>16?32-off:-off)+"px"}}
 const watch=new ResizeObserver(set),add=()=>{for(const e of sheet.children)watch.observe(e)}
 watch.observe(sheet);add();new MutationObserver(add).observe(sheet,{childList:true})
}
