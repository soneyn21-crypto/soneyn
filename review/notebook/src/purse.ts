import {state as s} from "./state"
import {pay} from "./patron"
// What each purse holds: gold, then gems. Bought as often as one likes, so it is never written down as something owned.
export const purses:Record<string,[number,number]>={gold1:[3000,0],gold2:[17000,0],gold3:[38000,0],gem1:[0,30],gem2:[0,170],gem3:[0,380],vault:[100000,500]}
export const isPurse=(id:string)=>id in purses
export function fill(id:string,paid:number){const [coins,gems]=purses[id];s.coins+=coins;s.diamonds+=gems;pay(paid)}
const cells:Record<string,number>={gold1:0,gold2:1,gold3:2,vault:3,gem1:4,gem2:5,gem3:6}
let sheet:HTMLImageElement|undefined
export function paintPurse(c:CanvasRenderingContext2D,id:string,x:number,y:number,size:number){
 if(!sheet){sheet=new Image();sheet.src="purse.webp"}
 if(!sheet.naturalWidth)return void sheet.decode().then(()=>{if(c.canvas.isConnected)paintPurse(c,id,x,y,size)}).catch(()=>{})
 const n=cells[id];c.save();c.setTransform(1,0,0,1,0,0);c.imageSmoothingQuality="high";c.drawImage(sheet,n%4*300,(n>>2)*300,300,300,x,y,size,size);c.restore()
}
export const ticketGems=10
