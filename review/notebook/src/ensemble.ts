import {state} from "./state"
import {family} from "./engine"
import {armArt} from "./arcSheets"
import {currentSlash,warmStrip} from "./slashes"
import {furyPass,furyFinish} from "./fury"
import {ink,red,blue,paper} from "./ink"
// Four complete ensembles. Wearing the outfit and its cut together wakes the matching weapon,
// an entrance at the start of a fight and a finishing move on a general.
type Pen=CanvasRenderingContext2D
type Id="dragon"|"phoenix"|"wave"|"white"
const sets:Record<Id,{look:string,arrive:string,finish:string,tone:string}>={
 dragon:{look:"dragonLord",arrive:"흑룡 강림",finish:"흑룡멸",tone:ink},
 phoenix:{look:"rift",arrive:"주작 비상",finish:"홍염멸",tone:red},
 wave:{look:"axis",arrive:"해룡 출수",finish:"창해멸",tone:blue},
 white:{look:"snowTiger",arrive:"설원 포효",finish:"백호멸",tone:blue}
}
// The tiger outfit keeps its own weapons and swings the ice.
const strokeOf=(id:Id)=>id==="white"?"snow":id
export const setLooks=Object.values(sets).map(v=>v.look)
export function ensemble(look=state.showSkin?state.equippedSkin:"",cut:string=currentSlash()):Id|""{
 return state.rough?"":(Object.keys(sets) as Id[]).find(id=>sets[id].look===look&&strokeOf(id)===cut)??""
}
const kinds:Record<string,string>={검:"0",도:"1",창:"2",언월도:"3"}
const pictures=new Map<string,HTMLImageElement>()
const picture=(key:string)=>{let im=pictures.get(key);if(!im){im=new Image();im.src=armArt[key];pictures.set(key,im)}return im}
export function warmEnsemble(){const id=ensemble();if(!id)return;warmStrip(strokeOf(id));for(const n of "0123")if(armArt[id+n])void picture(id+n).decode().catch(()=>{})}
// Same palm and reach as the ordinary weapon it covers. The cell is 720 x 200 with the grip axis across the middle.
export function dressArm(c:Pen,id:string,weapon:string){
 const n=kinds[family(weapon)];if(n===undefined||!armArt[id+n])return false
 const im=picture(id+n);if(!im.naturalWidth)return false
 const staff=n>"1",from=staff?-28:-14,k=((staff?64:49)-from)/im.naturalWidth
 c.save();c.imageSmoothingQuality="high";c.drawImage(im,from,-im.naturalHeight/2*k,im.naturalWidth*k,im.naturalHeight*k);c.restore();return true
}
let scene:{id:Id,kind:"arrive"|"finish",x:number,y:number,a:number,at:number}|undefined
export function clearScene(){scene=undefined}
export function arrive(){const id=ensemble(),p=state.player;if(id&&p&&state.mode!=="battle")scene={id,kind:"arrive",x:p.x,y:p.y,a:-Math.PI/2+.35,at:state.time}}
export function finisher(x:number,y:number,a:number){const id=ensemble();if(id){scene={id,kind:"finish",x,y,a,at:state.time};furyFinish(strokeOf(id),x,y)}}
const clamp=(v:number)=>Math.min(1,Math.max(0,v))
export function paintEnsemble(c:Pen){
 if(!scene)return
 const s=scene,last=s.kind==="finish",t=(state.time-s.at)/(last?1.05:.95)
 if(t<0||t>=1){scene=undefined;return}
 const set=sets[s.id],out=clamp((t-.72)/.28),go=clamp(t/.62),q=1-(1-go)**2.2
 c.save()
 // The force crosses the whole page, one long pass through the target.
 const L=last?560:430,head=-250+q*(last?640:560)
 c.save();c.translate(s.x,s.y);c.rotate(s.a);if(Math.cos(s.a)<0)c.scale(1,-1)
 c.globalAlpha=(1-out)*(last?1:.8);furyPass(c,strokeOf(s.id),head,L,last?clamp((t-.5)/.4):0);c.restore()
 if(last&&t>.3){
  const u=clamp((t-.3)/.12),fade=1-out
  c.save();c.translate(s.x,s.y);c.lineCap="butt"
  for(const [turn,wide,col] of [[s.a,9,ink],[s.a+1.05,6,set.tone],[s.a-.9,6,ink]] as const){
   c.save();c.rotate(turn);const n=230*u;c.beginPath();c.moveTo(-n,0);c.quadraticCurveTo(0,-wide*fade,n,0);c.quadraticCurveTo(0,wide*fade,-n,0);c.fillStyle=col;c.fill()
   c.beginPath();c.moveTo(-n*.86,0);c.quadraticCurveTo(0,-wide*.36*fade,n*.86,0);c.quadraticCurveTo(0,wide*.36*fade,-n*.86,0);c.fillStyle=paper;c.fill();c.restore()}
  c.restore()
 }
 const say=last?clamp((t-.34)/.1):clamp((t-.1)/.12),word=last?set.finish:set.arrive
 if(say>0){
  const px=(last?62:40)*(1.5-.5*say)
  c.globalAlpha=say*(1-out);c.font="700 "+px+"px Gaegu,sans-serif";c.textAlign="center";c.textBaseline="middle";c.lineJoin="round"
  c.translate(190,last?200:176);c.rotate(-.05);c.lineWidth=px*.2;c.strokeStyle="#fffdf4";c.strokeText(word,0,0);c.fillStyle=set.tone;c.fillText(word,0,0)
 }
 c.restore()
}
