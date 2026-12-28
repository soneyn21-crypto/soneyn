import {state} from "./state"
import {effectFont} from "./effectPaper"
import {currentDesk,inkNumber} from "./desk"
import {paper,red} from "./ink"
type Pen=CanvasRenderingContext2D
type Mark=(typeof state.texts)[number]
const clamp=(v:number)=>Math.min(1,Math.max(0,v))
export const LIFE=.78
// A number says how the blow landed. Light ones hop off the way of the cut, heavy ones slam in and stay,
// running totals swell with every body, and the number that kills is itself cut in two.
export function paintDamage(c:Pen,t:Mark,digits:string){
 const age=LIFE-t.life,crit=(t.pop??0)>=2,many=t.many??1,weight=t.weight??.4,a=t.a??-.6,side=t.a===undefined?((Math.round(t.x*7)&1)?1:-1):Math.cos(a)<0?-1:1
 const bump=t.bump===undefined?0:Math.max(0,1-(state.time-t.bump)/.16)
 const wide=Math.max(1,t.text.length)*.56,size=Math.min(128/wide,46,(crit?35:21+11*weight)+(t.many?3+.9*Math.min(12,many):0)+(t.dead?4:0)),half=Math.min(120,size*wide*.62)
 const slam=age<.075?1+(crit||t.dead?.55:.35)*(1-age/.075)**2:1-.16*Math.sin(Math.PI*clamp((age-.075)/.1))
 const out=Math.max(0,age-(crit||t.many?.3:.13))/.5,gone=Math.min(1,t.life*6.5),light=!crit&&!t.many&&!t.dead
 c.save()
 // Light numbers are knocked away along the cut, then fall; heavy ones hold their ground and shiver.
 c.translate(Math.max(half+8,Math.min(372-half,t.x))+(light?side*(10+30*Math.abs(Math.cos(a)))*out:0)+(age<.13&&!light?Math.sin(age*190)*3.4*(1-age/.13):0),t.y-(light?20:12)*Math.min(1,age/.1)-(light?26*out-46*out*out:9*out))
 c.rotate((crit?-.13:-.05)+(light?side*.22*out:0)+.05*Math.sin(bump*9));const k=(slam+.3*bump**2)*(.7+.3*gone);c.scale(k,k);c.globalAlpha=gone
 const q=age/.24
 if((crit||t.dead||many>4)&&q<1&&!state.rough){c.save();c.translate(0,-size*.36);c.globalAlpha=gone*(1-q*q);burst(c,size,q,t);c.restore()}
 c.textAlign="center";c.lineJoin="round";c.strokeStyle=paper;c.fillStyle=t.color
 const tool=currentDesk("digits"),style=state.mode==="battle"?"":state.trialBook.style
 const sheet=tool||({red:"pen",double:"pen",blue:"penblue",ink:"penblack"} as Record<string,string>)[style]||(crit||t.dead||t.color===red||many>7?"pen":"penblue")
 const drawn=digits==="default"&&/^[0-9,]+$/.test(t.text)
 const put=()=>{
  if(drawn&&!tool&&(style==="double"||(crit||t.dead||many>4)&&!style))inkNumber(c,sheet==="pen"?"penblack":"pen",t.text,2.6,3.2,size,age,1)
  if(!(drawn&&inkNumber(c,sheet,t.text,0,0,size,age,crit||t.dead?1:.55))){c.font=effectFont(digits,size);c.lineWidth=5;c.strokeText(t.text,0,0,118);c.fillText(t.text,0,0,118)}
 }
 const split=t.dead&&!t.many?clamp((age-.17)/.36):0
 if(split>0){
  // The last number falls apart along the line of the cut.
  const w=size*3.4
  for(const h of [-1,1]){
   c.save();c.translate(h*split*7,h*(split*4+(h>0?split*split*20:0)));c.rotate(h*split*.14)
   c.beginPath();c.moveTo(-w,-size*.36+w*.32);c.lineTo(w,-size*.36-w*.32);c.lineTo(w,h*w*2);c.lineTo(-w,h*w*2);c.closePath();c.clip();put();c.restore()
  }
  c.save();c.translate(0,-size*.36);c.rotate(-.31);c.globalAlpha=gone*(1-split);c.fillStyle="#17171d";const l=size*(1.2+.9*split);c.beginPath();c.moveTo(-l,0);c.quadraticCurveTo(0,-2.6,l,0);c.quadraticCurveTo(0,2.6,-l,0);c.fill();c.restore()
 }else put()
 const word=t.many?many+"연타":t.pop===3?"간파 ×1.65":crit?"치명":t.skill?"":t.dead?"처치":""
 if(word){
  const w=(t.many?17+Math.min(9,many*.5):16)*(1+.35*bump);c.font="700 "+w+"px Gaegu,sans-serif";c.lineWidth=5;c.fillStyle=crit||t.dead?"#bb2334":t.color
  c.save();c.translate(0,-size-4);c.rotate(-.04);c.strokeText(word,0,0);c.fillText(word,0,0)
  // Two quick strokes under the word, thicker as the run grows.
  const n=c.measureText(word).width/2+3;c.strokeStyle=c.fillStyle;c.lineWidth=1.2+Math.min(1.8,many*.12);c.beginPath();c.moveTo(-n,4);c.quadraticCurveTo(0,1.5,n,3);if(many>7){c.moveTo(-n*.7,7.5);c.quadraticCurveTo(0,5,n*.86,6)}c.stroke();c.restore()
 }
 c.restore()
}
// Quick pen strokes thrown out from behind a heavy number, the way one scores a hit in a margin.
function burst(c:Pen,size:number,q:number,t:Mark){
 c.save();c.fillStyle="#1b1a22"
 for(let i=0;i<17;i++){
  const n=Math.abs(Math.sin(i*12.9+t.x)*43758.5)%1,a=i/17*Math.PI*2+n*.3,from=size*(.62+.75*q+.2*n),to=from+size*(.35+.8*n)*(1-q),w=(1.1+2.1*n)*(1-q)
  c.save();c.scale(1.45,.8);c.rotate(a);if(i%3===0)c.fillStyle="#bb2334";else if(i%3===1)c.fillStyle="#194897";else c.fillStyle="#1b1a22";c.beginPath();c.moveTo(from,-w);c.lineTo(to,0);c.lineTo(from,w);c.closePath();c.fill();c.restore()
 }
 c.restore()
}
