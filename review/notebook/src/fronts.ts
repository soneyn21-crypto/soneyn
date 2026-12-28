import {onWater} from "./naval"
export const units=[
  {name:"검병",weapon:"jade",shield:"bare",armor:0,speed:250,delay:1.64,damage:13},
  {name:"방패병",weapon:"saber",shield:"tower",armor:1,speed:184,delay:2,damage:11},
  {name:"창병",weapon:"leaf",shield:"bare",armor:0,speed:374,delay:2.35,damage:15},
  {name:"철퇴병",weapon:"hammer",shield:"bare",armor:2,speed:228,delay:2.5,damage:17},
  {name:"쌍도병",weapon:"twins",shield:"bare",armor:0,speed:327,delay:1.24,damage:10},
  {name:"기마병",weapon:"silver",shield:"bare",armor:2,speed:525,delay:2.75,damage:19},
  {name:"도병",weapon:"tiger",shield:"bare",armor:1,speed:355,delay:1.52,damage:14},
  {name:"등갑병",weapon:"club",shield:"wood",armor:2,speed:218,delay:2.15,damage:14},
  {name:"갈고리병",weapon:"ironji",shield:"bare",armor:1,speed:295,delay:2.1,damage:12},
  {name:"선봉기수",weapon:"halberd",shield:"bare",armor:1,speed:235,delay:2.4,damage:10},
  {name:"장창병",weapon:"cross",shield:"bare",armor:2,speed:397,delay:2.52,damage:17},
  {name:"도끼병",weapon:"breaker",shield:"bare",armor:2,speed:289,delay:2.32,damage:19}
]

// Five encounters per group, 10 for the longer chapters. Five chapters per line.
const groundByPage=`桃桃烽旗糧 城城烽令糧 騎廷令騎營 廷廷城園城 令城城城營城騎旗旗騎
火火火火火 雪雪騎水騎 園廷令園園 城城城旗城 山令旗橋營
城城烽令城 廷廷城火廷 橋旗騎橋橋 城廷令城城 林林水營營
營營騎城營營火火營營 旗旗旗旗旗 山林令山騎 河河城廷廷 廷騎騎令城
廷廷城城城 令令騎營營 廷廷令廷廷 雪城旗雪雪 山營營騎山旗旗騎旗騎
營廷騎營騎 城城城水城 騎城騎營城 廷廷水廷營 營糧令林營火火騎火騎
山林旗城山 河旗水河河 令廷騎令廷 河廷水河河 林林令騎林
旗旗旗騎旗 雪雪騎雪雪 林林水水水 林廷火林火 城令火河火
騎山騎城城城騎山騎橋 騎橋水水橋 廷廷水廷廷 廷廷水廷營 令水令令營
水水水營營 水令令水水 水水水水水 山山水水水水水火火水 林林令山山
城城城城城 廷廷令廷廷 騎騎城旗騎 令廷水廷廷 令令騎水水
城廷城林城 祭祭令廷廷 騎騎騎騎騎 騎騎旗令騎 山廷城廷山
水水河廷水 城城糧糧城 山山令營城 橋橋令城橋 城城騎城城
廷廷水廷水 橋糧騎橋橋 營騎令廷營 廷廷火廷火 營營城火營
糧山橋橋營城旗營騎營 營騎令山山 廷廷城城廷 糧糧水水河 水廷烽水水
雪旗旗雪雪 山山騎廷祭 廷廷城廷祭 廷廷廷廷廷 廷廷城廷廷
祭營令騎祭 騎令水騎旗 林祭城營林 火林騎火火火騎山山火 廷廷城令祭
令廷水水水 林廷旗營林 水水水營水 河林令河河 火火火火火
河河水廷廷 騎騎騎騎騎騎旗騎騎騎 騎騎城廷騎 雪雪令城雪 山山山城城
糧營糧令糧 祭廷城令營 糧火騎城騎 糧林山糧山 旗糧旗旗旗
山山令山山 糧糧山糧山 火火火營火 祭營營營祭 營令城廷營
廷河騎廷廷 城城旗山城 雪雪令廷雪 山山山廷山 騎騎騎河騎
山山令城山 城城城糧城 旗廷旗旗旗 廷廷城糧廷 糧廷令糧糧
山山旗祭山 山山騎城山 城祭城廷城 祭城令廷祭 水水水水旗城水廷城河`.replace(/\s/g,"")
export const fronts={
 桃:[0,2,6],城:[1,2,10,11,1,9,3],營:[0,6,2,3,4,9],火:[6,4,11,1,2,9],
 山:[2,4,11,10,1,9],林:[4,6,8,0,2,9],橋:[10,1,2,6,3,9],水:[8,2,6,4,0,1],
 雪:[6,4,2,1,0,9],糧:[1,10,1,11,2,9],廷:[0,6,1,4],園:[4,0,6],
 旗:[10,2,5,1,3,9],騎:[5,5,10,5,2,9],令:[4,0,6,2],河:[2,8,1,6,10],
 祭:[0,1,6,2],烽:[1,2,11,6]
}
export type Front=keyof typeof fronts
export const front=(n:number)=>groundByPage[n-1] as Front
export const onFoot=(n:number)=>"水廷園祭令".includes(front(n))||[201,205,405,486,487,489,490,518,588,627,630].includes(n)
// First line, then relief. Keep a lane open for the objective.
export const columns:Record<number,[number,number,string,number[]]>={
 68:[9,5,"후미 추격대",[5,2,6,2,5,5,10,5,6]],
 97:[12,7,"숲속 복병",[1,6,1,0,2,2,1,4,8,4,11,6]],
 247:[14,6,"적선 접근",[2,8,1,8,1,2,4,6,4,11]],
 276:[16,7,"오림 복병",[2,1,6,1,6,1,2,5,5,10,4,4]],
 282:[15,6,"성문 매복군",[1,2,6,6,2,1,10,11,1,11,10]],
 318:[8,8,"서량 철기",[5,2,5,6,5,2,5,5,10,5,9,5]],
 332:[12,6,"갈고리 호위대",[8,8,1,1,2,2,8,4,8,6]],
 404:[16,8,"한수 수군",[8,2,6,8,1,1,2,8,10,4,6,4]],
 549:[8,8,"장합의 추격대",[5,2,5,6,2,5,10,1,4,6]],
 644:[18,8,"무창 수비선",[1,8,2,2,8,1,6,6,4,11,8]],
 2:[6,3,"뒤쫓는 황건군",[0,2,6,0,11,2]],
 9:[7,4,"급보를 노리는 추격대",[2,0,6,11,2,0,6]],
 13:[7,4,"밀서를 쫓는 군사",[2,0,6,1,2,0,6]],
 18:[8,4,"성문 수비대",[6,2,0,1,6,2,0,1]],
 22:[9,5,"관문 수비대",[6,2,0,1,6,2,0,1]],
 647:[22,8,"오의 결사대",[8,6,6,8,1,2,1,2,11,4,10,4]]
}
export function storyUnit(n:number,i:number){
 const crew=columns[n]?.[3]??(onWater(n)&&n!==477?[8,2,6,1,8,4,2,6,10]:null)
 if(crew)return units[crew[i%crew.length]]
 const pool=n<=10?[0,2,6,11]:n>=488&&n<=490?[7,7,2,7,11,9]:
 n===264?[5,2,8,6]:n===136?[10,2,10,1,2]:n===228?[5,2,5,10]:fronts[front(n)]
 // Keep the opening formation and named encounters. Rotate relief units by battlefield.
 if(i>=9&&n>10&&n!==136&&n!==228&&n!==264&&!(n>=488&&n<=490)){
   const ground=front(n)
   const relief=ground==="騎"?[5,2,10,5,6,9,3]:ground==="城"?[1,10,3,2,11,9,6]:
    "河水橋".includes(ground)?[8,2,6,1,4,10]:ground==="林"?[4,8,6,2,11,0]:[1,2,11,3,4,6,9,10]
   return units[relief[(i+n+Math.floor(i/5))%relief.length]]
 }
 return units[pool[i%pool.length]]
}
// Preserve raid and reward IDs. Fallen figures fight in recalled bouts only.
const memories=[35,145,155,160,310,415,420,425,440,465,565,575,615,640]
const practice=[45,65,80,120,195,205,235,240,245,255,260,290,295,300,315,330,340,345,355,360,370,380,400,430,435,470,495,530,620]
export const encounterMode=(n:number)=>memories.includes(n)?"회상":practice.includes(n)?"비무":""
export const siegeMissions:Record<number,string[]>={46:["충차"],514:["충차","투석기"],601:["망루","충차"],602:["투석기","망루","충차"],629:["충차","망루"]}
export const arrowPages=new Set([22,24,26,46,48,50,56,57,63,74,97,99,101,103,148,174,179,252,253,282,283,291,292,293,295,336,341,342,349,351,352,378,382,399,411,414,505,514,534,549,550,599,601,602,603,605,629,646])
