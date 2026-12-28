import {runArt} from "./arcSheets"
import {state} from "./state"
import {secondOpen} from "./volume"
import {underlay} from "./goods"
import {moonlit} from "./moonlight"
type Pen=CanvasRenderingContext2D
// Mounts drawn in four running poses. The saddle sits on the same spot in every pose,
// so only the legs, tail and tack move under the rider.
const FW=540,FH=470,SX=268,SY=165
const size:Record<number,number>={5:.15,6:.156,7:.15,14:.158,15:.165,16:.155,17:.17,18:.182,19:.17,20:.172,21:.172,22:.178,23:.182,24:.155,25:.17,26:.18,27:.158}
const birds=new Set([16,24,27])
const images=new Map<number,HTMLImageElement>()
const picture=(i:number)=>{let im=images.get(i);if(!im){im=new Image();im.src=runArt[i];images.set(i,im)}return im}
export const foldedArt=(i:number)=>picture(i).decode()
// Beasts of the underworld stay out of every shelf until the second notebook opens.
export const foldedReady=(i:number)=>!!runArt[i]&&(i<26||secondOpen())
export const gallops=(i:number)=>!state.rough&&!!runArt[i]
export const warmMount=(i:number)=>{if(runArt[i])void picture(i).decode().catch(()=>{})}
// The shop shows the run while the battle clock stands still.
let stage:number|undefined
export function runAt(t:number,draw:()=>void){stage=t;try{draw()}finally{stage=undefined}}
export function folded(c:Pen,i:number,phase:number,run=0){
 if(!runArt[i])return false
 const im=picture(i)
 if(!im.naturalWidth)return true
 // One full stride per bound, in step with the rise and fall of the rider.
 const frame=run>.12?Math.floor(((stage??state.time)*17/(Math.PI*2)%1)*4):birds.has(i)?0:1,k=size[i]??.142
 c.save();c.translate(0,phase*.3);c.imageSmoothingQuality="high"
 const w=im.naturalWidth/4;c.drawImage(i>13&&underlay.black?moonlit(String(i),im):im,frame*w,0,w,im.naturalHeight,-SX*k,-SY*k-1,FW*k,FH*k);c.restore();return true
}
