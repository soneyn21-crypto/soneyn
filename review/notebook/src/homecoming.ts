import {ink,red,blue,paper} from "./ink"
import {AudioFX} from "./audio"
import {tr} from "./lang"
import {type Pen,type Film,W,H,clamp,ease,soft,at,rnd,stroke,write,lines} from "./ending"
import {mono,plate} from "./opening"
import {book,moodInk} from "./nightBook"
import {owner} from "./owner"
// Volume two ends the way it began, at Uldolmok, except that this time somebody knows what to call him.
// The name they shout is the one the player wrote on the cover.
type Art=Record<"reach"|"gate"|"shore"|"home"|"crow"|"stone",HTMLImageElement|undefined>
const white="#f6f3ea",black="#07080d",amber="#c2571a"
export const homecomingLength=70
const calls:[number,number,string,string][]=[[9.6,1.9,"억수","밥 먹고 가야지!"],[11.5,1.9,"순덕","불은 큰애가 껐대요!"],[13.4,1.9,"만득","내려다보고 가시오!"],[15.3,1.9,"삼식","반은 남겨 놨소!"],[17.2,2.6,"아가","같이 가자."]]
// The other names come in one after another, faster and faster, until there is no dark left between them.
// They stand in rows above and below the name, so no two are written over each other.
const places=Array.from({length:80},(_,i)=>{const row=Math.floor(i/4),top=row<10;return {x:172+245*(i%4)+(row%2?26:-26),y:top?148+56*row:1330+56*(row-10)}}).sort((a,b)=>rnd(a.x+a.y)-rnd(b.x+b.y))
const crowd=book.filter(t=>!["억수","순덕","만득","삼식","아가"].includes(t.name)&&t.name.length<=4).slice(0,80).map((t,i,all)=>({name:t.name,col:moodInk[t.mood],...places[i],t:20+4.2*Math.sqrt(i/all.length),size:46}))
const fit=(c:Pen,text:string,most:number,wide:number)=>{c.font="700 "+most+"px Gaegu,sans-serif";return Math.min(most,most*wide/Math.max(1,c.measureText(text).width))}
const seen=(t:number,a:number,b:number,f=.5)=>Math.min(at(t,a,a+f),1-at(t,b-f,b))
function dark(c:Pen){c.fillStyle=black;c.fillRect(0,0,W,H)}
function veil(c:Pen,col:string,a:number){if(a<=0)return;c.save();c.globalAlpha=clamp(a);c.fillStyle=col;c.fillRect(0,0,W,H);c.restore()}
// A page of the third notebook: old yellow paper ruled in brown.
function oldPaper(c:Pen){c.fillStyle="#e9cf9a";c.fillRect(0,0,W,H);c.fillStyle="#8a5a2a2e";for(let y=96;y<H;y+=78)c.fillRect(0,y,W,2.4);c.fillStyle="#b2401f55";c.fillRect(118,0,3,H)}
export function drawHomecoming(c:Pen,t:number,kit:Art){
 const me=owner.name||tr("무명")
 c.save();c.globalAlpha=1
 if(t<9.6){
  dark(c);c.globalAlpha=ease(at(t,.2,1.6));plate(c,kit.reach,1.04+.13*soft(at(t,0,9.6)),0,18-26*at(t,0,9.6));c.globalAlpha=1
  // Words stand on dark water, never on the drawing.
  let g=c.createLinearGradient(0,0,0,430);g.addColorStop(0,"#07080df2");g.addColorStop(.55,"#07080dcc");g.addColorStop(1,"#07080d00");c.fillStyle=g;c.fillRect(0,0,W,430)
  g=c.createLinearGradient(0,1500,0,H);g.addColorStop(0,"#07080d00");g.addColorStop(.5,"#07080de0");g.addColorStop(1,"#07080df5");c.globalAlpha=at(t,7.2,8);c.fillStyle=g;c.fillRect(0,1500,W,420);c.globalAlpha=1
  mono(c,tr("울돌목에서"),540,190,64,seen(t,.8,3.4));mono(c,tr("억수는 “어이”라고만 불렀다."),540,190,72,seen(t,3.5,6.3));mono(c,tr("부를 이름이 없어서."),540,190,72,seen(t,6.4,9.1))
  mono(c,tr("이제는 있다."),540,1720,104,at(t,7.6,8.2),"#ff5a6e");veil(c,"#fffdf4",at(t,9.35,9.58))
 }else if(t<25.4){
  dark(c)
  // Each caller gets the page to himself; the name stands in the middle and gains weight with every call.
  const k=calls.filter(q=>q[0]<=t).length,call=calls[k-1],grown=.62+.07*k+.24*soft(at(t,20,24.4)),beat=call?1-ease((t-call[0])/.3):0
  for(const n of crowd){const u=ease(at(t,n.t,n.t+.16));if(!u)continue;mono(c,n.name,n.x,n.y,n.size*(1.5-.5*u),u*.92,n.col)}
  const size=fit(c,me+"!",300,860)*Math.min(1.12,grown+.12*beat)
  c.save();c.shadowColor="#ff2f4f";c.shadowBlur=30+50*soft(at(t,20,24.4));mono(c,me+"!",540+(rnd(Math.floor(t*30))-.5)*16*beat,960,size,1,white);c.restore()
  if(call&&t<20){const a=seen(t,call[0],call[0]+call[1],.24);mono(c,call[2],540,690,66,a,k===5?"#ffcf6b":"#46f0d8");mono(c,tr(call[3]),540,1220,fit(c,tr(call[3]),82,900),a)}
  mono(c,tr("백스무 사람이 불렀다."),540,1218,74,at(t,24.2,24.7));veil(c,"#fffdf4",at(t,25.05,25.38))
 }else if(t<35){
  dark(c);const go=soft(at(t,25.4,34.6));plate(c,kit.gate,1.02+.5*go*go,0,20+110*go*go);veil(c,"#fffdf4",1-at(t,25.4,25.9))
  mono(c,tr("문이 열렸다."),540,235,110,seen(t,26.4,29.6));mono(c,tr("나갈 수 있는 것은 하나였는데"),540,235,68,seen(t,29.7,32));mono(c,tr("아무도 막지 않았다."),540,235,84,seen(t,32,34.2))
  veil(c,paper,soft(at(t,33.2,34.9)))
 }else if(t<46){
  lines(c);c.save();c.globalAlpha=ease(at(t,35.1,36.4));plate(c,kit.shore,1.0+.04*at(t,35,46),0,26,"multiply");c.restore()
  write(c,"1597년 가을, 울돌목",540,215,58,t,36,blue,.05,"center");write(c,"한 사람이",540,365,104,t,37.6,ink,.1,"center");write(c,"돌아왔다.",540,500,118,t,38.8,red,.13,"center")
  veil(c,paper,soft(at(t,45.2,46)))
 }else if(t<56.4){
  lines(c);c.save();c.globalAlpha=ease(at(t,46.1,47.3));plate(c,kit.home,1.0+.04*at(t,46,56),0,26,"multiply");c.restore()
  write(c,"이듬해 봄",540,215,58,t,46.8,blue,.06,"center");write(c,"억수네에 아이가 왔다.",540,350,88,t,48,ink,.08,"center");write(c,"이름은 벌써 있었다.",540,490,96,t,51,red,.1,"center")
  veil(c,black,soft(at(t,55.4,56.3)))
 }else if(t<63.6){
  // One line of the ledger is still black, and this time it was not the clerk.
  dark(c);const a=ease(at(t,56.6,57.6))*(1-at(t,63,63.5));c.globalAlpha=a;plate(c,kit.crow,1.16-.1*soft(at(t,56.6,63.4)),0,10);c.globalAlpha=1
  mono(c,tr("“한 줄이 또 비었는데?”"),540,215,82,seen(t,57.8,60.4));mono(c,tr("“이건 묵귀 짓이 아니야.”"),540,215,82,seen(t,60.6,63.4))
 }else{
  oldPaper(c);c.save();c.globalAlpha=ease(at(t,64,65.4));plate(c,kit.stone,1.09-.06*soft(at(t,63.6,70)),0,30,"multiply");c.restore()
  write(c,"제 이름을 스스로",540,235,84,t,64.4,"#4a2a14",.08,"center");write(c,"지운 놈이 있다.",540,355,96,t,65.5,amber,.1,"center")
  if(t>67.2){const q=at(t,67.2,67.6);stroke(c,[[250,1668],[540,1656],[830,1666]],q,9,amber);write(c,"다음 공책에서",540,1765,78,t,67.3,"#4a2a14",.07,"center")}
  veil(c,black,1-at(t,63.6,64.1))
 }
 c.restore()
}
export async function homecomingKit():Promise<Art>{
 const out={} as Art
 await Promise.all((["reach","gate","shore","home","crow","stone"] as const).map(async k=>{const im=new Image();im.src="home-"+k+".webp";out[k]=await im.decode().then(()=>im,()=>undefined)}))
 return out
}
export const homecomingArt=["reach","gate","shore","home","crow","stone"].map(k=>"home-"+k+".webp")
export const homecomingFilm:Film={length:homecomingLength,last:"공책 덮기",ready:async()=>{const kit=await homecomingKit();return (c,t)=>drawHomecoming(c,t,kit)},
 marks:()=>[[9.58,()=>AudioFX.crush(1)],...calls.slice(1).map(q=>[q[0],()=>AudioFX.crush(.45)] as [number,()=>void]),...crowd.filter((_,i)=>i%4===0).map(n=>[n.t,()=>AudioFX.paper()] as [number,()=>void]),[25.38,()=>{AudioFX.slice();AudioFX.crush(1)}],[35,()=>AudioFX.paper()],[46,()=>AudioFX.paper()],[56.6,()=>AudioFX.paper()],[63.6,()=>AudioFX.crush(.8)]]}
