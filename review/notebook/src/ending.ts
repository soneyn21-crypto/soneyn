import {tr} from "./lang"
import {plateCanvas} from "./album"
import {heroPortrait,warmRider} from "./shop"
import {state} from "./state"
import {ink,red,blue,paper} from "./ink"
import {pageCuts} from "./pageCuts"
import {AudioFX} from "./audio"
import {inkLine,penLifted} from "./handwriting"
// The last page of volume one and the first line of the next. One clock draws all of it,
// so the same picture plays in the game and renders to film.
export type Pen=CanvasRenderingContext2D
type Kit={plates:HTMLCanvasElement[],sea?:HTMLImageElement,hero:HTMLCanvasElement,kills:number}
export const endingLength=52
export const W=1080,H=1920
export const clamp=(v:number,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=(v:number)=>1-(1-clamp(v))**3,soft=(v:number)=>{v=clamp(v);return v*v*(3-2*v)}
export const at=(t:number,a:number,b:number)=>clamp((t-a)/(b-a))
const show=(t:number,a:number,b:number,fade=.45)=>Math.min(at(t,a,a+fade),1-at(t,b-fade,b))
export const rnd=(n:number)=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)}
const names="유비 관우 장비 조조 여포 제갈량 조운 손권 주유 사마의 마초 황충 하후돈 전위 태사자 손책 강유 장료 허저 감녕 육손 방통 위연 서황 등애 초선 원소 동탁 공손찬 노숙".split(" ")
export function lines(c:Pen,shift=0){
 c.fillStyle=paper;c.fillRect(0,0,W,H);c.fillStyle="#19489730";for(let y=96+shift;y<H;y+=78)c.fillRect(0,y,W,2.4);c.fillStyle="#bb233455";c.fillRect(118,0,3,H)
}
export function write(c:Pen,text:string,x:number,y:number,size:number,t:number,start:number,col=ink,speed=.075,align:CanvasTextAlign="left"){
 if(t<=start)return
 text=tr(text);c.font="700 "+size+"px Gaegu,sans-serif";c.textBaseline="alphabetic";c.fillStyle=col;c.textAlign="left"
 const full=c.measureText(text).width,left=align==="center"?x-full/2:align==="right"?x-full:x
 inkLine(c,text,left,y,size,(t-start)/speed)
}
export function stroke(c:Pen,pts:number[][],p:number,wide:number,col:string){
 if(p<=0)return
 let len=0;const seg=pts.slice(1).map((q,i)=>{const d=Math.hypot(q[0]-pts[i][0],q[1]-pts[i][1]);len+=d;return d});let left=len*clamp(p)
 c.beginPath();c.moveTo(pts[0][0],pts[0][1])
 for(let i=0;i<seg.length&&left>0;i++){const k=Math.min(1,left/seg[i]);c.lineTo(pts[i][0]+(pts[i+1][0]-pts[i][0])*k,pts[i][1]+(pts[i+1][1]-pts[i][1])*k);left-=seg[i]}
 c.lineWidth=wide;c.lineCap=c.lineJoin="round";c.strokeStyle=col;c.stroke()
}
export const curve=(n:number,fn:(q:number)=>number[])=>Array.from({length:n+1},(_,i)=>fn(i/n))
function book(c:Pen,x:number,y:number,w:number,title:string,sub:string,p:number,tint:string){
 const h=w*1.38
 c.save();c.translate(x,y);c.fillStyle="#0d102033";c.fillRect(-w/2+16,-h/2+20,w,h);c.fillStyle=tint;c.fillRect(-w/2,-h/2,w,h)
 c.strokeStyle=ink;c.lineWidth=5;c.strokeRect(-w/2,-h/2,w,h);c.lineWidth=2;for(let i=0;i<34;i++){c.beginPath();c.moveTo(-w/2+30+i*w/34,-h/2+8);c.lineTo(-w/2+8,-h/2+30+i*h/34);c.globalAlpha=.1;c.stroke()}c.globalAlpha=1
 for(let i=0;i<15;i++){const q=-h/2+36+i*(h-72)/14;c.fillStyle=ink;c.beginPath();c.arc(-w/2+26,q,8,0,7);c.fill();c.lineWidth=5;c.beginPath();c.arc(-w/2,q,24,-1.1,1.1,true);c.stroke()}
 c.fillStyle="#fffdf4";c.fillRect(-w*.31,-h*.3,w*.68,h*.27);c.lineWidth=4;c.strokeRect(-w*.31,-h*.3,w*.68,h*.27)
 const n=Math.ceil(title.length*clamp(p));c.textAlign="center";c.textBaseline="middle";c.fillStyle=ink;c.font="700 "+w*.17+"px Gaegu,sans-serif";c.fillText(title.slice(0,n),w*.03,-h*.205);c.fillStyle=red;c.font="700 "+w*.078+"px Gaegu,sans-serif";if(p>=1)c.fillText(sub,w*.03,-h*.095)
 c.restore()
}
function pencilCase(c:Pen,x:number,y:number){
 c.save();c.translate(x,y);c.rotate(-.05);c.fillStyle=blue;c.strokeStyle=ink;c.lineWidth=5;c.beginPath();c.roundRect(-250,-70,500,140,40);c.fill();c.stroke()
 c.strokeStyle="#fffdf4";c.lineWidth=4;c.setLineDash([12,9]);c.beginPath();c.moveTo(-215,-30);c.lineTo(215,-30);c.stroke();c.setLineDash([])
 for(const [i,col] of [ink,red,blue,"#e8b21c"].entries()){c.save();c.translate(-120+i*84,-66);c.rotate(-.16+i*.1);c.fillStyle="#fffdf4";c.strokeStyle=ink;c.lineWidth=4;c.fillRect(-13,-120,26,120);c.strokeRect(-13,-120,26,120);c.fillStyle=col;c.fillRect(-13,-120,26,30);c.beginPath();c.moveTo(-13,-120);c.lineTo(0,-152);c.lineTo(13,-120);c.fill();c.stroke();c.restore()}
 c.fillStyle=blue;c.fillRect(-236,-60,472,30);c.restore()
}
// A stick figure drawn the way the first one was: head, back, arms, legs, blade.
export function sketch(c:Pen,x:number,y:number,k:number,t:number,start:number,line=ink){
 const q=(i:number,d=.26)=>at(t,start+i*.3,start+i*.3+d),p=(v:number[][])=>v.map(([a,b])=>[x+a*k,y+b*k])
 stroke(c,p(curve(22,u=>[Math.cos(u*6.4-1.5)*38,-150+Math.sin(u*6.4-1.5)*38])),q(0,.4),9*k,line)
 stroke(c,p([[-3,-112],[2,-70],[-4,-28]]),q(1.4),9*k,line)
 stroke(c,p([[0,-92],[-46,-62],[-34,-22]]),q(2.2),9*k,line);stroke(c,p([[0,-92],[44,-74],[78,-104]]),q(3),9*k,line)
 stroke(c,p([[-4,-28],[-34,22],[-62,66]]),q(3.8),9*k,line);stroke(c,p([[-4,-28],[32,18],[38,68]]),q(4.5),9*k,line)
 stroke(c,p([[40,-60],[150,-214]]),q(5.3),7*k,line);stroke(c,p([[-40,-164],[40,-168],[96,-186],[124,-160]]),q(6.2,.4),8*k,red)
}
export function cover(c:Pen,im:HTMLCanvasElement|HTMLImageElement,x:number,y:number,w:number,h:number){
 const iw=im instanceof HTMLImageElement?im.naturalWidth:im.width,ih=im instanceof HTMLImageElement?im.naturalHeight:im.height,k=Math.max(w/iw,h/ih);c.drawImage(im,x+(w-iw*k)/2,y+(h-ih*k)/2,iw*k,ih*k)
}
export function drawEnding(c:Pen,t:number,kit:Kit){
 c.save();c.globalAlpha=1;c.setLineDash([])
 if(t<18.4){
  lines(c)
  write(c,"천하는 하나가 되었다.",170,330,82,t,.6)
  write(c,"책에는 장수들의 이름이 남았다.",170,490,68,t,2.5)
  names.forEach((name,i)=>{const s=3.6+i*.085,a=at(t,s,s+.12)*(1-.86*soft(at(t,7,8.3)));if(a<=0)return
   c.globalAlpha=a;c.font="700 "+(56+22*rnd(i))+"px Gaegu,sans-serif";c.textAlign="left";c.textBaseline="alphabetic";c.fillStyle=i%7===3?red:i%5===2?blue:ink;c.fillText(name,160+(i%4)*228+14*rnd(i+9),680+Math.floor(i/4)*138+18*rnd(i+5))})
  c.globalAlpha=1
  // The empty square nobody filled in.
  const p=ease(at(t,7.6,8.5));if(p>0){
   const x=250,y=820,w=640,h=640;c.fillStyle="#fffdf4";c.globalAlpha=p;c.fillRect(x,y,w,h);c.globalAlpha=1
   stroke(c,[[x,y],[x+w,y+4],[x+w-3,y+h],[x+3,y+h-4],[x,y]],p,7,ink)
   const e=ease(at(t,9.4,10.6));if(e>0){c.globalAlpha=e;const s=800;c.drawImage(kit.hero,x+(w-s)/2-90*(1-e),y+(h-s*kit.hero.height/kit.hero.width)/2,s,s*kit.hero.height/kit.hero.width);c.globalAlpha=1}
   write(c,"이름 없는 칸이 하나 있었다.",570,1590,70,t,8.7,blue,.07,"center")
  }
  // The road he walked, one page after another.
  if(t>11.6){
   const n=kit.plates.length,span=.72,i=Math.min(n-1,Math.floor((t-11.6)/span)),u=(t-11.6-i*span)/span,on=ease(at(t,11.6,12))
   c.globalAlpha=on;lines(c);c.globalAlpha=1
   write(c,"그 병사가 지나온 길",540,330,74,t,11.7,ink,.05,"center")
   if(n)for(const [j,off] of [[i-1,0],[i,1]] as const){const im=kit.plates[j];if(!im)continue
    const enter=off?ease(u/.42):1;c.save();c.translate(540+(off?(1-enter)*760:-0),840);c.rotate((rnd(j+3)-.5)*.07+(off?(1-enter)*.14:0))
    c.fillStyle="#0d102022";c.fillRect(-468,-262,960,540);c.fillStyle="#fffdf4";c.fillRect(-480,-280,960,560);c.strokeStyle=ink;c.lineWidth=4;c.strokeRect(-480,-280,960,560);c.drawImage(im,-468,-256,936,500);c.restore()}
   const run=soft(at(t,12,17.2));c.textAlign="center";c.textBaseline="middle";c.fillStyle=red;c.font="700 190px Gaegu,sans-serif";c.fillText(Math.round(kit.kills*run).toLocaleString("ko-KR"),540,1340)
   c.fillStyle=ink;c.font="700 62px Gaegu,sans-serif";c.fillText("명을 쓰러뜨리고 "+Math.round(650*run)+"번을 싸웠다",540,1490)
  }
 }else if(t<25){
  lines(c);const e=1-soft(at(t,24.3,25)),s=1160
  c.globalAlpha=ease(at(t,18.4,19.2));c.drawImage(kit.hero,540-s/2,470,s,s*kit.hero.height/kit.hero.width);c.globalAlpha=1
  write(c,"끝까지 그의 이름은",540,330,76,t,18.9,ink,.07,"center");write(c,"적히지 않았다.",540,440,76,t,19.9,ink,.07,"center")
  if(t>21.6){const k=1+.5*(1-ease(at(t,21.6,21.9)));c.save();c.translate(540,1605);c.scale(k,k);c.globalAlpha=at(t,21.6,21.75);c.textAlign="center";c.textBaseline="middle";c.fillStyle=ink;c.font="700 250px Gaegu,sans-serif";c.fillText("끝",0,0);c.restore()
   stroke(c,curve(20,q=>[380+320*q,1762+12*Math.sin(q*5)]),at(t,22,22.4),10,red)}
  c.fillStyle="#0d1020";c.globalAlpha=1-e;c.fillRect(0,0,W,H);c.globalAlpha=1
 }else if(t<35){
  // The desk after class.
  c.fillStyle="#ece4cf";c.fillRect(0,0,W,H);c.strokeStyle="#1c1c2418";c.lineWidth=3;for(let i=0;i<26;i++){c.beginPath();c.moveTo(0,40+i*76);c.bezierCurveTo(300,20+i*76+16*rnd(i),760,70+i*76-16*rnd(i+4),W,44+i*76);c.stroke()}
  const away=soft(at(t,28.8,29.8)),next=ease(at(t,29.4,30.4))
  c.save();c.translate(540-1200*away,800);c.rotate(-.04-.3*away);book(c,0,0,640,"1권","무명전",1,"#d9c9a2");c.restore()
  if(next>0){c.save();c.translate(540+1200*(1-next),800);c.rotate(.03+.2*(1-next));book(c,0,0,640,"2권","",at(t,31.6,32.3),"#c8d3e4");c.restore()}
  pencilCase(c,560,1530)
  if(t<29.4)write(c,"어, 공책 다 썼다.",540,240,84,t,25.6,ink,.09,"center")
  else{write(c,"새 공책을 폈다.",540,200,78,t,30.2,ink,.08,"center");write(c,"필통은 그대로 있다.",540,1760,66,t,32.6,blue,.08,"center")}
  c.fillStyle="#0d1020";c.globalAlpha=1-at(t,25,25.6);c.fillRect(0,0,W,H);c.globalAlpha=1
 }else{
  lines(c)
  const sea=kit.sea,rise=soft(at(t,39.6,43.4))
  if(sea&&rise>0){
   // Hatched in from the bottom edge upward, the way a page gets filled.
   c.save();c.beginPath();for(let i=0;i<60;i++){const y=H-i*H/52,k=clamp(rise*66-i,0,1);if(k<=0)break;c.rect(i%2?W*(1-k):0,y-H/52,W*k,H/52+1.5)}c.clip();c.globalCompositeOperation="multiply";cover(c,sea,0,0,W,H);c.restore()
  }
  if(t<41){c.globalAlpha=1-soft(at(t,39.8,40.8));sketch(c,520,1250,2.05,t,35.5);write(c,"이번에도 이름은 없다.",540,430,78,t,37.4,ink,.075,"center")
   for(let i=0;i<5;i++)stroke(c,curve(40,q=>[60+960*q,1470+i*74+18*Math.sin(q*16+i*1.7)]),at(t,38.2+i*.22,38.9+i*.22),7,blue);c.globalAlpha=1}
  write(c,"1597년 가을, 울돌목",540,250,52,t,42,blue,.06,"center")
  write(c,"신에게는 아직",540,380,92,t,43.6,ink,.1,"center")
  write(c,"열두 척이 남아 있습니다.",540,505,84,t,44.9,ink,.09,"center")
  if(t>48){const u=ease(at(t,48,48.28)),n=700*u;c.save();c.translate(540,960);c.rotate(-.62);c.beginPath();c.moveTo(-n,0);c.quadraticCurveTo(0,-54,n,0);c.quadraticCurveTo(0,54,-n,0);c.fillStyle=red;c.fill();c.restore()
   c.globalAlpha=ease(at(t,48.3,48.7));c.fillStyle="#0d1020";c.fillRect(0,0,W,H);c.globalAlpha=ease(at(t,48.8,49.3));c.textAlign="center";c.textBaseline="middle";c.fillStyle="#fffdf4";c.font="700 170px Gaegu,sans-serif";c.fillText("공책게임 2권",540,860);c.fillStyle="#e0434a";c.font="700 92px Gaegu,sans-serif";c.fillText("무명야행",540,1020);c.globalAlpha=ease(at(t,50,50.6));c.fillStyle="#fffdf4";c.font="700 56px Gaegu,sans-serif";c.fillText("다음 공책에서 계속",540,1190)}
 }
 c.restore()
}
// The rider is enlarged for the closing page, so his pen lines get their edge back.
function crisp(cv:HTMLCanvasElement){
 const w=cv.width,h=cv.height,soft=document.createElement("canvas");soft.width=w;soft.height=h
 const b=soft.getContext("2d")!;b.filter="blur(1.6px)";b.drawImage(cv,0,0)
 const g=cv.getContext("2d")!,p=g.getImageData(0,0,w,h),d=p.data,q=b.getImageData(0,0,w,h).data
 for(let i=0;i<d.length;i+=4)if(d[i+3]>90)for(let k=0;k<3;k++)d[i+k]=d[i+k]*2.1-q[i+k]*1.1
 g.putImageData(p,0,0)
}
export async function endingKit():Promise<Kit>{
 const hero=document.createElement("canvas");hero.width=1000;hero.height=900;await warmRider();heroPortrait(hero,40,40,920,820);crisp(hero)
 const plates=await Promise.all([1,5,16,28,42,49,77,104,120].map(ch=>plateCanvas(pageCuts[ch-1].find(n=>n>=0)??0).catch(()=>undefined)))
 const sea=new Image();sea.src="ending-sea.webp";const ok=await sea.decode().then(()=>true,()=>false)
 return {plates:plates.filter(p=>!!p) as HTMLCanvasElement[],sea:ok?sea:undefined,hero,kills:Math.max(650,state.legend.defeats)}
}
export let endingNow=-1
// A film knows how long it runs, how to draw one moment, and what sounds when.
export type Film={length:number,last:string,ready:()=>Promise<(c:Pen,t:number)=>void>,marks:()=>[number,()=>void][]}
export let filmNow:Film|null=null
export const endingFilm:Film={length:endingLength,last:"공책 덮기",ready:async()=>{const kit=await endingKit();return (c,t)=>drawEnding(c,t,kit)},
 marks:()=>[[11.6,()=>AudioFX.paper()],[21.6,()=>AudioFX.crush(.8)],[28.9,()=>AudioFX.paper()],[29.6,()=>AudioFX.paper()],[47.98,()=>{AudioFX.slice();AudioFX.crush(1)}]]}
// `onward` names what waits after the last film; without it the notebook simply closes.
export function playFilms(films:Film[],done:()=>void,onward?:{label:string,go:()=>void}){
 const d=document.createElement("dialog"),cv=document.createElement("canvas"),skip=document.createElement("button")
 d.id="ending";cv.width=720;cv.height=1280;skip.type="button";skip.textContent="건너뛰기 〉";d.append(cv,skip)
 const later=document.createElement("button");later.type="button";later.className="later";later.textContent="나중에";later.hidden=true;if(onward)d.append(later)
 const c=cv.getContext("2d")!;c.scale(720/W,1280/H);c.fillStyle="#0d1020";c.fillRect(0,0,W,H)
 let at=0,over=false,run=0
 // The next film is fetched while this one plays.
 const kits:(ReturnType<Film["ready"]>|undefined)[]=[],kit=(i:number)=>kits[i]??=films[i].ready()
 const next=()=>{AudioFX.pen("");run++;at++;if(at<films.length)return begin();if(over)return;over=true;endingNow=-1;filmNow=null;d.close();d.remove();(onward?.go??done)()}
 later.onclick=()=>{if(over)return;over=true;AudioFX.pen("");run++;endingNow=-1;filmNow=null;d.close();d.remove();done()}
 skip.onclick=next;d.oncancel=e=>{e.preventDefault();next()}
 document.body.append(d);d.showModal();skip.blur()
 function begin(){
  const film=films[at],mine=run,marks=film.marks(),final=at===films.length-1;filmNow=film;endingNow=0
  skip.textContent="건너뛰기 〉";skip.classList.remove("onward");later.hidden=!final
  void kit(at).then(draw=>{
   if(at+1<films.length)void kit(at+1)
   let last=performance.now(),t=0
   const loop=(now:number)=>{if(over||run!==mine)return;if(!document.hidden)t+=Math.min(.1,(now-last)/1000);last=now;endingNow=t
    while(marks.length&&t>=marks[0][0])marks.shift()![1]()
    penLifted();draw(c,Math.min(t,film.length));AudioFX.pen(penLifted()&&!document.hidden?"neat":"")
    if(t>film.length-.6){if(!final&&t>film.length+2.4)return next();skip.textContent=final?onward?.label??film.last:"2권 열기 〉";skip.classList.toggle("onward",!final||!!onward)}
    requestAnimationFrame(loop)}
   requestAnimationFrame(loop)
  })
 }
 begin()
}
