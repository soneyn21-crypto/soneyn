import {goalAt} from "./goals"
import {afloat,skiff} from "./naval"
import {surge} from "./inkPressure"
export const sketchProps:{x:number,y:number,wood:boolean}[]=[]
import {plate,fieldReady} from "./fieldArt"
import {front,onFoot,encounterMode,arrowPages} from "./fronts"
import {camp,drawCamp,drawGuard,stepGuard} from "./wancheng"
import {state as s} from "./state"
import {battles} from "./story"
import {task,missions} from "./missions"
import {plan,planAt} from "./plans"
import {person} from "./art"
import {findOfficer,escortOfficer} from "./officers"
import {AudioFX} from "./audio"
import {ink,paper,red,blue,hatch,sweep,penStroke} from "./ink"
import type {Fighter} from "./types"
type Pen=CanvasRenderingContext2D

const actions={
 廷:["殿","令","금군 교대","교대 틈에 경비가 흩어졌다!"],
 園:["庭","隱","발 걷기","숨은 칼잡이가 드러났다!"],
 烽:["烽","火","봉화 점화","지원군 도착!"],
 令:["書","密","밀서 확보","적의 지시를 읽었다!"],
 旗:["陣","旗","군기 탈환","적의 대열이 흔들린다!"],
 騎:["野","馬","진격 신호","추격대를 따돌려라!"],
 河:["川","渡","여울 건너기","물살에 적의 발이 묶였다!"],
 祭:["祠","香","향 올리기","마음을 다잡았다!"],
 桃:["桃園","義勇","의병 합류","세 형제의 의병이 앞을 열었다!"],
 城:["城門","閂","빗장 깨기","성문이 열렸다!"],
 營:["軍營","鼓","북 치기","북소리에 발이 빨라진다!"],
 火:["火營","火","불 옮기기","불길에 적진이 갈라졌다!"],
 山:["山路","石","낙석 유도","바윗돌이 길을 막았다!"],
 林:["竹林","伏","매복 신호","숲에서 복병이 덮쳤다!"],
 橋:["渡口","橋","퇴로 열기","후군이 다리를 끊었다!"],
 水:["江上","帆","돛 올리기","돛에 바람이 찼다!"],
 雪:["雪嶺","雪","눈사태","눈더미가 추격을 막았다!"],
 糧:["糧道","糧","군량 확보","군량을 나눴다!"]
} as const
type Place=keyof typeof actions
const letters:Record<number,[string,string]>={
 142:["호위 교대","교대 틈에 호위대가 흩어졌다!"],
 356:["호위 교대","호위병이 자리를 비웠다!"],
 357:["호위 교대","호위병이 자리를 비웠다!"],
 359:["호위 교대","호위병이 자리를 비웠다!"],
 329:["호위 교대","호위병이 자리를 비웠다!"],
 313:["추천서 확보","노숙이 방통을 추천했다!"],
 314:["관아 교대","교대 틈에 경비가 흩어졌다!"],
 19:["추격 따돌리기","마을을 벗어날 틈이 났다!"],
 104:["수문 교대","교대 틈에 호위대가 흩어졌다!"],
 117:["격문 확보","진림의 격문을 읽었다!"],
 123:["밀서 확보","동승의 이름을 확인했다!"],
 109:["밀서 확보","천자의 혈서를 펼쳤다!"],
 43:["밀서 전달","여포에게 초선의 밀서를 전했다!"],
 598:["서찰 확인","수춘에서 온 서찰을 펼쳤다!"],
 638:["밀서 확보","강유의 밀서를 품에 감췄다!"]
}
const allies:Record<number,string>={
 1:"유비",2:"장비",4:"조조",5:"관우",10:"유비",11:"태사자",15:"손책",21:"유비",24:"유비",25:"관우",26:"관우",27:"관우",28:"장비",29:"손권",30:"조조",
 34:"유비",36:"서서",37:"유비",38:"제갈량",39:"제갈량",40:"제갈량",41:"조운",42:"장비",43:"제갈량",44:"손권",45:"주유",46:"제갈량",47:"방통",49:"제갈량",50:"관우",51:"주유",52:"조운",53:"관우",54:"조운",55:"손상향",57:"제갈량",60:"장송",
 61:"조운",62:"황충",63:"장비",64:"제갈량",65:"장비",66:"관우",68:"감녕",70:"장비",71:"조운",73:"유비",74:"관우",76:"관우",82:"유비",83:"유비",84:"유비",85:"제갈량",
 87:"제갈량",88:"제갈량",89:"제갈량",90:"제갈량",91:"제갈량",92:"조운",93:"조운",94:"제갈량",95:"제갈량",96:"조운",97:"강유",98:"강유",99:"제갈량",100:"제갈량",101:"제갈량",102:"제갈량",103:"제갈량",104:"강유",105:"강유",111:"강유",113:"강유",115:"강유",116:"강유",119:"강유"
}
const commandPosts:Record<string,string>={
 "5/8":"장비","30/6":"조조","42/2":"장비","49/4":"황개","71/8":"조운","84/5":"유비","104/2":"강유","120/9":"두예"
}
export const chapterScene={place:"桃" as Place,chapter:0,part:0,active:false,clock:0,actor:"",x:0,y:0,used:false,impact:0,time:0,tip:"",last:0,closing:""}
export function resetScene(n:number){
 const b=battles[n-1],ch=b?.entry.number??0,i=b?.number??0
 const place=front(n),key=ch+"/"+i
 camp.reset(ch===16?i:0)
 const wine=key==="5/3",post=commandPosts[key],order=planAt(n)
 const open=!!ch&&!goalAt(n)&&!wine&&!order&&!missions.has(n)&&!arrowPages.has(n)&&!encounterMode(n)&&!(ch===16&&i>=7)&&!b?.officer&&(i===1||"廷園令祭烽雪山林".includes(place))
 const support:Record<number,string>={92:"",126:"",24:"관우",25:"관우",37:"조운",40:"조운",132:"관우",133:"관우",140:"관우",147:"관우",154:"장비",168:"조조",222:"조운",223:"조운",226:"조운",227:"조운",228:"조운",229:"조운",230:"장비",234:"관우",252:"제갈량",253:"제갈량",268:"조운",284:"조운",332:"조운",335:"조운",338:"황충",340:"황충",342:"",387:"조운",389:"조운",405:"관우",408:"",454:"유비",477:"위연",479:"",484:"맹절",486:"",487:"제갈량",488:"",538:"",587:"",606:"",623:"강유",627:"",508:"조운",517:"",523:"조운",563:"강유",636:""}
 const actor=support[n]??(wine?"관우":post??order?.title.split(" · ")[0]??(i===1?allies[ch]:""))
 const x=ch%2?110:270
 Object.assign(chapterScene,{chapter:ch,part:i,place,actor:actor===b?.officer?.name?"":actor??"",active:open,clock:wine?30:0,
  x,y:316,used:false,impact:0,time:0,last:0,closing:"",
  tip:open?(actor?actor+" · ":"")+(letters[n]?.[0]??actions[place][2])+"  ↘":""})
 if(open&&s.player&&Math.hypot(x-s.player.x,316-s.player.y)<72)chapterScene.x=380-x
 if(order||post){chapterScene.x=post==="장비"?115:72;chapterScene.y=post==="장비"?280:385}
 if(wine){chapterScene.x=68;chapterScene.y=192}
}
export function wineTime(dt:number){
 if(!chapterScene.clock)return false
 const prev=chapterScene.clock
 chapterScene.clock=Math.max(0,prev-dt)
 if(chapterScene.clock<6&&Math.ceil(prev)!==Math.ceil(chapterScene.clock))AudioFX.check()
 return chapterScene.clock===0
}
function stagger(foes:Fighter[],x:number,y:number,force:number,delay:number,wound=0){
 for(const f of foes){
   if(f.hp<=0)continue
   const d=Math.hypot(f.x-x,f.y-y)||1
   f.aiCd=Math.max(f.aiCd,delay)
   if(force){
     const k=force*Math.min(1,190/d)*(f.officer?.45:1)
     f.vx=(f.x-x)/d*k;f.vy=(f.y-y)/d*k;f.power=0;f.swing=0
   }
   if(wound){f.hp=Math.max(1,f.hp-Math.ceil(f.maxHp*wound));f.hitFlash=.16}
 }
}
function signal(line:string){
 chapterScene.impact=.78;chapterScene.tip=line;s.shake=Math.max(s.shake,3);AudioFX.check()
}
export function directScene(dt:number,foes:Fighter[]){
 const a=chapterScene,p=s.player!
 if(!a.chapter)return
 a.time+=dt;a.impact=Math.max(0,a.impact-dt)
 if(a.clock>0&&!a.used&&foes[0]?.hp>0&&foes[0].hp<foes[0].maxHp*.5){
   a.used=true;signal("관우 · 내가 옆을 치겠소!")
   stagger(foes,a.x,a.y,95,.95,.10)
 }
 if(a.active&&!a.used&&Math.hypot(p.x-a.x,p.y-a.y)<36){
   a.used=true;signal(letters[s.stage]?.[1]??actions[a.place][3])
   switch(a.place){
    case "祭":case "糧":p.hp=Math.min(p.maxHp,p.hp+Math.ceil(p.maxHp*.2));stagger(foes,a.x,a.y,0,.7);break
    case "騎":case "水":case "營":p.vx*=1.48;p.vy*=1.48;p.power=Math.min(1,p.power+.27);break
    case "廷":case "旗":case "烽":case "桃":case "城":stagger(foes,a.x,a.y,218,1.12);break
    case "令":case "河":case "橋":case "雪":case "山":stagger(foes,a.x,a.y,0,1.75);for(const f of foes){f.vx*=.12;f.vy*=.12}break
    case "園":case "林":case "火":stagger(foes,a.x,a.y,82,1,.22);break
   }
 }
 if(plan.spec){
   if(plan.life>0&&a.last<=0)a.impact=.75
   a.last=plan.life
 }
 if(camp.part>=9)stepGuard(dt,foes,task.held)
 if(!missions.has(task.page))return
 if(a.chapter===42&&!a.used&&task.held>.54){
   a.used=true;signal("장비 · 연인 장익덕이 여기 있다!")
   stagger(foes,190,284,360,1.42);AudioFX.charge()
 }
 if(a.chapter===16&&!a.used&&task.held>.72){
   a.used=true;signal("전위 · 어서 나가시오!");stagger(foes,190,305,195,1)
 }
 if(task.index<=a.last)return
 a.last=task.index
 switch(a.chapter){
   case 5:a.actor=task.index===1?"장비":"관우";signal(a.actor+" 합류");stagger(foes,p.x,p.y,135,.9);break
   case 30:signal(task.index===1?"횃불을 들었다!":"보급로가 끊겼다!");if(task.index===2)stagger(foes,p.x,p.y,0,1.55,.18);break
   case 49:{
     signal(task.index===1?"황개 · 돛을 올려라!":"불이 쇠사슬을 타고 번진다!")
     const [x,y]=flotilla[task.index-1], [tx,ty]=flotilla[Math.min(task.index,2)]
     const dx=tx-x,dy=ty-y
     stagger(foes.filter(f=>{
       const k=Math.max(0,Math.min(1,((f.x-x)*dx+(f.y-y)*dy)/(dx*dx+dy*dy||1)))
       return Math.hypot(f.x-x-k*dx,f.y-y-k*dy)<68
     }),x,y,106,.95,.16)
     break
   }
   case 71:case 84:case 104:case 120:signal(a.actor+" · 길을 열어라!");stagger(foes,p.x,p.y,118,.9);break
 }
}
export function sceneHint(){
 if(chapterScene.clock>0)return "술이 식기 전에 · 화웅 격파"
 if(chapterScene.impact>0&&chapterScene.tip)return chapterScene.tip
 if(chapterScene.active&&!chapterScene.used)return chapterScene.tip.replace("  ↘"," · 푸른 원")
 return ""
}

function object(c:Pen,place:Place,fine:boolean,cold=false){
 const art={廷:"hall",園:"peach",烽:"beacon",令:"scroll",旗:"flag",騎:"flag",河:"water",祭:"altar",桃:"peach",城:"city",營:"tent",火:"blaze",山:"ridge",林:"forest",橋:"bridge",水:"ship",雪:"snow",糧:"grain"} as const
 if(!cold&&plate(c,art[place],"雪山橋".includes(place)?158:"令旗騎".includes(place)?73:98,place==="橋"?64:80))return
 const line=(d:string,col=ink,w=1.35,fill=false)=>{
   const p=new Path2D(d)
   if(fill){c.fillStyle=paper;c.fill(p);hatch(c,p,3.6,-.78,col,94)}
   c.strokeStyle=col;c.lineWidth=w;c.stroke(p)
 }
 if(place==="廷"||place==="園"||place==="祭"){
   line("M-53 -18Q-24 -15 0 -39Q24 -15 53 -18L36 -8H-36ZM-36 -7V22H-29V-7M36 -7V22H29V-7M-44 23H44L52 30H-52Z",blue,1.4,true)
   for(const x of [-20,-14,14,20])line("M"+x+" -7v29",ink,.9)
   if(place==="祭")line("M-10 11H10L6 20H-6ZM-3 11V-4M3 11V-5",red,2)
   else line("M-27 -7Q-11 1 -27 18M27 -7Q11 1 27 18",red,2)
 }else if(place==="旗"||place==="騎"){
   line("M-25 31L-19 -38M-19 -35Q-3 -45 39 -21L20 -18L33 -6Q6 -19 -22 -7Z",red,2,true)
   line("M-15 29L21 -25M-9 31L31 -18M-6 24H30",ink,1.4)
 }else if(place==="令"){
   line("M-31 -15L23 -27L30 13L-26 27ZM-31 -15L-1 4L23 -27",ink,1.7,true)
   line("M-5 -3H6V7H-5ZM0 8L5 23",red,2,true)
 }else if(place==="烽"){
   line("M-23 29L-16 -6H16L23 29ZM-21 -7H21L25 -14H-25Z",ink,1.6,true)
   if(cold)line("M-14 -15l22 -5M-9 -20l21 5",ink,2)
   else line("M-13 -14Q-22 -24 -10 -36L-5 -23L5 -46L8 -22L16 -31L12 -14Z",red,1.8,true)
 }else if(place==="河"){
   for(let i=-2;i<=2;i++)line("M-48 "+i*9+"q18 -7 37 0t42 0",blue,1.4)
   line("M-17 3L-12 -6H0L7 5ZM19 -9L27 -16L38 -9Z",ink,1.5,true)
 }else if(place==="城"){
   line("M-64 10H64V34H-64ZM-28 10V-12H28V10M-16 34V23Q0 4 16 23V34",ink,1.3,true)
   line("M-47 -7Q-18 -5 0 -28Q21 -6 47 -7L26 -2H-26ZM-7 -21V-39L13 -35L-7 -30",blue,1.6,true)
   if(fine)for(let i=-6;i<=6;i++)line("M0 -25L"+i*6+" -6",ink,.54)
 }else if(place==="水"){
   line("M-51 5Q-23 12 52 4L35 23H-38ZM-37 4V-7H37V5M-6 2V-40M14 -31V5",ink,1.5,true)
   line("M-10 -36Q-32 -18 -26 -9H-9ZM-3 -35Q18 -21 9 -10H-3Z",blue,1,true)
   line("M-5 -40L19 -42L-5 -34Z",red,1.5,true)
   if(fine)for(let j=0;j<9;j++)line("M"+(j*8-31)+" 13l-10 18",ink,1)
 }else if(place==="橋"){
   line("M-82 10Q0 -29 82 10L82 23Q0 -16 -82 23Z",ink,2,true)
   for(let i=-3;i<=3;i++)line("M"+(i*23)+" "+(i*i*2-19)+"v25",ink,2)
   line("M-76 2Q0 -36 76 2",red,1.3)
 }else if(place==="林"||place==="桃"){
   line("M-10 31Q3 5 -3 -6L-34 -22L-7 -13L-11 -38L2 -14L24 -29L7 -10L31 -16L6 -4L3 30Z",ink,1.3,true)
   for(let i=0;i<(fine?39:16);i++){
     const x=Math.cos(i*2.4)*((i*7)%34+6),y=-24+Math.sin(i*2.4)*(i%18)
     line("M"+x+" "+y+"q-7 -9 0 -4q8 -5 3 3q-3 7 -3 1",place==="桃"?red:blue,1.2)
   }
 }else if(place==="山"||place==="雪"){
   line("M-80 18L-39 -16L-28 -5L0 -43L40 0L48 -10L84 23",blue,1.4,true)
   line("M0 -43L-12 -8L-20 0L-23 14M-39 -16L-46 4L-58 16M0 -40L6 -17L24 10",ink)
   if(place==="雪")line("M-21 -14L-7 -21L-9 -12L3 -23L16 -14",blue,2)
 }else if(place==="糧"){
   for(let j=0;j<3;j++){
     c.save();c.translate(j*22-22,j===1?-9:0)
     line("M-13 16V-13L0 -22L13 -13V16ZM-14 -13H14M-10 -6H9M-10 3H9",ink,1.35,true);c.restore()
   }
 }else{
   line("M-42 13Q-12 -4 0 -30Q12 -4 42 13H31V27H-31V13ZM-10 27L0 5L10 27M-35 12H35",blue,1.5,true)
   line("M0 -30V-43L19 -37L0 -34",red,1.6)
   if(place==="火")line("M-24 15Q-41 -5 -24 -28L-26 -6L-9 -16L-13 11M12 19L17 -14L24 0L32 -22L32 10",red,2.5)
 }
}
const scenery:Record<Place,[Place,Place]>={廷:["園","旗"],園:["廷","林"],烽:["城","山"],令:["營","旗"],旗:["營","林"],騎:["山","營"],河:["林","橋"],祭:["桃","廷"],桃:["林","園"],城:["旗","營"],營:["林","旗"],火:["營","烽"],山:["林","旗"],林:["山","林"],橋:["河","林"],水:["河","水"],雪:["雪","林"],糧:["營","旗"]}
const backdrop=document.createElement("canvas")
backdrop.width=760;backdrop.height=1160
let cached=""
function vista(c:Pen){
 const a=chapterScene,key=[a.chapter,a.part,s.master,s.rough,fieldReady()].join("/")
 if(key!==cached){
   sketchProps.length=0;cached=key
   const g=backdrop.getContext("2d")!
   g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,380,580)
   g.save();g.beginPath();g.rect(28,31,324,516);g.clip()
   const water=["水","橋","河"].includes(a.place)
   g.lineJoin="round"
   if(s.master&&fieldReady()){
     // Connect the horizon and stage landmarks with broken contours, leaving the combat lane clear.
     g.save();g.globalAlpha=.23;plate(g,a.place==="雪"?"snow":"ridge",354,79,190,72)
     const west=a.chapter%2===0
     if(west){g.translate(380,0);g.scale(-1,1)}
     g.strokeStyle=blue
     for(let j=0;j<23;j++){
       const offset=(j%2?1:-1)*(13+j*1.6),y=116+j*1.7
       g.globalAlpha=(water?.18:.09)*(1-j/30);g.lineWidth=j%5===0?.92:.49;g.beginPath()
       g.moveTo(278+offset*.38,y);g.bezierCurveTo(265+offset,198,53+offset,202,95+offset,315);g.bezierCurveTo(138+offset,409,280+offset*1.4,375,302+offset*2,518);g.stroke()
     }
     g.globalAlpha=.23
     if(water){plate(g,"boat",47,30,142,212);plate(g,"boat",39,25,234,421)}
     else if(a.place==="糧")plate(g,"hut",60,52,50,474)
     else if(a.place==="城")plate(g,"fence",83,26,307,149)
     g.restore()
   }else for(let j=0;j<3;j++){
     g.save();g.translate(52+j*137,74+12*Math.sin(j+a.part));g.scale(1.43,.88)
     g.globalAlpha=s.master?.27:.22;object(g,"山",false);g.restore()
   }
   for(let j=0;j<(s.master?3:4);j++){
     const x=[68,285,317,54][j],y=[116,90,495,492][j]
     g.save();g.translate(x,y+15*Math.cos(a.chapter+j));const k=j===1?1.18:.76
     g.scale(j%2?k:-k,k);g.globalAlpha=j===1?.46:.29
     const prop=s.master&&j!==1?scenery[a.place][j===0?0:1]:a.place
     if(!"水河烽雪".includes(prop))sketchProps.push({x,y:y+15*Math.cos(a.chapter+j),wood:!"城山關".includes(prop)})
     if(a.chapter===1&&a.part===5&&j===1){
       if(!plate(g,"cart",81,67)){
         const cart=new Path2D("M-35 -11H23L19 8H-29ZM-31 -12Q-27 -35 -12 -18Q-2 -39 7 -22Q21 -31 22 -12M16 6L43 11M-5 2V28M-18 15H8")
         g.strokeStyle=ink;g.lineWidth=1.6;g.stroke(cart)
         g.beginPath();g.arc(-5,15,13,0,Math.PI*2);g.stroke()
         if(!s.rough)hatch(g,new Path2D("M-35 -11H23L19 8H-29Z"),4,-.78,blue,94)
       }
     }else object(g,prop,s.master)
     g.restore()
   }
   for(let j=0;j<(s.rough?9:s.master?48:25);j++){
     const y=95+j*43%453,x=(j*107+a.chapter*33)%295
     g.strokeStyle=blue;g.globalAlpha=.19;g.lineWidth=s.rough?1.3:.68
     g.beginPath();g.moveTo(x,y)
     if(water)g.bezierCurveTo(x+36,y-8,x+55,y+7,x+106,y)
     else g.lineTo(x+(j%2?34:15),y-4)
     g.stroke()
   }
   g.restore()
 }
 c.drawImage(backdrop,0,0,380,580)
}
function ally(c:Pen,name:string,x:number,y:number,pose:number){
 const standIn:Record<string,string>={맹우:"맹획",맹절:"장송",목록대왕:"올돌골",왕준:"주유"}
 const o=standIn[name]?{...findOfficer(standIn[name]),mount:0,build:name==="목록대왕"?1.18:.96}:name==="조운"?escortOfficer:name==="허유"?{...findOfficer("장송"),hat:"sage",armor:"cloak",build:.95} as const:findOfficer(name)
 c.save();c.translate(x,y);const dir=x<190?1:-1
 const vessel=afloat()?{x,vx:0,vy:0}:null
 if(vessel)skiff(c,vessel,true,.92,dir,false)
 c.save();c.scale(dir*.92,.92)
 person(c,0,3,o.weapon,pose,.32,undefined,o.armor,"bare","",onFoot(s.stage)?{...o,mount:0}:o)
 c.restore()
 if(vessel)skiff(c,vessel,true,.92,dir,true)
 c.restore()
 c.textAlign="center";c.strokeStyle=paper;c.lineWidth=4;c.fillStyle=blue;c.font="bold 15px Gaegu"
 c.strokeText(name,x,y-31);c.fillText(name,x,y-31)
}
const flotilla=[[282,370],[83,199],[284,128]]
export function paintScene(c:Pen){
 const a=chapterScene
 if(!a.chapter||s.mode!=="solo")return
 c.save();vista(c)
 if(camp.part>=7)drawCamp(c,a.time)
 if(camp.part>=9)drawGuard(c,a.time)
 const ch=a.chapter,t=a.time,beat=a.impact/.78
 if(a.active&&!a.used){
   c.save();c.translate(a.x,a.y)
   c.scale(.54,.54);object(c,a.place,s.master,a.place==="烽");c.restore()
   c.strokeStyle=blue;c.setLineDash([7,4]);c.lineWidth=1.5;c.beginPath();c.arc(a.x,a.y,36,0,7);c.stroke();c.setLineDash([])
   c.font="bold 15px Gaegu";c.textAlign="center";c.lineWidth=4;c.strokeStyle=paper;c.fillStyle=blue
   const label=letters[s.stage]?.[0]??actions[a.place][2]
   c.strokeText(label,a.x,a.y+42);c.fillText(label,a.x,a.y+42)
 }
 if(a.active&&a.used&&a.place==="烽"){
   c.save();c.translate(a.x,a.y);c.scale(.54,.54);object(c,"烽",s.master);c.restore()
 }
 if(ch===42&&a.part===2){
   c.save();c.translate(190,290);c.scale(2.1,2.2);c.globalAlpha=.5;object(c,"橋",s.master);c.restore()
 }
 if(ch===49&&a.part===4){
   for(const [j,[x,y]] of flotilla.entries()){
     c.save();c.translate(x,y);c.scale(.79,.74);object(c,"水",s.master)
     if(task.index>j){
       c.strokeStyle=red;c.lineWidth=2
       if(!plate(c,"fire",64,56,0,-11,true))for(let i=-2;i<3;i++){c.beginPath();c.moveTo(i*9,10);c.quadraticCurveTo(i*10-11,-7,i*9+5,-26-9*Math.sin(i+t*10));c.stroke()}
     }
     c.restore()
   }
   const [x,y]=flotilla[Math.max(0,task.index-1)], [tx,ty]=flotilla[Math.min(task.index,2)]
   a.x=x*beat+tx*(1-beat);a.y=y*beat+ty*(1-beat)
   if(beat){c.save();c.translate(a.x,a.y);c.scale(.59,.59);object(c,"水",s.master);c.restore()}
   a.x+=a.x>190?-60:60
 }
 if(a.actor&&(!a.active||!a.used||beat)){
   const x=a.active?a.x+(a.x<190?-54:54):a.x
   const leap=a.clock&&a.used&&beat&&s.enemy?Math.sin(Math.PI*beat):0
   ally(c,a.actor,x+leap*((s.enemy?.x??x)-x-28),a.y+leap*((s.enemy?.y??a.y)-a.y),Math.sin(beat*Math.PI))
 }
 if(beat>0&&ch===42&&a.part===2){
   c.save();c.translate(a.x,a.y-15);surge(c,beat,true);c.restore()
 }else if(beat>0){
   c.save();c.translate(a.x,a.y);c.globalAlpha=beat;c.rotate((1-beat)*2)
   sweep(c,52+(1-beat)*81,1,.84,blue,false,false);c.restore()
 }
 c.restore()
}
export function paintVerdict(c:Pen){
 if(s.mode!=="solo")return
 const a=chapterScene
 if(!a.closing&&!a.clock)return
 c.save();c.translate(190,a.closing?118:53)
 c.fillStyle=paper;c.strokeStyle=a.closing||a.clock<=8?red:blue;c.lineWidth=1.6
 const w=a.closing?119:86
 c.fillRect(-w,-20,2*w,40)
 penStroke(c,[[-w,-18],[w,-20],[w-1,17],[-w,20],[-w,-19]],1.7,c.strokeStyle,8)
 c.fillStyle=c.strokeStyle;c.textAlign="center";c.font="bold "+(a.closing?23:20)+"px Gaegu"
 if(!a.closing){
   c.stroke(new Path2D("M-72 -7H-46Q-58 13 -72 -7M-59 3V9M-66 10H-50"))
   for(let i=0;i<Math.ceil(a.clock/10);i++){c.beginPath();c.moveTo(-65+i*6,-9);c.quadraticCurveTo(-61+i*6,-14,-65+i*6,-16);c.stroke()}
   c.fillText("화웅 격파  "+Math.ceil(a.clock)+"초",14,5)
   c.fillRect(-w+3,13,(w*2-6)*a.clock/30,2)
 }else c.fillText(a.closing,0,6)
 c.restore()
}
