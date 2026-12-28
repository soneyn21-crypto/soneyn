import {getStats} from "./shop"
import {state} from "./state"
import {person} from "./art"
import {findOfficer} from "./officers"
import {drawImpact,penMaterial,penColor} from "./effectInk"
import {effectFont} from "./effectPaper"
import {previewImpactSound} from "./audio"
import {currentEffect} from "./effectLoadout"

function figure(c:CanvasRenderingContext2D,x:number,y:number,zoom:number,hero:boolean,enemy:boolean,t:number,gear?:ReturnType<typeof getStats>){
 c.save();c.translate(x,y);c.scale(enemy?-zoom:zoom,zoom)
 if(gear){
   person(c,gear.skin.look,gear.armor.tier,gear.weapon.id,.35-t*1.1,t,undefined,state.equippedArmor,gear.shield.id,"",undefined,false,gear.weapon.rank,+state.kit.helm||0)
 }else person(c,0,hero?2:0,hero?"moon":enemy?"saber":"han",.35-t*1.1,t,undefined,hero?"guan":"","bare","",hero?findOfficer("관우"):undefined,enemy)
 c.restore()
}
function banner(c:CanvasRenderingContext2D,win:boolean){
 c.save()
 c.fillStyle="#fdf9eb";c.fillRect(0,0,380,72)
 c.strokeStyle="#a92333";c.lineWidth=2;c.beginPath();c.moveTo(0,71);c.lineTo(380,69);c.stroke()
 c.beginPath();c.rect(0,0,380,70);c.clip()
 c.save();c.beginPath();c.rect(0,0,143,70);c.clip()
 figure(c,57,65,2.1,true,false,win?.9:.32)
 c.restore()
 c.fillStyle="#a92333";c.font="700 17px Gaegu,sans-serif";c.fillText("관우 · 청룡언월",150,25)
 c.fillStyle="#182c47";c.font="700 21px Gaegu,sans-serif";c.fillText(win?"약속한 곳으로 돌아간다.":"이 길은 내가 연다!",150,54)
 c.restore()
}
export function heroMoment(win:boolean){
 if(currentEffect("impact")!=="hero")return
 const canvas=document.createElement("canvas")
 canvas.width=760;canvas.height=144
 canvas.style.cssText="position:fixed;width:min(92vw,380px);left:50%;top:11%;pointer-events:none;z-index:5"
 const c=canvas.getContext("2d")!
 c.scale(2,2);banner(c,win)
 document.body.append(canvas)
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches
 const a=canvas.animate([{transform:reduced?"translateX(-50%)":"translateX(-80%)",opacity:0},{transform:"translateX(-50%)",opacity:1,offset:.18},{transform:"translateX(-50%)",opacity:1,offset:.8},{transform:"translateX(-50%)",opacity:0}],950)
 a.onfinish=a.oncancel=()=>canvas.remove()
}

// Isolated pose sequence with the combat renderer, no AI, save or battle ticks.
export function previewEffect(canvas:HTMLCanvasElement,id:string){
 const c=canvas.getContext("2d")!,hero=id==="hero",night=id==="night"
 let frame=0,last=-100,first=performance.now(),sounded=false
 const gear=hero?undefined:getStats()
 const render=(now:number)=>{
   frame=requestAnimationFrame(render)
   if(now-last<40||document.hidden)return
   last=now
   const t=((now-first)%3150)/3150,run=Math.min(1,Math.max(0,(t-.28)*5))
   c.setTransform(2,0,0,2,0,0)
   c.fillStyle=night?"#edf3fa":"#fcf9ee";c.fillRect(0,0,380,290)
   c.fillStyle="#244e8638";for(let y=18;y<290;y+=23)c.fillRect(0,y,380,.65)
   c.fillStyle="#bb233466";c.fillRect(30,0,1,290)
   c.fillStyle=night?"#152f58":"#254c8b";c.font="700 16px Gaegu,sans-serif"
   c.fillText("삼국지 · 무명전",42,40)
   c.strokeStyle="#242736";c.lineWidth=1;c.strokeRect(17,60,346,206)
   const x=77+115*run
   c.save();c.translate(x,170);c.lineWidth=3;c.strokeStyle=penColor(id,"#194897")
   penMaterial(c,id,80)
   c.beginPath();c.moveTo(-66,16);c.quadraticCurveTo(-40,24,4,9);c.arc(4,9,54,-1.35,.85);c.stroke();c.restore()
   figure(c,x,171,1.55,hero,false,run,gear)
   if(t<.7){c.save();c.globalAlpha=Math.max(0,1-(t-.51)*6);figure(c,256+Math.max(0,t-.48)*105,171,1.5,false,true,0);c.restore()}
   if(t>=.48&&!sounded){sounded=true;previewImpactSound(id)}
   if(t>=.48&&t<.84){
     c.fillStyle="#aa2134";c.font=effectFont(id,25)
     c.fillText("1,280",244,123-(t-.48)*90)
   }
   if(hero){
     // Follow the weapon until contact, then let the ink disperse on the target.
     const flight=Math.min(1,Math.max(0,(t-.30)/.18))
     drawImpact(c,id,x+38+24*flight,166-8*Math.sin(Math.PI*flight),(t-.22)/.52)
   }
   else if(t>=.48)drawImpact(c,id,268,166,(t-.48)*2.6)
   if(hero&&(t<.28||t>.72))banner(c,t>.72)
 }
 render(first)
 return ()=>cancelAnimationFrame(frame)
}
