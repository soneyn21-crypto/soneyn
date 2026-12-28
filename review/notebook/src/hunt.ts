import {state as s} from "./state"
import {saveKey} from "./keys"
import {player} from "./pace"
import {progress,costAt,xpAt} from "./progression"
import {bookWeapons} from "./registry"

// Hunting grounds. Each stands at a level, and everything in it (health, bite, pay) is read from what a traveller
// of that level carries, so a new ground is one more row. The deep never ends: every floor is fifty levels further down.
export type Ground={id:string,name:string,lv:number,boss:string,land:string}
const rows:[string,string,number,string,string][]=[
 ["zhuo","탁현 들판",1,"조성","peach"],["hulao","호로관",30,"화웅","city"],["luoyang","불타는 낙양",60,"송헌","blaze"],["wan","완성 진영",90,"장수","tent"],
 ["guandu","관도 벌판",120,"안량","grain"],["changban","장판파",150,"조홍","bridge"],["chibi","적벽 강변",180,"황개","ship"],["huarong","화용 숲길",210,"서황","forest"],
 ["hanzhong","한중 산성",240,"장합","ridge"],["yiling","이릉 숲",270,"서성","forest"],["wuzhang","오장원",300,"고순","tent"],["jiange","검각",340,"위연","ridge"],
 ["mianzhu","면죽 관문",390,"등애","city"],["jianye","건업 강구",450,"두예","ship"]
]
export const grounds:Ground[]=rows.map(([id,name,lv,boss,land])=>({id,name,lv,boss,land}))
const depth=(n:number):Ground=>({id:"deep"+n,name:"무명의 전장 "+n+"층",lv:450+50*n,boss:["여포","관우","장비","조운","마초"][(n-1)%5],land:["blaze","snow","tent","forest","city"][(n-1)%5]})
type Kept={at:string,kills:Record<string,number>,deep:number,day:number,quest:{at:string,done:number,boss:number,got:number}}
const key=saveKey+".hunt"
const kept:Kept={at:"",kills:{},deep:0,day:0,quest:{at:"",done:0,boss:0,got:0}}
try{Object.assign(kept,JSON.parse(localStorage.getItem(key)??"{}"))}catch{}
export const keepHunt=()=>{try{localStorage.setItem(key,JSON.stringify(kept))}catch{}}
export const groundOf=(id:string)=>grounds.find(g=>g.id===id)??(/^deep\d+$/.test(id)?depth(+id.slice(4)):undefined)
// The battle tells where it stands; asking it directly would tie the two files in a knot.
let waveNow=()=>1,fieldNow=()=>""
export const watchWave=(wave:()=>number,field:()=>string)=>{waveNow=wave;fieldNow=field}
export const hunting=()=>s.mode==="rush"&&fieldNow()?groundOf(fieldNow()):undefined
export const level=()=>progress(s.xp).level
// Where on the measured road a level belongs.
function reference(lv:number){
 const walked=Math.min(1,xpAt(Math.min(300,lv))/44900)*2600,tier=Math.min(3,Math.floor(walked/650)),p=player(tier,Math.max(1,walked-tier*650)),more=1+Math.max(0,lv-300)*.0008
 return {cut:p.cut*more,sweep:p.sweep*more,hp:p.hp*more,def:p.def*more}
}
let last="",ref=reference(1)
const at=(g:Ground)=>{if(last!==g.id){last=g.id;ref=reference(g.lv)}return ref}
export const huntHP=(g:Ground)=>Math.ceil(at(g).sweep*.95*(1+.02*Math.min(20,s.crowd?waveNow():1)))

export const huntSting=(g:Ground,def:number)=>{const p=at(g);return p.hp*.05/9*Math.max(.35,Math.min(2.2,1+(p.def-def)/Math.max(60,p.def)))}
export const huntBoss=(g:Ground)=>{const p=at(g);return {hp:Math.ceil(p.cut*8),atk:Math.round(p.def*.55+p.hp/13),def:Math.round(4+Math.min(300,g.lv)*.14)}}
// Pay per head. A ground far below one's level teaches little, though it still pays some coin.
export const worth=(g:Ground)=>{const gap=level()-g.lv;return gap<=20?1:Math.max(.08,1-(gap-20)/50)}
const steps=[100,500,2000,10000]
export const mastery=(g:Ground)=>steps.filter(n=>(kept.kills[g.id]??0)>=n).length
export const xpEach=(g:Ground)=>(g.lv<=300?.45+g.lv/480:costAt(g.lv)/(190+(g.lv-300)*.6))*worth(g)*(1+.05*mastery(g))
export const coinEach=(g:Ground)=>.2*(1+Math.min(900,g.lv)/100)*Math.max(.35,worth(g))*(1+.05*mastery(g))
let xpLeft=0,coinLeft=0
export function reward(g:Ground,heads:number,boss=false){
 xpLeft+=xpEach(g)*heads*(boss?25:1);coinLeft+=coinEach(g)*heads*(boss?30:1)
 const xp=Math.floor(xpLeft),coins=Math.floor(coinLeft);xpLeft-=xp;coinLeft-=coins
 kept.kills[g.id]=(kept.kills[g.id]??0)+heads
 const q=today();if(q.at===g.id)q.done+=heads;if(boss)q.boss++
 if(boss&&g.id.startsWith("deep"))kept.deep=Math.max(kept.deep,+g.id.slice(4))
 return {xp,coins}
}
const prize=(g:Ground)=>g.lv<60?1:g.lv<150?2:g.lv<270?3:4
export function drop(g:Ground){
 const rank=prize(g),pool=bookWeapons.filter(w=>w.grade===rank&&!s.ownedWeapons.has(w.id));if(!pool.length||Math.random()>[0,.12,.07,.04,.015][rank])return
 const w=pool[Math.floor(Math.random()*pool.length)];s.ownedWeapons.add(w.id);return w.name
}
const dayNow=()=>Math.floor((Date.now()+9*3600000)/86400000)
export const need={kills:200,boss:3}
function today(){if(kept.day!==dayNow()){kept.day=dayNow();kept.quest={at:suited().id,done:0,boss:0,got:0};keepHunt()}else if(!kept.quest.done&&!kept.quest.boss&&!kept.quest.got)kept.quest.at=suited().id;return kept.quest}
export const questGold=()=>Math.round(coinEach(groundOf(today().at)!)*400/10)*10
export const open=(g:Ground)=>level()>=g.lv-20
export function list(){
 const out=[...grounds];const floors=Math.max(kept.deep+1,Math.floor((level()+20-450)/50)+1);if(level()>=430||kept.deep)for(let n=Math.max(1,floors-12);n<=floors;n++)out.push(depth(n))
 return out
}
export const suited=()=>[...list()].reverse().find(g=>g.lv<=level()+5)??grounds[0]
export function chosen(){const g=groundOf(kept.at);return g&&open(g)?g:suited()}
// Nothing chosen means the endless trial, the only war that is ranked.
let trial=false
export const setTrial=(on:boolean)=>{trial=on}
export const huntField=()=>trial?"":chosen().id
export function choose(g:Ground|undefined){kept.at=g?.id??"";keepHunt()}
// The board shown before a hunt.
export function board(pick:(g:Ground)=>void,paid:(gold:number,tickets:number)=>void){
 const box=document.createElement("section"),now=chosen(),lv=level();box.id="huntBoard"
 const q=today(),aim=groundOf(q.at)!
 const quest=document.createElement("div");quest.className="huntQuest"
 const rowsOf:[string,number,number,number][]=[[aim.name+"에서 "+need.kills+"명 처치",q.done,need.kills,1],["우두머리 "+need.boss+"명 격파",q.boss,need.boss,2]]
 for(const [text,done,all,bit] of rowsOf){
  const b=document.createElement("button"),got=!!(q.got&bit);b.type="button";b.disabled=got||done<all
  b.innerHTML="<span></span><b></b>";b.dataset.state=got?"got":done>=all?"ready":"going";b.querySelector("span")!.textContent=text;b.querySelector("b")!.textContent=got?"받음":done>=all?"보상 받기":Math.min(done,all)+" / "+all
  b.onclick=()=>{if(q.got&bit)return;q.got|=bit;keepHunt();paid(questGold(),bit===2?2:0);box.replaceWith(board(pick,paid))};quest.append(b)
 }
 const ul=document.createElement("div");ul.className="huntList"
 for(const g of list()){
  const b=document.createElement("button"),can=open(g),gap=g.lv-lv;b.type="button";b.disabled=!can;b.setAttribute("aria-pressed",String(g.id===now.id))
  b.dataset.fit=!can?"shut":gap>5?"hard":worth(g)<.6?"easy":"good"
  const name=document.createElement("b"),tag=document.createElement("em"),pay=document.createElement("small"),m=mastery(g)
  name.textContent=g.name;tag.textContent="Lv."+g.lv;pay.textContent=!can?"Lv."+(g.lv-20)+"부터":"100명당 경험치 "+Math.round(xpEach(g)*1000).toLocaleString("ko-KR")+" · 금화 "+Math.round(coinEach(g)*100)+(m?" · 숙련 "+m:"")
  b.append(name,tag,pay);b.onclick=()=>{choose(g);pick(g)};ul.append(b)
 }
 // Two things live on this board and each says what it is (대표 2026-12-25: 구분 좀 해).
 const head=(t:string)=>{const h=document.createElement("h3");h.className="huntHead";h.textContent=t;return h}
 const hint=document.createElement("small");hint.className="huntHint";hint.textContent="밀어서 더 보기"
 box.append(head("오늘의 임무"),quest,head("사냥터 고르기"),ul,hint)
 // The chosen ground is shown whole at the top of the list: no row is left cut in half.
 // A row that goes on past the edge fades there, so it reads as "more this way" and not as a cut line.
 const edges=()=>{const up=ul.scrollTop>3,down=ul.scrollTop+ul.clientHeight<ul.scrollHeight-3;ul.classList.toggle("up",up);ul.classList.toggle("down",down);hint.textContent=down?"밀어서 더 보기":up?"위로 밀면 이전 사냥터":"";hint.hidden=!up&&!down}
 ul.onscroll=edges
 requestAnimationFrame(()=>{const on=ul.querySelector<HTMLElement>("[aria-pressed=true]"),prev=on?.previousElementSibling as HTMLElement|null;if(on)ul.scrollTop=(prev??on).offsetTop;edges()});return box
}
