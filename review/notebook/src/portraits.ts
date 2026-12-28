import {cartoonFighter} from "./marginArt"
import {penSurface} from "./ink"
import {lineHelm,lineHead,lineMask} from "./lineHelm"
import {state} from "./state"
declare const PORTRAITS:string,OUTFITS:string
const [sheet,costumes]=[PORTRAITS,OUTFITS].map(data=>{
 const img=new Image();img.src="data:image/avif;base64,"+data;return img
})
// Face centres, extraction width, top and bottom. No equipment from neighbouring cells.
const heads=[
 [147,60,92,10,95],[430,60,96,15,92],[709,62,135,0,94],
 [975,60,103,0,94],[150,325,93,284,362],[432,327,92,285,364],
 [702,334,175,279,363],[977,335,113,276,369],[156,620,91,555,645],
 [430,616,175,559,660],[696,611,72,568,640],[980,611,100,562,645]
]
export function headpiece(c:CanvasRenderingContext2D,look:number){
 if(!state.master&&(look===9||look===11)){c.save();c.translate(1,-14);lineMask(c,look);c.restore();return}
 if(!costumes.naturalWidth||!heads[look])return
 const [cx,cy,w,top,bottom]=heads[look],k=look===6?.225:.25
 c.save();c.globalCompositeOperation="multiply"
 c.drawImage(penSurface(costumes),cx-w/2,top,w,bottom-top,1-w*k/2,-14+(top-cy)*k,w*k,(bottom-top)*k)
 c.restore()
}
const latest=new WeakMap<CanvasRenderingContext2D,number>()
export function portrait(c:CanvasRenderingContext2D,look:number,x:number,y:number,h:number){
 const source=look===20?sheet:costumes
 const key=(latest.get(c)||0)+1
 latest.set(c,key)
 if(state.rough){
   c.save();c.translate(x-42,y+36);const k=h/79;c.scale(k,k);cartoonFighter(c,look,"han","",0,"bare","",undefined,false,.5,.36,.84,.25,0,0);c.restore();return
 }
 function paint(){
   if(latest.get(c)!==key)return
   const row=Math.floor(look/4),col=look%4
   const top=[0,278,554,828,1109,1402]
   let left=0,t=0,w=source.naturalWidth,height=source.naturalHeight
   if(source===costumes){
     const edges=[[0,264,545,844,1122],[0,267,531,818,1122],[0,264,533,818,1122],[0,261,538,823,1122],[0,264,566,833,1122]][row]
     left=edges[col];t=top[row];height=top[row+1]-t
     w=edges[col+1]-left
     if(look===7){t-=2;height+=2}
     if(look===3)height-=2
   }
   c.save();c.resetTransform();c.imageSmoothingQuality="high"
   const edge=look===19&&source===costumes?23:0
   const k=Math.min(h/height,2*Math.min(x,c.canvas.width-x)/(w+edge*2+4))
   c.drawImage(penSurface(source),left,t,w,height,x-w*k/2,y-height*k/2,w*k,height*k)
   if(edge){
     c.save();c.translate(x+w*k/2-.9*k,y+(1314-t-height/2)*k);c.scale(k,k)
     c.lineJoin="round";c.strokeStyle="#1c1c24";c.lineWidth=1.45
     const hem=new Path2D("M-4 -1Q11 14 18 5Q14 23 0 24M-3 36Q6 38 12 50Q5 47 -1 42")
     c.stroke(hem);c.strokeStyle="#bb2334";c.lineWidth=1.15
     for(let i=0;i<8;i++){c.beginPath();c.moveTo(-2,3+i*2.6);c.quadraticCurveTo(5,10+i*2,16-i*1.45,8+i*2);c.stroke()}
     c.restore()
   }
   if(look===18){
     c.globalCompositeOperation="multiply";c.fillStyle="#bb2334"
     c.beginPath()
     c.ellipse(x+5*k,y-69*k,30*k,22*k,0,0,7)
     c.fill()
   }
   c.restore()
 }
 if(source.complete&&source.naturalWidth)paint()
 else void source.decode().then(paint)
}

const crests:[number,number,string][]=[
 [115,52,"M52 73L63 52L91 1H126L149 41L149 83L132 66L108 70L88 59L87 35L73 71Z"],
 [304,50,"M242 41L270 8L305 6L328 36L322 68L327 100L301 91L291 69L276 62L278 39Z"],
 [504,54,"M400 102L392 68L435 36L427 13L509 0L554 26L539 79L517 68L490 69L465 102Z"],
 [700,49,"M592 100L619 65L663 50L659 3L739 3L729 60L716 72L687 66L647 88Z"],
 [106,258,"M62 210H139L126 269L114 278L121 301L103 284L82 271Z"],
 [306,255,"M251 278L275 240L267 213L339 209L355 279L310 297L281 286Z"],
 [494,254,"M448 291L462 241L474 203L519 206L528 239L595 272L587 283L521 256L518 264L567 306L563 340L518 309L490 284L475 266Z"],
 [700,264,"M624 244L638 209L675 201L704 226L726 201L764 204L789 243L781 309L749 319L768 291L765 236L735 216L711 235L730 247L721 278L682 285L668 241L689 237L661 216L636 242L634 259Z"]
]
export function engravedHead(c:CanvasRenderingContext2D,look:number){
 if(look<12||look>19)return false
 if(!state.master){c.save();c.translate(1,-14);lineHead(c,look);c.restore();return true}
 if(!costumes.naturalWidth)return false
 const [x,y,path]=crests[look-12]
 c.save();c.translate(1,-14)
 c.beginPath();c.ellipse(0,0,7.2,7,0,0,7);c.fillStyle=look===18?"#bb2334":"#faf7eb";c.fill()
 const scale=look===19?.345:.366
 c.scale(scale,scale);c.translate(-x,-y)
 c.clip(new Path2D(path))
 const k=1122/800
 const left=Math.max(0,x-120),top=Math.max(0,y-74)
 c.drawImage(penSurface(costumes),left*k,828+top*k,240*k,160*k,left,top,240,160)
 c.restore();return true
}
