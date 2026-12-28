import {state as s} from "./state"
import {WEAPONS,SKINS,legendary,soldLooks} from "./registry"
import {coatIds,coatOf,warmCoat} from "./coats"
import {horses} from "./relics"
import {SLASHES,paintForm,warmSlash} from "./slashes"
import {giftPicture} from "./shop"
import {person} from "./art"
import {warhorse} from "./officers"
import {foldedArt,runAt} from "./folded"
import {paintAura,warmAura} from "./aura"
import {drawMyth,warmMyth} from "./myth"
import {prop} from "./brutes"
import {AudioFX} from "./audio"
import {rumble} from "./haptics"

// What money buys is not handed over like a present from the road. It comes chained in a chest, the chest bursts,
// the dragon vault opens behind it, and the thing arrives in its own manner. A touch skips to the end.
type Kind="weapon"|"look"|"mount"|"cut"
export type Find={kind:Kind,id:string}
type Pen=CanvasRenderingContext2D
const files:Record<string,HTMLImageElement>={}
const load=(n:string)=>files[n]??=Object.assign(new Image(),{src:n})
const paidLook=(id:string)=>soldLooks.has(id)||coatIds.includes(id)||id==="axis"||id==="rift"
function holding(){
 const out=new Set<string>()
 for(const id of s.ownedWeapons)if(legendary.has(id))out.add("weapon:"+id)
 for(const id of s.ownedSkins)if(paidLook(id))out.add("look:"+id)
 for(const id of s.ownedHorses)if(+id>=14)out.add("mount:"+id)
 for(const id of s.ownedTrails)if(id.startsWith("cut-"))out.add("cut:"+id.slice(4))
 return out
}
let known:Set<string>|undefined
// Called as the counter opens: whatever turns up after this was bought there.
export const markGoods=()=>{known=holding();for(const n of ["unveil-hall.webp","unveil-chest.webp","prize-band.webp","prize-plate.webp"])void load(n).decode().catch(()=>{})}
export function unveilNew(save:()=>unknown,redraw:()=>void){
 if(!known)return
 const before=known,fresh=[...holding()].filter(k=>!before.has(k)).map(k=>{const [kind,id]=k.split(":");return {kind,id} as Find});known=undefined
 if(fresh.length)setTimeout(()=>unveil(fresh,save,redraw),0)
}
const nameOf=(f:Find)=>f.kind==="weapon"?WEAPONS.find(w=>w.id===f.id)!.name:f.kind==="look"?SKINS.find(w=>w.id===f.id)!.name:f.kind==="mount"?horses[+f.id][0]:SLASHES.find(w=>w.id===f.id)!.name
const titles:Record<Kind,string>={weapon:"명검 획득!",look:"외형 획득!",mount:"탈것 획득!",cut:"베기 획득!"}
const worn=(f:Find)=>f.kind==="weapon"?s.equippedWeapon===f.id:f.kind==="look"?s.showSkin&&s.equippedSkin===f.id:f.kind==="mount"?s.mount&&s.horse===+f.id:s.equippedSlash===f.id
function wear(f:Find){if(f.kind==="weapon")s.equippedWeapon=f.id;else if(f.kind==="look"){s.showSkin=true;s.equippedSkin=f.id}else if(f.kind==="mount"){s.mount=true;s.horse=+f.id}else s.equippedSlash=f.id}
const clamp=(v:number)=>Math.max(0,Math.min(1,v)),out=(v:number)=>1-(1-clamp(v))**3,rnd=(n:number)=>{const v=Math.sin(n*127.1+31.7)*43758.5453;return v-Math.floor(v)}
// Beats of the piece, in seconds.
const LAND=.34,BURST=1.75,COME=2.15,HIT=2.75,NAME=3.35,ASK=3.9
export function unveil(list:Find[],save:()=>unknown,redraw:()=>void){
 if(document.querySelector("#unveil"))return
 const of=(k:Kind)=>list.find(f=>f.kind===k),arm=of("weapon"),look=of("look"),mount=of("mount"),cut=of("cut"),main=(arm??look??mount??cut)!
 const d=document.createElement("dialog"),cv=document.createElement("canvas"),band=document.createElement("h2"),said=document.createElement("b"),foot=document.createElement("div"),name=document.createElement("h3"),line=document.createElement("p"),take=document.createElement("button"),keep=document.createElement("button")
 d.id="unveil";band.className="band";foot.className="foot";take.className="take";keep.className="keep";take.type=keep.type="button";band.append(said)
 said.textContent=list.length>1?list.length+"종 한 벌 획득!":titles[main.kind];name.textContent=nameOf(main);line.textContent=list.length>1?list.filter(f=>f!==main).map(nameOf).join(" · "):""
 const on=list.every(worn);take.textContent=on?"확인":main.kind==="mount"?"타기":"장착하기";keep.textContent="나중에";keep.hidden=on
 foot.append(name,line,take,keep);d.append(cv,band,foot);document.body.append(d)
 // Everything it needs is fetched while the chest is still shut.
 if(look)void warmCoat(look.id);if(cut)warmSlash(cut.id);if(mount)void foldedArt(+mount.id).catch(()=>{});if(arm)warmMyth(arm.id);warmAura();load("war-props.webp")
 const pic=document.createElement("canvas");pic.width=1080;pic.height=900;if(arm){const {master,rough}=s;Object.assign(s,{master:true,rough:false});try{giftPicture(pic,"weapon",arm.id,true)}finally{Object.assign(s,{master,rough})}}
 let c=cv.getContext("2d")!,hall=load("unveil-hall.webp"),box=load("unveil-chest.webp");let glow:HTMLCanvasElement|undefined
 // The heart of the present's sunburst, faded out before it reaches the dragons.
 function dawn(){const im=load("prize-hall.webp");if(glow||!im.naturalWidth)return glow;glow=document.createElement("canvas");glow.width=glow.height=720;const g=glow.getContext("2d")!,q=g.createRadialGradient(360,360,120,360,360,358);q.addColorStop(0,"#000");q.addColorStop(1,"#0000");g.drawImage(im,90,im.naturalHeight*.5-360,720,720,0,0,720,720);g.globalCompositeOperation="destination-in";g.fillStyle=q;g.fillRect(0,0,720,720);return glow}
 const shade=document.createElement("canvas")
 let t0=performance.now(),skip=0,done=0,rang=0
 const T=(now:number)=>(now-t0)/1000+skip
 const bells:[number,()=>void][]=[
  [LAND,()=>{AudioFX.crush(1);rumble([60],1.2)}],[.75,()=>{AudioFX.crush(.45);rumble([20],.8)}],[1.08,()=>{AudioFX.crush(.6);rumble([26],.9)}],[1.38,()=>{AudioFX.crush(.8);rumble([34],1)}],
  [BURST,()=>{AudioFX.crush(1);AudioFX.strikeAccent(1,"heavy" as never,true);rumble([80,20,60],1.4)}],[COME,()=>{AudioFX.dash(1)}],
  [HIT,()=>{AudioFX.crush(1);AudioFX.drawSteel();rumble([50,24,40],1.3)}],[NAME,()=>{AudioFX.crush(.9);AudioFX.win();rumble([30,20,70],1.2)}]]
 function rays(x:number,y:number,r:number,n:number,turn:number,color:string,wide:number){c.save();c.globalCompositeOperation="lighter";c.translate(x,y);c.rotate(turn);c.fillStyle=color;for(let i=0;i<n;i++){const w=wide*(.5+rnd(i+n));c.rotate(Math.PI*2/n);c.beginPath();c.moveTo(0,0);c.lineTo(r,-r*w);c.lineTo(r,r*w);c.fill()}c.restore()}
 function chest(i:number,x:number,y:number,z:number,turn=0){if(!box.naturalWidth)return;c.save();c.translate(x,y);c.rotate(turn);c.drawImage(box,i*640,0,640,640,-z/2,-z*.98,z,z);c.restore()}
 // The hero as he will be with it on.
 function figure(x:number,y:number,k:number,t:number,pose:{angle:number,lean?:number,stride?:number},ride:boolean){
  const old={mount:s.mount,horse:s.horse,showSkin:s.showSkin,equippedSkin:s.equippedSkin,master:s.master,rough:s.rough}
  Object.assign(s,{master:true,rough:false,mount:ride,horse:mount?+mount.id:s.horse});if(look){s.showSkin=true;s.equippedSkin=look.id}
  const n=(SKINS.find(q=>q.id===s.equippedSkin)??SKINS[0]).look
  c.save();c.translate(x,y);c.scale(k,k);try{c.save();paintAura(c,n,false,0,0,t);c.restore();runAt(ride?t:.13,()=>person(c,s.showSkin?n:0,3,arm?.id??s.equippedWeapon,0,Math.sin(t*7),{lean:pose.lean??0,angle:pose.angle,length:.95,width:.95,coil:0,stride:pose.stride??.25,sign:1,trail:0,echo:0,critical:false},s.equippedArmor,"bare","",undefined,false,0,0));c.save();paintAura(c,n,true,0,0,t);c.restore()}finally{Object.assign(s,old);c.restore()}
 }
 function arrive(W:number,H:number,t:number){
  const x=W/2,y=H*.43,u=t-COME,after=t-HIT,beat=after%3.4,sway=Math.sin(t*1.9)*5
  // A burst of light stands behind it, so nothing dark is ever lost against the hall.
  const g=clamp(u*3)*(1+.5*Math.exp(-Math.max(0,after)*5)),sun=dawn();if(sun){const z=W*1.5*(1+.03*Math.sin(t*2.3));c.save();c.globalAlpha=clamp(g);c.globalCompositeOperation="screen";c.translate(x,y);c.drawImage(sun,-z/2,-z/2,z,z);c.restore()
   const q=c.createRadialGradient(x,y,0,x,y,W*.46);q.addColorStop(0,"rgba(255,250,224,"+.92*clamp(g)+")");q.addColorStop(.5,"rgba(255,238,176,"+.62*clamp(g)+")");q.addColorStop(1,"rgba(255,214,110,0)");c.fillStyle=q;c.fillRect(x-W*.5,y-W*.5,W,W)}
  if(look||mount&&!arm){
   const ride=!!mount,k=W/(ride?80:88),far=out(u/.6)
   if(ride){const px=-W*.7+(x+W*.7)*far;for(let i=0;i<5;i++)if(u<.75){c.globalAlpha=.5*(1-u/.75);prop(c,"burst",px-60-i*46,y+W*.3,60+i*10);c.globalAlpha=1}figure(px,y+sway*.4,k,t,{angle:-.9,lean:.06,stride:u<.6?1:.55},true)}
   else{
    // First only his shape, black against the light and lit twice by lightning; then all of him.
    const dark=after<0&&Math.abs(u-.2)>.035&&Math.abs(u-.42)>.035,fx=x+W*.05,fy=y+sway*.4,fk=k*(1.4-.4*far)
    figure(fx,fy,fk,t,{angle:-.85,lean:.04},false)
    if(dark){shade.width=cv.width;shade.height=cv.height;const old=c,g=shade.getContext("2d")!;g.setTransform(old.getTransform());c=g;figure(fx,fy,fk,t,{angle:-.85,lean:.04},false);c=old;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation="source-in";g.fillStyle="#120d16";g.fillRect(0,0,shade.width,shade.height);c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(shade,0,0);c.restore()}
   }
  }else if(arm){
   const k=after<0?3.1-2.1*clamp(u/(HIT-COME))**2:1+.06*Math.exp(-after*7)*Math.cos(after*34),z=W*1.02*k,h=z*900/1080
   if(after>0)skill(W,H,x,y,beat,t,true)
   c.save();c.globalAlpha=clamp(u*5);c.translate(x+W*.05,y+(after>0?sway:0));for(let n=0;n<2;n++)c.drawImage(pic,-z/2,-h/2,z,h);c.restore()
   if(after>0)skill(W,H,x,y,beat,t,false)
  }else figure(x,y+sway*.4,W/80,t,{angle:-.9+2.1*Math.sin(clamp(beat/.3)*1.57),lean:.08},false)
  if(cut&&after>0)for(const [n,at] of [[0,0],[1,.32],[2,.7]]){const v=(beat-at)/.62;if(v>0&&v<1){c.save();c.translate(x,y);c.rotate([-.5,.45,-.05][n]);c.scale(W/300,W/300);paintForm(c,cut.id,arm?.id??"moon",118,n%2?-1:1,v,.3,n);c.restore()}}
 }
 // The famous move of the blade, let loose over the whole page and again every few seconds.
 function skill(W:number,H:number,x:number,y:number,b:number,t:number,back:boolean){
  const id=arm!.id,z=W/3.9
  if(id==="sunsin"){
   if(back){const w=clamp((b-1.5)/1.7);if(w>0&&w<1)drawMyth(c,"whirl",x,y+W*.16,0,w,z*1.5,t,false)}
   else{const v=b/1.5;if(v<1){c.save();c.translate(-W*.6+W*2.2*v,y+W*.3);c.scale(W/250,W/250);drawMyth(c,"ship",0,0,0,.5,74,t,false);c.restore()}}
  }else if(id==="myeonghong"){for(let i=0;i<5;i++){const v=(b-i*.07)/.4;if(back&&v>0&&v<1)drawMyth(c,"gash",W*(.05+1.1*v),y+(i-2)*W*.24-W*.3*v,-.32,v,z*.8,t,false)}const v=(b-.4)/1.2;if(!back&&v>0&&v<1)drawMyth(c,"bird",W*(-.1+1.3*v),y+W*.42-W*.95*v,-.55,.2+.7*v,z*1.35,t,false)}
  else if(id==="hobaek"){if(!back)for(const [at,a] of [[0,.55],[.55,2.5]]){const v=(b-at)/1.1;if(v>0&&v<1)drawMyth(c,"claw",x,y,a,v,z*1.75,t,false)}}
  else if(id==="saingeom"){if(back)drawMyth(c,"stars",x,y,0,Math.min(.6,(t-HIT)/3.4+.02),z*1.6,t,false)}
  else if(id==="ganjang")for(let i=0;i<16;i++){if((i%3===0)!==back)continue;const v=(b-i*.075-rnd(i)*.05)/.42;if(v<=0||v>=1)continue;const a=-.5+rnd(i+3)*1.1,go=W*1.5*v;drawMyth(c,("s"+(i%2*3+i%3)) as "s0",-W*.15+Math.cos(a)*go,y+(rnd(i+7)-.5)*H*.55+Math.sin(a)*go*.5,a,v,z*(.7+.8*rnd(i+5))*(i%2?1:-1),t,false)}
 }
 function frame(now:number){
  if(!d.isConnected)return
  const t=T(now),dpr=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight
  if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
  while(rang<bells.length&&t>=bells[rang][0]){if(t-bells[rang][0]<.25)bells[rang][1]();rang++}
  c.setTransform(dpr,0,0,dpr,0,0);c.globalAlpha=1;c.fillStyle="#08070c";c.fillRect(0,0,W,H)
  const w=Math.min(W,H*.62),x=W/2,floor=H*.66,jolt=t<BURST?[[LAND,9],[.75,5],[1.08,8],[1.38,13]].reduce((n,[at,p])=>t>at?n+p*Math.exp(-(t-at)*9):n,0):[[BURST,20],[HIT,15],[NAME,9]].reduce((n,[at,p])=>t>at?n+p*Math.exp(-(t-at)*8):n,0)
  c.save();c.translate(jolt*Math.sin(t*83),jolt*Math.cos(t*97)*.8)
  if(t<BURST){
   const leak=clamp((t-.7)/(BURST-.7)),fall=clamp(t/LAND);rays(x,floor-w*.34,H,18,t*.5,"rgba(255,206,96,"+(.05+.4*leak*leak)+")",.018+.05*leak)
   chest(0,x,floor-(1-fall*fall)*H*.8,w*.8*(1+.05*leak),leak*.045*Math.sin(t*61))
   // The floor answers the fall with sparks.
   if(t>LAND&&t<LAND+.6){const v=(t-LAND)/.6;c.fillStyle="#ffcf5c";for(let i=0;i<34;i++){const e=i%2?1:-1,far=w*(.3+.55*rnd(i)*out(v)),z=(2+5*rnd(i+4))*(1-v);c.fillRect(x+e*far,floor-8-Math.sin(v*3.14)*w*.35*rnd(i+8),z*2.4,z)}}
  }else{
   const a=t-BURST,open=clamp((a-.04)/.28)
   if(hall.naturalWidth){const k=Math.max(W/hall.naturalWidth,H/hall.naturalHeight)*(1.12-.1*out(a/2)),iw=hall.naturalWidth*k,ih=hall.naturalHeight*k;c.globalAlpha=open;c.drawImage(hall,(W-iw)/2,(H-ih)/2,iw,ih);c.globalAlpha=1}
   rays(x,H*.43,H,14,t*.16,"rgba(255,226,140,"+(.1+.25*Math.exp(-Math.max(0,t-HIT)*2))+")",.05)
   if(a<.75){c.globalAlpha=clamp((.75-a)/.35);chest(1,x,floor+a*H*.2,w*.8*(1+.5*out(a/.5)));c.globalAlpha=1}
   for(let i=0;i<70;i++){const life=(t*.22*(.6+rnd(i))+rnd(i+80))%1,far=Math.min(1,a*1.4),px=W*rnd(i+11)+14*Math.sin(t*2+i),py=H*(1.02-life*1.1),z=2+4.5*rnd(i+5);c.globalAlpha=far*Math.min(1,life*6,(1-life)*4);c.fillStyle=i%4?"#ffd768":"#fff3c0";c.save();c.translate(px,py);c.rotate(t*2+i);c.scale(1,.35+.65*Math.abs(Math.sin(t*4+i)));c.fillRect(-z/2,-z/2,z,z);c.restore()}c.globalAlpha=1
   if(t>=COME){c.save();c.translate((W-w)/2,0);arrive(w,H,t);c.restore()}
  }
  c.restore()
  const white=t<BURST?0:Math.max(Math.exp(-(t-BURST)*5),t>HIT?.7*Math.exp(-(t-HIT)*9):0);if(white>.01){c.globalCompositeOperation="lighter";c.fillStyle="rgba(255,"+Math.round(180+70*white)+","+Math.round(70+150*white)+","+white+")";c.fillRect(0,0,W,H);c.globalCompositeOperation="source-over"}
  if(done<1&&t>=NAME){done=1;d.classList.add("named")}if(done<2&&t>=ASK){done=2;d.classList.add("ready");take.focus({preventScroll:true})}
  requestAnimationFrame(frame)
 }
 d.onclick=()=>{const t=T(performance.now());if(t>.5&&t<NAME)skip+=NAME-t}
 const shut=()=>{d.classList.add("gone");AudioFX.drawSteel();setTimeout(()=>d.close(),260)}
 take.onclick=()=>{if(done<2)return;if(!on){list.forEach(wear);save();redraw()}shut()};keep.onclick=()=>{if(done>1)shut()}
 d.oncancel=e=>{if(done<2)e.preventDefault()};d.onclose=()=>d.remove();d.showModal()
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)skip=ASK
 requestAnimationFrame(now=>{t0=now;frame(now)})
}
