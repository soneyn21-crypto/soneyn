// Volume three at the fight: who stands in each crossing, how each of them moves, and what the paper itself does.
// Only the private build carries this module (thirdGate.ts). The engine is the second volume's; everything here is its data.
import type {Fighter} from "./types"
import {trials} from "./westTrials"
import {shots} from "./westShots"
import {foes as roll,masters} from "./westFoes"
import {book,chapters,crossingAt,lastPage,ending,type Crossing} from "./westBook"
import {westPanel,warmWest,westInk,westSheet,openChapter,openCrossing,openScene,openLast,openCoda,openRoad,westProgress as progress,keepWest as keep} from "./westShelf"
import type {Tale} from "./nightBook"
import {fetchArt} from "./fetchArt"
export {book,chapters,lastPage,westPanel,warmWest,westInk,westSheet,openChapter,openCrossing,openScene,openLast,openCoda,openRoad,masters}
export const openTier=(i:number)=>i===0||progress.pages[i-1]>lastPage||progress.pages[i]>1
export function pickTier(i:number){progress.pages[progress.tier]=progress.page;progress.tier=i;progress.page=progress.pages[i];keep()}
export {progress,keep}

// crossing | the crowd | the ones with a name | the one who holds the place. "-" is nobody; a row of one word is a scene without a fight.
const rows=`crab shrimp|yaksha|-
crab shrimp|yaksha|-
soldier|wangguard|-
mistmob|bull bear|hunshi
shrimp crab|yaksha|-
soulreaper|yaksha|-
soldier|wangguard|giant
soldier|heavenking starlord nezha|erlang
soldier|heavenking starlord wangguard|-
bandit|tiger bull|-
mistmob|bear bull|tiger
bandit|bear bull|-
bandit|bull tiger|-
bandit|bear bull|-
rivermob|yaksha mandarinfish|whitedragon
templemonk|wolfpriest snakescholar|-
mistmob|wolfpriest snakescholar|-
mistmob|wolfpriest snakescholar|blackbear
weaselmob|bull bear|-
weaselmob|bear tiger|zhubajie
weaselmob|tigervan bull|-
weaselmob|bear bull|tigervan
weaselmob|tigervan|weasel
rivermob|yaksha mandarinfish|shawujing
rivermob|yaksha snakescholar|-
weaselmob|tigervan bear|-
weaselmob|qingfeng mingyue|zhenyuan
lotusmob|jingxigui bashanhu|bone
lotusmob|lingli bashanhu|bone
lotusmob|jingxigui yihailong|-
lotusmob|bashanhu huaqi|wolf
lotusmob|huaqi bashanhu|wolf
lotusmob|jingxigui lingli bashanhu|-
lotusmob|jingxigui lingli bashanhu yihailong|silver
lotusmob|ninetail huaqi|gold
lotusmob|huaqi bear|lion
flamemob|yunliwu wuliyun|-
flamemob|yunliwu wuliyun jiruhuo kuairufeng xinghongxin xinhongxing|redboy
flamemob|jiruhuo kuairufeng|redboy
fishmob|mandarinfish yaksha|tuolong
flamemob|deerpriest|-
flamemob|deerpriest goatpriest|tigerpriest
fishmob|mandarinfish|goldfish
fishmob|mandarinfish|goldfish
mistmob|bull bear yihailong|unicornox
robber|bashanhu tiger|ruyi
scene
spiderling|snakescholar yihailong|scorpion
robber|bear tiger bashanhu|-
mistmob|bull wolfpriest bear|sixear
soldier|wangguard starlord heavenking|sixear
flamemob|jademien|fanlady
flamemob|jademien|bullking
flamemob|fanlady|bullking
catfishmob snakeheadmob|mandarinfish yaksha snakescholar|-
catfishmob snakeheadmob|mandarinfish yaksha yihailong|ninehead
spiderling|shibagong guzhigong lingkongzi fuyunsou xingxian|-
mistmob|bear bull tigervan|yellowbrow
mistmob|tigervan bear giant|yellowbrow
spiderling|snakescholar yihailong|redpython
bellmob|huaqi bashanhu tiger|-
bellmob|bashanhu huaqi bear|goldmane
spiderling|sevenspider|centipede
patrol|tigervan huaqi bear|-
patrol|bear huaqi giant|lion
patrol|huaqi bear lion|elephant
patrol|lion elephant|peng
patrol|foxqueen|whitedeer
mistmob|foxqueen huaqi|diyong
robber|tiger bear bashanhu|-
mistmob|huaqi bear tigervan|nanshan
robber|tiger bull giant|-
oilmob|sixlions|yellowlion
oilmob|yellowlion sixlions|ninelion
oilmob|bishu bichen|bihan
oilmob|starlord wangguard heavenking|jaderabbit
robber|tiger bull bear|-
scene
scene
fishmob|mandarinfish yaksha yihailong|-
scene`.split("\n").map(r=>r.split("|").map(c=>c==="-"?[]:c.split(" ")))
export const scene=(t:Crossing)=>rows[t.n-1].length===1
const castOf=(n:number)=>({crowd:rows[n-1][0],named:rows[n-1][1]??[],boss:rows[n-1][2]?.[0]??""})
const byArt=new Map(roll.map(f=>[f.art!,f]))
export const nameOfArt=(art:string)=>byArt.get(art)?.name??art

// How each one moves (a way of the second volume's crowd) and how tall it stands on the page.
const manner:Record<string,[string,number]>={}
for(const line of [
 "fox 65 shrimp soldier weaselmob snakeheadmob bellmob patrol lotusmob","goblin 63 crab templemonk catfishmob flamemob oilmob","ox 69 soulreaper","jangsan 65 bandit mistmob robber","judge 63 rivermob fishmob","horse 65 firemob","maiden 45 spiderling",
 "horse 93 yaksha bull yunliwu jiruhuo xinhongxing","dueok 100 hunshi wangguard bashanhu xinghongxin","judge 93 starlord wolfpriest mandarinfish wuliyun xingxian lingkongzi","jangsan 93 tiger tigervan huaqi","bulga 102 bear","imugi 93 snakescholar yihailong","fox 87 qingfeng mingyue jingxigui lingli jademien foxqueen kuairufeng","dueok 95 shibagong guzhigong fuyunsou","maiden 87 sevenspider",
 "bulga 129 giant","dueok 123 heavenking","yaksha 110 nezha fanlady","fox 106 ninetail","judge 102 deerpriest goatpriest","jangsan 98 sixlions yellowlion","horse 106 bishu bichen","bulga 117 lion elephant"
]){const [way,size,...arts]=line.split(" ");for(const a of arts)manner[a]=[way,+size]}
export const wayOf=(art:string)=>manner[art]?.[0]??"fox"
const giantsize:Record<string,number>={whitedragon:128,redpython:112,ninehead:140,peng:140,ninelion:138,elephant:140,lion:124,centipede:132,scorpion:112,bullking:140,redboy:104,jaderabbit:108,bone:112,fanlady:116,diyong:112,nezha:110}
export const tallOf=(art:string,boss:boolean)=>boss?giantsize[art]??126:manner[art]?.[1]??60
const seat=new WeakMap<Fighter,string>()
let nth=0
export function figureOf(f:Fighter,n:number):string{
 if(f.officer)return castOf(n).boss
 let a=seat.get(f);if(a)return a
 const called=roll.find(x=>x.name===f.unit?.name);a=called?.art??castOf(n).crowd[nth++%castOf(n).crowd.length];seat.set(f,a);return a
}
export const captain=(i:number,n:number,step:number)=>{const c=castOf(n).named;return nameOfArt(c[(i+step)%c.length])}
export const isNamed=(name:string)=>roll.some(f=>f.name===name&&f.rank!=="small")
export const bulkOf=(name:string)=>{const r=roll.find(f=>f.name===name)?.rank;return r==="middle"?[19,.72]:[25,1.1]}
export const isWest=(k:string)=>byArt.has(k.replace("!",""))
export const doubles=(art:string)=>["jademien","foxqueen","ninetail"].includes(art)
const friendsOf=(n:number)=>[...(n>=4&&n<=8||n>=13&&n!==31&&n!==32&&n!==50&&n!==51&&n<82?["sixear"]:[]),...(n>=26&&n%2?["shawujing"]:n>=21?["zhubajie"]:[])]
export const friends=friendsOf
export const friendName:Record<string,string>={sixear:"오공",zhubajie:"팔계",shawujing:"오정"}
const taleOf=(t:Crossing)=>({...t,name:t.title.replace(/[^가-힣 ]/g,""),part:{n:t.chapter.n,hell:t.chapter.title,place:t.chapter.road,king:nameOfArt(castOf(t.n).boss),day:t.chapter.year,first:t.chapter.first},king:!!castOf(t.n).boss}) as unknown as Tale
export function lay(page:number){
 const t=crossingAt(page),step=page-t.first,end=t.lines.length-1,hell=t.chapter.n,c=castOf(t.n),king=!!c.boss&&(step===end||t.boss&&step===3)
 // Somebody bigger than the crowd stands on every page (대표 2026-12-28 "중대형은 나오지도않고"), and every other page is led by a giant of the crowd itself.
 const ranks=!c.named.length?0:king?1+Number(hell>=5):Math.min(3,1+Number(step>1)+Number(hell>=4&&step>3)),big=!king&&step%2===1
 return {page,tale:taleOf(t),step,hell,king,muk:false,big,ranks,trial:0,count:king?7+Math.floor(hell/2):8+Math.floor(hell*.7)+step%3+Number(step===end)*2,mobs:26+Math.floor(hell*3.6)+(step%2)*10,say:step&&step<end?t.lines[step]:""}
}
const paint=(a:string)=>"west-u-"+a+".webp"
export const castArt=(n:number)=>[...new Set([...castOf(n).crowd,...castOf(n).named,castOf(n).boss,...friendsOf(n),n===50||n===51?"sixear":""].filter(a=>a&&a!=="scene"))]
export const spriteOf=paint
export const warmNext=(n:number)=>{const t=book[n];return t&&!scene(t)?fetchArt(...castArt(t.n).map(paint)):Promise.resolve()}

// What stands in the way in each crossing is this book's own (westTrials.ts); nothing of the second volume's hells is used.
export {trials,shots}
export const rules=trials.rules
export const calls:Record<string,string>={sixear:"야, 이쪽이다!",zhubajie:"아이고, 같이 가!",shawujing:"내가 막겠소!"}
// The art of each master of a place: which pattern of the engine it is, and the name he shouts.
const arts:Record<string,[number,string]>={hunshi:[1,"큰 칼 내리긋기"],giant:[1,"선화도끼"],erlang:[1,"삼첨도"],tiger:[1,"범 발톱"],whitedragon:[10,"물기둥"],blackbear:[8,"흑영창"],zhubajie:[12,"아홉 날 쇠스랑"],tigervan:[1,"쌍칼"],weasel:[9,"삼매신풍"],shawujing:[10,"모래 물살"],zhenyuan:[9,"소매 속 건곤"],bone:[8,"백골 세우기"],wolf:[3,"강도 던지기"],silver:[10,"자금홍호로"],gold:[2,"파초선 불길"],lion:[10,"사자후"],redboy:[2,"삼매진화"],tuolong:[10,"검은 물"],tigerpriest:[1,"오뢰법"],goldfish:[10,"찬 물살"],unicornox:[7,"점강창"],ruyi:[3,"여의 갈고리"],scorpion:[6,"도마독"],sixear:[7,"가짜 여의봉"],fanlady:[9,"파초선"],bullking:[7,"혼철곤"],ninehead:[6,"아홉 머리의 독"],yellowbrow:[7,"낭아봉"],redpython:[6,"붉은 독"],goldmane:[2,"자금령"],centipede:[10,"천 개의 눈"],elephant:[1,"코 휘감기"],peng:[4,"붕새 깃"],whitedeer:[1,"반룡 지팡이"],diyong:[1,"쌍고검"],nanshan:[7,"쇠방망이"],yellowlion:[1,"사명산"],ninelion:[1,"아홉 입"],bihan:[8,"뿔 받기"],jaderabbit:[7,"절굿공이"]}
export const artsOf=(n:number)=>arts[castOf(n).boss]??[1,"내리긋기"] as [number,string]
export const tones={paper:"#efe3bf",ink:"#2a2118",red:"#b3261e",glow:"#c9782a",venom:"#2f7d6b",ice:"#3d5a80",gold:"#a8701a"}
export {ending}

// How the master of each place fights: a manner out of the first volume's manual, his own name for it, blows in a row, pause, force.
export const duels=`hunshi 큰칼휘두르기 sweep 2 1.6 1.1
giant 산쪼개기 crush 2 1.75 1.2
erlang 삼첨쇄도 fury 4 1.45 1.18
tiger 범덮치기 thrust 2 1.45 1.1
whitedragon 물살가르기 ride 2 1.4 1.12
blackbear 흑영창 guard 2 1.45 1.18
zhubajie 갈퀴쓸기 sweep 3 1.6 1.12
tigervan 껍데기벗기 bait 2 1.5 1.1
weasel 삼매신풍 wind 3 1.5 1.15
shawujing 월아산 hook 2 1.5 1.14
zhenyuan 소매펼치기 wind 2 1.6 1.2
bone 탈바꿈 bait 3 1.4 1.08
wolf 강도연격 flank 3 1.45 1.14
silver 칠성검 parry 2 1.45 1.14
gold 금빛칠성검 sweep 3 1.5 1.16
lion 사자후 roar 2 1.55 1.2
redboy 화첨창 thrust 3 1.4 1.14
tuolong 강철채찍 hook 3 1.45 1.12
tigerpriest 벼락부름 roar 2 1.55 1.12
goldfish 구리추 crush 2 1.6 1.16
unicornox 점강창 thrust 3 1.4 1.18
ruyi 여의갈고리 hook 3 1.45 1.1
scorpion 도마독 flank 3 1.4 1.15
sixear 가짜여의봉 fury 4 1.35 1.18
fanlady 파초선 wind 3 1.5 1.18
bullking 혼철곤 fury 4 1.4 1.2
ninehead 월아산돌기 flank 3 1.45 1.16
yellowbrow 낭아봉 crush 2 1.6 1.2
redpython 똬리감기 hook 2 1.5 1.16
goldmane 선화도끼 sweep 3 1.5 1.18
centipede 금빛쏘기 roar 2 1.55 1.18
elephant 코감기 hook 2 1.6 1.22
peng 구만리날개 ride 3 1.3 1.2
whitedeer 반룡지팡이 parry 2 1.5 1.12
diyong 쌍고검 flank 4 1.4 1.12
nanshan 쇠방망이 crush 2 1.6 1.16
yellowlion 네갈래삽 sweep 2 1.5 1.16
ninelion 아홉머리물기 fury 4 1.4 1.22
bihan 세뿔돌진 ride 3 1.35 1.18
jaderabbit 절굿공이 crush 3 1.5 1.14`.split("\n").map(r=>{const [art,title,pattern,count,delay,power]=r.split(" ");return {name:nameOfArt(art),title,pattern,count:+count,delay:+delay,power:+power}})
{const missing=rows.filter(r=>r[2]?.[0]&&!duels.some(d=>d.name===nameOfArt(r[2][0])));if(missing.length)throw Error("3권 대장 전법 누락 "+missing.map(r=>r[2][0]))}

// The fire boy is a child to look at: the blade never draws ink-blood from him.
export const dry=(n:number)=>castOf(n).boss==="redboy"
