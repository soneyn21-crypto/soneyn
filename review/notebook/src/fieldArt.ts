import {sheetImage} from "./sheetImage"
import {penSurface,warmPen} from "./ink"
import {state} from "./state"
import {fightSheets} from "./master"
import {steelSheets} from "./armament"
declare const FIELD_ART:string[]
// Bounds in source pixels. The two sheets have unequal gutters.
const bounds={
 ridge:[0,23,248,237],city:[256,8,504,237],hall:[514,0,760,243],ship:[772,0,1001,244],bridge:[1011,36,1254,230],
 forest:[0,250,243,492],peach:[251,252,498,486],tent:[505,251,750,485],blaze:[759,255,997,482],snow:[1007,260,1254,492],
 flag:[6,500,249,739],scroll:[256,519,495,729],beacon:[508,499,736,737],grain:[747,517,993,727],water:[1004,510,1254,740],
 fire:[0,750,244,969],drum:[254,745,488,986],fence:[501,747,739,974],pit:[750,748,992,984],ink:[1004,788,1254,956],
 tower:[0,990,233,1254],ram:[248,1016,497,1246],catapult:[502,994,735,1254],spike:[744,1025,1003,1248],fold:[1010,997,1254,1249],
 barrel:[54,19,257,290],log:[333,94,608,266],stone:[650,50,914,284],post:[1048,13,1204,303],
 archer:[27,321,280,627],bag:[350,331,590,601],cart:[634,347,929,605],boat:[956,375,1232,592],
 elephant:[0,637,311,912],tiger:[319,668,620,893],ox:[625,680,931,883],effigy:[966,621,1233,936],
 hut:[0,957,309,1232],altar:[346,940,607,1236],seal:[665,945,925,1241],gate:[938,967,1254,1220]
}
const images=FIELD_ART.map(data=>sheetImage(data,"webp"))
export function fieldReady(){return images.every(img=>img.naturalWidth>0)}
// Printing a sheet takes a moment, so do it between screens and never in the middle of a fight.
export function warmField(){
 if(state.rough)return
 images.forEach((img,i)=>setTimeout(()=>{if(img.naturalWidth)penSurface(img,false,state.master)},30+i*160))
 if(!state.master)return
 // Whatever is going on: it is done in sips too small to be felt, and every blade that may turn up is among them.
 const rest=[...fightSheets(),...steelSheets]
 const next=()=>{const img=rest.shift();if(img)void warmPen(img,false,true).then(()=>setTimeout(next,60))}
 setTimeout(next,400)
}
export function plate(c:CanvasRenderingContext2D,id:keyof typeof bounds,w:number,h:number,x=0,y=0,study=false){
 if(state.rough||!state.master&&!study)return false
 const b=bounds[id],img=images[id in extra?1:0]
 if(!img.naturalWidth)return false
 const sheet=penSurface(img,false,state.master)
 const scale=sheet.width/1254
 c.drawImage(sheet,b[0]*scale,b[1]*scale,(b[2]-b[0])*scale,(b[3]-b[1])*scale,x-w/2,y-h/2,w,h)
 return true
}
// The land behind the siege, printed once. The nearer picture fades at its rim so no straight edge shows on the page.
const lands=new Map<string,HTMLCanvasElement>()
export function land(c:CanvasRenderingContext2D,id:keyof typeof bounds){
 if(state.rough||!fieldReady())return
 const key=id+state.master
 let cv=lands.get(key)
 if(!cv){
  cv=document.createElement("canvas");cv.width=720;cv.height=300
  const g=cv.getContext("2d")!,near=document.createElement("canvas");near.width=near.height=260
  const n=near.getContext("2d")!;n.translate(130,130);plate(n,id,240,222,0,0,true)
  const rim=n.createRadialGradient(0,0,52,0,0,118);rim.addColorStop(0,"#000");rim.addColorStop(1,"#0000")
  n.globalCompositeOperation="destination-in";n.scale(1.08,.98);n.fillStyle=rim;n.fillRect(-140,-140,280,280)
  g.translate(360,120);g.scale(2,2);plate(g,"ridge",310,77,0,0,true);g.drawImage(near,98-52,16-46,104,104);lands.set(key,cv)
 }
 c.drawImage(cv,-180,-60,360,150)
}
const extra={barrel:1,log:1,stone:1,post:1,archer:1,bag:1,cart:1,boat:1,elephant:1,tiger:1,ox:1,effigy:1,hut:1,altar:1,seal:1,gate:1}
