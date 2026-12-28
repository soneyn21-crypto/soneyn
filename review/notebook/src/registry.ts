import {schoolOf} from "./affinity"
import {arms} from "./goods"
import {dear} from "./cost"
import {coatIds,coatNames} from "./coats"
import goods from "./products.json" with {type:"json"}
const cosmeticName=(id:string)=>goods.find(x=>x.id===id)!.name
import type { Cosmetic } from "./types"

const baseWeapons = [
  { id: "cutter", statTier: 0, isPaidSkin: false, name: "초경질 슬라이드 검", atk: 20, def: 5, price: 0, reach: 34, knockback: 1.0, recoil: 0.75, ink: "#1c1c24", pitch: 920 },
  { id: "axe", statTier: 1, isPaidSkin: false, name: "흑철 양날 배틀액스", atk: 35, def: 12, price: 60, reach: 42, knockback: 1.25, recoil: 0.9, ink: "#194897", pitch: 440 },
  { id: "dragon", statTier: 3, isPaidSkin: false, name: "흑염룡 룬 대검", atk: 62, def: 18, price: 150, reach: 50, knockback: 1.55, recoil: 1.05, ink: "#bb2334", pitch: 220 },
  { id: "lance", statTier: 2, isPaidSkin: false, name: "강철 레이피어 창", atk: 45, def: 8, price: 95, reach: 56, knockback: 1.1, recoil: 0.8, ink: "#194897", pitch: 1160 }
];

const figures = [
  { id: "doodle", statTier: 0, isPaidSkin: false, name: "첫 장의 낙서", atk: 0, def: 0, price: 30, stroke: 2.6, color: "#1c1c24", aura: null, cape: null },
  { id: "marker", statTier: 1, isPaidSkin: false, name: "네임펜 검객", atk: 4, def: 3, price: 70, stroke: 4.0, color: "#1c1c24", aura: "#194897", cape: "#1c1c24" },
  { id: "awakened", statTier: 2, isPaidSkin: false, name: "각성 붓글씨 무사", atk: 10, def: 7, price: 200, stroke: 4.4, color: "#1c1c24", aura: "#bb2334", cape: "#bb2334" }
];

export const outfitIds=["crown","ninja","boxer","ronin","fox","knightBlue","raven","monk","oni"]
figures.push(...["종이 왕관","청풍 자객","붉은 주먹","삿갓 낭인","백여우 탈","청기사","까마귀 의사","구름 선사","귀면 검귀"].map((name,i)=>({
  ...figures[i===0?0:i<4?1:2],id:outfitIds[i],name,price:[30,75,80,95,180,185,190,195,220][i]
})))
export const masks=["하후돈","황충","마초","주유","제갈량","장비","관우","여포"]
masks.forEach((name,i)=>figures.push({...figures[2],id:"guise"+i,name:["독안 선봉","노장 백궁","서량 은사자","강동 도독","와룡 서생","연인 장비","미염공 관우","비장 여포"][i],atk:[6,5,8,7,4,11,9,12][i],def:[7,9,7,8,12,6,8,5][i],price:[105,120,170,180,195,245,260,295][i]}))
figures.push({...figures[2],id:"whiteDragon",name:"상산의 백룡",atk:8,def:9,price:320})
figures.push({...figures[0],id:"changshan",name:"무명 장수",price:0})
export const extraLooks=[
 ["dian","전위","악래 전위",260],["xu","허저","호치 허저",255],
 ["caoHero","조조","위왕 조조",310],["liuHero","유비","황숙 유비",295],
 ["ce","손책","소패왕 손책",240],["liao","장료","합비 장료",250],
 ["xiang","손상향","궁요희 손상향",265]
] as const
for(const [id,,name,price] of extraLooks)figures.push({...figures[2],id,name,price})
// Looks that used to cost gold and are now sold. Whoever bought one keeps it.
export const soldLooks=new Set(["awakened","oni","raven"])
export const limited=["awakened",...outfitIds,"axis","rift",...coatIds]
for(const id of ["axis","rift"])figures.push({...figures[2],id,name:cosmeticName(id),price:0})
coatIds.forEach((id,i)=>figures.push({...figures[2],id,name:coatNames[i],price:0}))
export const SKINS=figures.map((figure,look)=>({...figure,look,atk:0,def:0}))
export const ARMORS = [
  { id: "none", statTier: 0, isPaidSkin: false, name: "맨몸", atk: 0, def: 0, price: 0, tier: 0 },
  { id: "paper", statTier: 1, isPaidSkin: false, name: "교차 가죽 조끼", atk: 0, def: 8, price: 45, tier: 1 },
  { id: "plate", statTier: 2, isPaidSkin: false, name: "청철 기사 갑주", atk: 0, def: 18, price: 140, tier: 2 },
  { id: "rune", statTier: 3, isPaidSkin: false, name: "흑염룡 판금 갑주", atk: 0, def: 32, price: 380, tier: 3 }
];

export const AFFINITY = { cutter:"black", axe:"blue", dragon:"red", lance:"blue" } as const
export const INKS = [
  { id: "black", color: "#1c1c24", traits: ["균형"] },
  { id: "red", color: "#bb2334", traits: ["치명", "뒷빵", "출혈"] },
  { id: "blue", color: "#194897", traits: ["방어", "패링", "반동"] }
] as const

export const PAID_SKINS: Cosmetic[] = [
  "ink.gold", "ink.sumi", "ink.neon", "ink.holo",
  "paper.grid", "paper.newsprint", "paper.german", "paper.torn", "hit.brush", "sound.steel"
].map(id => ({ id, statTier: 0, isPaidSkin: true }))

baseWeapons.push(...([
  ["claw","그림자 클로",34,10,70,31,1.1,790],["nunchaku","흑철 쌍절곤",36,8,75,39,1.25,530],["wheelblade","톱날 회전도",52,8,120,49,1.36,440],
  ["katana","카타나 태도",45,6,90,49,1.12,1040],["tonfa","톤파 쌍봉",32,14,70,33,1.32,560],
  ["katar","카타르 맹금검",40,10,95,32,1.1,870],
  ["hammer","파진 철퇴",56,14,130,42,1.64,235],
  ["staff","쌍날 몽크 스태프",45,12,110,47,1.24,510],
  ["kris","크리스 파도검",42,6,95,38,1.04,1090],["hook","코페쉬 갈고리검",48,8,105,43,1.31,640],
  ["club","황건 철곤",44,14,88,38,1.5,315],
  ["ring","링블레이드 윤검",50,7,120,32,1.12,940],
  ["cleaver","안량 대도",54,15,120,48,1.38,320],
  
  ["chain","흑철 사슬낫",42,6,110,55,1.23,570],
  
  ["whip","용의 꼬리 사슬 채찍검",48,5,125,58,1.16,830],
  
  ["fist","강철 암스트라이커",30,14,70,24,1.4,380],
  
  ["morning","삼색 가시 철퇴",48,10,90,40,1.4,365],
  
  ["trident","기령 삼첨도",50,7,115,57,1.1,880],
  
  

  ["saber","월아 만곡도",39,6,80,45,1.1,980],
  ["rings","구환 금배도",51,10,125,47,1.29,650],
  ["twins","비연 쌍도",43,9,95,36,1,1120],
  ["jade","청운 장검",37,9,75,48,1.04,1060],
  ["saw","늑대 이빨검",46,7,105,44,1.17,810],
  ["fork","쌍극 분광검",50,11,130,47,1.2,905],
  ["moon","관우 청룡언월도",57,12,145,57,1.48,380],
  ["glaive","강철 언월도",49,9,115,54,1.23,600],
  ["spade","반월 선장",44,14,100,52,1.4,470],
  ["leaf","홍영 장창",39,5,80,60,1.08,1020],
  ["halberd","흑익 미늘창",54,11,135,55,1.39,530],
  ["cross","백호 십자창",47,9,105,58,1.22,960],
  ["han","한군 강철검",20,5,0,34,1,920],
  ["fan","공명 백우선",39,14,90,32,1,620],
  ["qing","조운 청강검",53,7,145,45,1,940],
  ["whips","황개 철편",47,13,125,38,1,510],
  ["gourd","왕쌍 유성추",52,9,135,48,1,350],
  ["skyji","여포 방천화극",60,10,165,59,1.56,395],
  ["serpent","장비 장팔사모",54,8,145,60,1.28,710],
  ["silver","조운 용담창",48,6,128,61,1.02,1080],
  ["pairjian","유비 자웅쌍고검",46,10,130,42,.85,980],
  ["yitian","조조 의천검",52,13,145,48,1.14,890],
  ["tiger","손견 고정도",50,8,120,46,1.19,760],
  ["ironji","전위 쌍철극",53,12,150,37,1.37,540],
  ["ge","청동 꺾창",34,6,80,54,1,640],["willow","유엽 쾌도",35,4,80,42,1,955],
  ["baton","철척 쌍간",40,12,95,37,1,540],["tassel","칠성 보검",46,6,100,49,1,950],
  ["crescent","호아 월아극",49,8,135,56,1,520],["maul","연화 철골타",58,12,140,42,1,285],
  ...arms.map(a=>[a.id,a.name,a.body[0],a.body[1],0,a.body[2],a.body[3],a.body[4]] as const),
  ["breaker","서황 대부",59,14,155,51,1.69,310],
] as const).map(([id,name,atk,def,price,reach,knockback,pitch])=>({
  id,name,atk,def,price,reach,knockback,pitch,statTier:price<80?1:price<120?2:3,
  isPaidSkin:false,recoil:1,ink:"#1c1c24"
})))
ARMORS.push(...([
  ["shadow","그림자 암살 도포",7,50,1],
  ["guard","청군 찰갑",16,95,2],
  ["holy","일륜 성갑",28,175,3],
  ["merc","설원 늑대 가죽",9,50,1],["cloak","흑우 깃털 갑옷",20,110,2],["lord","귀면 장군 갑주",34,200,3]
] as const).map(([id,name,def,price,tier])=>({id,name,atk:0,def,price,tier,statTier:tier,isPaidSkin:false})))
// Original equipment inspired by the Romance of the Three Kingdoms.
ARMORS.push(...([
  ["yun","조운 백은린갑",4,24,155],["guan","관우 청룡갑",3,30,190],
  ["fei","장비 흑호갑",7,19,155],["lu","여포 봉익갑",9,16,175],
  ["ma","마초 설사자갑",2,32,200],["huang","황충 적견찰갑",3,15,105],
  ["cao","조조 쌍경갑",0,35,215],["sun","손책 강동전포",5,17,135],
  ["liu","유비 백룡포",2,12,85],
  ["reed","강동 등찰갑",1,9,48],["scales","백린 어갑",2,15,94],["falcon","매깃 경갑",6,11,125],
  ["gate","철문 중갑",0,28,165],["tidecoat","수군 비단포",5,19,182],["flamecoat","적염 사자갑",6,26,255],
] as const).map(([id,name,atk,def,price])=>({id,name,atk,def,price,tier:price>=150?3:2,statTier:price>=150?3:2,isPaidSkin:false})))
const blockPct:Record<string,number>={
  bare:0,wood:10,tower:30,thorn:32,spike:16,runeShield:27,wall:45,
  round:18,lion:35,heavy:48,wheel:21,knight:38,fort:55
}
export const SHIELDS=([
  ["bare","방패 해제",0,0],["wood","나무 둥근 방패",6,30],
  ["tower","강철 장방패",15,75],["thorn","적룡 가시 방패",22,140],
  ["spike","가시 타원 방패",9,40],["runeShield","창해 물결 방패",16,90],
  ["wall","적판 철방벽",24,160],
  ["round","가시 둥근 방패",9,45],["lion","사자 철방패",16,95],["heavy","홍운 팔각 방패",24,160],
  ["wheel","홍청 수레 방패",11,50],["knight","맹호 방패",18,100],["fort","청철 요새 방패",26,175]
] as const).map(([id,name,def,price])=>({id,name,blockPct:blockPct[id],atk:0,def,price,statTier:Math.ceil(def/8),isPaidSkin:false}))



export type Grip="한손"|"양손"|"쌍수"
export const grips:Record<string,Grip>={
  ...Object.fromEntries(arms.map(a=>[a.id,a.grip as Grip])),jeokso:"한손",yongyeon:"한손",
  ge:"양손",willow:"한손",baton:"쌍수",tassel:"한손",crescent:"양손",maul:"양손",
  han:"한손",fan:"한손",qing:"한손",whips:"한손",gourd:"양손",
  skyji:"양손",serpent:"양손",silver:"한손",pairjian:"쌍수",yitian:"한손",tiger:"한손",ironji:"쌍수",breaker:"양손",
  cutter:"한손",axe:"양손",dragon:"양손",lance:"한손",claw:"한손",nunchaku:"한손",
  wheelblade:"양손",katana:"한손",tonfa:"쌍수",katar:"한손",hammer:"양손",staff:"양손",
  kris:"한손",hook:"한손",club:"한손",ring:"한손",cleaver:"양손",chain:"양손",whip:"한손",
  fist:"한손",morning:"한손",trident:"한손",saber:"한손",rings:"양손",twins:"쌍수",
  jade:"한손",saw:"한손",fork:"한손",moon:"양손",glaive:"양손",spade:"양손",
  leaf:"한손",halberd:"한손",cross:"한손"
}

// Recovery in milliseconds, dash speed and unimpeded travel in percent, impact, style.
const handling:Record<string,[number,number,number,number,string]>={
  ...Object.fromEntries(arms.map(a=>[a.id,a.handling as [number,number,number,number,string]])),
  jeokso:[235,103,106,1.18,"받아치기"],yongyeon:[215,109,110,1.04,"돌진 베기"],
  ge:[290,96,110,1.18,"끌어오기"],willow:[162,115,94,.78,"돌진 베기"],baton:[205,105,92,1.13,"연타"],
  tassel:[235,108,104,.96,"받아치기"],crescent:[362,91,104,1.38,"넓은 베기"],maul:[437,80,85,1.72,"정면 강타"],
  han:[190,100,100,1,"균형"],fan:[145,118,96,.78,"받아치기"],qing:[250,103,106,1.06,"갑옷 파괴"],whips:[325,95,90,1.45,"정면 강타"],gourd:[390,86,98,1.6,"끌어오기"],
  skyji:[410,83,96,1.56,"넓은 베기"],serpent:[310,99,111,1.28,"직선 찌르기"],
  silver:[205,114,119,1.02,"직선 찌르기"],pairjian:[160,115,106,.85,"연타"],
  yitian:[245,101,105,1.14,"받아치기"],tiger:[230,108,108,1.19,"돌진 베기"],
  ironji:[320,94,91,1.37,"끌어오기"],breaker:[455,78,83,1.82,"갑옷 파괴"],
  cutter:[190,100,100,1,"균형"],axe:[360,89,88,1.46,"갑옷 파괴"],
  dragon:[440,80,79,1.58,"정면 강타"],lance:[180,112,110,.89,"직선 찌르기"],
  claw:[135,121,92,.71,"기습"],nunchaku:[165,113,98,.91,"연타"],
  wheelblade:[330,90,93,1.24,"갑옷 파괴"],katana:[185,111,109,.93,"돌진 베기"],
  tonfa:[195,105,91,1.06,"받아치기"],katar:[140,123,90,.75,"갑옷 파괴"],
  hammer:[470,77,74,1.91,"갑옷 파괴"],staff:[245,101,104,1.17,"넓은 베기"],
  kris:[155,118,96,.77,"기습"],hook:[270,96,94,1.04,"끌어오기"],
  club:[390,80,78,1.49,"정면 강타"],ring:[175,110,100,.86,"연타"],
  cleaver:[405,83,80,1.54,"정면 강타"],chain:[315,95,98,1.12,"끌어오기"],
  whip:[290,98,108,1.02,"넓은 베기"],fist:[160,119,84,1.3,"정면 강타"],
  morning:[375,87,83,1.53,"갑옷 파괴"],trident:[275,96,107,1.22,"직선 찌르기"],
  saber:[215,106,112,1.01,"돌진 베기"],rings:[350,88,92,1.38,"갑옷 파괴"],
  twins:[125,122,105,.68,"연타"],jade:[205,106,103,.97,"받아치기"],
  saw:[260,97,95,1.13,"갑옷 파괴"],fork:[255,98,99,1.16,"받아치기"],
  moon:[395,84,89,1.5,"넓은 베기"],glaive:[305,93,102,1.23,"넓은 베기"],
  spade:[345,89,94,1.44,"넓은 베기"],leaf:[265,116,124,1.05,"직선 찌르기"],
  halberd:[355,90,97,1.42,"직선 찌르기"],cross:[265,99,109,1.18,"직선 찌르기"]
}
const grades=[
 "han","saber jade leaf club ge willow","cross rings twins hammer halberd fan whips trident baton tassel",
 "silver ironji breaker glaive tiger gourd cleaver pairjian crescent maul","skyji serpent yitian moon qing"
].map(group=>group.split(" "))
// Swords out of legend. Sold for money only: they hit like the top grade and throw their edge when fully drawn.
export const legendary=new Set(arms.map(a=>a.id))
export const legendRole:Record<string,string>=Object.fromEntries(arms.map(a=>[a.id,a.role]))
export const legendLine:Record<string,string>=Object.fromEntries(arms.map(a=>[a.id,a.say]))
export const gradeNames=["기본","정예","희귀","영웅","전설"]
// Shield access, speed and reach trade against impact.
const balance:Record<string,[number,number]>={
 han:[27,6],club:[44,12],saber:[37,6],jade:[35,10],leaf:[34,4],
 hammer:[57,8],trident:[45,9],rings:[49,9],twins:[38,7],halberd:[43,6],cross:[40,6],fan:[35,11],whips:[44,8],
 cleaver:[57,13],glaive:[51,9],gourd:[54,11],silver:[43,5],pairjian:[44,10],tiger:[46,7],ironji:[52,13],breaker:[62,9],
 ...Object.fromEntries(arms.map(a=>[a.id,a.balance as [number,number]])),moon:[61,14],qing:[51,7],skyji:[63,10],serpent:[56,9],yitian:[49,12]
}
// Light arms come round sooner, long and heavy ones a little later; nobody's dash is slowed (the first try, 13% later and slower, felt stiff).
// Light arms come round sooner, long and heavy ones later. What a blow gains or loses keeps the same worth over time.
const pace:Record<string,[number,number,number]>={short:[.86,4,0],twin:[.82,4,0],saber:[.9,2,0],sword:[.96,0,0],pole:[1,0,2],ward:[.95,0,0],ji:[1.03,0,2],chain:[1.02,0,3],sweep:[1.06,0,5],blunt:[1.06,0,0]}
// Every shelf stands clearly above the one below it, and no weapon reaches into the next shelf (25 December 2026, the owner's word).
// Within a shelf the slow ones hit harder and the guarded ones protect more. The last row is what is sold for money.
export const shelfBands:[number,number,number,number][]=[[27,27,6,6],[32,38,7,9],[40,47,10,12],[50,58,13,15],[64,74,16,19],[76,88,20,24]]
const shelfOf=(id:string)=>legendary.has(id)?5:grades.findIndex(g=>g.includes(id))
const guard=(id:string,raw:number)=>{const g=shelfOf(id),all=(g===5?[...legendary]:grades[g]).map(i=>balance[i]?.[1]??raw),lo=Math.min(...all),hi=Math.max(...all),[,,a,b]=shelfBands[g];return Math.round(a+(hi>lo?(raw-lo)/(hi-lo):.5)*(b-a))}
export const WEAPONS=baseWeapons.map(w=>{
  const [was,rush,travel,knockback,trait]=handling[w.id],[slow,quick,far]=pace[schoolOf.get(w.id)??"sword"],ms=Math.round(was*slow/5)*5,speed=rush+quick
  // Price the extra impact into displayed ATK. Low-power taps still use powerFactor.
  const heavy=Math.max(0,Math.min(1,(ms-315)/155))
  const grade=grades.findIndex(g=>g.includes(w.id))
  const price=dear("weapon",grade<0?w.price:[0,130,350,720,1250][grade])
  const [hit,raw]=balance[w.id]??[Math.round(w.atk*(1+.32*heavy)),w.def],shelf=shelfOf(w.id),band=shelfBands[shelf]
  const atk=band?Math.round(band[0]+(band[1]-band[0])*Math.max(0,Math.min(1,(ms-110)/360))):Math.round(hit*(.52+ms/1000)/(.52+was/1000)),def=band?guard(w.id,raw):raw
  const action=trait==="직선 찌르기"?"찌르기":trait==="연타"?"교차":trait==="넓은 베기"?"회전":trait==="끌어오기"?"회수":trait==="받아치기"?"올려베기":ms>=325?"내리찍기":"발도"
  return {...w,reach:w.reach+far,action,grade,price,atk,def,recovery:ms/1000,speed:speed/100,travel:travel/100,knockback,trait,
    weight:ms>=330?"무거움":ms<=185?"가벼움":"보통",mass:ms>=330?1.19:ms<=185?.91:1}
})

export const bookWeapons=WEAPONS.filter(w=>w.grade>=0).sort((a,b)=>a.grade-b.grade)
export const trailGrades:Record<string,number>={plain:0,shadow:1,storm:2,scarlet:3,tide:3,sumi:4,marker:4,crayon:4,peacock:4,nib:4,graphite:4,white:4,gold:4,plane:4,wisp:4,crow:4}
export const TRAILS=[["plain","볼펜 질주",0],["shadow","검객 잔상",70],["storm","청뢰 섬광",100],["scarlet","홍련 흩날림",120],["sumi","흑염 먹바람",150],["tide",cosmeticName("tide"),0],["marker","형광 발톱",0],["crayon","타오르는 갈기",0],["peacock","공작 꽁지깃",0],["nib","깃펜 자국",0],["graphite","흑연 먼지",0],["white","눈보라",0],["gold","금빛 구름",0],["plane","종이비행기 편대",0],["wisp","도깨비불 꼬리",0],["crow","밤까마귀 깃",0]].map(([id,name,price])=>({id:String(id),name:String(name),price:Number(price),statTier:trailGrades[String(id)],atk:0,def:0}))

export const duelBlade=WEAPONS.find(w=>w.id==="han")!

// Grades above are read from the old scale; what is asked at the counter is set here, last.
for(const [kind,list] of [["armor",ARMORS],["shield",SHIELDS],["look",SKINS],["trail",TRAILS]] as const)for(const x of list as {id:string,price:number}[])if(soldLooks.has(x.id)&&kind==="look")x.price=0;else if(x.price)x.price=dear(kind,x.price,kind==="armor"||kind==="shield"?x.id:"")
