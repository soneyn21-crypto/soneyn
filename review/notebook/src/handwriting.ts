import {tr} from "./lang"
import {AudioFX} from "./audio"
import {setVerse,verse,verses} from "./verse"
// Sentences are written, not typed: the whole text is laid out first, so no letter ever moves,
// then the pen uncovers one letter after another from its upper left to its lower right.
export type Voice="flow"|"neat"
const rest=(ch:string)=>".!?…”".includes(ch)?3.4:",·:".includes(ch)?1.8:0
// Starts writing `text` into `to`. The returned function finishes the line at once.
export function handwrite(to:HTMLElement,text:string,done:()=>void,pace=78,voice:Voice="flow"){
 text=tr(text);const letters:{e:HTMLElement,from:number,to:number}[]=[];let at=0
 to.replaceChildren();to.setAttribute("aria-label",text)
 for(const [m,line] of verses(to,text).entries()){const row=verse();if(m){to.append(" ");at+=pace*.55}to.append(row)
 for(const [n,word] of line.split(" ").entries()){
  if(n){row.append(" ");at+=pace*.55}
  const box=document.createElement("span");box.className="penWord"
  for(const ch of word){const e=document.createElement("span");e.className="penLetter";e.textContent=ch;box.append(e);letters.push({e,from:at,to:at+pace*1.12});at+=pace*(1+rest(ch))}
  row.append(box)
 }}
 let over=false,raf=0,next=0,clock=0,last=performance.now()
 const end=()=>{if(over)return;over=true;cancelAnimationFrame(raf);AudioFX.pen("");setVerse(to,text);to.removeAttribute("aria-label");done()}
 const step=(now:number)=>{
  if(over)return
  if(!to.isConnected){over=true;AudioFX.pen("");return}
  clock+=Math.min(60,now-last);last=now
  let busy=false
  for(let i=next;i<letters.length;i++){
   const l=letters[i];if(clock<l.from)break
   const p=Math.min(1,(clock-l.from)/(l.to-l.from));l.e.style.setProperty("--ink",(p*135-20).toFixed(1)+"%")
   if(p<1)busy=true;else{l.e.classList.add("dry");if(i===next)next++}
  }
  AudioFX.pen(busy?voice:"");if(next>=letters.length)return end()
  raf=requestAnimationFrame(step)
 }
 raf=requestAnimationFrame(step);return end
}
// Films share one flag: set while any line on the page is still being written.
let writing=false
export const penDown=()=>{writing=true}
export const penLifted=()=>{const was=writing;writing=false;return was}
// The same uncovering for a line drawn on canvas.
export function inkLine(c:CanvasRenderingContext2D,text:string,left:number,y:number,size:number,passed:number){
 const n=Math.floor(passed);if(passed<=0)return
 if(n>=text.length){c.fillText(text,left,y);return}
 penDown();if(n)c.fillText(text.slice(0,n),left,y)
 const x=left+c.measureText(text.slice(0,n)).width,w=c.measureText(text[n]).width,h=size*1.15,q=(passed-n)*(w+h*.55)
 if(!w)return
 c.save();c.beginPath();c.moveTo(x-2,y-h);c.lineTo(x+q,y-h);c.lineTo(x+q-h*.55,y+size*.35);c.lineTo(x-2,y+size*.35);c.closePath();c.clip();c.fillText(text[n],x,y);c.restore()
}
