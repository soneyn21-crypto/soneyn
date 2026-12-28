import {edits} from "./direction"
import {onFoot} from "./fronts"
import {sceneCaptions} from "./sceneCaptions"
import {cutTitles,pageCuts} from "./pageCuts"
import {vignettes} from "./vignettes"
import {sceneLines} from "./sceneLines"
import {volume} from "./encounters"
import {chronicle} from "./chronicle"
import {episodes} from "./episodes"
import {findOfficer,officers} from "./officers"
const great:Record<number,string[]>={
 119:["두 장수의 밀담","포승에 묶인 부자","마지막 밀서","깨진 궁문","강유의 마지막"],
 5:["동맹의 격문","사수관","화웅의 칼","관문 돌파","식지 않은 술","호로관","기병 차단","세 형제","연합군 진격","방천화극"],
 16:["원문 밖","극에 맞은 화살","남쪽으로","완성 입성","전위의 술잔","사라진 쌍극","불타는 막사","말을 찾아라","조조의 탈출","문을 지킨 사람"],
 25:["토산","고립된 진","세 가지 약조","백마의 원군","북쪽 언덕","하북의 기세","군기 사이","적토마","선봉 돌파","안량의 대도"],
 30:["관도의 먼지","보급대 호위","허유의 밀서","야간 잠입","오소의 경계","불씨 운반","군량창고","돌아온 기병","원소군 붕괴","장합의 결단"],
 41:["돌아선 백마","피란민의 길","청강검 탈취","우물가 수색","아두를 품다","무너진 담","조조의 기병","흙구덩이","단기돌파","장판교로"],
 49:["칠성단","동남풍","공명 호위","황개의 화선","쇠사슬","강 위의 불길","나루 점거","북군의 퇴로","불바다 돌파","적벽의 새벽"],
 71:["북산 군량","황충 수색","한수의 다리","부상병 호위","영채 복귀","문을 열어라","군기 숨기기","빈 진영","한 기의 반격","일신시담"],
 84:["불길의 시작","산길 탈출","강주 출발","불타는 영채","유비 수색","백제성 길목","오군 추격","돌무더기","팔진도","불길 너머"],
 92:["선봉에 서다","서량 기병","한영","한요","한경","한기","네 아들의 깃발","한덕의 분노","세 성의 길","노장의 창"],
 87:["남쪽 길","마음을 얻는 법","군기 탈환","거짓 패주","첫 번째 포박"],
 88:["노수의 방벽","뗏목 야습","나루 장악","거짓 투항","세 번째 포박"],
 89:["버려진 영채","미끼 지도","맹절의 전갈","독천의 물","다섯 번째 포박"],
 90:["주술의 바람","맹수와 목수레","물 위의 등갑","반사곡의 불","칠종칠금"],
 120:["진의 출사","강을 따라","쇠사슬","물길 돌파","무창","건업 성문","마지막 수군","손호의 인수","깃발을 내리다","집으로"]
}
export const story=episodes.map(([title,name,kind,intro],i)=>({
 title,officer:findOfficer(name),kind,intro,number:i+1,steps:great[i+1]??pageCuts[i].map((id,step)=>{
   const quote=vignettes.find(v=>v[0]===i+1&&v[1]===step+1)
   const heading:Record<string,string>={"15-3":"나루의 기다림","13-4":"군량 수레의 호위","19-4":"백문루의 포로","73-1":"한중왕의 인장","78-5":"위왕의 유언","80-4":"성도의 즉위식","96-2":"기곡의 수레바퀴","107-3":"조상의 결단","107-4":"우두산의 전갈"}
   if(heading[(i+1)+"-"+(step+1)])return heading[(i+1)+"-"+(step+1)]
   return quote?.[3]??(id<0?vignettes.find(v=>v[2]===-1-id)![3]:cutTitles[id])
 })
}))
let pageIndex=0
export const battles=story.flatMap(entry=>entry.steps.map((title,i)=>{
 const final=i===entry.steps.length-1
 const guest=entry.number===41&&i===2?"하후은":entry.number===5&&i===2?"화웅":entry.number===28&&i===2?"주창":entry.number===19&&i===2?"송헌":entry.number===18&&i===2?"조성":entry.number===17&&i===2?"위속":entry.number===2&&i===2?"공도":entry.number===11&&i===2?"유벽":""
 const officer=guest?findOfficer(guest):final?(entry.number===16?findOfficer("장수"):entry.number===41?findOfficer("장료"):entry.officer):undefined
 return {entry,title:edits.get(++pageIndex)?.[0]||title,final,officer,number:i+1}
}))
export const campaignEnd=battles.length
const stores=[
 "관도의 흙먼지 속에서 배급을 기다렸다. 내 몫은 보리 한 줌이었다.", "수레에서 군량을 내려 어깨에 멨다. 가득 찬 자루도 진영마다 나누면 몇 포대 안 됐다.",
 "조조가 맨발로 달려 나가 허유를 맞았다. “원소의 군량은 모두 오소에 있소.”",
 "원소군 깃발을 달았다. 말발굽에 천을 감고 초소를 지난다.",
 "망루 위에서 호각이 울렸다. 저 보초가 두 번째 신호를 보내기 전에!",
 "장작을 짊어진 동료가 쓰러졌다. 나는 불씨를 받아 들었다.",
 "불씨를 양쪽 군량 더미로 옮기자. 적의 보급은 오늘 밤으로 끝이다.",
 "불길 너머로 말발굽이 울린다. 내가 기병을 붙드는 동안 부상자를 옮겨라!",
 "군량이 탔다는 소문에 원소의 대열이 갈라졌다. 깃발 사이로 길이 보인다.",
 "장합이 창을 가로들고 퇴로를 가리켰다. “내 부하들의 퇴로까지 막겠다는 것이냐!”"
]
const witness:Record<string,string[]>={
 황건:["두건을 맨 자들이 마을로 내려왔다. 피란길 맨 뒤는 내가 맡았다.","노인의 짐을 수레에 던져 올렸다. “먼저 가시오!”","봉화가 꺼졌다. 내가 언덕에 올라 다시 불을 붙여야 한다.","뒤를 돌아보니 아이가 아직 내 옷자락을 잡고 있었다.","마지막 수레가 고개를 넘었다. 이제 창을 돌릴 차례다."],
 기습:["길 위에 갓 찍힌 말발굽이 보인다.","풀잎 흔들리는 소리가 양옆에서 났다.","전령이 내 손에 피 묻은 밀서를 쥐여 줬다.","나는 협곡 그늘로 돌아 복병의 등을 노렸다.","동이 트기 전에 포위를 빠져나가야 한다."],
 성문:["문지기가 내 통행패를 빼앗았다.","문틈에 창을 걸고 동료를 불렀다.","내가 빗장을 끊으면 뒤에서 문을 밀어라!","성벽 위에서 발소리가 쏟아졌다.","성루까지 계단은 열두 칸. 내 앞에 한 사람이 남았다."],
 기마:["전령의 말이 지쳤다. 내 말고삐를 넘겨줬다.","지축이 울린다. 옆길을 막아야 한다.","바로 옆까지 기병이 따라붙었다. 말머리를 비틀었다.","먼지 속에서 겨우 깃발이 보인다.","말을 멈추자 상대도 고삐를 당겼다."],
 화공:["불씨 하나를 품에 감추고 뛰었다.","강 너머에서 북소리가 울린다.","바람이 등을 밀었다. 내 소매에 불똥이 붙었다.","나는 불길을 등지고 퇴로를 지켰다.","재가 내려앉은 깃발 아래 누군가 서 있다."],
 강변:["갈대가 내 키보다 높았다.","나루에 마지막 배가 남았다.","발밑에서 젖은 널이 흔들렸다. 난간을 붙잡고 칼을 뽑았다.","물살에 떠밀린 동료를 끌어 올렸다.","강 건너로 가려면 저 깃발을 넘어야 한다."],
 돌파:["북이 울렸다. 내가 선두다.","창끝이 사방에서 다가온다.","쓰러진 기수가 내게 군기를 내밀었다. 깃대를 고쳐 쥐었다.","마지막 대열이 지나갈 때까지 물러설 수 없다.","진영 한복판에서 적장이 나를 기다렸다."]
}
const south=[
"산길 양쪽에 두 군대가 늘어섰다. 남정의 첫 싸움이었다.","마속이 승상께 말했다. 성을 얻기보다 마음을 먼저 얻으시라고.","쓰러진 기수가 끝까지 군기를 쥐고 있었다. 내가 그 깃대를 이어받았다.","위연이 뒤를 돌아보며 손을 저었다. 아직은 패한 척 달아날 때다.","맹획이 숲을 빠져나왔다. 첫 포로는 죽이지 말라는 명을 받았다.",
"풀려난 맹획이 노수 건너에 진을 쳤다. 이번에는 강이 그의 성벽이다.","뗏목 아래 물이 차갑다. 건너편 맹획의 진에 두 번째로 밧줄을 가져간다.","두 번째로 풀려난 맹획이 동생 맹우를 보냈다. 선물을 실은 배가 닿았다.","항복하러 온 자들의 술상 아래서 칼날이 번쩍였다.","둑이 무너지자 기병들이 물살에 휩쓸렸다. 동생을 구하러 온 맹획이 고삐를 잡아챘다.",
"맹획을 또 놓아주었다. 승상은 이번엔 지도를 펼쳐 놓고 영채를 비우라 하셨다.","맹획이 지도를 들고 나왔다. 네 번째 매복이다.","다시 도망친 맹획을 쫓다가 병사들이 쓰러졌다. 맹획의 형 맹절이 샘을 가리켰다.","독이 든 물을 마신 동료를 업었다. 맹절이 말한 샘이 보인다.","부상병을 부축해 다리를 건넜다. 그제야 병사들의 목소리가 돌아왔다. 다섯 번째로 맹획 앞에 선다.",
"다섯 번 풀려난 맹획이 목록대왕을 불렀다. 방울 한 번에 바람이 뒤집혔다.","맹수 뒤에 맹획이 보인다. 불을 뿜는 수레로 여섯 번째 포박의 길을 열자.","다시 풀려난 맹획이 올돌골에게 갔다. 등갑을 입은 병사들이 물에 뜬다.","반사곡에 마지막 등갑병이 들어왔다. 횃불을 든 손이 떨렸다.","올돌골이 마지막 길을 막았다. 이번에는 맹획이 제 발로 찾아오길 바랐다."
]
export function passage(n:number){
 const revised=edits.get(n)?.[1];if(revised)return revised
 if(n>=471&&n<=490)return south[n-471]
 if(sceneLines[n])return sceneLines[n]
 const b=battles[n-1]
 if(b){
   const line=volume.lines[b.entry.number]?.[b.number-1]
   if(line)return line
   if(b.entry.number===30)return stores[b.number-1]
   const pair=chronicle[b.entry.number-1]
   if(b.number===2)return pair[0]
   if(b.number===b.entry.steps.length-1)return pair[1]
   if(b.officer){
     const id=pageCuts[b.entry.number-1][b.number-1]
     if(id>=0)return sceneCaptions[id]
     const quote=vignettes.find(v=>v[2]===-1-id)!
     return quote[4]+"  “"+quote[5]+" "+quote[6]+"”"
   }
   if(b.number>2)return b.entry.steps.length===5?witness[b.entry.kind][b.number-1]:b.title+" · "+b.entry.intro
 }
 return b?b.entry.intro:"공책을 다시 펼쳤다. 이번에는 어떤 진을 뚫게 될까."
}
export function opponent(n:number){
 const b=battles[n-1],o=b?.officer
 if(o?.name==="허저"&&b.entry.number===59)return {...o,bare:true,mark:"탈갑"}
 if(o?.name==="관우"&&b.entry.number===66)return {...o,mount:0}
 if(o?.name==="맹획"&&b.entry.number===88)return {...o,mount:0}
 if(o?.name==="장비"&&b.entry.number===81)return {...o,mount:0}
 if(o&&onFoot(n))return {...o,mount:0}
 return o??(n>campaignEnd&&n%10===0?officers[((n-campaignEnd)/10-1)%officers.length]:undefined)
}
export const roster=[...new Set(battles.flatMap(b=>b.officer?[b.officer]:[]))]
export const debut=roster.map(o=>battles.findIndex(b=>b.officer===o)+1)
export const ending="세 나라의 깃발이 내려갔다. 첫 장의 소년은 아직도 피란민의 맨 뒤에 서 있다. 무명 장수, 그 아래 처음으로 내 이름을 적었다."
