import {penSurface} from "./ink"
declare const KINGDOM_SHEET:string,ARMOR_SHEET:string
const armor=new Image()
armor.src="data:image/avif;base64,"+ARMOR_SHEET
const kingdoms=new Image()
kingdoms.src="data:image/avif;base64,"+KINGDOM_SHEET
const plates=[
 [52,10,285,321],[439,2,365,348],[839,0,407,366],
 [3,340,397,478],[467,354,319,456],[835,360,416,441],
 [0,820,400,434],[412,811,437,440],[848,807,403,440]
]
export function suit(c:CanvasRenderingContext2D,index:number,size:number){
  const i=index-10
  const sheet=i<0?armor:kingdoms
  const [x,y,w,h]=i<0?plates[index-1]:[418*(i%3),418*Math.floor(i/3),418,418]
  if(!sheet.naturalWidth){
    if(size>100)void sheet.decode().then(()=>{c.save();c.translate(150,117);suit(c,index,size);c.restore()})
    return
  }
  const k=size/Math.max(w,h)
  const scale=sheet.naturalWidth/1254
  c.drawImage(penSurface(sheet),x*scale,y*scale,w*scale,h*scale,-w*k/2,-h*k/2,w*k,h*k)
}
