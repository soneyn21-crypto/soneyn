import {penColor} from "./effectInk"
import {WEAPONS} from "./registry"
import {red,blue,ink} from "./ink"
import {state} from "./state"
const styles=new Map(WEAPONS.map(w=>[w.id,w]))
// Weapon-local coordinates. The hilt stays clear of the trailing edge.
export function bladeInk(c:CanvasRenderingContext2D,id:string,r:number,sign:number,strength:number,pen="default"){
 const w=styles.get(id),tier=w?.grade??0
 if(!w||tier<1||strength<.04)return
 c.save();c.scale(r*.88,r*sign*.88)
 c.globalAlpha*=Math.min(1,strength*1.68)*(.44+.113*tier)
 const light=state.rough,thin=state.master&&!light
 const accent=["skyji","serpent","tiger","ironji","cleaver","maul","hammer"].includes(id)?red:blue
 function stroke(path:string,col:string,width:number){
   c.strokeStyle=penColor(pen,col);c.lineWidth=width*(light?1.5:1);c.stroke(new Path2D(path))
 }
 function edge(path:string,col:string){
   const p=new Path2D(path)
   if(light){c.strokeStyle=penColor(pen,col);c.lineWidth=.023;c.stroke(p);return}
   c.save();c.globalAlpha*=thin?.26:.42;c.fillStyle=penColor(pen,col);c.fill(p);c.restore()
   stroke(path,col,.011)
   if(!thin)return
   c.save();c.clip();c.globalAlpha*=.65;c.beginPath()
   for(let i=-2;i<2.1;i+=.036){c.moveTo(i,-1.4);c.lineTo(i+1.4,.5)}
   c.lineWidth=.016;c.strokeStyle=col;c.stroke();c.restore()
 }
 if(id==="moon"){
   edge("M1.13 .04C1.18 -1.1 -.54 -1.62 -1 -.39C-.45 -1.45 1.02 -.94 1.13 .04",blue)
   stroke("M1.18 -.03C1 -1.22 -.6 -1.49 -.79 -.56C-.84 -.22 -.36 -.41 -.56 -.58",ink,.018)
   for(let j=0;j<7;j++){
     c.save();c.rotate(-.24*j)
     edge("M1.07 -.1Q1.17 -.21 1.16 -.34Q1.15 -.24 1.07 -.22",blue)
     c.restore()
   }
 }else if(id==="skyji"){
   for(const side of [1,-1]){
     c.save();c.scale(1,side)
     edge("M1.17 0Q1.07 -1.12 -.29 -1.17Q.41 -1.09 .69 -.67L.48 -.8Q.69 -.49 1.17 0",red)
     stroke("M1.21 .01Q1.1 -.94 .13 -1.19",ink,.018);c.restore()
   }
 }else if(id==="serpent"){
   edge("M.06 -.05C.49 -.44 .72 .19 1.19 0C.68 .35 .45 -.24 .06 -.05",ink)
   stroke("M.12 -.1C.57 -.53 .73 .24 1.19 0L.96 -.07",red,.035)
 }else if(id==="silver"||id==="trident"||id==="leaf"){
   for(const k of [-1,1])stroke("M.22 "+k*.11+"Q.7 "+k*.14+" 1.16 0",blue,.018)
   if(id==="silver")stroke("M.91 -.24L1.03 .23M.79 .09L1.17 -.09",ink,.016)
 }else if(id==="qing"||id==="yitian"||id==="tiger"){
   edge(id==="yitian"?"M-.32 .89Q.82 .91 1.16 -.17Q.46 .72 -.32 .89":"M-.46 -.61L1.22 .03L.35 -.21Z",accent)
   stroke(id==="qing"?"M.39 .6L1.11 -.22M.52 .58L1.14 -.19":id==="tiger"?"M.18 -.71L1.07 -.08M.15 -.5L1.05 .06":"M.07 .99Q.9 .78 1.21 -.13",ink,.024)
 }else if(["maul","breaker","hammer","cleaver"].includes(id)){
   for(let i=0;i<(id==="maul"?9:id==="breaker"?6:4);i++){
     c.save();c.translate(.92,0);c.rotate(i*2.4)
     edge("M.08 0L"+(.22+i%3*.13)+" -.06L.15 .035Z",i%2?accent:ink);c.restore()
   }
 }else if(id==="pairjian"||id==="ironji"||w.action==="교차"){
   for(const k of [-1,1]){c.save();c.scale(1,k);edge("M.24 -.99Q.97 -.53 .99 .43Q.82 -.31 .24 -.99",k<0?ink:accent);c.restore()}
 }else if(id==="gourd"||w.action==="회수"){
   stroke("M1 0C1.41 -.76 .26 -1.24 .3 -.53Q.39 -.14 .76 -.33",accent,.042)
 }else{
   const n=id==="crescent"?3:id==="glaive"?2:tier
   for(let j=0;j<n;j++){c.rotate(-.17);stroke("M1.12 0Q1.14 -.67 .25 -1.05",j===0?accent:ink,.026/(j+1))}
 }
 c.restore()
}
