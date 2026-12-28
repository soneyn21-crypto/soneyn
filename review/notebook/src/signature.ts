import {WEAPONS,legendary} from "./registry"
import {schoolOf} from "./affinity"
import {skillBurst} from "./release"
import {state as s} from "./state"
import type {Fighter} from "./types"
import type {Hit} from "./engine"
import {mythic,mythName,mythWait,mythLine} from "./myth"

// The wielder in the story may differ from the opponent who unlocks the weapon.
type Art={cd:number,owner:string,name:string,desc:string,bonus:number,push?:number,delay?:number,heal?:number,drive?:number}
export const arts:Record<string,Art>={
 moon:{cd:8,owner:"관우",name:"오관참",desc:"돌진 중 0.85초간 피해 +55%",bonus:.55},
 serpent:{cd:9,owner:"장비",name:"장판교 일갈",desc:"주변 적을 밀어냄",bonus:.22,push:345},
 skyji:{cd:14,owner:"여포",name:"호뢰관 무쌍",desc:"사방을 날리고 피해 +60%",bonus:.6,push:215},
 silver:{cd:10,owner:"조운",name:"칠진칠출",desc:"돌파 가속 · 체력 5% 회복",bonus:.22,drive:180,heal:.05},
 qing:{cd:6,owner:"조운",name:"장판 돌파",desc:"피해 +45% · 돌파 가속",bonus:.45,drive:135},
 fan:{cd:15,owner:"제갈량",name:"팔진도",desc:"주변 병사 1.8초 제압",bonus:.15,delay:1.8},
 pairjian:{cd:16,owner:"유비",name:"도원결의",desc:"체력 10% 회복",bonus:.2,heal:.1},
 yitian:{cd:14,owner:"조조",name:"봉천자",desc:"주변 병사 제압 · 체력 5% 회복",bonus:.25,delay:1.1,heal:.05},
 ironji:{cd:9,owner:"전위",name:"완성 사수",desc:"빈사일수록 강한 반격",bonus:.35,push:155},
 breaker:{cd:7,owner:"서황",name:"번성 파진",desc:"방패병에게 추가 강타",bonus:.38,push:135},
 ganjang:{cd:8,owner:"간장과 막야",name:"자웅검기",desc:"장수 피해 +75% · 병사 피해 +35%",bonus:.35,drive:110},
 myeonghong:{cd:7,owner:"한 무제",name:"홍조참",desc:"병사 피해 +75% · 장수 피해 +20%",bonus:.2,drive:90},
 hobaek:{cd:7,owner:"백호",name:"산군포효",desc:"피해 +50% · 병사 제압 · 방패병에게 추가 강타",bonus:.5,push:180,delay:1.5},
 saingeom:{cd:8,owner:"조선 왕실",name:"사인참사",desc:"체력 7% 회복 · 피해 +50%",bonus:.5,heal:.07},
 sunsin:{cd:9,owner:"이순신",name:"일휘소탕",desc:"피해 +45% · 주변 밀치기",bonus:.45,push:200},
 jeokso:{cd:9,owner:"한 고조",name:"적제참사",desc:"피해 +55% · 주변 밀치기",bonus:.55,push:190},
 yongyeon:{cd:9,owner:"구야자",name:"용연출수",desc:"피해 +45% · 체력 5% 회복",bonus:.45,heal:.05},
 tiger:{cd:6,owner:"손견",name:"강동맹호",desc:"돌파 가속 · 주변 밀치기",bonus:.28,push:140,drive:105},
 twins:{cd:5,owner:"손상향",name:"비연교차",desc:"배후에서 피해 +95%",bonus:.4,drive:85},
 whips:{cd:7,owner:"황개",name:"고육지계",desc:"잃은 체력만큼 위력 증가",bonus:.38},
 trident:{cd:10,owner:"기령",name:"삼첨연격",desc:"피해 +50% · 병사 제압",bonus:.5,delay:.82},
 gourd:{cd:12,owner:"왕쌍",name:"유성추락",desc:"충격으로 밀고 병사 제압",bonus:.34,push:230,delay:1},
 cleaver:{cd:6,owner:"안량",name:"백마선봉",desc:"체력 절반 이상 적에게 강타",bonus:.38,drive:80},
 glaive:{cd:13,owner:"화웅",name:"사수관 철벽",desc:"주변 밀치기 · 체력 6% 회복",bonus:.2,push:180,heal:.06},
 cross:{cd:10,owner:"장합",name:"가정쇄진",desc:"돌파 가속 · 병사 제압",bonus:.28,drive:125,delay:1.2},
 rings:{cd:7,owner:"곽사",name:"서량 난도",desc:"피해 +48% · 주변 밀치기",bonus:.48,push:110},
 halberd:{cd:11,owner:"고순",name:"함진영",desc:"밀어내며 돌파 · 병사 제압",bonus:.28,push:170,drive:80,delay:.95},
 hammer:{cd:9,owner:"동탁",name:"낙양진압",desc:"강한 밀치기 · 피해 +40%",bonus:.4,push:285}
}
// Every other weapon still has a move of its own kind.
const plain:Record<string,Art>={
 sword:{cd:7,owner:"무명",name:"일도양단",desc:"피해 +40% · 돌파 가속",bonus:.4,drive:90},
 saber:{cd:7,owner:"무명",name:"횡소천군",desc:"피해 +35% · 주변 밀치기",bonus:.35,push:120},
 pole:{cd:8,owner:"무명",name:"관일창",desc:"돌파 가속 · 피해 +40%",bonus:.4,drive:140},
 blunt:{cd:9,owner:"무명",name:"붕산격",desc:"강한 밀치기 · 피해 +35%",bonus:.35,push:220},
 short:{cd:6,owner:"무명",name:"잔영",desc:"배후 돌파 · 피해 +35%",bonus:.35,drive:110}
}
// How much of a move a weapon carries: none on the first two shelves, then weak, middling and full.
const share=[0,0,.55,.8,1]
const depth=new Map(WEAPONS.map(w=>[w.id,legendary.has(w.id)?1:w.grade<0?.55:share[w.grade]]))
export const depthOf=(id:string)=>depth.get(id)??0
export const artOf=(id:string)=>arts[id]??plain[schoolOf.get(id)??"sword"]??plain.sword
// A fully drawn pull always calls the move; quick pulls call it now and then.
export const chance=(rank:number)=>Math.min(40,24+.9*Math.min(10,rank)+.2*Math.max(0,rank-10))
export const artWait=(id:string)=>Math.round(artOf(id).cd*3.6)/10
export function inscription(id:string,rank:number,forge=false){
 const a=artOf(id);if(!depthOf(id))return '<div class="signature none">스킬 없음 · 희귀 등급부터 스킬이 붙습니다</div>'
 return '<div class="signature">'+a.owner+' · '+a.name+' '+chance(rank).toFixed(1)+'%'+(forge?' → '+chance(rank+1).toFixed(1)+'%':'')+'<span class="skillEffect">'+a.desc.replaceAll(' · ', ', ')+'</span>완충하면 반드시 발동 · 재사용 '+artWait(id)+'초'+(mythLine(id)?'<br>'+mythLine(id):'')+(forge?'<br>빠른 돌진은 확률로 발동 · 최대 40%':'')+'</div>'
}
// The drawn burst wounds everyone it covers, not only the one it opened on.
let burstAt:{x:number,y:number,from:Fighter,at:number}|undefined
export function tickBurst(foes:Fighter[],strike:(f:Fighter,a:number,power:number)=>void,iron?:(x:number,y:number,r:number)=>void){
 if(!burstAt||s.time<burstAt.at)return
 const b=burstAt;burstAt=undefined;if(s.time-b.at>.5)return
 iron?.(b.x,b.y,100);const k=depthOf(s.equippedWeapon);for(const f of foes)if(f!==b.from&&f.hp>0&&Math.hypot(f.x-b.x,f.y-b.y)<108+f.r)strike(f,Math.atan2(f.y-b.y,f.x-b.x),.8*k)
}
let dry=0
let hero:Fighter|undefined,checked=-1,empowered=-1,cool=0,life=0,angle=0,x=0,y=0
export function tickArt(dt:number){cool=Math.max(0,cool-dt);life=Math.max(0,life-dt)}
export function signature(h:Hit,f:Fighter,foes:Fighter[]){
 if(h.follow)return
 const p=s.player,id=s.equippedWeapon,a=artOf(id)
 if(!p||s.mode==="battle"||!a||!p.shot||h.by!==0&&h.kind!=="clash"||!depthOf(id))return
 if(hero!==p){hero=p;checked=empowered=-1;cool=life=0}
 if(checked!==p.shot){
   checked=p.shot
   if(cool>0||(p.charge??0)<.95&&Math.random()*100>=chance(s.upgrades[id]||0)&&++dry<5)return
   dry=0;empowered=p.shot;cool=artWait(id);life=.85;skillBurst(p,f);burstAt={x:f.x,y:f.y,from:f,at:s.time+.09};angle=p.dashAngle;x=f.x;y=f.y
   if(a.heal&&p.hp>0)p.hp=Math.min(p.maxHp,p.hp+Math.ceil(p.maxHp*a.heal*depthOf(id)))
   if(a.drive){p.vx+=Math.cos(angle)*a.drive;p.vy+=Math.sin(angle)*a.drive}
   for(const t of foes){
     const dx=t.x-p.x,dy=t.y-p.y,d=Math.hypot(dx,dy)||1
     if(d>108)continue
     if(a.push){const force=a.push*((t.officer||!t.unit) ? .6 : 1);t.vx+=dx/d*force;t.vy+=dy/d*force}
     if(a.delay&&t.unit&&!t.officer){t.aiCd=Math.max(t.aiCd,a.delay);t.vx*=.28;t.vy*=.28;t.power=0}
   }
 }
 if(empowered!==p.shot||life<=0)return
 const key=h.by===0?"damage":"other"
 let scale=a.bonus
 if(id==="ironji"||id==="whips")scale+=.8*(1-Math.max(0,p.hp)/p.maxHp)
 if(id==="twins"&&h.kind==="back")scale=.95
 if(id==="breaker"&&f.unit&&f.unit.shield!=="bare")scale+=1
 if(id==="ganjang"&&!(f.unit&&!f.officer))scale+=.4
 if(id==="myeonghong"&&f.unit&&!f.officer)scale+=.55
 if(id==="hobaek"&&f.unit&&f.unit.shield!=="bare")scale+=.6
 if(id==="cleaver"&&f.hp+h[key]>=f.maxHp*.5)scale+=.42
 const extra=Math.ceil(h[key]*scale*depthOf(id))
 h[key]+=extra;f.hp-=extra
}
export function drawArt(c:CanvasRenderingContext2D){
 const a=artOf(s.equippedWeapon)
 if(hero===s.player&&a&&cool>0&&s.mode!=="battle"){
   c.save();c.textAlign="right";c.font="bold 15px Gaegu";c.lineWidth=3;c.strokeStyle="#faf7eb";c.fillStyle="#194897"
   const label=a.name+" "+Math.ceil(cool)+"초"
   c.strokeText(label,364,77);c.fillText(label,364,77);c.restore()
 }
 if(mythic(s.equippedWeapon)&&mythWait()>.2&&s.mode!=="battle"){
   c.save();c.textAlign="right";c.font="bold 15px Gaegu";c.lineWidth=3;c.strokeStyle="#faf7eb";c.fillStyle="#b02334"
   const label=mythName(s.equippedWeapon)+" "+Math.ceil(mythWait())+"초";c.strokeText(label,364,95);c.fillText(label,364,95);c.restore()
 }
 if(life<=0||hero!==s.player||!a||s.mode==="battle")return
 c.save()
 const u=Math.min(1,(.85-life)/.33)
 c.translate(x,y);c.rotate(angle)
 c.globalAlpha=(1-u)*.91
 const color=a.push?"#b02334":"#194897"
 for(let i=0;i<11;i++){
   c.rotate(.009)
   c.strokeStyle=i===0?"#191923":color;c.lineWidth=i===0?2:.65
   c.beginPath()
   if(a.push||a.delay)c.ellipse(0,0,24+u*89+i*.6,23+u*77+i,0,i*.32,i*.32+4.2)
   else {c.moveTo(-88,33-i);c.bezierCurveTo(45,28-i,92+u*35,-8+i,47,-84)}
   c.stroke()
 }
 c.restore()
 c.save();c.globalAlpha=Math.min(1,life*4);c.translate(190,94-8*u);c.rotate(-.055)
 c.font="900 28px Gaegu";c.textAlign="center";c.lineWidth=5;c.strokeStyle="#faf7eb"
 c.strokeText(a.name,0,0);c.fillStyle=color;c.fillText(a.name,0,0)
 c.fillRect(-28,4,56,1.4);c.restore()
}

export function skillClock(value?:number){if(value!==undefined){cool=value;life=0;hero=s.player??undefined;checked=empowered=-1}return cool}
