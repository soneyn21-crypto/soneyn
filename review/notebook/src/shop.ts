import {adFree} from "./shopPlan"
import {underlay} from "./goods"
import {blockWait} from "./guard"
import {volume} from "./volume"
import {soulMight} from "./soul"
import {night,nightTier} from "./night"
import {loan} from "./loan"
import {shopOpen} from "./payment.js"
import {coatIds,coatOf,coatReady,warmCoat} from "./coats"
import {onShelf} from "./volume"
import {foldedReady,foldedArt,gallops,runAt} from "./folded"
import {TOOLS,PAGES,deskWon,toolReady,paintToolHit,inkNumber,layPage,syncPage} from "./desk"
import {along,ease,formOf,strokesOf} from "./forms"
import {seatDecoded,seatOf,seatOfLook,warmRiders} from "./riding"
import {outburst} from "./release"
import {SLASHES,slashReady,premiumSlash,paintForm,warmSlash,warmStrip,currentSlash} from "./slashes"
import {bladeInk} from "./bladeInk"
import {sweep} from "./ink"
import {gold} from "./currency"
import {isPurse,paintPurse} from "./purse"
import {progress} from "./progression"
import {special,keep,vouchers,grantEarnedCosmetics,unlockLabel,offer,setLookCounter} from "./shopPlan"
import {affinity,schoolOf,reachGain,roundStat} from "./affinity"
import {count} from "./orders"
import {steelSheets} from "./armament"
import {drawLook,heroSheets} from "./castArt"
import {limited,legendary,legendRole,soldLooks} from "./registry"
import {drawMyth,mythic,warmMyth} from "./myth"
import {canWatch,watch,leftToday} from "./benefits"
import {effectButton} from "./effectShop"
import {bundleButton as sets,buyOne as one,buyAll as all,buyPlain,bill} from "./bundle"
import {markGoods,unveilNew} from "./unveil"
import {counter} from "./checkout"
import {pay} from "./patron"
import {setButton} from "./setPreview"
import {collectionList,collections,checklist} from "./regalia"
import {headDecoded,amount,bonus,powerOf,free,parts,levelOf,partName,kitPieces,slotArt,growthPanel} from "./growth"
import {warhorse} from "./officers"
import {honors,marks} from "./honors"
import {inscription,chance,artOf,depthOf,artWait} from "./signature"
import {battles} from "./story"
import {gate} from "./spoils"
import {pieceWon} from "./tariff.js"
import {arrange,byVolume,wingOf} from "./shelves"
import {retiredHorse,mountStats,ownsHorse,horses,extras,active,rewards} from "./relics"
import {dashTrail,trailLines,deskTrails,trailReady} from "./trails"

import {family,strike} from "./engine"
import {AudioFX} from "./audio"
let filter="전체",skinFilter="전체"
const eventShop:{title:string,endsAt:number}={title:"이계의 검객",endsAt:Infinity}
function eventClosed(){return Date.now()>=eventShop.endsAt}
import {protection} from "./forge"
import {masterSteel} from "./masterSteel"
import {person,weapon} from "./art"
import { state } from "./state"
import {products} from "./tariff.js"
import { trailGrades, bookWeapons, gradeNames, TRAILS, grips, duelBlade, WEAPONS, SKINS, ARMORS, SHIELDS } from "./registry"
counter("page",(id,r)=>{
 if(!PAGES.some(p=>p.id===id))return false
 pay(r.price);state.ownedTrails.add("page-"+id);state.desk={...state.desk,page:id};syncPage();return true
})

export const styles=[
 ["표준","기본 성능"],["속공","간격 −18% · 속도 +8% · 공격 −15%"],
 ["강타","밀기 +24% · 공격 +12% · 간격 +20% · 속도 −9%"],
 ["돌격","사거리 +5 · 이동 거리 +16% · 방어 −5 · 밀기 −18%"],
 ["파갑","방어 관통 +40% · 공격 −6% · 거리 −10%"],
 ["수비","방어 +6 · 간격 +8% · 거리 −8%"]
]
export function tuned(w:typeof WEAPONS[number],rank=state.upgrades[w.id]||0){
 const style=state.tuning[w.id]
 const mod=style==="속공"?[.85,0,.82,1.08,1,1,0,0]:
   style==="강타"?[1.12,0,1.2,.91,1,1.24,0,0]:
   style==="돌격"?[1,-5,1,1,1.16,.82,5,0]:
   style==="파갑"?[.94,0,1,1,.9,1,0,.4]:
   style==="수비"?[1,6,1.08,1,.92,1,0,0]:[1,0,1,1,1,1,0,0]
 return {...w,rank,atk:Math.round(w.atk*mod[0])+rank+Math.min(5,rank),def:Math.max(0,w.def+mod[1]+Math.floor(rank/5)),recovery:w.recovery*mod[2],speed:w.speed*mod[3],travel:w.travel*mod[4],knockback:w.knockback*mod[5],reach:w.reach+mod[6],pierce:mod[7]}
}
// Reinforcement belongs to the slot, so a better armour keeps every step already paid for.
export const maxPlus=50
export type Plate="armor"|"shield"
export const plus=(slot:Plate)=>Math.min(maxPlus,state.upgrades["@"+slot]||0)
export const plusCost=(rank:number)=>20+8*rank
export function getStats(load=loadout()) {
  const {kit}=load
  const w=tuned(WEAPONS.find(x=>x.id===load.equippedWeapon)??bookWeapons[0])
  const level=progress(state.xp).level,flat=Math.min(volume.maxLevel,level)
  const school=state.mode==="battle"?undefined:schoolOf.get(w.id)
  const rates=affinity(w.id)
  function trained(key:"might"|"guard"|"speed"|"skill"|"force"){
    return bonus(key,kit)-amount(key)+amount(key)*(school?rates[key]:1)
  }
  if(school){
    w.reach=roundStat((w.reach+reachGain(w.id,amount("range")))*(1+.15*(1-.4**count("reach"))))
    if(school==="blunt")w.pierce=1-(1-w.pierce)*.75
  }
  w.speed*=1+trained("speed")*.005;w.recovery*=1-trained("skill")*.005;w.knockback*=1+trained("force")*.01
  if(load.mount&&state.mode!=="battle"){
    const {speed,travel,brace}=mountStats(load.horse)
    w.speed*=1+speed/100;w.travel*=1+travel/100;w.mass/=1-brace/100
  }
  const s = SKINS.find(x => x.id === load.equippedSkin) || SKINS[0];
  const a = ARMORS.find(x => x.id === load.equippedArmor) || ARMORS[0];
  // Keep the preferred shield in the save while both hands are occupied.
  const shield=grips[w.id]==="한손"&&state.ownedShields.has(load.equippedShield)
    ? SHIELDS.find(x=>x.id===load.equippedShield)??SHIELDS[0] : SHIELDS[0]
  const atk=Math.round((Math.round(trained("might"))+w.atk+a.atk+Math.floor((flat-1)/4))*(state.mode==="battle"?1:soulMight()))
  const worn=state.mode==="battle"?0:(a.def?plus("armor"):0)+(shield.def?plus("shield"):0)
  const def=worn+Math.round(trained("guard"))+w.def+a.def+shield.def+(load.cape?3:0)+Math.floor((flat-1)/5)
  const hp=110+def+(load.mount?8:0)+bonus("life",kit)*3
  // Same hit formula as combat. Mix armored duels and unarmored troops.
  const art=depthOf(w.id)?artOf(w.id):undefined,proc=chance(w.rank)/100
  const hit=(armor:number)=>.7*strike({...w,school,atk},armor,1.2,false,true)+.3*strike({...w,school,atk},armor,1.2,true,false)
  const strength=(hit(20)+hit(0))*.5
  const tempo=1/(.52+w.recovery)
  const mobility=Math.sqrt(w.speed*w.travel)
  const agility=tempo*mobility*(1+w.reach/160)
  const guard=hp*(1+Math.min(90,def)*.005)*(1+shield.blockPct*.0015)
  const output=strength*(.65+.35*tempo)*(art?1+art.bonus*depthOf(w.id)*proc/(1+artWait(w.id)*proc):1)
  const utility=1+.07*Math.min(1.5,mobility)+.035*Math.min(1.6,w.knockback)+w.reach*.001
  const power=Math.round(500*utility*Math.sqrt(guard*output))
  const ratings={power,strength,agility,guard}
  return {
    ratings,shield,atk,def,level,power,hp,
    weapon: {...w,school,blockPct:shield.blockPct},
    skin: s,
    armor: a
  };
}


type EquipmentStats=ReturnType<typeof getStats>
const statsLabel=(stats:EquipmentStats)=>"공격 "+stats.atk+" · 방어 "+stats.def
let previousStats:EquipmentStats|undefined,lastPowerReport:string[]=[]
const whole=(parts:string[])=>parts.map(text=>{const b=document.createElement("b");b.className="whole";b.textContent=text;return b})
function powerChange(stats:EquipmentStats,action=""){
 const before=previousStats
 previousStats=stats
 if(!before||!document.body.classList.contains("shopping"))return
 const change=Math.round((stats.weapon.speed/before.weapon.speed-1)*1000)/10
 const delta=stats.atk-before.atk||stats.def-before.def||change
 if(!delta&&!action)return
 document.querySelector(".saleNote")?.remove()
 const msg=document.createElement("div")
 msg.className="saleNote";msg.role="status";msg.dataset.direction=delta>=0?"up":"down"
 const show=(label:string,old:number,next:number)=>label+" "+old+(old===next?"":" → "+next)
 // Each figure stays whole; a narrow phone breaks between them, never inside one.
 const figures=[show("공격",before.atk,stats.atk),show("방어",before.def,stats.def)]
 msg.append(...whole(figures))
 const sub=document.createElement("small")
 sub.textContent=change?"속도 "+(change>0?"+":"")+change+"%":action
 lastPowerReport=sub.textContent?[...figures,sub.textContent]:figures
 AudioFX.check()
 if(sub.textContent)msg.append(sub)
 document.body.append(msg)
 setTimeout(()=>msg.remove(),2450)
}
export function updateHud() {
  const real=getStats()
  if(state.mode!=="battle")powerChange(real)
  const st = state.mode==="battle"?duelBlade:real;
  document.getElementById("stageBadge")!.textContent = loan.on?"훗날":night.on?["이지 ","노말 ","하드 ","헬 "][nightTier()]+"P."+night.page:document.body.classList.contains("shopping")?state.inventory?"장비":"상점":state.mode==="rush"?"전쟁":state.mode==="battle"?"1 vs 1":(state.mode==="solo"?["이지 ","노말 ","하드 ","헬 "][state.difficulty]:"")+`P.${state.stage}`;
  document.getElementById("coinsBadge")!.textContent = gold(state.coins);
  document.getElementById("gemsBadge")!.textContent = "보석 "+state.diamonds.toLocaleString("ko-KR");
  document.getElementById("statsBadge")!.textContent = "공격 "+st.atk+" / 방어 "+st.def;
}

function information(label:string,body:string){
  const button=document.createElement("button")
  button.type="button";button.className="gearInfo"
  button.setAttribute("aria-label",label+" 상세 정보")
  button.setAttribute("aria-haspopup","dialog")
  button.innerHTML='<span aria-hidden="true">i</span>'
  button.onclick=()=>{
    const modal=document.createElement("dialog")
    modal.className="paperInfo";modal.setAttribute("aria-label",label)
    modal.innerHTML="<h3>"+label+"</h3>"+body+"<button>닫기</button>"
    modal.querySelector("button")!.onclick=()=>modal.close()
    modal.onclose=()=>modal.remove()
    document.body.append(modal);modal.showModal()
  }
  return button
}

function appendEquipment(container:HTMLElement,card:HTMLButtonElement,name:string){
  if(state.inventory){container.append(card);return}
  const details=Array.from(card.querySelectorAll(".handling"))
  const body=details.map(node=>node.outerHTML).join("")
  details.forEach(node=>node.remove())
  const wrap=document.createElement("div");wrap.className="gearItem"
  wrap.append(card,information(name,body));container.append(wrap)
}
const shelves=["도","검","창","언월도","기타","투구","장갑","신발","장신구","망토와 날개","일반 갑옷","명장 갑옷","둥근 방패","긴 방패","방패 해제","전투마","특별 탈것","기본","명장","이벤트"]
const shelve=(card:HTMLElement,kind:string,strength:number)=>{card.dataset.series=kind;card.dataset.strength=String(strength)}
// Keepsake weapons were never on the price list, so they take the grade of whatever fights like them.
function rankOf(power:number){
  const mean=[0,1,2,3,4].map(g=>{const same=bookWeapons.filter(w=>w.grade===g);return same.reduce((n,w)=>n+w.atk*2+w.def,0)/same.length})
  return mean.reduce((best,v,g)=>Math.abs(v-power)<Math.abs(mean[best]-power)?g:best,0)
}
function groupByGrade(container:HTMLElement){
  if(state.inventory)return
  const cards=Array.from(container.querySelectorAll<HTMLElement>(".item-card"))
  const locked=cards.filter(card=>card.dataset.locked==="true")
    .sort((a,b)=>Number(a.dataset.unlock??Infinity)-Number(b.dataset.unlock??Infinity))
  const extra=new Set(locked.slice(3))
  const more=document.createElement("button")
  more.className="showLocked"
  const rows=cards.map(card=>card.closest<HTMLElement>(".gearItem")??card)
  const fragment=document.createDocumentFragment()
  function display(show:boolean){
    container.querySelectorAll(".gradeHeading,.seriesTitle").forEach(node=>node.remove())
    const shelfOrder=[...new Set(cards.map(card=>card.dataset.series??""))].sort((a,b)=>shelves.indexOf(a)-shelves.indexOf(b))
    for(const category of shelfOrder){
      const visible=cards.filter(card=>(card.dataset.series??"")===category&&(show||!extra.has(card)))
      if(!visible.length)continue
      const named=category&&category!=="이벤트"&&!visible.some(card=>card.dataset.strength)
      if(category&&!named){
        const label=document.createElement("h3");label.className="seriesTitle"
        label.textContent=category==="이벤트"?"이벤트 · "+eventShop.title+(eventClosed()?" (종료)":""):category
        fragment.append(label)
      }
      // One kind per shelf. Inside a shelf the list runs from weak to strong.
      if(category&&visible.some(card=>card.dataset.strength)){
        visible.sort((a,b)=>Number(a.dataset.strength)-Number(b.dataset.strength))
        fragment.append(...visible.map(card=>rows[cards.indexOf(card)]))
        continue
      }
      for(const grade of [0,1,2,3,4,5]){
        const group=visible.filter(card=>Number(card.dataset.grade)===grade)
        if(!group.length)continue
        const heading=document.createElement("h3")
        heading.className="gradeHeading";heading.dataset.tier=String(grade)
        heading.dataset.name=(named?category+" · ":"")+(gradeNames[grade]??"특별 외형")
        heading.textContent=heading.dataset.name+" "+group.length
        fragment.append(heading,...group.map(card=>rows[cards.indexOf(card)]))
      }
    }
    for(const card of extra)if(!show)rows[cards.indexOf(card)].remove()
    if(extra.size){
      more.setAttribute("aria-expanded",String(show))
      more.textContent=show?"잠긴 장비 접기":"더 보기 · 잠긴 장비 "+extra.size+"개"
      fragment.append(more)
    }
    container.append(fragment)
  }
  more.onclick=()=>display(more.getAttribute("aria-expanded")!=="true")
  display(false)
}
function checkout(card:HTMLButtonElement,name:string,cost:number,own:()=>void,equip:()=>void,lock?:ReturnType<typeof gate>,stage=0){
 if(!card.isConnected||document.querySelector("#checkout[open]"))return
 document.querySelector("#checkout")?.remove()
 const at=lock?.stage??stage
 const remaining=Math.max(0,(lock?.need??0)-(lock?.progress??0))
 const cleared=Math.max(state.unlocked,...state.routes)>at
 const event=card.dataset.series==="이벤트"
 const available=cleared&&!remaining&&!(event&&eventClosed())
 const missing=Math.max(0,cost-state.coins)
 const d=document.createElement("dialog")
 d.id="checkout";d.className="paperInfo"
 const add=(tag:string,text:string)=>{const el=document.createElement(tag);el.textContent=text;d.append(el);return el}
 add("h3",name)
 if(event)add("p",eventClosed()?"이벤트 교환 종료":"이벤트 · "+eventShop.title+" | 장비별 재화 확인")
 const preview=card.dataset.item&&setButton(card.dataset.item)
 if(preview)d.append(preview)
 add("strong",!available?"교환 잠김":missing?"금화 부족":"교환 가능")
 if(at)add("p","P."+at+" "+(lock?.name??"")+" "+(cleared?"클리어 완료":"클리어 필요"))
 if(lock?.need){
   add("p",lock.name+" 인장 "+lock.progress+" / "+lock.need+(remaining?" · "+remaining+"개 부족":" · 충족"))
   add("small",remaining?"스토리에서 "+lock.name+" 격파 시 1~2개 획득":"교환해도 인장은 유지됩니다.")
 }
 add("p",gold(cost)+" 필요 · 보유 "+state.coins.toLocaleString("ko-KR"))
 if(missing)add("b",gold(missing)+" 부족")
 const close=add("button",available&&!missing?"취소":"상점으로")
 close.id="closeOrder";close.onclick=()=>d.close()
 if(available&&!missing){
   const confirm=add("button","교환하기 · "+gold(cost))
   confirm.id="confirmBuy"
   d.insertBefore(confirm,close)
   close.style.cssText="background:transparent;color:#194897;border:1px solid;margin-top:6px"
   confirm.onclick=()=>{
     if(!d.open||!card.isConnected||!state.paused||state.mode==="battle"||state.coins<cost)return
     if(!confirm.isConnected||event&&eventClosed())return
     state.coins-=cost;own()
     const persist=()=>{
       updateHud();renderShop()
       document.getElementById("gearSummary")!.dispatchEvent(new Event("change"))
     }
     persist()
     d.replaceChildren()
     add("h3",name+" 교환 완료")
     add("p","남은 "+gold(state.coins))
     add("strong","지금 바로 장착할까요?")
     const wear=add("button","바로 장착")
     if(state.activeTab==="shields"&&grips[state.equippedWeapon]!=="한손"){wear.hidden=true;wear.style.display="none";d.querySelector("strong")!.textContent="양손 무기 착용 중 · 한손 무기로 바꾼 후 장착하세요."}
     wear.id="wearNow"
     wear.onclick=()=>{if(d.open){d.close();equip();const now=getStats();powerChange(now,'장착 완료');persist()}}
     close.textContent="나중에";d.append(close);close.focus()
   }
 }
 document.body.append(d);d.onclose=()=>d.remove();d.showModal()
}
// Coins never fail here. Weapon tickets carry the gamble, armour carries the saving.
function plating(slot:Plate){
  const box=document.createElement("section");box.id="plating"
  const rank=plus(slot),cost=plusCost(rank),name=slot==="armor"?"갑옷":"방패"
  const head=document.createElement("strong");head.textContent=name+" 강화 +"+rank
  const note=document.createElement("small");note.textContent=rank<maxPlus?"방어 +1 · 갈아입어도 유지":"최고 단계"
  const b=document.createElement("button");b.id="plate"
  b.disabled=rank>=maxPlus||state.coins<cost
  b.textContent=rank>=maxPlus?"완료":state.coins<cost?gold(cost-state.coins)+" 부족":gold(cost)+"로 강화"
  b.onclick=()=>{
    if(!b.isConnected||plus(slot)!==rank||state.coins<cost)return
    state.coins-=cost;state.upgrades["@"+slot]=rank+1
    updateHud();renderShop()
    document.getElementById("plating")?.animate?.([{transform:"scale(1.03)"},{transform:"scale(1)"}],220)
  }
  box.append(head,note,b);return box
}
export function renderShop(){
  drawShop();arrange(document.getElementById("shopItems")!,renderShop)
}
function drawShop() {
  grantEarnedCosmetics()
  
  const container = document.getElementById("shopItems")!;
  container.innerHTML = "";
  document.querySelector(".shop-panel > .shopPreviews")?.remove()
  if(!state.inventory&&state.activeTab!=="special"){
    const previews=document.createElement("div")
    previews.className="shopPreviews"
    if(wingOf(state.activeTab)==="꾸미기"){if(shopOpen)previews.append(bundleButton(keep,renderShop))}
    else previews.append(setButton()!,effectButton())
    document.querySelector(".shop-tabs")!.before(previews)
  }
  const cuts=new Set(SLASHES.filter(s=>s.id==="pen"||s.id==="first"||state.ownedTrails.has("cut-"+s.id)).map(s=>s.id))
  const [list,ownedSet,slot] = state.activeTab==="weapons"?[WEAPONS,state.ownedWeapons,"equippedWeapon"] as const:
    state.activeTab==="skins"?[SKINS,state.ownedSkins,"equippedSkin"] as const:
    state.activeTab==="slashes"?[SLASHES,cuts,"equippedSlash"] as const:
    state.activeTab==="trails"?[TRAILS,state.ownedTrails,"equippedTrail"] as const:
    state.activeTab==="shields"?[SHIELDS,state.ownedShields,"equippedShield"] as const:
    [ARMORS,state.ownedArmor,"equippedArmor"] as const
  const equipped=getStats()
  const summary=document.getElementById("gearSummary")!
  const opened=summary.querySelector<HTMLElement>("[data-fold][aria-expanded=true]")?.dataset.fold
  summary.replaceChildren()
  document.querySelector(".shop-panel > .gearInfo")?.remove()
  document.querySelector(".shop-panel h2")!.textContent=state.inventory?"내 장비":"상점"
  if(!state.inventory&&state.activeTab==="special")return special(container,paintGift)
  if(state.inventory){
    const canvas=document.createElement("canvas")
    canvas.width=690;canvas.height=552
    heroPortrait(canvas)
    const desc=document.createElement("strong")
    const details=[state.showSkin?equipped.skin.name:"무명 장수",equipped.weapon.name,"공격 "+equipped.atk+"  방어 "+equipped.def,"체력 "+(equipped.hp*100).toLocaleString("ko-KR")].join("\n")
    const stats=details+"\n"+affinity(equipped.weapon.id).edge+" · 사거리 "+equipped.weapon.reach+"\nLv."+equipped.level
    const detail=information("내 능력치",'<div>'+stats.replaceAll("\n","<br>")+'<br>'+[equipped.armor.name,equipped.shield.id==="bare"?"방패 없음":equipped.shield.name,TRAILS.find(t=>t.id===state.equippedTrail)?.name,active("mount")?horses[state.horse][0]:"도보"].join(" · ")+'</div>'+inscription(equipped.weapon.id,equipped.weapon.rank))
    document.querySelector(".shop-panel h2")!.after(detail)
    desc.innerHTML='<small>Lv. '+equipped.level+'</small><b>'+statsLabel(equipped)+'</b>'+equipped.weapon.name+(equipped.weapon.rank?' <em>+'+equipped.weapon.rank+'</em>':'')
    const refresh=()=>{updateHud();renderShop()}
    const rack=document.createElement("section")
    rack.className="rack"
    const model=document.createElement("div");model.className="paperDoll";model.append(canvas,desc);rack.append(model)
    const goPart=(id:string)=>{
      const target=id==="cape"?id:id+"-"
      if(!Array.from(state.ownedParts).some(key=>key.startsWith(target))&&!(id==="cape"&&Math.max(state.unlocked,...state.routes)>3))document.getElementById("store")!.click()
      document.querySelector<HTMLButtonElement>('[data-tab="parts"]')!.click()
      document.querySelector<HTMLElement>('[data-item^="'+target+'"]')?.scrollIntoView({block:"center"})
    }
    const cells=[
      ["투구",0],["무기","weapons"],["갑옷","armor"],["방패","shields"],["장갑",1],["망토","cape"],["신발",2],["장신구",3]
    ] as const
    for(const [label,part] of cells){
      const btn=document.createElement("button")
      const icon=document.createElement("canvas");icon.width=icon.height=120
      const pen=icon.getContext("2d")!
      let name=""
      if(typeof part==="number"){
        const tier=levelOf(parts[part][0])
        if(tier){name=partName(part,tier);pen.translate(60,60);pen.scale(.84,.84);pen.translate(-60,-60);slotArt(pen,part,tier)}
        btn.onclick=()=>goPart(parts[part][0])
      }else if(part==="cape"){
        if(active("cape")){name="홍련 망토";pen.translate(112,47);pen.scale(2.55,2.55);extras(pen,0,true,"cape")}
        btn.onclick=()=>goPart("cape")
      }else{
        if(part==="weapons"){name=equipped.weapon.name;pen.scale(.2,.2);pen.translate(0,55);drawItem(pen,equipped.weapon.id)}
        else{
          const piece=part==="armor"?equipped.armor:equipped.shield
          pen.translate(60,60)
          if(protection(pen,piece.id,108))name=piece.name

        }
        btn.onclick=()=>{document.querySelector<HTMLButtonElement>('[data-tab="'+part+'"]')!.click();document.querySelector(".shop-tabs")!.scrollIntoView({block:"start"})}
      }
      if(!name){pen.setTransform(1,0,0,1,0,0);pen.strokeStyle="#19489780";pen.lineWidth=5;pen.stroke(new Path2D("M33 60H87M60 33V87"))}
      btn.dataset.slot=label;btn.title=name||label;btn.setAttribute("aria-label",label+" "+(name||"비어 있음"))
      btn.append(icon,document.createTextNode(label))
      rack.append(btn)
    }
    const dress=document.createElement("div")
    dress.className="dress"
    for(const show of [false,true]){
      const b=document.createElement("button")
      b.id=show?"showSkin":"showGear";b.textContent=show?"스킨 · "+equipped.skin.name:"장비 모습"
      b.setAttribute("aria-pressed",String(state.showSkin===show))
      b.onclick=()=>{state.showSkin=show;refresh()}
      dress.append(b)
    }
    summary.append(dress,rack)
    if(lastPowerReport.length){
      const note=document.createElement("div");note.className="lastPower"
      note.append(...whole(lastPowerReport));summary.append(note)
    }
    summary.append(quickEquip(refresh),collectionList(refresh))

    const seal=document.createElement("select")
    seal.className="tune";seal.id="seal";seal.setAttribute("aria-label","전장 칭호와 낙인")
    seal.add(new Option("전장 낙인 없음","-1"))
    honors.forEach((name,i)=>{
      const opt=new Option("칭호 · "+name+"  / 전쟁 "+marks[i]+"파 돌파",String(i))
      opt.disabled=state.warClear<marks[i];seal.add(opt)
    })
    seal.value=String(state.sealIndex)
    seal.onchange=()=>{state.sealIndex=Number(seal.value);updateHud()}
    if(state.activeTab==="skins"&&state.warClear>=marks[0])summary.append(seal)
    const tune=document.createElement("div")
    tune.className="tune";tune.id="gearFold1"
    const id=equipped.weapon.id
    const selected=state.tuning[id]||"표준"
    tune.innerHTML="<b>전투 방식 · "+selected+"</b>　"+styles.find(v=>v[0]===selected)?.[1]
    const row=document.createElement("div")
    for(const [name,trade] of styles){
      const b=document.createElement("button")
      b.textContent=name;b.dataset.tune=name
      const gain=document.createElement("small");gain.textContent=trade.replaceAll(" · ","\u00a0· ");b.append(gain)
      b.setAttribute("aria-pressed",String(name===selected))
      b.onclick=()=>{state.tuning[id]=name;updateHud();renderShop()}
      row.append(b)
    }
    const rank=equipped.weapon.rank
    tune.append(row)
    const guide=document.createElement("small");guide.textContent="이 무기에만 적용 · 무료로 변경 가능";tune.append(guide)
    const misses=state.misses[id]||0
    const odds=Math.min(100,Math.max(40,100-rank*10)+misses*15)
    const cost=rank<5?1:rank<15?2:rank<30?3:4
    const next=tuned(WEAPONS.find(w=>w.id===id)!,rank+1)
    const forge=document.createElement("section")
    forge.id="smith"
    forge.innerHTML='<header>무기 강화 <span>강화권 '+state.tickets+'장</span></header>'+
      '<div class="rankline">'+equipped.weapon.name+'　+'+rank+' → <b>+'+(rank+1)+'</b></div>'+
      inscription(id,rank,true)+
      '<div>무기 공격 '+equipped.weapon.atk+' → '+next.atk+'　방어 '+equipped.weapon.def+' → '+next.def+'</div>'+
      '<div class="chance"><span style="width:'+odds+'%"></span></div>'+
      '<div>성공 '+odds+'% · '+cost+'장 필요 · 실패해도 단계 유지</div>'
    const preview=document.createElement("canvas");preview.width=600;preview.height=468;preview.className="forgeArt"
    drawItem(preview.getContext("2d")!,id);forge.querySelector("header")!.after(preview)
    const upgrade=document.createElement("button")
    upgrade.id="upgrade"
    upgrade.disabled=state.tickets<cost
    upgrade.textContent=upgrade.disabled?"강화권 "+(cost-state.tickets)+"장 더 모으기":"강화하기　+"+(rank+1)+" 도전"
    upgrade.onclick=()=>{
      if(state.tickets<cost||!upgrade.isConnected)return
      state.tickets-=cost
      const ok=Math.random()*100<odds
      if(ok)state.upgrades[id]=rank+1
      state.misses[id]=ok?0:misses+1
      updateHud();renderShop()
      const said=document.getElementById("forgeResult")!;said.textContent=ok?"성공! +"+(rank+1)+" · 무기 공격 "+next.atk:"실패 · +"+rank+" 유지 · 다음 성공률 "+Math.min(100,odds+15)+"%"
      if(!ok&&canWatch("forge")){
        const back=document.createElement("button");back.type="button";back.id="forgeBack";back.textContent=(adFree()?"":"광고 보고 ")+"강화권 "+cost+"장 되찾기 · 오늘 "+leftToday("forge")+"번"
        back.onclick=async()=>{back.disabled=true;if(!await watch("forge")){back.disabled=false;return}state.tickets+=cost;updateHud();renderShop();document.getElementById("forgeResult")!.textContent="강화권 "+cost+"장을 되찾았습니다"}
        said.after(back)
      }
    }
    const result=document.createElement("div")
    result.id="forgeResult";result.setAttribute("role","status")
    result.textContent="실패 시 강화권 소모 · 성공률 +15%p"
    forge.append(upgrade,result)
    {
      const pass=document.createElement("button");pass.id="passUpgrade"
      pass.textContent=vouchers()>=3?"전수권 3장 · 확정 +1":"전수권 "+vouchers()+"/3 · 확정 +1"
      pass.disabled=vouchers()<3
      pass.onclick=()=>{
       if(!pass.isConnected||vouchers()<3)return
       state.trialBook.spent+=3;(state.trialBook.ranks??={})[id]=rank+1;state.upgrades[id]=rank+1;state.misses[id]=0
       updateHud();renderShop()
       document.getElementById("forgeResult")!.textContent="전수권 3장 사용 · 확정 +"+(rank+1)
      }
      forge.append(pass)
      const note=document.createElement("small");note.textContent="장수 격파 "+(5-(state.trialBook.bosses??0)%5)+"승 후 무료 전수권 1장";forge.append(note)
    }
    const alternatives=WEAPONS.filter(w=>w.id!==id&&state.ownedWeapons.has(w.id)&&(state.upgrades[w.id]||0)!==rank)
    if(alternatives.length){
      const pick=document.createElement("select")
      pick.setAttribute("aria-label","강화 단계 교환 대상")
      pick.add(new Option("강화 단계 맞교환 · 무료",""))
      for(const w of alternatives)pick.add(new Option(w.name+" +"+(state.upgrades[w.id]||0),w.id))
      const swap=document.createElement("button")
      swap.hidden=true
      pick.onchange=()=>{
        swap.hidden=!pick.value
        swap.textContent="단계와 실패 보정 교환　+"+rank+" ⇄ +"+(state.upgrades[pick.value]||0)
      }
      swap.onclick=()=>{
        const target=pick.value
        if(!swap.isConnected||!state.ownedWeapons.has(target))return
        for(const map of [state.upgrades,state.misses,...(state.trialBook.ranks?[state.trialBook.ranks]:[])])[map[id],map[target]]=[map[target]||0,map[id]||0]
        updateHud();renderShop()
        document.getElementById("forgeResult")!.textContent="강화 단계와 실패 보정을 교환했어요."
      }
      forge.append(pick,swap)
    }
    const raids=document.createElement("select")
    raids.setAttribute("aria-label","강화권 장수전 선택")
    raids.add(new Option("강화권 얻기 · 장수전 선택",""))
    // Grouped by what they pay, best first, and the latest dozen of each: the rest teach the same and only made the list long.
    const shelf=new Map<number,HTMLOptGroupElement>()
    for(let i=Math.min(battles.length,Math.max(state.unlocked,...state.routes));i>0;i--){
      const o=battles[i-1].officer,pay=1+Math.floor(Math.log2(1+i/80));if(!o)continue
      let g=shelf.get(pay);if(!g){g=document.createElement("optgroup");g.label="강화권 "+pay+"장";shelf.set(pay,g);raids.append(g)}
      if(g.children.length<12)g.append(new Option(o.name+" · P."+i,String(i)))
    }
    raids.onchange=()=>{if(raids.value)raids.dispatchEvent(new CustomEvent("hunt",{bubbles:true,detail:+raids.value}))}
    if(raids.length>1)forge.append(raids)
    else result.textContent="P.5 첫 장수 격파 시 공용 강화권 지급"
    const panels=[forge,growthPanel(equipped.level,refresh),tune]
    const actions=panels.map((panel,i)=>{
      const btn=document.createElement("button")
      btn.textContent=["무기 강화","스탯"+(free(equipped.level)?" +"+free(equipped.level):""),"전투 방식"][i]
      if(!panel.id)panel.id="gearFold"+i
      btn.dataset.fold=panel.id
      btn.setAttribute("aria-controls",panel.id)
      btn.setAttribute("aria-expanded",String(opened===panel.id))
      panel.hidden=opened!==panel.id
      btn.onclick=()=>{
        const show=panel.hidden
        summary.closest(".shop-panel")!.scrollTop=0
        panels.forEach((part,j)=>{
          part.hidden=part!==panel||!show
          actions[j].setAttribute("aria-expanded",String(!part.hidden))
        })
      }
      return btn
    })
    const tools=document.createElement("div");tools.className="gearTools";tools.append(...actions)
    summary.prepend(tools,...panels)
  }
  if(state.activeTab==="parts"){
    const note=document.querySelector(".shop-panel p")!
    note.textContent=state.inventory?"보유 장구 · 눌러서 장착 또는 해제":"투구 · 장갑 · 신발 · 장신구 · 망토 · 묵익"
    const make=(id:string,name:string,detail:string,grade:number,owned:boolean,on:boolean,price:number,stage:number,draw:(c:CanvasRenderingContext2D)=>void,equip:()=>void)=>{
      if(state.inventory&&!owned)return
      const lock=gate("parts",id,price)
      const need=lock?.need||0,cost=lock?.cost??price,at=lock?.stage??stage
      const locked=!owned&&(lock?lock.locked:Math.max(state.unlocked,...state.routes)<=at)
      const card=document.createElement("button")
      card.className="item-card piece"+(on?" equipped":"")
      shelve(card,id.includes("-")?String(parts.find(p=>id.startsWith(p[0]+"-"))?.[1]):"망토와 날개",grade*100+(kitPieces.find(k=>k.id===id)?.n??0))
      card.dataset.grade=String(grade);card.dataset.item=id;card.dataset.locked=String(locked);card.dataset.unlock=String(at)
      const label=on?"장착 중 · 해제":owned?"장착하기":locked?"P."+at+" · 잠김":"교환 · "+gold(cost)
      card.innerHTML='<div class="item-name"><small class="gradeSeal">'+gradeNames[grade]+'</small>'+name+'</div><div class="handling">'+detail+'</div><div class="item-price">'+label+'</div>'
      const icon=document.createElement("canvas");icon.className="partArt";icon.width=icon.height=320
      const c=icon.getContext("2d")!;c.scale(320/120,320/120);c.translate(60,60);c.scale(.83,.83);c.translate(-60,-60);draw(c);card.prepend(icon)
      card.onclick=()=>{
        if(!card.isConnected||!state.paused||state.mode==="battle")return
        if(!owned)return checkout(card,name,cost,()=>state.ownedParts.add(id),equip,lock,stage)
        equip();const now=getStats();powerChange(now,on?'해제 완료':'장착 완료');updateHud();renderShop()
      }
      appendEquipment(container,card,name)
    }
    for(const it of kitPieces){
      const on=levelOf(it.key)===it.n
      make(it.id,it.name,it.stat,it.grade,state.ownedParts.has(it.id),on,it.price,it.stage,c=>slotArt(c,it.i,it.n),()=>{
        if(on)delete state.kit[it.key]
        else state.kit[it.key]=String(it.n)
      })
    }
    for(const r of rewards){
      const key=r.slot
      if(key==="mount")continue
      const owned=state.ownedParts.has(key)||Math.max(state.unlocked,...state.routes)>r.stage
      make(key,r.name,r.bonus+(owned?"":"<br>P."+r.stage+" 무료"),1,owned,active(key),key==="cape"?65:90,0,c=>{
        c.translate(108,60);c.scale(1.98,1.98);extras(c,0,true,key)
      },()=>{state[key]=!state[key]})
    }
    groupByGrade(container)
    if(state.inventory){
      const buy=document.createElement("button");buy.className="stableLink";buy.textContent="장구 상점 열기"
      buy.onclick=()=>document.getElementById("store")!.click();container.prepend(buy)
    }
    return
  }
  if(state.activeTab==="case")return pencilCase(container)
  if(state.activeTab==="horses"){
    const note=document.querySelector(".shop-panel p")!
    note.textContent=state.inventory?"보유 탈것 · 체력 +800":"모든 탈것 체력 +800"
    horses.forEach(([name,price],i)=>{
      if(i>=17&&!foldedReady(i)||retiredHorse(i))return
      const owned=ownsHorse(i),riding=active("mount")&&state.horse===i
      if(state.inventory&&!owned)return
      const card=document.createElement("button")
      card.className="item-card"+(riding?" equipped":"")
      card.dataset.mount=String(i);card.dataset.locked="false"
      const ride=mountStats(i);shelve(card,i>=14?"특별 탈것":i>4?"전장의 짐승":"명마",ride.speed+ride.travel+ride.brace)
      card.dataset.grade=String(i>=14?5:price>=7000?4:price>=4000?3:price>=1800?2:1)
      const icon=document.createElement("canvas")
      icon.width=420;icon.height=285
      const c=icon.getContext("2d")!
      const zoom=state.master&&i<14?4.82:5.25
      c.translate(210,111);c.scale(zoom,zoom);if(gallops(i)){icon.dataset.mount=String(i);void foldedArt(i).then(()=>paintMount(icon,0))}else warhorse(c,.28,i)
      card.innerHTML='<div class="item-name"><small class="gradeSeal">'+(gradeNames[Number(card.dataset.grade)]??"특별 외형")+'</small>'+name+'</div><div class="item-price">'+(riding?"탑승 중 · 내리기":owned?"탑승하기":i>=17?soon(pieceWon("mount",String(i))):i>=14?soon(deskWon.mount)+"<br><small>또는 "+unlockLabel(String(i))+"</small>":gold(price))+'</div>'+(!owned&&!i?'<div class="handling">P.10 클리어 시 무료</div>':'')
      const bonus=document.createElement("div")
      bonus.className="handling";bonus.textContent=mountStats(i).description
      card.append(bonus);card.prepend(icon)
      card.onclick=()=>{
        if(!state.paused||state.mode==="battle"||!card.isConnected)return
        if(!owned&&i>=14)return buyOne("mount",String(i),keep,renderShop)
        if(!ownsHorse(i))return checkout(card,name,price,()=>state.ownedHorses.add(String(i)),()=>{state.horse=i;state.mount=true})
        state.horse=i;state.mount=!riding
        updateHud();renderShop()
      }
      appendEquipment(container,card,name)
    })
    groupByGrade(container)
    if(!container.childElementCount){
      note.textContent="P.10에서 백마를 얻거나 상점에서 교환하세요."
      const store=document.createElement("button")
      store.className="stableLink";store.textContent="탈것 상점 열기"
      store.onclick=()=>document.getElementById("store")!.click()
      container.append(store)
    }
    return
  }
  const blocked=state.activeTab==="shields"&&grips[equipped.weapon.id]!=="한손"
  const eqId=state.activeTab==="shields"?equipped.shield.id:state[slot]
  document.querySelector(".shop-panel p")!.textContent=blocked?
    "양손 사용 중 · 한손 무기나 창으로 바꾸면 방패 복귀":
    state.inventory?"":state.activeTab==="weapons"?"한손 무기만 방패와 함께":""

  if(state.activeTab==="weapons"&&(!state.inventory||state.ownedWeapons.size>8)){
    const bar=document.createElement("div")
    bar.className="families"
    for(const name of ["전체","도","검","언월도","창","기타"]){
      const button=document.createElement("button")
      button.dataset.family=name
      button.setAttribute("aria-pressed",String(filter===name))
      button.textContent=name
      button.onclick=()=>{filter=name;renderShop()}
      bar.append(button)
    }
    container.append(bar)
  }
  if(byVolume())skinFilter="전체"
  else if(state.activeTab==="skins"&&!state.inventory){
    const bar=document.createElement("div");bar.className="families series"
    for(const title of ["전체","프리미엄","명장","이벤트","기본"]){
      const b=document.createElement("button");b.textContent=title;b.dataset.seriesTab=title
      b.setAttribute("aria-pressed",String(title===skinFilter));b.onclick=()=>{skinFilter=title;renderShop()};bar.append(b)
    }
    container.append(bar)
  }
  if(state.activeTab==="armor"||state.activeTab==="shields")container.append(plating(state.activeTab==="armor"?"armor":"shield"))
  const items=state.activeTab==="armor"?[ARMORS[0],...ARMORS.slice(10),...ARMORS.slice(1,10)]:state.activeTab==="weapons"?(state.inventory?[...WEAPONS].sort((a,b)=>+(b.id===state.equippedWeapon)-+(a.id===state.equippedWeapon)||b.atk-a.atk):[...WEAPONS.filter(w=>legendary.has(w.id)),...bookWeapons]):state.activeTab==="skins"?[...list].sort((a,b)=>Number(coatIds.includes(b.id))-Number(coatIds.includes(a.id))):list
  items.forEach(base => {
    if(state.activeTab==="skins"&&!onShelf(base.id)||state.activeTab==="trails"&&!trailReady(base.id)||state.activeTab==="slashes"&&!slashReady(base.id))return
    const info=state.activeTab==="weapons"?tuned(base as typeof WEAPONS[number]):undefined
    const item=info??base
    const cash=state.activeTab==="weapons"&&legendary.has(base.id)||state.activeTab==="skins"&&(["axis","rift"].includes(item.id)||soldLooks.has(item.id)||coatIds.includes(item.id))||state.activeTab==="trails"&&(item.id==="tide"||deskTrails.has(item.id))||state.activeTab==="slashes"&&premiumSlash(item.id)
        if(state.activeTab==="weapons"&&(!state.inventory||state.ownedWeapons.size>8)&&filter!=="전체"&&family(item.id)!==filter)return
    const isOwned = ownedSet.has(item.id);
    if(state.inventory&&!isOwned)return
    const isEq = !blocked && eqId === item.id&&(state.activeTab!=="skins"||state.showSkin)
    const waiting=blocked&&state.equippedShield===item.id&&item.id!=="bare"
    const card = document.createElement("button");
    card.disabled=blocked&&isOwned
    card.dataset.item=item.id
    card.className = "item-card" + (isEq ? " equipped" : "");
    if(item.id==="awakened"||item.id==="whiteDragon")card.classList.add("master")
    const statText = state.activeTab==="skins"?"모습만 바뀜":state.activeTab==="slashes"?(item as typeof SLASHES[number]).line:state.activeTab==="trails"?trailLines[item.id]:state.activeTab === "weapons"
      ? `공격 ${item.atk} / 방어 ${item.def}`
      : `공격 +${item.atk} / 방어 +${item.def}`;

    const unlock=gate(state.activeTab,item.id,item.price)
    if(state.activeTab==="skins"&&!state.inventory){
      const series=cash?"프리미엄":limited.includes(item.id)?"이벤트":unlock?"명장":"기본"
      if(skinFilter!=="전체"&&skinFilter!==series)return
      card.dataset.series=series
    }
    const price=unlock?.cost??item.price
    const ended=card.dataset.series==="이벤트"&&eventClosed()
    const locked=!isOwned&&!cash&&(!!unlock?.locked||ended)
    card.dataset.locked=String(locked);card.dataset.unlock=String(unlock?.stage??Infinity)
    const grade=info&&legendary.has(info.id)?5:state.activeTab==="slashes"?(item as typeof SLASHES[number]).statTier:state.activeTab==="trails"?trailGrades[item.id]:info?(info.grade<0?rankOf(info.atk*2+info.def):info.grade):cash?4:!price?0:unlock?.need?4:price>=2280?4:price>=1400?3:price>=650?2:1
    card.dataset.grade=String(grade)
    const badge=["○","Ⅰ","Ⅱ","Ⅲ","✦"][grade]??"◇"
    const hunt=locked&&unlock?'<div class="hunt">'+unlock.name+" · P."+unlock.stage+(Math.max(state.unlocked,...state.routes)<=unlock.stage?" 클리어":" 완료")+(unlock.need?"<br>인장 "+unlock.progress+"/"+unlock.need:"")+"</div>":""
    if(info){
      card.dataset.rank=String(info.rank)
      shelve(card,legendary.has(item.id)?"전설 명검":family(item.id),(legendary.has(item.id)?9:info.grade)*1000+info.atk*2+info.def)
    }else if(state.activeTab==="armor")shelve(card,unlock?"명장 갑옷":"일반 갑옷",item.def*2+item.atk*2)
    else if(state.activeTab==="shields")shelve(card,item.id==="bare"?"방패 해제":["wood","spike","round","lion","wheel"].includes(item.id)?"둥근 방패":"긴 방패",item.def)
    const pct=(v:number)=>Math.round(v*100)+"%"
    const priceText = cash&&!isOwned?(info?legendPrice(info.id):state.activeTab==="slashes"?soon(pieceWon("cut",item.id)):deskTrails.has(item.id)?soon(deskWon.dash):state.activeTab==="skins"?soon(pieceWon("look",item.id))+(coatIds.includes(item.id)||soldLooks.has(item.id)?"":"<br><small>또는 "+unlockLabel(item.id)+"</small>"):soon(deskWon.dash)+"<br><small>또는 "+unlockLabel(item.id)+"</small>"):ended&&!isOwned?"교환 종료":locked&&unlock?"P."+unlock.stage+" · 잠김":blocked?(waiting?"복귀 대기":isOwned?"장착 불가":gold(item.price)+" · 교환 가능"):isEq ? "장착 중" : isOwned ? "장착하기" : gold(price);
    card.innerHTML = `
      <div class="item-name"><small class="gradeSeal">${info&&legendary.has(info.id)?"명검 · "+legendRole[info.id]:badge+" "+(gradeNames[grade]??"보관")}</small>${item.name}${info?.rank?" +"+info.rank:""}</div>
      ${info?`<div class="formName">${formOf(info.id).name}</div><small class="edgeLabel">${formOf(info.id).line}</small><small class="edgeLabel gain"> ${affinity(info.id).edge}</small>`:""}
      <div class="item-meta">${statText}</div>
      ${info?`<div class="handling">${info.action} · 사거리 ${info.reach}${bonus("range")?" +"+reachGain(info.id,amount("range")):""}<br>${info.weight} · ${info.trait}<br>간격 ${Math.round(info.recovery*1000)}ms · 밀기 ${pct(info.knockback)}<br>속도 ${pct(info.speed)} · 거리 ${pct(info.travel)}</div>`:""}
      ${info?inscription(item.id,info.rank):""}
      ${"blockPct" in item&&item.blockPct?`<div class="handling">${blockWait(Number(item.blockPct))}초마다 앞 공격을 막음<br>막은 뒤 첫 베기는 방패 치기 · 피해 +35%<br>정면 넉백 −${item.blockPct}%</div>`:""}
      <div class="item-price">${hunt}${state.activeTab==="weapons"&&!locked?grips[item.id]+" · ":""}${priceText}</div>
    `;
    const icon=document.createElement("canvas")
    icon.width=300;icon.height=234
    if(state.activeTab==="weapons"||state.activeTab==="skins"){icon.width*=2;icon.height*=2}
    const c=icon.getContext("2d")!
    if(state.activeTab==="weapons"){
      drawItem(c,item.id)
      icon.dataset.weapon=item.id
    }else if(state.activeTab==="skins"){
      const look=SKINS.find(x=>x.id===item.id)!.look
      {
        const set=collections.find(x=>x[0]===item.id)
        const blade=set?.[3]??({0:"jade",1:"saber",2:"dragon",3:"baton",4:"twins",5:"fist",6:"willow",7:"fan",8:"leaf",9:"hook",10:"staff",11:"cleaver",21:"han",29:"silver",30:"tiger"} as Record<number,string>)[look]??"han"
        fitSkin(c,look,blade)
        if(coatOf(look)&&!coatReady(item.id))void warmCoat(item.id).then(()=>{if(icon.isConnected){c.clearRect(0,0,icon.width,icon.height);fitSkin(c,look,blade)}})
      }
    }else if(state.activeTab==="slashes"){
      icon.width=600;icon.height=468
      icon.dataset.cut=item.id;warmSlash(item.id)
      paintCut(icon,.31)
    }else if(state.activeTab==="trails"){
      icon.width=882;icon.height=314
      card.classList.add("wide-trail")
      icon.dataset.trail=item.id
      paintDash(icon,0)
    }else{
      c.translate(150,117)
      if(!protection(c,item.id)){
        c.translate(-34,17);c.scale(3.2,3.2)
        person(c,0,0,"han")
      }
    }
    const set=state.activeTab==="skins"?collections.find(x=>x[0]===item.id):undefined
    if(set){
      const tag=document.createElement("small")
      tag.style.color="#194897";tag.textContent=set[6]+" · 수집 "+checklist(set).filter(x=>x[1]).length+"/4"
      card.append(tag)
    }
    const illustration=document.createElement("div")
    illustration.className="illustration"
    illustration.append(icon)
    if(icon.dataset.weapon){
      const mini=demo.cloneNode() as HTMLCanvasElement
      mini.className="demo";mini.dataset.weapon=item.id
      illustration.append(mini)
    }
    card.prepend(illustration)
    if(item.id==="axis"||item.id==="rift"){const tag=document.createElement("small");tag.textContent="검 · 도 · 창 · 언월도 변형";card.append(tag)}
    card.onclick = () => {
      if(!state.paused || state.mode==="battle")return
      const wear=()=>{state[slot]=item.id;if(slot==="equippedSkin")state.showSkin=true}
      if(!isOwned&&cash&&(info||soldLooks.has(item.id)))return offer(item.id)
      if(!isOwned&&cash)return buyOne(state.activeTab==="slashes"?"cut":state.activeTab==="trails"?"dash":"look",item.id,keep,renderShop)
      if(!isOwned)return checkout(card,item.name,price,()=>state.activeTab==="slashes"?state.ownedTrails.add("cut-"+item.id):ownedSet.add(item.id),wear,unlock)
      if(state.activeTab==="weapons")AudioFX.playClash(item.id,true)
      wear()
      updateHud()
      renderShop()
    }
    if(state.inventory||info||!cash){
      const details=Array.from(card.querySelectorAll(state.inventory?".item-meta,.handling,.signature":".handling,.signature,.edgeLabel,.hunt,:scope > small"))
      const body=details.map(d=>d.outerHTML).join("")
      for(const d of details)d.remove()
      const wrap=document.createElement("div")
      wrap.className="gearItem"
      if(card.matches(".master,.wide-trail"))wrap.classList.add("full")
      wrap.append(card,information(item.name,body))
      container.append(wrap)
    }else container.appendChild(card)
  })
  groupByGrade(container)
}

// Measure the rotated drawing once, including ribbons, counterweights and curved tips.
const placements=new Map<string,number[]>()
function drawItem(c:CanvasRenderingContext2D,id:string){
  if(state.master&&!state.rough&&steelSheets.some(img=>!img.naturalWidth)){
    const m=c.getTransform()
    void Promise.all(steelSheets.map(img=>img.decode())).then(()=>{if(c.canvas.isConnected&&state.master){c.save();c.setTransform(m);drawItem(c,id);c.restore()}})
    return
  }
  const angle=["창","언월도"].includes(family(id))?-.63:-.72
  const key=(state.rough?"r":state.master?"m":"d")+id
  let box=placements.get(key)
  if(!box){
    const pad=document.createElement("canvas")
    pad.width=pad.height=400
    const probe=pad.getContext("2d",{willReadFrequently:true})!
    probe.translate(160,240);probe.rotate(angle);probe.scale(3,3)
    weapon(probe,id)
    const pixels=probe.getImageData(0,0,400,400).data
    let left=400,top=400,right=0,bottom=0
    for(let i=3;i<pixels.length;i+=4){
      if(!pixels[i])continue
      const x=(i>>2)%400,y=Math.floor(i/1600)
      left=Math.min(left,x);right=Math.max(right,x)
      top=Math.min(top,y);bottom=Math.max(bottom,y)
    }
    const ratio=Math.min(533/(right-left+1),414/(bottom-top+1),5)
    box=[24+(160-left)*ratio,20+(240-top)*ratio,ratio*3]
    placements.set(key,box)
  }
  c.save();c.translate(box[0],box[1]);c.rotate(angle);c.scale(box[2],box[2])
  weapon(c,id)
  c.restore()
}

const numeralLines:Record<string,string>={sumi:"튀는 먹, 갈라진 붓끝",marker:"발톱에 찢긴 형광 블록",crayon:"위로 타오르는 숫자",peacock:"획 끝마다 공작 눈",nib:"칼날처럼 뻗는 촉",graphite:"할퀸 자국 난 바위",white:"흘러내리는 서릿발",gold:"구름무늬 새긴 황금"}
const soon=(won:number)=>won.toLocaleString("ko-KR")+"원"
// The whole set in one look: run in, cut, burst and number.
function paintCase(icon:HTMLCanvasElement,phase:number){
  const c=icon.getContext("2d")!,id=icon.dataset.case!,kind=icon.dataset.kind!
  const W=icon.width,H=icon.height,st=getStats(),size=H/300
  c.clearRect(0,0,W,H)
  if(kind==="page"){layPage(c,id,W/2,H/2);if(id==="line"){c.fillStyle="#faf7eb";c.fillRect(0,0,W,H);c.strokeStyle="#1948972e";c.lineWidth=2;for(let y=36;y<H;y+=52){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}}else{c.save();c.scale(2,2);layPage(c,id,W/2,H/2);c.restore()}
    c.save();c.translate(W*.5,H*.56);c.scale(4.2,4.2);person(c,st.skin.look,st.armor.tier,st.weapon.id,0,0,{angle:-.4,length:.86,width:.85,coil:0,stride:.4,sign:1,trail:0,echo:0,critical:false},st.armor.id,st.shield.id,"",undefined,false,st.weapon.rank,levelOf("helm"));c.restore();return}
  if(kind==="hit"){const age=phase*.62;c.save();c.translate(W*.5,H*.5);paintToolHit(c,id,age,H*.4);c.restore();return}
  if(kind==="digits"){inkNumber(c,id,"12,800",W*.5,H*.6,H*.36);return}
  const tool=TOOLS.find(t=>t.id===id)!,run=Math.min(1,phase/.2),u=(phase-.2)/.42,k=3.5*size
  const x=W*(.1+.3*(1-(1-run)**2)),y=H*.56
  c.save();c.translate(x,y);c.scale(k,k)
  const pose={lean:.2,angle:u<0?-.9:-1.4+2.2*Math.min(1,Math.max(0,u)*4),length:.9,width:.9,coil:0,stride:u<0?1:.4,trail:0,echo:0,sign:1,critical:false}
  if(run<1||u<.3)dashTrail(c,tool.dash,phase*2,0,1,undefined,run<1?.12+.4*run:.52+.45*Math.min(1,Math.max(0,u)*3))
  person(c,st.skin.look,st.armor.tier,st.weapon.id,0,0,pose,st.armor.id,st.shield.id,"",undefined,false,st.weapon.rank,levelOf("helm"))
  c.restore()
  if(u>=0&&u<1){c.save();c.translate(x,y);paintForm(c,id,st.weapon.id,82*size,1,u*.9,.3,2);c.restore()}
  const hit=(phase-.27)*2.6
  if(hit>0){c.save();c.translate(x+W*.27,y+10*size);paintToolHit(c,id,hit*.5,56*size);c.restore()}
  if(phase>.28&&phase<.9)inkNumber(c,id,"12,800",x+W*.24,y-72*size-14*size*Math.min(1,(phase-.28)*5),46*size)
}
function pencilCase(container:HTMLElement){
  const own=state.ownedTrails
  document.querySelector(".shop-panel p")!.textContent="필기구 하나로 전투가 통째로 바뀝니다"
  const shelf=(title:string)=>{const h=document.createElement("h3");h.className="seriesTitle";h.textContent=title;container.append(h)}
  const card=(id:string,kind:string,name:string,line:string,worn:boolean,owned:boolean,won:number,use:()=>void,wide=false,get?:()=>void)=>{
    if(state.inventory&&!owned)return
    const b=document.createElement("button");b.type="button";b.className="item-card caseCard"+(worn?" equipped":"")+(wide?" caseSet":"")
    b.dataset.item=kind+"-"+id
    const cv=document.createElement("canvas");cv.width=wide?1040:520;cv.height=wide?430:300;cv.dataset.case=id;cv.dataset.kind=kind
    const label=document.createElement("div");label.className="item-name";label.textContent=name
    const meta=document.createElement("div");meta.className="item-meta";meta.textContent=line
    const price=document.createElement("div");price.className="item-price";price.textContent=worn?"장착 중 · 해제":owned?"장착하기":soon(won)
    b.append(cv,label,meta,price);b.onclick=()=>{if(!state.paused||state.mode==="battle")return;if(!owned)return get?.();use();updateHud();renderShop()}
    container.append(b);paintCase(cv,kind==="set"?.44:.16)
  }
  const tools=TOOLS.filter(t=>toolReady(t.id)&&trailReady(t.dash))
  const wearing=(id:string)=>state.equippedSlash===id&&state.desk.hit===id&&state.desk.digits===id&&state.equippedTrail===TOOLS.find(t=>t.id===id)!.dash
  if(tools.length)shelf("필기구 한 벌 · 베기 대시 타격 숫자")
  for(const t of tools){
    const owned=own.has("cut-"+t.id)&&own.has(t.dash)&&own.has("hit-"+t.id)&&own.has("digits-"+t.id),worn=wearing(t.id)
    card(t.id,"set",t.name,t.tool,worn,owned,bill({cut:t.id,dash:t.dash,hit:t.id,digits:t.id}).total,()=>{
      if(worn){state.equippedSlash="pen";state.equippedTrail="plain";state.desk={...state.desk,hit:"pen",digits:"pen"}}
      else{state.equippedSlash=t.id;state.equippedTrail=t.dash;state.desk={...state.desk,hit:t.id,digits:t.id}}
    },true,()=>buyAll({cut:t.id,dash:t.dash,hit:t.id,digits:t.id},keep,renderShop))
  }
  for(const [slot,title,won] of [["hit","타격",deskWon.hit],["digits","피해 숫자",deskWon.digits]] as const){
    if(tools.length)shelf(title)
    for(const t of tools){const worn=state.desk[slot]===t.id;card(t.id,slot,t.tool,slot==="hit"?"맞은 자리에 터짐":numeralLines[t.id],worn,own.has(slot+"-"+t.id),won,()=>{state.desk={...state.desk,[slot]:worn?"pen":t.id}},false,()=>buyOne(slot,t.id,keep,renderShop))}
  }
  shelf("공책 종이")
  for(const p of PAGES){const worn=(state.desk.page||"line")===p.id;card(p.id,"page",p.name,p.line,worn,p.id==="line"||own.has("page-"+p.id),deskWon.page,()=>{state.desk={...state.desk,page:p.id};syncPage()},false,()=>buyPlain(p.name,deskWon.page,"page|"+p.id,()=>{own.add("page-"+p.id);state.desk={...state.desk,page:p.id};syncPage()},keep,renderShop))}
}
// One swing, then a short rest, with the player's own outfit and weapon.
function paintCut(icon:HTMLCanvasElement,phase:number){
  const c=icon.getContext("2d")!,st=getStats(),u=Math.min(1,phase/.72)
  c.clearRect(0,0,600,468);c.save()
  const swing=1-(1-Math.min(1,u/.34))**2.4,k=active("mount")?3:3.7,r=60
  c.translate(205,262);c.save();c.scale(k,k)
  const point=family(st.weapon.id)==="창"
  person(c,st.skin.look,st.armor.tier,st.weapon.id,0,0,{angle:point?-.1:-1.35+swing*1.9,length:point?.72+.34*Math.sin(Math.PI*Math.min(1,u*1.6)):.86,width:.85,coil:0,stride:.45*swing,sign:1,trail:0,echo:0,critical:false},st.armor.id,st.shield.id,"",undefined,false,st.weapon.rank,levelOf("helm"))
  c.restore()
  c.scale(3.2,3.2)
  // Every other time the blow is a gathered one, so both can be judged before buying.
  if(phase>1)outburst(c,icon.dataset.cut!,st.weapon.id,r*.92,1,0,Math.min(.99,(phase-1)*1.25),2)
  else if(icon.dataset.cut==="pen"){
    c.globalAlpha=Math.min(1,(1-u)*3)
    if(u<1)paintForm(c,"pen",st.weapon.id,r*.86,1,u*.86,point?.3:0,2)
  }else paintForm(c,icon.dataset.cut!,st.weapon.id,r*.86,1,u<1?u*.86:.999,point?.3:0,2)
  c.restore()
}
// The special mounts run in their cards.
function paintMount(icon:HTMLCanvasElement,t:number){
  const c=icon.getContext("2d")!,i=+icon.dataset.mount!
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,420,285)
  c.translate(i===14?192:i===20?190:205,i===16||i===20||i===24||i===27?122:112);c.scale(i===16||i===20||i===24||i===27?3.7:4.3,i===16||i===20||i===24||i===27?3.7:4.3)
  runAt(t,()=>warhorse(c,0,i,1));c.setTransform(1,0,0,1,0,0)
}
function paintDash(icon:HTMLCanvasElement,t:number){
  const c=icon.getContext("2d")!
  c.clearRect(0,0,882,314)
  const st=getStats()
  const phase=(t*.94)%1
  const pose={lean:.38,angle:-.49,length:.98,width:.85,coil:0,stride:1,trail:0,echo:0,sign:1,critical:false}
  function paint(p:CanvasRenderingContext2D){
    p.rotate(.38)

    person(p,st.skin.look,st.armor.tier,st.weapon.id,0,Math.sin(t*9),pose,st.armor.id,st.shield.id,"",undefined,false,st.weapon.rank,levelOf('helm'))
  }
  c.save()
  c.translate(461+134*(1-(1-phase)**3),165)
  const zoom=active('mount')?2.55:2.68;c.scale(zoom,zoom)
  dashTrail(c,icon.dataset.trail!,t,0,1,paint,.15+.76*phase)
  paint(c)
  c.restore()
}
// Measure once per style and weapon, including trailing ribbons and long polearms.
const figurePad=document.createElement("canvas")
figurePad.width=1050;figurePad.height=880
const figurePen=figurePad.getContext("2d",{willReadFrequently:true})!
const frames=new Map<string,number[]>()
const sat=new Set<string>()
const sittings=new WeakMap<HTMLCanvasElement,number>()
// The player's own figure, always as large as its frame allows whatever it rides, wears or carries.
const riderArt=()=>{const ride=active("mount");return [ride&&state.showSkin?warmRiders():undefined,ride&&gallops(state.horse)?foldedArt(state.horse):undefined,ride?seatDecoded(state.showSkin?seatOfLook(getStats().skin.look):seatOf(state.equippedArmor,"")):undefined,headDecoded(levelOf("helm")),coatIds.includes(state.equippedSkin)?warmCoat(state.equippedSkin):undefined]}
export const warmRider=()=>Promise.all(riderArt()).catch(()=>{})
export function heroPortrait(canvas:HTMLCanvasElement,x=0,y=0,w=canvas.width,h=canvas.height,again?:()=>void){
 const turn=(sittings.get(canvas)??0)+1;sittings.set(canvas,turn)
 const paint=()=>{
  const st=getStats(),g=figurePen,c=canvas.getContext("2d")!,long=["창","언월도"].includes(family(st.weapon.id))
  g.clearRect(0,0,1050,880);g.save();g.translate(430,520);g.scale(6.4,6.4)
  // Long arms are carried upright, so the page is spent on the rider and not on a shaft.
  person(g,st.skin.look,st.armor.tier,st.weapon.id,0,0,{angle:long?-1.02:-.72,length:long?.7:.88,width:.95,coil:0,stride:0,sign:1,trail:0,echo:0,critical:false},st.armor.id,st.shield.id,"",undefined,false,st.weapon.rank,levelOf("helm"))
  g.restore()
  const [l,t,fw,fh]=figureBounds(g),k=Math.min(w*.97/fw,h*.97/fh)
  c.clearRect(x,y,w,h);c.imageSmoothingQuality="high"
  c.drawImage(figurePad,l,t,fw,fh,x+(w-fw*k)/2,y+(h-fh*k)/2,fw*k,fh*k)
 }
 paint()
 const ride=active("mount"),dressed=[ride&&state.horse,levelOf("helm"),ride&&(state.showSkin?state.equippedSkin:state.equippedArmor)].join()
 if(sat.has(dressed))return
 const late=riderArt()
 void Promise.all(late).then(()=>{sat.add(dressed);if(late.some(Boolean)&&canvas.isConnected&&sittings.get(canvas)===turn&&!canvas.classList.contains("engraving"))(again??paint)()}).catch(()=>{})
}
function figureBounds(g:CanvasRenderingContext2D){
   const pixels=g.getImageData(0,0,1050,880).data
   let l=1050,r=0,t=880,b=0
   for(let i=3;i<pixels.length;i+=4){
     if(pixels[i]<25)continue
     const x=(i>>2)%1050,y=Math.floor(i/4200)
     l=Math.min(x,l);r=Math.max(x,r);t=Math.min(y,t);b=Math.max(y,b)
   }
   return [l,t,r-l+1,b-t+1]
}
function fitSkin(c:CanvasRenderingContext2D,look:number,blade:string){
 // The six newest outfits are not on the old cast sheets: they are painted as the fighter himself, below.
 if(state.master&&!state.rough&&look<31&&!coatOf(look)){
   const paint=()=>drawLook(c,look,300,234,435)
   if(heroSheets.every(img=>img.naturalWidth))paint()
   else Promise.all(heroSheets.map(img=>img.decode())).then(()=>{if(c.canvas.isConnected&&state.master)paint()})
   return
 }
 const key=[state.rough,state.master,look,blade].join("/")
 let box=frames.get(key)
 if(!box){
   const g=figurePen
   g.clearRect(0,0,1050,880);g.save();g.translate(420,525);g.scale(7,7)
   person(g,look,0,blade,0);g.restore()
   const [l,t,w,h]=figureBounds(g),r=l+w-1,b=t+h-1
   const k=Math.min(544/(1+r-l),409/(1+b-t),1.15)
   box=[300+(420-(l+r)/2)*k,234+(525-(t+b)/2)*k,7*k]
   if(document.readyState==="complete"&&(!coatOf(look)||coatReady(coatOf(look)!)))frames.set(key,box)
 }
 c.save();c.translate(box[0],box[1]);c.scale(box[2],box[2]);person(c,look,0,blade,0);c.restore()
}
const demo=document.createElement("canvas")
demo.width=288
demo.height=268
let previous=0
function animateShop(now:number){
  requestAnimationFrame(animateShop)
  if(!document.body.classList.contains("shopping")||now-previous<65)return
  previous=now
  if(state.activeTab==="trails")document.querySelectorAll<HTMLCanvasElement>("canvas[data-trail]").forEach(icon=>{const r=icon.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)paintDash(icon,now/1000)})
  document.querySelectorAll<HTMLCanvasElement>("canvas[data-mount]").forEach(icon=>{const r=icon.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)paintMount(icon,now/1000)})
  if(state.activeTab==="slashes")document.querySelectorAll<HTMLCanvasElement>("canvas[data-cut]").forEach((icon,i)=>{const r=icon.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)paintCut(icon,(now/1500+i*.17)%2)})
  if(state.activeTab==="case")document.querySelectorAll<HTMLCanvasElement>("canvas[data-case]").forEach((icon,i)=>{const r=icon.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)paintCase(icon,(now/2100+i*.23)%1)})
  if(state.activeTab!=="weapons")return
  document.querySelectorAll<HTMLCanvasElement>(".demo").forEach((icon,i)=>{
    const rect=icon.getBoundingClientRect()
    if(rect.bottom<0||rect.top>innerHeight)return
    paintDemo(icon,now,i)
  })
}
// The real attack of this weapon, in the trail the player is wearing.
function paintDemo(icon:HTMLCanvasElement,now:number,i:number){
    const c=icon.getContext("2d")!,id=icon.dataset.weapon!,t=(now/1700+i*.21)%1,u=(t-.12)/.62
    const list=strokesOf(id,0,2);let line=list[0];for(const s of list)if(u>=s.at)line=s
    const h=ease((u-line.at)/line.run),[x,y]=along(line.path,u<0?0:h),far=Math.hypot(x,y)
    c.clearRect(0,0,288,268);c.save();c.translate(120,150)
    c.save();c.scale(1.9,1.9)
    person(c,0,0,id,0,t,{lean:.16*h,angle:Math.atan2(y,x)-.16*h,length:.62+.3*Math.min(1.2,far),width:.85,coil:0,stride:u>0&&u<1?.55:.1,trail:0,echo:0,sign:1,critical:false})
    c.restore()
    if(u>0&&u<1)paintForm(c,currentSlash(),id,82,1,u,0,2)
    c.restore()
}
requestAnimationFrame(animateShop)

function loadout(){
 const {equippedWeapon,equippedArmor,equippedSkin,equippedShield,kit,horse}=state
 return {equippedWeapon,equippedArmor,equippedSkin,equippedShield,kit:{...kit},horse,cape:active("cape"),mount:active("mount")}
}
type Style=keyof ReturnType<typeof getStats>["ratings"]
function bestGear(style:Style){
 const base=loadout()
 parts.forEach(([key],i)=>{
   for(const item of state.ownedParts){
     const [slot,n]=item.split("-")
     if(key===slot&&powerOf(i,+n)>powerOf(i,+base.kit[key]||0))base.kit[key]=n
   }
 })
 base.cape=base.cape||Math.max(state.unlocked,...state.routes)>3||state.ownedParts.has("cape")
 if(!base.mount){
   const index=horses.findIndex((_,i)=>i<14&&ownsHorse(i))
   if(index>=0){base.horse=index;base.mount=true}
 }
 function candidates<T extends {id:string,atk?:number,def:number,blockPct?:number}>(list:readonly T[],owned:Set<string>,current:string){
   const all=list.filter(x=>owned.has(x.id))
   // A dominated piece cannot improve any of the four ratings.
   const second=(x:T)=>x.atk??x.blockPct??0
   return all.filter(x=>!all.some(y=>y.def>=x.def&&second(y)>=second(x)&&(y.def>x.def||second(y)>second(x))))
     .sort((a,b)=>Number(b.id===current)-Number(a.id===current))
 }
 const armor=candidates(ARMORS,state.ownedArmor,base.equippedArmor)

 const shields=candidates(SHIELDS,state.ownedShields,base.equippedShield)
 let best=base,top=getStats(base).ratings
 for(const w of WEAPONS.filter(x=>state.ownedWeapons.has(x.id)))
 for(const sh of grips[w.id]==="한손"?shields:[SHIELDS[0]])
 for(const a of armor){
   const trial={...base,equippedWeapon:w.id,equippedShield:sh.id,equippedArmor:a.id}
   const r=getStats(trial).ratings
   if(r[style]>top[style]||r[style]===top[style]&&r.power>top.power){top=r;best=trial}
 }
 return best
}
let priorGear:ReturnType<typeof loadout>|undefined,choice:Style="power",report=""
function quickEquip(refresh:()=>void){
 const div=document.createElement("div")
 div.style.cssText="grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:5px;flex-wrap:wrap;margin:6px 0"
 div.innerHTML='<select class="tune" style="width:44%;height:42px;font:700 15px Gaegu;background:transparent;border:1px solid #194897;color:#194897" id="autoStyle" aria-label="장착 기준"><option value="power">균형</option><option value="strength">한 방</option><option value="agility">민첩</option><option value="guard">방어</option></select><button id="autoEquip" style="min-height:42px;padding:0 8px;color:#faf7eb;background:#194897">일괄장착</button>'
 const select=div.querySelector("select")!
 select.value=choice;select.onchange=()=>choice=select.value as Style
 div.querySelector("button")!.onclick=()=>{
   const before=loadout(),next=bestGear(choice)
   if(JSON.stringify(before)!==JSON.stringify(next))priorGear=before
   Object.assign(state,next)
   report=select.selectedOptions[0].text+" · "+statsLabel(getStats())
   refresh()
 }
 if(priorGear){
   const undo=document.createElement("button");undo.id="undoGear";undo.textContent="복원";undo.style.minHeight="40px"
   undo.onclick=()=>{Object.assign(state,priorGear,{equippedSkin:state.equippedSkin});priorGear=undefined;report="이전 장비 복원 완료";refresh()}
   div.append(undo)
 }
 if(report){const label=document.createElement("small");label.style.width="100%";label.textContent=report;div.append(label)}
 return div
}
export function paintGift(canvas:HTMLCanvasElement,id:string,t:number){
 const c=canvas.getContext("2d")!
 c.clearRect(0,0,480,260)
 c.save()
 if(legendary.has(id)){c.restore();paintFamous(c,id,t);return}
 if(isPurse(id)){c.restore();paintPurse(c,id,110,0,260);return}
 const a=Math.sin(t*5),red="#bb2334",blue="#194897",black="#1c1c24"
 if(id==="scrawl"){
   const {master,rough,mount,horse}=state,pose={angle:-.72,length:.9,width:.95,coil:0,stride:.5+.3*a,sign:1,trail:0,echo:0,critical:false};Object.assign(state,{master:false,rough:true,mount:true,horse:1})
   c.save();c.translate(170+a*8,150+Math.sin(t*10)*4);c.scale(3,3);person(c,SKINS[0].look,3,"moon",t*3,0,pose);c.restore()
   state.mount=false
   for(const [x,y] of [[362,96],[418,152],[350,196]] as const){c.save();c.translate(x,y);c.scale(-1.7,1.7);person(c,0,0,"saber",t*3+x,0,pose,"none","bare","검병");c.restore()}
   Object.assign(state,{master,rough,mount,horse})
 }else if(id==="clear"){
   // The same rider twice: the everyday pen on the left page, the painted one on the right.
   // Always the plain warrior with a horse and a foe, never what the buyer wears: a sold outfit looks the same in every style.
   const {master,rough,mount,horse,showSkin}=state;Object.assign(state,{rough:false,mount:true,horse:1,showSkin:false})
   const pose={angle:-1.02,length:.72,width:.95,coil:0,stride:.35,sign:1,trail:0,echo:0,critical:false},suit=ARMORS.find(q=>q.id==="yun")??ARMORS.at(-1)!
   try{for(const painted of [false,true]){
     state.master=painted;c.save();c.beginPath();c.rect(painted?242:0,0,238,260);c.clip();c.translate(painted?242:0,0)
     c.save();c.translate(96,140);c.scale(2.35,2.35);person(c,0,suit.tier,"silver",0,0,pose,suit.id,"bare","",undefined,false,0,8);c.restore()
     state.mount=false;c.save();c.translate(186,198);c.scale(-1.6,1.6);person(c,0,0,"saber",0,0,{...pose,angle:-.5},"none","bare","검병");c.restore();state.mount=true
     c.restore()
   }}finally{Object.assign(state,{master,rough,mount,horse,showSkin})}
   c.strokeStyle=black;c.lineWidth=2;c.beginPath();c.moveTo(240,12);c.lineTo(240,248);c.stroke()
   c.font="bold 24px Gaegu";c.fillStyle=blue;c.textAlign="center";c.fillText("세밀화",44,30);c.fillStyle=red;c.fillText("명화",446,30)
 }else if(SKINS.some(x=>x.id===id)){
   // What is sold is always shown in its finest drawing, whichever style the player fights in.
   const {master,rough,mount}=state,look=SKINS.find(x=>x.id===id)!.look,coat=coatOf(look);Object.assign(state,{master:true,rough:false,mount:false})
   if(coat&&!coatReady(coat))void warmCoat(coat).then(()=>{if(canvas.isConnected)paintGift(canvas,id,t)})
   c.translate((coat?270:205)+a*5,(coat?140:150)+Math.sin(t*10)*2);c.scale(4.4,4.4)
   try{person(c,look,0,id==="axis"?"silver":id==="oni"?"tiger":id==="raven"?"moon":coat?"dragon":"jade",0,a,{angle:-.42+a*.12,length:.83,width:.9,coil:0,stride:.55,sign:1,trail:0,echo:0,critical:false})}finally{Object.assign(state,{master,rough,mount})}
 }else if(["14","15","16"].includes(id)){
   c.translate(240+15*a,116+6*Math.sin(t*10));c.scale(4.6,4.6);warhorse(c,Math.sin(t*9),+id,.85)
 }else if(id==="tide"){
   canvas.dataset.trail=id;c.scale(.54,.63);c.translate(0,38);paintDash(canvas,t)
 }else{
  c.translate(240,130);c.rotate(-.08+.036*a)
  if(id==="pass"||id==="first"||id==="draw"){
   if(id==="first")c.translate(84,0)
   c.strokeStyle=blue;c.lineWidth=4
   for(let i=id==="draw"?2:0;i>=0;i--){
    c.save();c.rotate(-.17*i);c.fillStyle="#faf7eb";c.fillRect(-79,-92,158,184);c.strokeRect(-79,-92,158,184);c.strokeRect(-70,-82,140,164)
    for(let j=0;j<7;j++)c.strokeRect(-62+j*18,-74,8,8)
    c.restore()
   }
   c.font="bold 45px Gaegu";c.fillStyle=black;c.textAlign="center";c.fillText(id==="draw"?"화첩":"전수",0,8)
   c.strokeStyle=red;c.beginPath();c.arc(23,45,22,0,7);c.stroke()
   c.fillStyle=red;c.font="bold 30px Gaegu";c.fillText(id==="draw"?"★":"+1",23,54)
   if(id==="first")c.translate(-188,0)
  }
  if(id!=="pass"&&id!=="draw"){
    const sheet=id==="blue"?"penblue":id==="ink"?"penblack":"pen",tall=id==="first"?56:92
    c.fillStyle=id==="blue"?blue:id==="ink"?black:red
    if(id==="double")inkNumber(c,"penblue","8,888",7,42,tall)
    if(!inkNumber(c,sheet,"8,888",0,36,tall)){c.textAlign="center";c.font="bold "+(id==="first"?58:100)+"px Gaegu";c.fillText("8,888",0,24)}
    c.strokeStyle=c.fillStyle;c.lineWidth=3;c.beginPath();c.moveTo(-104,46);c.lineTo(105,36);c.lineTo(-48,48);c.stroke()
  }
 }
 c.restore()
}

// Every till marks what the player had before it opened, and what is new afterwards gets its entrance.
const shown=(save:()=>boolean,redraw:()=>void)=>()=>{redraw();unveilNew(save,redraw)}
const buyOne:typeof one=(slot,id,save,redraw)=>{markGoods();one(slot,id,save,shown(save,redraw))}
const buyAll:typeof all=(picks,save,redraw)=>{markGoods();all(picks,save,shown(save,redraw))}
function bundleButton(save:()=>boolean,redraw:()=>void){const b=sets(save,shown(save,redraw)),go=b.onclick;b.onclick=e=>{markGoods();return go?.call(b,e)};return b}
setLookCounter((id,save,redraw)=>buyOne("look",id,save,redraw))
const legendPrice=(id:string)=>soon((products as {id:string,price:number}[]).find(p=>p.id===id)?.price??14900)
// The sword laid across the card, its edge leaving it again and again.
function paintFamous(c:CanvasRenderingContext2D,id:string,t:number){
 const W=480,H=260,u=(t/1.9)%1;c.clearRect(0,0,W,H)
 const steel=()=>{c.save();c.translate(118,id==="ganjang"?150:140);c.rotate(-.13);c.scale(5.4,5.4);masterSteel(c,id,true);c.restore();if(id==="ganjang"){c.save();c.translate(118,92);c.rotate(.1);c.scale(5.2,5.2);masterSteel(c,"makya",true);c.restore()}}
 if(id==="ganjang"){for(let i=0;i<7;i++){const v=((t/.95+i*.143)%1)/.62;if(v>=1)continue;drawMyth(c,("s"+(i*2+(i%2)*3)%6) as "s0",170+330*v,130+(i-3)*30*v+14*Math.sin(i*5),(i-3)*.09,v,(30+(i*37)%26)*(i%2?1:-1),t,false)}steel();return}
 if(mythic(id)){
  // Its own skill behind it, then the weapon on top.
  const k=u,on=(kind:"gash"|"bird"|"claw"|"stars"|"ship"|"whirl",x:number,y:number,R:number,v:number)=>{if(v>0&&v<1)drawMyth(c,kind,x,y,kind==="ship"?0:-.08,v,R,t,false)}
  if(id==="myeonghong"){on("gash",250+90*k*2,86,54,k*2);on("gash",250+90*k*2,186,54,k*2);on("bird",300+190*(k-.4),128,74,(k-.4)/.6)}
  else if(id==="hobaek")on("claw",330,130,104,k)
  else if(id==="saingeom")on("stars",300,132,104,.12+k*.7)
  else if(Math.floor(t/1.9)%2)on("whirl",330,130,112,k);else{c.save();c.beginPath();c.rect(0,0,W,H);c.clip();on("ship",120+400*k,170,74,.5);c.restore()}
  c.save();c.translate(96,grips[id]==="양손"&&id==="hobaek"?176:166);c.rotate(-.3);const z=id==="hobaek"?4.3:4.7;c.scale(z,z);masterSteel(c,id,true);c.restore();return
 }
 if(u>.25){const k=(u-.25)/.75,cuts=[[id==="jeokso"?"phoenix":"wave",0,1]] as const
  for(const [cut,dy,sign] of cuts){void warmStrip(cut);for(const i of [1,0]){c.save();c.globalAlpha=Math.min(1,(1-k)*3)*(i?.35:1);c.translate(300+170*k-i*34,130+dy*(1-k*.4));paintForm(c,cut,"saber",88,sign,.33,0,0);c.restore()}}}
 steel()
}
export const steelReady=()=>Promise.all(steelSheets.map(im=>im.decode())).then(()=>{},()=>{})
export const mountReady=(i:number)=>gallops(i)?foldedArt(i).then(()=>{},()=>{}):Promise.resolve()
// A present is shown on a bright stage: always in the pen of the first volume, and only once its picture has arrived.
function inDaylight(needs:{decode:()=>Promise<unknown>}[],draw:()=>void){
 const lit=()=>{const was=underlay.black;underlay.black=false;try{draw()}finally{underlay.black=was}}
 lit();if(needs.length)void Promise.all(needs.map(q=>q.decode())).then(lit,lit)
}
// One present, drawn as it will be carried or ridden.
export function giftPicture(cv:HTMLCanvasElement,kind:"weapon"|"horse",id:string,grand=false){
 const c=cv.getContext("2d")!
 if(kind==="weapon")return void inDaylight(steelSheets,()=>{c.clearRect(0,0,cv.width,cv.height);c.save();c.scale(cv.width/600,cv.width/600);if(grand)c.translate(0,28);else{c.translate(30,-2);c.scale(.9,.9)}drawItem(c,id);c.restore()})
 const draw=()=>{c.clearRect(0,0,cv.width,cv.height);c.save();c.translate(cv.width/2,cv.height*.4);c.scale(grand?7.4:6.4,grand?7.4:6.4);warhorse(c,.28,+id,1);c.restore()}
 inDaylight(gallops(+id)?[{decode:()=>foldedArt(+id)}]:[],draw)
}
