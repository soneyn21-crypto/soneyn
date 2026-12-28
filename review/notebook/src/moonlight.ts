import {still} from "./swift"
// Volume two is a black page, and a black coat or a black horse sinks into it. Nothing about them is redrawn or turned white:
// the deepest ink is lifted to the colour the thing already carries, the lights stay where they were drawn,
// and the moon lays one pale line along the upper left. The lighter a drawing is, the less is done to it.
const tints:Record<string,[number,number,number]>={
 diaochan:[226,120,140],shangxiang:[222,132,104],zhurong:[226,140,84],gumiho:[196,120,140],
 dragonLord:[118,92,226],reaper:[62,152,206],wildTiger:[222,140,92],awakened:[140,128,226],ashWolf:[112,150,205],navy:[84,146,214],dokkaebi:[84,176,190],jadeCrane:[92,190,150],goldElephant:[214,176,96],snowTiger:[140,176,220],
 17:[110,150,215],18:[124,112,226],19:[150,166,204],23:[86,160,206],24:[232,132,92],25:[140,164,204],26:[120,176,200],27:[150,132,214]
}
const from=[0,.08,.2,.35,.55,.8,1],to=[.09,.2,.36,.6,.86,.98,1]
const curve=Float32Array.from({length:256},(_,i)=>{const v=i/255;let k=1;while(k<from.length-1&&v>from[k])k++;return to[k-1]+(to[k]-to[k-1])*(v-from[k-1])/(from[k]-from[k-1])})
const done=new Map<string,HTMLCanvasElement>()
// seams: where a sheet was cut into limbs. A cut is not an edge, so no moon falls on it.
export function moonlit(key:string,im:HTMLImageElement,seams:number[][]=[]):CanvasImageSource{
 const old=done.get(key);if(old)return old
 if(!im.naturalWidth)return im
 const w=im.naturalWidth,h=im.naturalHeight,cv=document.createElement("canvas");cv.width=w;cv.height=h
 const g=cv.getContext("2d",{willReadFrequently:true})!;g.drawImage(im,0,0);done.set(key,still(cv))
 const data=g.getImageData(0,0,w,h),d=data.data,n=w*h,tall=new Uint32Array(256);let ink=0,sum=0
 for(let i=0;i<n;i++)if(d[i*4+3]>127){const v=Math.max(d[i*4],d[i*4+1],d[i*4+2]);tall[v]++;ink++;sum+=v}
 if(!ink)return cv
 const need=Math.max(0,Math.min(1,(.62-sum/ink/255)/.2));if(!need)return cv
 let half=0,mid=0;while(half<ink/2)half+=tall[mid++]
 const ease=Math.min(1,.3/(mid/255)),t=tints[key]??[140,160,205],mean=(t[0]+t[1]+t[2])/3,deep=t.map(v=>v*.72+mean*.28),pale=t.map(v=>v*.15+217)
 const rim=new Float32Array(n),R=9
 for(let k=1;k<=R;k++){const dx=Math.round(k*.75),s=1-(k-1)/R*.6;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(d[i*4+3]<90||rim[i]>=s)continue;if(x<dx||y<k||d[((y-k)*w+x-dx)*4+3]<60)rim[i]=s}}
 for(const [x,y,sw] of seams)for(let v=y;v<Math.min(h,y+R+2);v++)for(let u=x;u<Math.min(w,x+sw);u++)rim[v*w+u]=0
 for(const [x,y,,sh] of seams)for(let v=y;v<Math.min(h,y+sh);v++)for(let u=x;u<Math.min(w,x+R+1);u++)rim[v*w+u]=0
 for(let i=0;i<n;i++){
  const o=i*4;if(!d[o+3])continue
  const hi=Math.max(d[o],d[o+1],d[o+2]),lo=Math.min(d[o],d[o+1],d[o+2]),v=hi/255,own=Math.max(0,Math.min(1,((hi-lo)/255-.1)/.16))*Math.min(1,v/.3)
  const k=curve[Math.round(hi*ease)],up=Math.max(0,Math.min(1,(k-.5)*2)),e=Math.min(1,rim[i]*1.25)*need*.95
  for(let j=0;j<3;j++){
   const shade=deep[j]*Math.min(1,k*1.35)*(1-up)+(t[j]*.12+224)*up*Math.max(k,.8),kept=Math.min(255,d[o+j]*(1.18+.5*(1-v)))
   const lit=d[o+j]*(1-need)+(shade*(1-own)+kept*own)*need;d[o+j]=lit*(1-e)+pale[j]*e
  }
 }
 g.putImageData(data,0,0);return cv
}
