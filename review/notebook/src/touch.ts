import {state} from "./state"

// One press, one pulse: a label and its box, or a page and the button on it, both report the same finger.
let felt=0
function feedback(ms=20){
 const now=performance.now();if(!state.haptic||!navigator.vibrate||now-felt<70)return
 felt=now;navigator.vibrate(ms)
}
// Anything that answers a finger: buttons, switches, lists, links, and pictures or pages that carry their own tap.
function answers(node:Element|null){
 for(let n=node;n&&n!==document.body;n=n.parentElement){
  if(n.matches("button,summary,select,label,a[href],[role=button],input:not([type=text],[type=email],[type=password],:not([type]))"))return !n.matches(":disabled,[aria-disabled=true]")
  if((n as HTMLElement).onclick||n.matches(".nightSheet,#ending"))return true
 }
 return false
}
// A completed click handles touch, mouse and keyboard, including transient dialogs.
// Forwarded .click() from nested actions is not trusted, so it never adds a second pulse.
document.addEventListener("click",e=>{if(e.isTrusted&&e.target instanceof Element&&answers(e.target))feedback()},true)
// A list answers again when a choice is made; a slider ticks once per notch while it is dragged.
document.addEventListener("change",e=>{if(e.isTrusted&&(e.target as Element).matches("select"))feedback()},true)
document.addEventListener("input",e=>{if(e.isTrusted&&(e.target as Element).matches("input[type=range]"))feedback(10)},true)

export function pageTaps(root:HTMLElement,active:()=>boolean,turn:(by:number)=>void){
 let down: {x:number,y:number,scroll:number}|undefined
 root.addEventListener("pointerdown",e=>{
   down=e.isPrimary?{x:e.clientX,y:e.clientY,scroll:root.scrollTop}:undefined
 },true)
 root.addEventListener("pointercancel",()=>down=undefined,true)
 root.addEventListener("pointermove",e=>{
   if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>11)down=undefined
 },true)
 root.addEventListener("click",e=>{
   const from=down
   down=undefined
   if(!from||!e.isTrusted||!active()||!(e.target instanceof Element))return
   if(e.target.closest("button,summary,select,input,label,a,[role=button]"))return
   if(Math.abs(from.scroll-root.scrollTop)>3||Math.hypot(e.clientX-from.x,e.clientY-from.y)>11)return
   e.stopPropagation()
   feedback()
   const box=root.getBoundingClientRect()
   turn(e.clientX<box.left+box.width*.5?-1:1)
 },true)
}

// Ignore controls and dragged/scrolling gestures. A plain tap is always dismissive.
let outside:{dialog:HTMLDialogElement,id:number,x:number,y:number}|undefined
function sheet(node:EventTarget|null){
 if(!(node instanceof Element)||node.closest("button,input,select,textarea,a,label,summary,option,[role=button],[contenteditable=true],video,audio,canvas[data-interactive]"))return
 const d=node.closest<HTMLDialogElement>("dialog[open]");return d?.matches(".nightSheet,#ending")?null:d
}
document.addEventListener("pointerdown",e=>{
 const d=sheet(e.target)
 outside=e.isPrimary&&e.button===0&&d?{dialog:d,id:e.pointerId,x:e.clientX,y:e.clientY}:undefined
},true)
document.addEventListener("pointercancel",()=>outside=undefined,true)
document.addEventListener("pointermove",e=>{
 if(outside&&outside.id===e.pointerId&&Math.hypot(e.clientX-outside.x,e.clientY-outside.y)>11)outside=undefined
},true)
document.addEventListener("click",e=>{
 const from=outside
 outside=undefined
 if(!from||!e.isTrusted||sheet(e.target)!==from.dialog||!from.dialog.open)return
 e.preventDefault();e.stopImmediatePropagation()
 if(Math.hypot(e.clientX-from.x,e.clientY-from.y)>11)return
 feedback()
 if(from.dialog.id==="device")document.getElementById("deviceOK")!.click()
 else if(from.dialog.id==="orders")from.dialog.dispatchEvent(new Event("minimize"))
 else if(from.dialog.id==="settings")document.getElementById("resume")!.click()
 else from.dialog.close()
},true)
