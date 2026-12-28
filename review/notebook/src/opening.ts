import {ink,red,blue} from "./ink"
import {AudioFX} from "./audio"
import {type Pen,type Film,W,H,clamp,ease,soft,at,rnd,curve,stroke,write,sketch,cover,lines} from "./ending"
// Volume two opens as a sea battle and turns into something else once he goes under.
export type OpeningKit=Record<"sea"|"fight"|"sink"|"clerk"|"night",HTMLImageElement|undefined>
export const openingLength=63
const white="#f6f3ea",black="#07080d"
const dead="유비 관우 장비 조조 여포 제갈량 조운 손권 주유 사마의 마초 황충 하후돈 전위 태사자 손책 강유 장료 허저 감녕 육손 방통 위연 서황".split(" ")
export function mono(c:Pen,text:string,x:number,y:number,size:number,a:number,col=white){
 if(a<=0)return
 c.save();c.globalAlpha*=clamp(a);c.font="700 "+size+"px Gaegu,sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillStyle=col;c.fillText(text,x,y);c.restore()
}
export function plate(c:Pen,im:HTMLImageElement|undefined,zoom:number,dx=0,dy=0,op:GlobalCompositeOperation="source-over"){
 if(!im)return
 c.save();c.globalCompositeOperation=op;c.translate(W/2+dx,H/2+dy);c.scale(zoom,zoom);cover(c,im,-W/2,-H/2,W,H);c.restore()
}
function gash(c:Pen,x:number,y:number,turn:number,u:number,col:string,wide=54,reach=900){
 if(u<=0||u>=1)return
 const n=reach*ease(u/.3),k=1-clamp((u-.35)/.65)
 c.save();c.translate(x,y);c.rotate(turn);c.beginPath();c.moveTo(-n,0);c.quadraticCurveTo(0,-wide*k,n,0);c.quadraticCurveTo(0,wide*k*.6,-n,0);c.fillStyle=col;c.fill();c.restore()
}
export const cuts=[6,6.75,7.3,7.75,8.1,8.4,8.65,8.85,9.05]
// One ledger row at a time; the brush slows until it finds the row with nothing in it.
export const rows=[30.2,30.9,31.5,32,32.4,32.75,33.05,33.32,33.56,33.78,33.98,34.17,34.35,34.52,34.68,34.83,34.98,35.12,35.26,35.4]
const blank=36.2
function flame(c:Pen,x:number,y:number,r:number,t:number,seed:number,a:number){
 if(a<=0)return
 const hue=seed>=0?"#46f0d8":"#ff4f9a",b=r*(1+.08*Math.sin(t*9+seed*3))
 c.save();c.globalAlpha=a;c.globalCompositeOperation="lighter";const g=c.createRadialGradient(x,y,0,x,y,b*3.2);g.addColorStop(0,hue+"88");g.addColorStop(.35,hue+"2a");g.addColorStop(1,hue+"00");c.fillStyle=g;c.fillRect(x-b*3.2,y-b*3.2,b*6.4,b*6.4)
 c.globalCompositeOperation="source-over";c.beginPath();const sway=b*.35*Math.sin(t*5+seed);c.moveTo(x+sway,y-b*1.7);c.bezierCurveTo(x+b*.9,y-b*.5,x+b*.9,y+b*.7,x,y+b*.75);c.bezierCurveTo(x-b*.9,y+b*.7,x-b*.7,y-b*.3,x+sway,y-b*1.7);c.fillStyle=hue;c.fill()
 c.beginPath();c.moveTo(x+sway*.4,y-b*.7);c.quadraticCurveTo(x+b*.45,y+b*.2,x,y+b*.5);c.quadraticCurveTo(x-b*.45,y+b*.2,x+sway*.4,y-b*.7);c.fillStyle="#ffffff";c.fill();c.restore()
}
export const fires=[[304,716],[660,843],[142,1104],[831,962],[417,823],[1000,1025],[201,817],[699,962],[907,574],[368,942]].map(([x,y],i)=>({x,y,t:47+i*.36-(i>4?(i-4)*.12:0)}))
let veil:HTMLCanvasElement|undefined
export function drawOpening(c:Pen,t:number,kit:OpeningKit){
 c.save();c.globalAlpha=1
 if(t<11.6){
  // Uldolmok, on the same cream page the last book ended on.
  lines(c)
  if(t<5.6)plate(c,kit.sea,1.02+.05*t,0,14*t,"multiply")
  else{
   const i=cuts.filter(q=>q<=t).length,hit=i?t-cuts[i-1]:1,jolt=Math.max(0,1-hit/.16),near=1.05+.03*i+.05*jolt
   // The page grows downward from its top edge so the count keeps its clear space.
   plate(c,kit.fight,near,(rnd(i)-.5)*70*jolt+(rnd(i+20)-.5)*44,(near-1)*H/2+24+(rnd(i+7)-.5)*60*jolt,"multiply")
   cuts.forEach((q,j)=>gash(c,300+520*rnd(j+3),720+640*rnd(j+11),(j%2?1:-1)*(.35+.55*rnd(j+5)),(t-q)/.42,j%3===1?ink:red,62))
  }
  write(c,"1597년 가을, 울돌목",540,215,58,t,.4,blue,.05,"center")
  if(t<5.6){write(c,"한 줌의 배가",540,360,104,t,1.6,ink,.09,"center");write(c,"바다를 막아섰다.",540,490,92,t,2.6,ink,.08,"center")}
  else{const n=Math.round(133*soft(at(t,6,9.1)));c.textAlign="center";c.textBaseline="middle";c.fillStyle=red;c.font="700 "+(210+34*Math.max(0,1-(t-9.05)/.3)*Number(t>9.05))+"px Gaegu,sans-serif";c.fillText(n+"척",540,385);write(c,"물러갔다.",540,560,84,t,9.6,ink,.1,"center")}
  if(t>5.45&&t<5.75){c.globalAlpha=1-Math.abs(t-5.6)/.15;c.fillStyle="#fffdf4";c.fillRect(0,0,W,H);c.globalAlpha=1}
  if(t>11){c.globalAlpha=at(t,11,11.6);c.fillStyle=black;c.fillRect(0,0,W,H);c.globalAlpha=1}
 }else if(t<27){
  // Under the hulls. The picture drifts up while he goes down.
  c.fillStyle=black;c.fillRect(0,0,W,H)
  const a=ease(at(t,11.8,13.4)),go=at(t,11.8,26)
  c.globalAlpha=a*(1-soft(at(t,22.2,25)));plate(c,kit.sink,1.3-.16*go,0,150-300*go);c.globalAlpha=1
  c.strokeStyle=white;c.lineWidth=3;for(let i=0;i<22;i++){const p=((t-12)*(.09+.07*rnd(i))+rnd(i+30))%1,x=540+(rnd(i+4)-.5)*560+18*Math.sin(t*2+i),y=1500-1300*p,r=5+15*rnd(i+8);c.globalAlpha=a*.6*Math.sin(Math.PI*p)*(1-at(t,21,23));c.beginPath();c.arc(x,y,r,0,7);c.stroke()}c.globalAlpha=1
  // Ink rises from the bottom of the page.
  const level=H*1.15*(1-soft(at(t,18.6,24)))
  if(t>18.6){c.fillStyle=black;c.beginPath();c.moveTo(0,H);c.lineTo(0,level);for(let i=0;i<=36;i++)c.lineTo(i*30,level+34*Math.sin(i*.7+t*1.7)+58*Math.sin(i*.23-t));c.lineTo(W,H);c.fill()}
  const say=(s:string,y:number,a:number,b:number,size=78)=>mono(c,s,540,y,size,Math.min(at(t,a,a+.7),1-at(t,b-.6,b)))
  say("한 사람이 돌아오지 않았다.",1610,13.2,17.4);say("아무도 찾지 않았다.",1610,17.8,21.6);say("이름을 몰랐으니까.",1610,22.2,26.3,88)
 }else if(t<41.6){
  c.fillStyle=black;c.fillRect(0,0,W,H)
  if(t<37.2){
   // The ledger of the dead, in white pen.
   const on=ease(at(t,28,29.2)),gone=rows.filter(q=>q<=t).length,next=rows[gone]??blank,last=gone?rows[gone-1]:rows[0]-.7
   const roll=(gone-1+(gone<rows.length?soft(at(t,last,next)):soft(at(t,rows[rows.length-1],blank))))*150
   c.globalAlpha=on;c.save();c.beginPath();c.rect(170,300,740,1320);c.clip()
   for(let i=0;i<rows.length+8;i++){const y=960+i*150-roll;if(y<230||y>1720)continue
    c.strokeStyle="#f6f3ea44";c.lineWidth=2.5;c.beginPath();c.moveTo(190,y+75);c.lineTo(890,y+75);c.stroke()
    if(i===rows.length)continue
    c.globalAlpha=on*(1-Math.min(.75,Math.abs(y-960)/760));c.font="700 104px Gaegu,sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillStyle=white;c.fillText(i<rows.length?dead[i%dead.length]:["원소","공손찬","노숙","등애","동탁","마대","우금"][(i-rows.length)%7],540,y)
    if(i<rows.length)stroke(c,[[330,y+8],[540,y-6],[750,y+4]],at(t,rows[i],rows[i]+.14),13,red);c.globalAlpha=on}
   c.restore();c.strokeStyle=white;c.lineWidth=5;c.strokeRect(170,300,740,1320);c.lineWidth=2;c.strokeRect(186,316,708,1288)
   for(let i=0;i<5;i++){c.beginPath();c.moveTo(142,430+i*265);c.lineTo(198,430+i*265);c.lineWidth=6;c.stroke()}
   mono(c,"저승 명부",540,205,82,on,red)
   if(t>blank){const q=ease(at(t,blank,blank+.5));stroke(c,[[230,886],[850,890],[846,1036],[234,1032],[230,886]],q,7,red)}
   c.globalAlpha=1
  }else{
   plate(c,kit.clerk,1.24-.1*soft(at(t,37.3,41.6)),0,20)
   const a=at(t,37.3,37.42);c.fillStyle=black;c.globalAlpha=1-a;c.fillRect(0,0,W,H);c.globalAlpha=1
   write(c,"명부에",540,300,104,t,38.2,white,.13,"center");write(c,"네 이름이 없다.",540,450,118,t,39,white,.13,"center")
  }
 }else if(t<46.6){
  c.fillStyle=black;c.fillRect(0,0,W,H)
  // The empty square from the last page of volume one, now the other way round.
  const p=ease(at(t,42,42.9));stroke(c,[[220,680],[860,684],[857,1320],[223,1316],[220,680]],p,7,white)
  write(c,"이름이 없는 자는",540,390,84,t,42.4,white,.08,"center");write(c,"저승도 데려가지 못한다.",540,520,84,t,43.6,white,.08,"center")
  sketch(c,520,1150,1.55,t,42.8,white)
 }else if(t<56.2){
  // Goblin fires come on one at a time and show who has been standing there.
  c.fillStyle=black;c.fillRect(0,0,W,H)
  const all=soft(at(t,50.3,51)),push=1.03+.012*(t-46.6)
  veil??=Object.assign(document.createElement("canvas"),{width:W/2,height:H/2});const v=veil.getContext("2d")!
  v.setTransform(.5,0,0,.5,0,0);v.globalCompositeOperation="source-over";v.fillStyle=black;v.fillRect(0,0,W,H);v.globalCompositeOperation="destination-out"
  for(const f of fires){const u=ease(at(t,f.t,f.t+.3));if(!u)continue;const r=(290+20*Math.sin(t*7+f.x))*u,g=v.createRadialGradient(f.x,f.y,0,f.x,f.y,r);g.addColorStop(0,"#000");g.addColorStop(.45,"#000c");g.addColorStop(1,"#0000");v.fillStyle=g;v.fillRect(f.x-r,f.y-r,r*2,r*2)}
  if(all){v.globalAlpha=all;v.fillStyle="#000";v.fillRect(0,0,W,H);v.globalAlpha=1}
  plate(c,kit.night,push);c.drawImage(veil,0,0,W,H)
  fires.forEach((f,i)=>{const u=ease(at(t,f.t,f.t+.22));flame(c,540+(f.x-540)*push,960+(f.y-960)*push,(20+8*rnd(i))*(1+.8*(1-at(t,f.t,f.t+.4))),t,i,u)})
  mono(c,"밤이 펼쳐졌다.",540,330,104,Math.min(at(t,51.3,51.9),1-at(t,53.6,54)))
  // His blade, then his shadow's, one beat behind.
  gash(c,540,1010,-.62,(t-54.4)/.7,white,70);gash(c,540,1010,.62,(t-55)/.8,"#ff2f4f",84)
  if(t>55.6){c.globalAlpha=at(t,55.6,56.1);c.fillStyle=black;c.fillRect(0,0,W,H);c.globalAlpha=1}
 }else{
  c.fillStyle=black;c.fillRect(0,0,W,H)
  mono(c,"공책게임 2권",540,700,88,at(t,56.5,57))
  // The name on the cover was wrong.
  const swap=at(t,58.7,58.95);c.save();c.globalAlpha=1-.72*swap;mono(c,"이름 없는 수군",540,860,118,at(t,57,57.4));c.restore()
  stroke(c,[[190,872],[520,850],[890,868]],at(t,58.2,58.42),17,red)
  if(t>58.9){const k=1+.45*(1-ease(at(t,58.9,59.15)));c.save();c.translate(540,1085);c.scale(k,k);mono(c,"무명야행",0,0,236,at(t,58.9,59),"#ff2f4f");c.restore()}
  mono(c,"이름이 없어서, 아무도 나를 잡지 못한다.",540,1300,58,at(t,60.1,60.8))
  flame(c,540,520,34,t,1,at(t,56.4,56.9))
 }
 c.restore()
}
export async function openingKit():Promise<OpeningKit>{
 const out={} as OpeningKit
 await Promise.all((["sea","fight","sink","clerk","night"] as const).map(async k=>{const im=new Image();im.src=(k==="sea"?"ending":"opening")+"-"+k+".webp";out[k]=await im.decode().then(()=>im,()=>undefined)}))
 return out
}
export const openingFilm:Film={length:openingLength,last:"공책 덮기",ready:async()=>{const kit=await openingKit();return (c,t)=>drawOpening(c,t,kit)},
 marks:()=>([...cuts.map((q,i)=>[q,()=>{AudioFX.slice();if(i%2===0)AudioFX.crush(.6)}]),[11.7,()=>AudioFX.crush(1)],...rows.map(q=>[q,()=>AudioFX.paper()]),[blank,()=>AudioFX.crush(.7)],[37.3,()=>AudioFX.crush(1)],[54.4,()=>AudioFX.slice()],[55,()=>{AudioFX.slice();AudioFX.crush(1)}],[58.2,()=>AudioFX.paper()],[58.95,()=>AudioFX.crush(1)]] as [number,()=>void][])}
