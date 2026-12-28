import {layInk} from "./ink"
import {state} from "./state"
import {steed} from "./steeds"
import {ink,blue,red,paper,hatch} from "./ink"
// Weapon, armor and silhouette.
const rows=[
 ["배원소","club","paper","band"],["주창","leaf","guard","fur"],["하후은","qing","huang","crest"],
 ["공도","saber","merc","band"],["유벽","breaker","paper","fur"],["한호","cross","guard","crest"],
 ["조성","leaf","shadow","crest"],["송헌","silver","plate","tail"],["조홍","tiger","sun","fur"],
 ["위속","leaf","huang","tail"],["고순","halberd","guard","crest"],["우금","jade","cao","cap"],
 ["기령","trident","lord","crest"],["화웅","glaive","fei","fur"],["장합","cross","yun","tail"],
 ["안량","cleaver","cao","crest"],["문추","leaf","lord","tail"],["서황","breaker","huang","band"],
 ["태사자","leaf","sun","tail"],["손책","leaf","sun","crest"],["장료","glaive","guard","cap"],
 ["황충","saber","huang","silver"],["마초","silver","ma","silver"],["하후돈","leaf","cao","tail"],
 ["전위","ironji","fei","band"],["장비","serpent","fei","fur"],["허저","cleaver","merc","bun"],
 ["관우","moon","guan","cap"],["여포","skyji","lu","crown"],["조조","yitian","cao","king"]
,["장보","club","paper","yellow"],
["장량","saber","paper","yellow"],
["관해","glaive","guard","yellow"],
["이숙","jade","paper","band"],
["동탁","tiger","lord","king"],
["왕윤","jade","liu","cap"],
["이각","halberd","guard","tail"],
["도겸","jade","liu","cap"],
["곽사","rings","huang","band"],
["차주","saber","guard","tail"],
["유대","cross","paper","crest"],
["공수","leaf","guard","cap"],
["원상","jade","yun","crest"],
["조비","jade","cao","king"],
["채모","glaive","sun","band"],
["서서","jade","liu","band"],
["조인","cross","cao","crest"],
["손권","tiger","sun","king"],
["노숙","jade","liu","cap"],
["주유","jade","sun","tail"],
["장간","saber","paper","cap"],
["황개","whips","huang","silver"],
["방통","jade","shadow","band"],
["조범","saber","guard","cap"],
["장송","jade","liu","cap"],
["손상향","twins","sun","tail"],
["위연","glaive","lord","crest"],
["엄안","rings","huang","silver"],
["장임","leaf","guard","tail"],
["감녕","twins","sun","band"],
["유비","pairjian","liu","king"],
["방덕","cleaver","ma","crest"],
["여몽","saber","liu","band"],
["육손","jade","sun","cap"],
["서성","tiger","huang","crest"],
["맹획","pairjian","merc","fur"],
["올돌골","club","fei","fur"],
["제갈량","fan","liu","sage"],
["한덕","breaker","guard","fur"],
["강유","silver","yun","tail"],
["맹달","cross","guard","band"],
["사마의","jade","cloak","sage"],
["조진","halberd","cao","crest"],
["왕쌍","gourd","lord","fur"],
["정봉","saber","sun","band"],
["사마소","jade","cao","cap"],
["문앙","leaf","ma","crest"],
["등애","cross","huang","silver"],
["우전","saber","guard","tail"],
["조모","jade","liu","king"],
["종회","jade","cao","tail"],
["두예","tiger","guard","cap"],["장수","halberd","guard","tail"]
] as const
// Each line is an art direction, not a claim that every accessory occurs in the novel.
// Mount: 0 foot, 1 Red Hare, 2 white, 3 black, 4 blue tack, 5 curled red, 6 elephant, 7 bay.
const designs:Record<string,string>={
 배원소:"0 매듭 산채의_끈",주창:"3 갈기 검은_낯",하후은:"4 검집 청강검",공도:"0 매듭 갈래띠",유벽:"0 갈기 산적술",한호:"4 깃 푸른_깃",
 조성:"0 깃 꺾인깃",송헌:"3 깃 흰깃",조홍:"7 갈기 옆갈기",위속:"4 매듭 매듭끈",고순:"0 방패 함진영",우금:"3 방패 철벽",
 기령:"7 깃 삼첨도",화웅:"3 갈기 호피깃",장합:"4 깃 긴관모",안량:"7 깃 대도",문추:"3 뿔 해치뿔",서황:"7 매듭 흰_두건",
 태사자:"7 단극 등에_멘_단극",손책:"4 깃 소패왕",장료:"3 깃 긴수염",황충:"7 활 백발노장",마초:"2 매듭 백포_은갑",하후돈:"3 매듭 왼눈_안대",
 전위:"0 쌍극 쌍철극",장비:"3 갈기 호랑이_수염",허저:"7 갈기 호치",관우:"1 매듭 미염공",여포:"1 깃 봉익관",조조:"3 인끈 의천검",
 장보:"0 부적 지공장군",장량:"0 깃 인공장군",관해:"7 매듭 황건선봉",이숙:"0 인끈 사자의끈",동탁:"0 인끈 겹턱수염",왕윤:"0 홀 대신의홀",
 이각:"4 깃 서량기병",도겸:"0 인끈 서주의인수",곽사:"3 매듭 칼끈",차주:"7 깃 성문수장",유대:"4 깃 선봉기",공수:"0 방패 관문방패",
 원상:"2 깃 귀공자",조비:"0 홀 검은면류",채모:"0 매듭 물결옷깃",서서:"0 두루마리 서신",조인:"3 방패 수성대장",손권:"0 인끈 자줏빛_수염",
 노숙:"0 홀 사신의홀",주유:"0 깃 비단전포",장간:"0 두루마리 밀서",황개:"0 갈기 노장의철편",방통:"0 두루마리 짧은_수염",조범:"4 인끈 계양태수",
 장송:"0 두루마리 서천지도",손상향:"0 매듭 붉은_허리띠",위연:"3 뿔 붉은낯",엄안:"7 갈기 백발맹장",장임:"4 깃 서천창",감녕:"0 방울 금범령",
 유비:"0 인끈 긴_귓불과_쌍고검",방덕:"2 매듭 백마와_강철도",여몽:"0 두루마리 흰옷",육손:"0 두루마리 젊은도독",서성:"0 방패 강동방패",맹획:"5 구슬 보검_한_쌍",
 올돌골:"6 구슬 일월모",제갈량:"0 매듭 윤건학창의",한덕:"7 갈기 개산대부",강유:"4 깃 천수의창",맹달:"3 매듭 기습대",사마의:"0 두루마리 검은학창의",
 조진:"7 깃 위군대기",왕쌍:"3 갈기 유성추",정봉:"0 매듭 눈밭의단도",사마소:"0 인끈 권신",문앙:"7 강편 허리_강편",등애:"0 밧줄 음평의절벽",
 우전:"0 방패 성벽수비",조모:"0 홀 천자의검",종회:"0 두루마리 군령서",두예:"0 두루마리 강의지도",장수:"3 매듭 완성의_기병"
}
export const officers=rows.map(([name,weapon,armor,hat],i)=>({
 name,weapon,armor,hat,color:"하후돈 마초 서황 제갈량 방덕 조조 조인 사마의".split(" ").includes(name)?blue:"여포 장비 맹획 주유 손상향 감녕".split(" ").includes(name)?red:i%2?blue:red,
 mount:Number(designs[name].split(" ")[0]),prop:designs[name].split(" ")[1],mark:designs[name].split(" ")[2].replaceAll("_"," "),bare:false,

 build:name==="올돌골"?1.32:name==="장송"?.84:["맹획","동탁","장비","허저","전위","화웅","문추"].includes(name)?1.19:1
}))
export type Officer=typeof officers[number]|typeof escortOfficer
export const escortOfficer={name:"조운",weapon:"silver",armor:"yun",hat:"silver",color:blue,mount:7 as number,prop:"깃",mark:"백마와 용담창",bare:false,build:1} as const
export function findOfficer(name:string){
 const found=officers.find(o=>o.name===name)
 if(!found)throw Error("Missing general "+name)
 return found
}
type Pen=CanvasRenderingContext2D
export function insignia(c:Pen,o:Officer,wind:number){
 const {name,hat,color}=o
 c.save()
 c.translate(1,-14)
 if(state.rough){c.rotate(.09*wind-.09);c.scale(1.32,1.22)}
 function fill(d:string,tone:string,outline=ink,width=.85){
   const p=new Path2D(d)
   c.fillStyle=tone;layInk(c,p);c.strokeStyle=outline;c.lineWidth=width;c.stroke(p)
   return p
 }
 function stroke(d:string,tone=paper,width=.5){c.strokeStyle=tone;c.lineWidth=width;c.stroke(new Path2D(d))}
 if(name==="손권"||name==="사마의"||name==="유비"||name==="장송"){
   const w=name==="손권"?1.35:name==="유비"?1.09:.92
   c.scale(w,1)
 }
 const face=fill("M-8 -1Q-8 -9 0 -9Q8 -9 8 -1L7 4L3 8H-2L-7 4Z",["관우","위연"].includes(name)?red:["주창","방통"].includes(name)?"#504d57":paper,ink,1.25)
 if(name==="관우")hatch(c,face,1.9,-.7,ink,14)
 if(name==="하후돈"){
   // Face is blank. Hold the patch on the viewer's right as the body turns.
   const helmet=fill("M-13 7L-10 -6Q-8 -14 0 -13L4 -17L5 -12Q9 -10 10 -5L12 -3L-7 -4L-7 5Z",blue)
   hatch(c,helmet,1.1,-.75,ink,22)
   fill("M0 -12Q-9 -21 -28 -13L-21 -12L-26 -8Q-15 -14 -6 -11L-18 -6Q-8 -7 0 -12",ink)
   stroke("M-9 -6L9 -5M-6 -10L-3 -6L2 -12M-10 -4L-11 3M-20 -14Q-10 -17 -3 -12",paper,.75)
   fill("M-9 -3Q-19 -1 -24 6L-19 4L-21 8Q-14 1 -9 1Z",red)
   c.save()
   if(c.getTransform().a<0)c.scale(-1,1)
   stroke("M-8 -3L4 0L8 -2",ink,1.8)
   fill("M0 -2L7 -3L7 2L4 4L1 3Z",ink,ink,1.2)
   stroke("M1 -1L6 -2L6 1",paper,.55)
   c.restore()
   fill("M-7 3L-3 6L4 6L7 4L6 9L1 13L1 10L-4 13L-5 9L-9 10Z",ink)
   stroke("M-5 6L-4 9M-1 8L-2 11M4 7L2 10")
 }else if(name==="맹획"||name==="올돌골"){
   fill("M-11 -3L-14 -16L-6 -10L0 -19L6 -10L13 -16L10 -3Z",name==="맹획"?red:ink)
   stroke("M-10 -6Q0 -3 10 -6",paper,1)
   if(name==="올돌골"){
     fill("M-7 -10a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0",red)
     fill("M7 -13Q-1 -10 7 -6Q3 -10 7 -13",paper)
     for(const k of [-1,1]){c.save();c.scale(k,1);fill("M9 -7L16 -2L13 -2L18 7L11 4L12 10L8 6Z",ink);c.restore()}
   }else fill("M0 -14L4 -8L0 -5L-4 -8Z",paper)
 }else if(hat==="yellow"){
   const p=fill("M-10 -3L-7 -11L2 -13L9 -6L8 -3L-8 -3L-18 2L-15 -3L-23 -2L-13 -7Z",paper)
   hatch(c,p,1.05,-.55,red,25)
   stroke("M-8 -7Q0 -5 7 -6",ink)
 }else if(hat==="sage"){
   fill("M-8 -4L-7 -14L-3 -12L0 -16L7 -13L8 -4Z",name==="제갈량"?paper:ink)
   stroke("M-6 -6H6M-2 -12V-7M2 -12V-7",blue,1)
 }else if(hat==="cap"||hat==="king"){
   const p=fill(hat==="king"?"M-8 -4L-6 -13L-10 -15H6L8 -5Z":"M-9 -3L-8 -11Q-3 -15 5 -11L8 -5L-6 -3L-12 6L-11 -1Z",blue)
   hatch(c,p,1,-.92,ink,24)
   stroke("M-7 -6L5 -8M-2 -11L2 -9L0 -7")
   if(hat==="king")stroke("M-15 -6L14 -8",ink,1.9)
 }else if(hat==="crown"){
   fill("M-9 -4L-8 -10L-3 -7L0 -14L4 -7L9 -11L8 -4L0 -2Z",red)
   for(const s of [-1,1]){
     c.save();c.scale(s,1);c.rotate(.06*wind)
     fill("M3 -8C8 -33 26 -31 22 -6C20 -26 12 -26 4 -7Z",ink)
     stroke("M4 -10Q15 -36 22 -12",red,1.6)
     stroke("M9 -20l3 2M13 -23l2 3M18 -23l-1 3M21 -19l-2 2")
     c.restore()
   }
 }else if(["fur","band","bun"].includes(hat)){
   if(hat==="bun"||name==="장비")fill("M-4 -7Q-9 -16 0 -15Q7 -15 4 -7Z",ink)
   if(hat==="fur")fill("M-8 3L-13 6L-10 0L-15 -1L-10 -6L-12 -10L-5 -9L-2 -13L4 -9L8 -11L9 -4L-6 -4Z",ink)
   if(name!=="허저")fill("M8 -5Q-3 -2 -9 -5Q-14 -9 -23 -1L-17 -2L-20 1L-10 -3L7 -3Z",name==="서황"?paper:color)
   if(name==="전위")stroke("M-9 -5L-10 5L-6 9",ink,2)
 }else{
   const white=hat==="silver"
   const helm=fill("M-11 4L-10 -5Q-9 -11 -1 -12L1 -15L3 -12Q9 -10 9 -5L11 -4L-6 -3L-6 5Z",white?paper:color)
   hatch(c,helm,1.25,-.8,ink,19)
   stroke("M-9 -6L8 -6M-3 -10L0 -5L3 -10",white?ink:paper,.78)
   const plume=hat==="tail"||white?"M0 -11Q-12 -25 -23 -4L-17 -8L-19 -2Q-14 -13 0 -11Z":"M-2 -11Q-11 -14 -6 -21L-3 -17L2 -22L1 -11Z"
   fill(plume,white?paper:color===red?blue:red)
   if(name==="마초")fill("M-8 -9L-10 -16L-3 -11L4 -12L9 -16L8 -8L0 -4Z",paper)

 }
 if(name==="손상향"||name==="주유"){
   fill("M-6 -7Q-15 -2 -15 -11Q-15 -19 -9 -14L-6 -9Q-1 -19 2 -17L-2 -8Z",red)
   stroke("M-10 -8Q-17 -5 -21 -10Q-26 -16 -30 -10M-11 -6Q-25 -4 -24 3",red,1.6)
 }
 if(name==="강유")fill("M-3 -10L-5 -22L0 -17L4 -24L4 -11L0 -6Z",paper)
 if(name==="위연"||name==="주창")fill("M-7 2L-2 7L6 4L7 11L2 15L3 11L-5 17L-4 12L-8 14Z",ink)
 if(name==="장료"||name==="조조"||name==="유비"){
    stroke("M-5 5Q-5 15 -8 18M3 6Q5 11 2 17",ink,1.5)
    if(name==="유비")for(const side of [-1,1]){
      c.save();c.scale(side,1)
      fill("M7 -2Q14 -9 12 3L10 11Q8 15 7 9L6 6Z",paper,ink,1.1)
      stroke("M8 0Q12 -5 10 3L8 8",blue,.8);c.restore()
    }
 }
 if(name==="손권")stroke("M-6 5L-3 9M5 6L1 12",red,1.1)
 if(name==="문추"||name==="위연")fill("M-4 -10Q7 -12 11 -23Q12 -12 4 -7Z",paper)
 if(name==="장비"){
   for(const side of [-1,1]){c.save();c.scale(side,1)
     fill("M0 7L7 3L14 -1L12 4L17 3L12 9L15 11L8 12L9 16L3 13L0 18Z",ink)
     stroke("M4 9L12 5M3 11L7 13M1 10L1 14M9 10L11 9",paper,.6)
     c.restore()}
 }else if(name==="관우"||name==="황충"){
   c.save();c.translate(0,5);c.rotate(.1*wind)
   fill("M-6 -2Q1 3 7 -2Q10 12 3 21L4 15Q1 23 -6 25L-2 18L-10 22Q-3 15 -6 -2Z",name==="관우"?ink:paper)
   stroke("M-3 2Q1 13 -4 18M1 3Q4 12 0 19M5 2Q7 8 5 13",name==="관우"?paper:ink,.48)
   c.restore()
 }else if(["엄안","황개","도겸","한덕","손권","방통","동탁","맹획","사마의"].includes(name)){
   const tone=["엄안","도겸","황개"].includes(name)?paper:name==="손권"?blue:ink
   c.save();c.scale(1,name==="방통"?.58:name==="사마의"?1.45:1)
   const p=fill("M-8 2L-4 6L4 6L8 3L7 10L4 9L1 15L-4 12L-8 13Z",tone)
   hatch(c,p,1.2,1.2,tone===paper?ink:paper,18);c.restore()
 }else if(hat==="fur"||name==="전위"){
   fill("M-8 1L-4 6L3 7L8 3L10 11L7 9L6 14L2 11L-2 16L-4 12L-9 14L-8 9L-12 10Z",ink)
   stroke("M-7 6L-4 10M0 9L-1 12M5 7L6 10")
 }else if(["장료","조조","안량","우금","제갈량","사마의","유비"].includes(name)){
   fill("M-5 5Q1 8 7 4L6 13L3 12L0 15Z",ink)
 }
 if(name==="제갈량")stroke("M-7 -5Q-8 -23 -2 -16Q4 -20 7 -13L7 -5M-4 -15V-8M0 -16V-7M4 -15V-7",blue,1.2)
 if(name==="방덕"||name==="마초")stroke("M-7 -8L-15 -18L-7 -13L-11 -20L-3 -13M7 -8L15 -18L7 -13L11 -20L3 -13",ink,.94)
 if(name==="조비"||name==="조조"||name==="조모"){
   const col=name==="조모"?red:ink
   fill("M-13 -14L-9 -18L13 -17L10 -13Z",col)
   for(let j=-10;j<=10;j+=4)stroke("M"+j+" -14v"+(name==="조비"?11:name==="조모"?7:5),col,.85)
 }
 if(name==="사마의")fill("M-9 -4L-8 -18L-2 -15L5 -20L8 -4L-3 -7Z",ink)
 if(name==="서황")fill("M-10 -2Q-9 -17 0 -13L10 -5L-9 -3L-22 7L-19 2Z",paper)
 if(name==="황충")stroke("M-7 -4Q-18 -13 -11 -22Q-5 -29 5 -20M-9 -7Q-15 -22 -4 -22",ink,.75)
 if(name==="장합")fill("M-4 -10L-3 -23L4 -25L6 -12Z",blue)
 if(name==="장보")fill("M-5 -12L1 -13L2 -4L-4 -3Z",paper,red)
 if(name==="한호"||name==="송헌"||name==="조성")fill("M-3 -10L-17 -17L-22 -13L-17 -21L2 -14Z",name==="송헌"?paper:name==="조성"?red:blue)
 if(state.rough){
   if(name==="장비")for(let i=0;i<22;i++){
     const a=i*.32
     c.beginPath();c.ellipse(11*Math.cos(a),10*Math.sin(a),5,2.2,a+.6,0,7);c.strokeStyle=ink;c.lineWidth=.85;c.stroke()
   }
   if(name==="관우")stroke("M3 4Q-6 35 11 32Q24 30 18 35Q10 38 2 32",ink,2.4)
   if(name==="유비")stroke("M-11 1Q-11 22 -7 9M11 1Q11 22 7 9",ink,1.6)
 }
 if(name==="하후은")stroke("M-10 14L-15 -5M-18 -1L-11 -3",blue,1.8)
 c.restore()
}
export const warhorse=steed
// Whose horse is whose: Red Hare for Lu Bu and Guan Yu, the white one with golden hooves for Ma Chao, the black for the fierce, the grey for the rest.
export const generalHorse=(mount:number)=>({1:1,2:4,3:3,4:2,5:1,7:0} as Record<number,number>)[mount]??mount

export function regalia(c:Pen,o:Officer,wind:number,stride:number){
 const {name,prop,mount}=o
 const shape=(d:string,tone:string,border=ink,width=.8)=>{
   const p=new Path2D(d)
   c.fillStyle=tone;layInk(c,p);c.strokeStyle=border;c.lineWidth=width;c.stroke(p)
   return p
 }
 const line=(d:string,tone=ink,w=.8)=>{c.strokeStyle=tone;c.lineWidth=w;c.stroke(new Path2D(d))}
 if(mount){
   c.save()
   c.scale(1/o.build,1)
   c.translate(-2,3)
   if(mount===6){
     for(const k of [-1,1])for(const j of [-1,1]){
       c.save();c.translate(k*12+j*3,15);c.rotate(j*k*stride*.28)
       shape("M-4 -1L-3 18L4 18L3 -3Z",j===1?paper:ink);line("M-3 15H4")
       c.restore()
     }
     const skin=shape("M-21 13Q-23 -2 -4 1L12 2Q25 -6 30 6Q30 26 37 18Q35 35 25 20L21 11Q0 31 -21 13Z",paper)
     hatch(c,skin,1.1,-.8,ink,42)
     shape("M23 9Q30 16 37 6Q35 17 23 13Z",paper)
     shape("M12 1Q-2 -1 7 15Q20 22 15 6Z",blue)
     line("M-20 6Q-26 12 -24 22M19 0L25 8L28 2",red,1.8)
   }else{
     warhorse(c,wind*(.13+stride*.87),generalHorse(mount))
     if(state.rough){
     const tint=mount===1||mount===5?red:blue
     shape("M-11 7L7 5L5 19L-5 22L-13 18Z",tint)
     line("M-11 9L-10 17L-5 19L3 17L5 7M-8 12L-4 16L0 11",paper,.78)
     line("M15 2L24 6L25 10M20 -6Q12 -8 8 -4",tint,1.5)
     if(mount===5)for(let i=0;i<6;i++)shape("M"+(10+i*1.7)+" "+(1-i)+"a2 2 0 1 1 .2 .2",red)
     if(mount===3)shape("M18 -4Q14 -7 6 0L10 -1L4 6L15 3Z",ink)
     if(mount===2)line("M18 -3L22 5L26 7M15 1L11 7",blue,1)
     if(mount===1)shape("M18 -5Q15 -16 8 -13L11 -11L5 -10Q12 -11 18 -5",red)
     }
   }
   c.restore()
 }
 c.save()
 c.rotate(.09*wind+stride*.18)
 const tone=["마초","제갈량","여몽","엄안","황충","방통"].includes(name)?paper:["여포","맹획","주유","감녕","손상향"].includes(name)?red:["하후돈","장비","전위","사마의","동탁"].includes(name)?ink:o.color
 if(!o.bare&&!state.master){
   const court=["홀","인끈"].includes(prop)
   const silk=["주유","손상향","손책","강유","마초","하후돈","방덕"].includes(name)
   const split=["매듭","방울"].includes(prop)
   const high=["조인","장료","안량","서황","장합","화웅","고순","위연"].includes(name)
   const robe=shape(court?"M-3 -9Q-16 -9 -16 4L-10 3L-18 17L-7 15L-1 21L4 12L3 -3Z":
     silk?"M-2 -7C-17 -17 -25 0 -35 -9Q-33 0 -22 0L-32 3Q-20 11 -13 4L-16 9L-2 3Z":
     high?"M-4 -8L-13 -14L-16 -6L-27 -4L-22 -1L-30 3L-17 7L-4 4Z":
     split?"M-5 -8Q-19 -2 -32 -11Q-25 0 -13 -2L-28 5Q-19 7 -2 -4Z":
     prop==="갈기"||prop==="쌍극"?"M-2 -7L-20 -8L-16 -4L-24 -1L-17 1L-26 8L-15 6L-18 12L-3 6Z":
     prop==="두루마리"||name==="제갈량"?"M-3 -9Q-12 -6 -17 5L-12 2L-20 18L-6 14L9 19L4 -4Z":
     "M0 -7Q-14 -12 -32 3L-23 1L-34 9L-21 6L-24 11Q-16 9 -3 6Z",tone)
   hatch(c,robe,1.45,-.73,tone===ink?blue:ink,36)
   line("M-6 -6Q-16 -4 -21 0M-7 -3L-16 5",tone===paper?blue:paper,.68)
   if(name==="여포"||name==="맹획")for(let i=0;i<3;i++)line("M"+(-12-i*5)+" "+(-4+i*3)+"l2 -2l2 2l-2 2Z",paper)
 }
 c.restore()
 if(state.master&&!["활","두루마리","방패","밧줄","홀","강편","단극","검집","깃","부적"].includes(prop))return
 c.save();c.translate(-10,-2)
 if(prop==="활"){
   line("M-13 -21Q3 -9 -2 1Q-2 11 6 18",ink,2)
   line("M-13 -21L6 18",ink,.55)
   for(let i=0;i<3;i++)line("M-7 6l"+(-7-i*2)+" -22l-2 -2",red,1)
 }else if(prop==="두루마리"||prop==="홀"||prop==="검집"||prop==="단극"||prop==="강편"){
   c.rotate(-.55)
   if(prop==="두루마리"){
     shape("M-6 -14H1V9H-6Z",paper)
     line("M-7 -13H2M-7 8H2M-6 -10V5",ink,1.6)
     line("M-6 -4H2L-7 -1L-9 3",red,1.5)
   }else{
     shape("M-4 -16H-1V12H-4Z",prop==="홀"?paper:ink)
     if(prop==="단극")shape("M-3 -12Q-12 -10 -8 -19L-5 -16L-3 -23L0 -15Z",paper)
     if(prop==="검집")line("M-9 -10H4M-3 -10V-21",blue,2.1)
     if(prop==="강편")for(let i=0;i<7;i++)line("M-4 "+(i*3-12)+"h3",paper)
   }
 }else if(prop==="깃"&&name!=="여포"){
    line("M2 6L-6 -24",ink,1.2)
    shape("M-6 -24Q-15 -27 -21 -18L-18 -18L-20 -14L-4 -16Z",o.color)
    line("M-8 -22L-14 -18L-11 -18",paper)
 }else if(prop==="방패"){
    const p=shape("M-13 -6L-5 -10L2 -7L3 8L-4 14L-11 10Z",blue)
    hatch(c,p,1,.6,ink,18)
    line("M-11 -5L-4 -8L0 -6L1 7L-4 11L-10 9ZM-9 -1L-2 6M-2 -2L-8 6",paper,1)
 }else if(prop==="밧줄"){
   for(let j=0;j<4;j++)line("M-6 "+(j-9)+"c-10 0 -10 21 0 21s10 -21 0 -21",j%2?paper:ink,1.3)
 }else if(["방울","구슬","인끈","부적"].includes(prop)){
    line("M4 -6Q-10 6 -13 3L-17 9",red,1.5)
    if(prop==="인끈"||prop==="부적"){
      shape("M-17 5h7v"+(prop==="부적"?13:7)+"h-7Z",paper)
      line("M-15 7h4l-3 3h3",red,1.2)
    }else for(let i=0;i<4;i++)shape("M"+(-3-i*4)+" "+(i*2)+"a2 2 0 1 1 .1 0",paper)
 }
 c.restore()
}
