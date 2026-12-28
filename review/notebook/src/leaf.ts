import {original} from "./lang"
import {AudioFX} from "./audio"
// Snapshot only the outgoing sheet. The real DOM stays interactive behind it.
let stop:(()=>void)|undefined
let css=""
export function turnLeaf(reverse=false){
  stop?.()
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return
  const shell=document.querySelector<HTMLElement>(".app-shell")!
  const {width:w,height:h,left,top}=shell.getBoundingClientRect()
  const host=document.createElement("div")
  host.id="turningLeaf"
  host.inert=true
  host.style.cssText="position:fixed;z-index:999;pointer-events:none;overflow:hidden;border-radius:6px;left:"+left+"px;top:"+top+"px;width:"+w+"px;height:"+h+"px"
  const shadow=host.attachShadow({mode:"closed"})
  const style=document.createElement("style")
  css||=document.querySelector("style")!.textContent!.split("@font-face")[0]
  style.textContent=css
  const wrapper=document.createElement("body")
  wrapper.className=document.body.className
  wrapper.style.background="transparent"
  const front=shell.cloneNode(true) as HTMLElement
  wrapper.append(front)
  const sheet=document.createElement("canvas")
  const dpr=Math.min(2,devicePixelRatio)
  sheet.width=w*dpr;sheet.height=h*dpr
  sheet.style.cssText="position:absolute;inset:0;width:100%;height:100%"
  const c=sheet.getContext("2d")!
  c.scale(dpr,dpr)
  shadow.append(style,wrapper,sheet)
  const copies=front.querySelectorAll("canvas")
  shell.querySelectorAll("canvas").forEach((src,i)=>{
    if(src.width&&src.height&&src.getClientRects().length&&getComputedStyle(src).visibility==="visible"){
      copies[i].getContext("2d")!.drawImage(src,0,0)
    }
  })
  document.body.append(host)
  for(const sel of [".shop-panel",".overlay","#episode"]){
    const from=shell.querySelector<HTMLElement>(sel)!,to=front.querySelector<HTMLElement>(sel)!
    to.scrollTop=from.scrollTop
    if(from instanceof HTMLSelectElement)(to as HTMLSelectElement).value=from.value
  }
  let frame=0
  const done=()=>{
    cancelAnimationFrame(frame)
    host.remove()
    window.removeEventListener("pointerdown",done,true)
    stop=undefined
  }
  stop=done
  window.addEventListener("pointerdown",done,true)
  const start=performance.now()
  function curl(now:number){
    const t=Math.max(0,(now-start)/400)
    if(t>=1)return done()
    const p=t*t*(3-2*t)
    const slope=.205*(1-p)+.024
    const a=w*(1-p)-p*h*slope,b=a+h*slope
    const x=(v:number)=>reverse?w-v:v
    front.style.clipPath="polygon("+x(0)+"px 0,"+x(b)+"px 0,"+x(a)+"px 100%,"+x(0)+"px 100%)"
    c.clearRect(0,0,w,h)
    c.save()
    if(reverse){c.translate(w,0);c.scale(-1,1)}
    c.translate(a,h);c.rotate(Math.atan(slope))
    const radius=10+26*Math.sin(p*Math.PI)
    const shade=c.createLinearGradient(0,0,radius,0)
    shade.addColorStop(0,"#1c1c244d");shade.addColorStop(1,"#1c1c2400")
    c.fillStyle=shade;c.fillRect(0,-h*2,radius,h*3)
    // Reflect the ruled back across the moving crease, including the free corner.
    c.beginPath();c.rect(-2*w,-2*h,2*w,3*h);c.clip()
    c.scale(-1,1)
    c.save();c.rotate(-Math.atan(slope));c.translate(-a,-h)
    c.shadowColor="#1c1c2455";c.shadowBlur=15;c.shadowOffsetX=-7
    c.fillStyle="#fbf8ee";c.fillRect(0,0,w,h)
    c.shadowColor="transparent"
    c.fillStyle="#19489722"
    for(let y=27;y<h;y+=28)c.fillRect(0,y,w,.95)
    c.fillStyle="#bb233438";c.fillRect(w-34,0,1,h)
    c.beginPath();c.rect(0,0,w,h);c.clip()
    c.translate(a,h);c.rotate(Math.atan(slope))
    const bend=c.createLinearGradient(0,0,radius*2.6,0)
    bend.addColorStop(0,"#53483966");bend.addColorStop(.18,"#ab998729")
    bend.addColorStop(.55,"#ffffff99");bend.addColorStop(1,"#fff0")
    c.fillStyle=bend;c.fillRect(0,-2*h,radius*2.6,3*h)
    c.restore();c.restore()
    frame=requestAnimationFrame(curl)
  }
  frame=requestAnimationFrame(curl)
}

document.addEventListener("click",e=>{
  const btn=(e.target as Element).closest("button")
  if(!btn||!e.isTrusted||btn.classList.contains("chosen"))return
  const next=btn.id==="overlayBtn"&&original(btn)==="다음 페이지"
  if(!next&&!btn.matches("#enter,#backTitle,#home,#store,#gear,#loadout,nav [data-mode],#stages button"))return
  const reverse=btn.matches("#backTitle,#home")||btn.textContent==="‹"||original(btn)==="처음"
  AudioFX.paper()
  turnLeaf(reverse)
},true)

