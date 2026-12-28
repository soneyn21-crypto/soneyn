import {wake} from "./wake"
import {state as s} from "./state"
import {ink,blue,paper,red} from "./ink"
import {ARMORS,SKINS,WEAPONS} from "./registry"
import {legendTrail,sealFrame,comicEmblem} from "./legendTrail"
import {crowns} from "./growth"

export const collections=[
 ["guise7",4,"lu","skyji","여포","비장","쌍봉의 꿩깃"],
 ["guise6",5,"guan","moon","관우","미염공","청룡의 반월"],
 ["guise5",6,"fei","serpent","장비","연인","흑호의 발톱"],
 ["whiteDragon",7,"yun","silver","조운","상산","백룡의 비늘"],
 ["guise2",8,"ma","leaf","마초","금마초","서량의 설풍"],
 ["guise1",13,"huang","saber","황충","노익장","백발의 만궁"],
 ["guise0",9,"guard","halberd","하후돈","독안","독안의 섬광"],
 ["dian",14,"gate","ironji","전위","악래","완성의 쌍극"],
 ["xu",15,"merc","maul","허저","호치","동관의 지축"],
 ["guise4",10,"cloak","fan","제갈량","와룡","팔진의 바람"],
 ["guise3",12,"tidecoat","jade","주유","공근","적벽의 불길"],
 ["caoHero",11,"cao","yitian","조조","위왕","동작대의 까마귀"],
 ["liuHero",16,"liu","pairjian","유비","황숙","도원의 맹세"],
 ["ce",17,"sun","tiger","손책","소패왕","강동의 격랑"],
 ["liao",18,"scales","crescent","장료","문원","합비의 팔백기"],
 ["xiang",19,"falcon","twins","손상향","궁요희","비연의 붉은 매듭"]
] as const
type SetInfo=typeof collections[number]
export function checklist([skin,helm,armor,sword]:SetInfo){
 const name=(list:readonly {id:string,name:string}[],id:string)=>list.find(a=>a.id===id)!.name
 return [
   [name(SKINS,skin),s.ownedSkins.has(skin)],
   [crowns[helm-4],s.ownedParts.has("helm-"+helm)],
   [name(ARMORS,armor),s.ownedArmor.has(armor)],
   [name(WEAPONS,sword),s.ownedWeapons.has(sword)]
 ] as const
}
export function activeSet(){
 if(!s.showSkin||s.mode==="battle")return
 const entry=collections.find(x=>x[0]===s.equippedSkin)
 if(entry&&s.ownedParts.has("helm-"+entry[1])&&s.ownedArmor.has(entry[2])&&s.ownedWeapons.has(entry[3])&&s.ownedSkins.has(entry[0]))return entry
}
export function collectionList(refresh:()=>void){
 const panel=document.createElement("details");panel.className="collection"
 const title=document.createElement("summary")
 title.textContent="명장 외형 수집 · "+collections.filter(a=>checklist(a).every(x=>x[1])).length+"/"+collections.length
 panel.append(title)
 const info=document.createElement("small")
 info.textContent="4종 보유 시 스킨 전용 첫 돌진과 장수 격파 낙인 해금 · 능력치 변화 없음"
 panel.append(info)
 for(const set of collections){
   const checks=checklist(set)
   const row=document.createElement("p")
   const label=document.createElement("b")
   label.textContent=set[4]+" · "+set[6]+"　"+(checks.every(x=>x[1])?"해금 완료":checks.filter(x=>x[1]).length+"/4")
   row.append(label)
   for(const [name,owned] of checks){
     const part=document.createElement("span");part.textContent=(owned?"✓ ":"○ ")+name
     part.style.color=owned?blue:ink;row.append(part)
   }
   if(checks.every(x=>x[1])){
     const on=s.showSkin&&s.equippedSkin===set[0]&&s.equippedArmor===set[2]&&s.equippedWeapon===set[3]&&s.kit.helm===String(set[1])
     const wear=document.createElement("button");wear.type="button";wear.className="wearSet";wear.textContent=on?"입는 중":"세트 착용";wear.disabled=on
     wear.onclick=()=>{if(wear.isConnected){Object.assign(s,{equippedSkin:set[0],showSkin:true,equippedArmor:set[2],equippedWeapon:set[3],kit:{...s.kit,helm:String(set[1])}});refresh()}}
     row.append(wear)
   }
   panel.append(row)
 }
 return panel
}
let mark=-10,hero=s.player
export function stamp(){mark=s.time;hero=s.player}
export function emblem(c:CanvasRenderingContext2D){
 const p=s.player,set=activeSet()
 if(!p||!set)return
 paintSetEffect(c,set,p,hero===p?s.time-mark:-1)
}
export function paintSetEffect(c:CanvasRenderingContext2D,set:SetInfo,p:{shot:number,dashTime:number,x:number,y:number,dashAngle:number},age:number){
 if(p.shot===1&&p.dashTime>0){
   const t=1-p.dashTime/.42,k=.4+Math.sin(Math.PI*t)*.68
   c.save();c.translate(p.x,p.y);c.rotate(p.dashAngle)
   c.scale(k,k)
   wake(c,.46*Math.min(1,p.dashTime*6),c=>{
   c.lineCap="round"
   const line=(d:string,color:string,w:number)=>{
     c.strokeStyle=color;c.lineWidth=w;c.stroke(new Path2D(d))
   }
   if(s.rough)comicEmblem(c,set[4],t)
   else if(set[1]>7)legendTrail(c,set[4],t)
   else for(const side of [-1,1]){
     c.save();c.scale(1,side)
     if(set[1]===4){
       c.rotate(.22*(1-t))
       const arc="M5 7C-35 89 -79 6 -137 53"
       line(arc,ink,3);line(arc,red,1.9)
       for(let i=0;i<17;i++){
         const a=(i+1)/19,b=1-a
         c.save();c.translate(5*b**3-105*a*b*b-237*a*a*b-137*a**3,7*b**3+267*a*b*b+18*a*a*b+53*a**3)
         c.rotate((i-8)*.03)
         line("M0 0Q-3 9 -17 11M0 0Q-8 -9 -15 -7",i%3?red:ink,1.2);c.restore()
       }
     }else if(set[1]===5){
       c.rotate(t*.8)
       line("M-93 5Q-14 94 50 0",blue,6)
       line("M-93 5Q-14 94 50 0",paper,2)
       line("M-106 -5Q-7 112 57 -4M-83 23Q-29 84 33 32",ink,1)
     }else if(set[1]===6){
       for(let i=0;i<3;i++){
         c.translate(-5,8)
         line("M-81 -6Q-28 37 30 -2",ink,4-i)
         line("M-74 -2Q-28 35 30 -3",red,.9)
       }
     }else{
       for(let i=0;i<12;i++){
         c.translate(-8,0);c.save();c.translate(0,28+10*Math.sin(i*.54+t*5));c.rotate(-.25)
         line("M0 -7Q-8 2 -17 4Q-1 13 3 1",blue,2)
         line("M-12 4L0 1",ink,.75);c.restore()
       }
     }
     c.restore()
   }
   })
   c.restore()
 }
 if(age>=0&&age<.94){
   c.save();c.translate(283,149);c.rotate(-.22)
   c.globalAlpha*=Math.min(1,(.94-age)*3)
   const k=1+.6*Math.max(0,1-age/.13)**2;c.scale(k,k)
   c.fillStyle=paper;c.fillRect(-39,-22,78,44);c.strokeStyle=red;c.lineWidth=3;c.strokeRect(-39,-22,78,44)
   c.lineWidth=.9;c.strokeRect(-35,-18,70,36);sealFrame(c,set[4]);c.font="bold 27px Gaegu";c.fillStyle=red;c.textAlign="center";c.fillText(set[5],0,9,64);c.restore()
 }
}
