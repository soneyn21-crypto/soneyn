import {underlay} from "./goods"
import {clearFelled,fellPace,warmFelled} from "./felled"
import {lastWar,warmLast} from "./lastwar"
import {clearGore,goreOn,setGore,tickGore,warmGore} from "./gore"
import {caughtHit,clearGuard,raised,shoving,tickGuard} from "./guard"
import {warmBrutes} from "./brutes"
import {warmAura} from "./aura"
import {speak,askTongue,chosen,offered,original} from "./lang"
import {playFilms,endingFilm,filmNow,endingNow} from "./ending"
import {openingFilm} from "./opening"
import {tour,oweTour,tourDue,closeTour} from "./tour"
import {secondOpen,thirdOpen,third,volumes as shelfVolumes,wear} from "./volume"
import {west} from "./thirdGate"
import {saveKey} from "./receipts"
import {owner,paintLabel,writeLabel} from "./owner"
import {tearPage,playRules,night,warmNight,dusk,dawn,lay,rules} from "./night"
import {homecomingFilm,homecomingArt} from "./homecoming"
import {openPart,openTale,warmTale,openOmen,openMine,panel as talePicture,book as book2,parts as parts2,partWith,openNames,progress as walked,keep,openTier,pickTier,lastPage,said,moodInk} from "./nightBook"
import {loan,borrow,giveBack,asOwner,wantsOpening,markOpening,firstPage} from "./loan"
import {warmTool} from "./desk"
import {brand} from "./brand"
import {arrive,finisher,clearScene,warmEnsemble} from "./ensemble"
import {warmStrip} from "./slashes"
import {accountKey,accountFields,volumeKey} from "./volume"
import {openRanking,rankingReady,warBegins,warEnds} from "./ranking"
import {warmDesk} from "./desk"
import {horses,payBackHorses} from "./relics"
import {strikePattern} from "./haptics"
import {warmField} from "./fieldArt"
import {SLASHES,warmSlash,clearSwing,leaveSwing} from "./slashes"
import {beginEffects,endEffects} from "./effectLoadout"
import {syncPaper} from "./effectPaper"
import {heroMoment} from "./effectPreview"
import {styleTrailer} from "./styleTrailer"
import {styleTrial} from "./styleTrial"
import {previewIllustration} from "./album"
import {teachFirst,lessonShot,learning,waitForGesture} from "./firstDuel"
import {gold} from "./currency"
import {board,chosen as huntChosen,setTrial,hunting,reward,keepHunt,xpEach} from "./hunt"
import {progress as levels} from "./progression"
import {soul} from "./soul"
import {openPostbox,knock} from "./postbox"
import {openInvite,inviteKnock} from "./invite"
import {openBackup,watchTrouble} from "./backup"
import {fetchArt,within} from "./fetchArt"
import {canRise,openRevive,shelter,standAgain,freshLives} from "./revive"
import {roadGift,nextRoad,openGifts,lateCoins,warmGift} from "./gifts"
import {afloat,drift} from "./naval"
import {turningPoints} from "./turningPoints"
import {validBook,mirrorBook} from './receipts'
import {recoverBook,profileKey,initShop,filming,adFree,hasDoodle,offer as sell} from "./shopPlan"
import {openOneStore} from "./onestore"
import {shopOpen} from "./payment.js"
import {maxXP} from "./progression"
import {free,restorePoints} from "./growth"
import {sayings} from "./sayings"
import {selectedBattle} from "./album"
import {reputationRun} from "./reputation"
import {deploy} from "./battlefield"
import {duelAI} from "./tactics"
import {orderSnapshot,restoreOrders,resetOrders} from "./orders"
import {barricades} from "./engine"
import {skillClock} from "./signature"
import {resetPressure,tickPressure,pressure} from "./pressure"
import {closingArt,closingNames} from "./aftermath"
import {pageCuts} from "./pageCuts"
import {siege,resetSiege,tickSiege,siegeHint,siegeHud} from "./siege"
import {storyUnit,encounterMode} from "./fronts"
import {chapterScene as theatre,resetScene,wineTime,directScene,sceneHint} from "./drama"
import {pageTaps} from "./touch"
import {initReputation,updateReputation,stopReputation,beginReputation,meetLeader,tickReputation,victoryWord,gains} from "./reputation"
import {planLunge,commitLunge} from "./footwork"
import {holdAt,strength,resetFocus,breakFocus,choosePressers,pressCharge} from "./focus"
import {schoolOf} from "./affinity"
import {beginSpin,orbit,tickSpin,spinning,restoreSpin} from "./spin"
import {chronicle} from "./chronicle"
import {setVerse} from "./verse"
import {stamp as markVictory} from "./regalia"
import {clearWarFX,defeat,isSlash} from "./warfx"
import {trials,openTrials} from "./challenge"
import {clearBlows,warmBlows,finishBlow} from "./blows"
import {resetPosture,tickPosture,readGeneral} from "./posture"
import {goalAt,goalCaption,goalOn,goalTitle,resetGoal,warmGoals} from "./goals"
import {rescue,missions,resetMission,missionCaption,task} from "./missions"
import {drawBeat,quotation,illustrate,clearPlate,chapterPicture,warmPages} from "./album"
import {trackName,type Track} from "./music"
import {planCaption,plan,planAt,plans,preparePlan} from "./plans"
import {award,progress,stamp,honor} from "./honors"
import {signature,tickArt} from "./signature"
import {warmMyth} from "./myth"
import {throwQi,tickQi,flyQi,clearQi} from "./swordqi"
import {warmMount} from "./folded"
import {tickForms,clearForms,clock,pulling} from "./forms"
import {choosingOrders,offer} from "./orders"
import {raidAt,collect,mastery} from "./spoils"
import "./leaf"
import {manuals,resetTactics,command} from "./tactics"
import {site,guides,ground,paintSite} from "./battlefield"
import {OnlineDuel} from "./online"
import {bonus,initBenefits} from "./benefits"
import "./install"
import {pullVector} from "./input"
import {story,passage,battles,ending} from "./story"
import {active,rewards} from "./relics"
import {camp,beginMemorial} from "./wancheng"
import {frontArt} from "./frontArt"
import {rush,beginRush,rushStep,war} from "./rush"
import {groupSize,page,field,campaignEnd,advised} from "./pages"
import {stationery} from "./stationery"
import {locked,resetFX,finale} from "./cinema"
import {person} from "./art"
import {state as s} from "./state"
import {canvas,resizeCanvas,render} from "./renderer"
import {AudioFX} from "./audio"
import {heroPortrait,renderShop,updateHud,getStats,paintGift} from "./shop"
import {effects,fade} from "./physics"
import {checkRingOut,gates,newGates,launch,createFighter,holes,terrain,step,outcome,strike} from "./engine"
import {grips,WEAPONS,SKINS,SHIELDS,ARMORS,TRAILS} from "./registry"

const ticketYield=(stage:number)=>1+Math.floor(Math.log2(1+stage/80))
const el=(id:string)=>document.getElementById(id)!

const key=volumeKey(profileKey)
window.addEventListener("effectsChanged",syncPaper)
syncPaper()
const sets=["ownedParts","ownedHorses","seenDevices","ownedWeapons","ownedSkins","ownedArmor","ownedShields","ownedTrails"] as const
const fields=["desk","equippedSlash","trialBook","pendingRoute","attendance","arena","difficulty","routes","legend","showSkin","master","rough","diamonds","resets","points","kit","music","haptic","warClear","sealIndex","warWave","warKills","warChain","tickets","lives","seals","challenges","idleSince","lastDay","misses","xp","upgrades","tuning","horse","coins","unlocked","equippedWeapon","equippedSkin","equippedArmor","equippedShield","equippedTrail","sensitivity","cape","wings","mount"] as const
let published:string|null=null,blocked=false,hasBookRoutes=false
function warnStore(message:string,reload=false){
 const box=document.getElementById("saveWarning")??document.body.appendChild(document.createElement("button"))
 box.id="saveWarning";box.textContent=message
 box.style.cssText="position:fixed;inset:5% 5% auto;z-index:99999;padding:10px;color:#ab182f;background:#faf7eb;border:2px solid;font:700 17px Gaegu"
 box.onclick=()=>reload?location.reload():box.remove()
}
function parseSave(raw:string|null){
 if(!raw)return null
 try{
  const data=JSON.parse(raw)
  if(!data||typeof data!=="object"||Array.isArray(data)||!fields.some(k=>data[k]!=null))return null
  for(const k of sets)if(data[k]!=null&&!Array.isArray(data[k]))return null
  for(const k of fields)if(data[k]!=null){
   if(typeof data[k]!==typeof s[k]||Array.isArray(data[k])!==Array.isArray(s[k]))return null
   if(typeof data[k]==="number"&&!Number.isFinite(data[k]))return null
  }
  if(data.trialBook&&!validBook(data.trialBook))return null
  if(data.routes&&(data.routes.length!==4||!data.routes.every(Number.isInteger)))return null
  if(data.unlocked!=null&&!Number.isInteger(data.unlocked))return null
  return data
 }catch{return null}
}
function currentTab(){
 if(blocked)return false
 if(localStorage.getItem(key)===published)return true
 blocked=true;warnStore("다른 창에서 진행 기록이 바뀌었습니다. 눌러서 다시 불러오세요.",true)
 return false
}
try{
  published=localStorage.getItem(key)
  const data=parseSave(published)??parseSave(localStorage.getItem(key+".previous"))
  if(published&&!parseSave(published)){
    blocked=!data
    warnStore(data?"저장 오류로 직전 기록을 불러왔습니다.":"저장 기록을 읽을 수 없어 덮어쓰기를 중지했습니다.")
  }
  if(!data&&!published){
    s.difficulty=0
    // A fresh volume opens with the wardrobe and purchases of the same reader, and with nothing else.
    const kept=parseSave(localStorage.getItem(accountKey))
    if(kept)for(const k of [...accountFields,"trialBook"])if(kept[k]!=null)Object.assign(s,{[k]:(sets as readonly string[]).includes(k)?new Set(kept[k]):kept[k]})
  }
  if(data){
    hasBookRoutes=data.bookVersion===1
    for(const k of fields)if(data[k]!=null)Object.assign(s,{[k]:data[k]})
    for(const k of sets)if(data[k])s[k]=new Set(data[k])
    if(data.mount&&data.horse>=14&&data.horse<=16&&data.routes==null)s.ownedHorses.add(String(data.horse))
    if(data.showSkin==null)s.showSkin=s.equippedSkin!=="changshan"
    if(!data.ownedParts)for(const [part,tier] of Object.entries(s.kit))if(+tier>0)s.ownedParts.add(part+"-"+tier)
    if(data.diamonds==null)s.diamonds=10*battles.slice(0,s.unlocked-1).filter(b=>b.final).length
    if(!data.ownedHorses)[10,30,185,260,400].forEach((n,i)=>{if(s.unlocked>n)s.ownedHorses.add(String(i))})
    if(data.warClear==null)award(Math.max(0,s.warWave-1))
    s.ownedWeapons.add("han")
    s.ownedSkins.add("changshan")
    s.stage=s.unlocked
    if(data.xp==null)s.xp=Math.min(maxXP,(s.unlocked-1)*15)
  }
  recoverBook()
}catch{warnStore("이 브라우저에서는 진행 기록을 읽을 수 없습니다.")}
s.unlocked=Math.max(1,Math.min(Number.MAX_SAFE_INTEGER,s.unlocked))
s.xp=Math.max(0,Math.min(maxXP,Math.floor(s.xp)))
s.routes=s.routes.map(n=>Math.max(1,Math.min(Number.MAX_SAFE_INTEGER,n)))
payBackHorses()
if(!Number.isInteger(s.horse)||s.horse<0||s.horse>=horses.length){s.mount=false;s.horse=0}
if(!WEAPONS.some(w=>w.id===s.equippedWeapon))s.equippedWeapon="han"
if(!SKINS.some(w=>w.id===s.equippedSkin))s.equippedSkin="changshan"
if(!ARMORS.some(w=>w.id===s.equippedArmor))s.equippedArmor="none"
if(!SHIELDS.some(w=>w.id===s.equippedShield))s.equippedShield="bare"
if(!TRAILS.some(w=>w.id===s.equippedTrail))s.equippedTrail="plain"
if(!SLASHES.some(w=>w.id===s.equippedSlash)||s.equippedSlash!=="first"&&!s.ownedTrails.has("cut-"+s.equippedSlash))s.equippedSlash="pen"
const refunded=restorePoints()
if(refunded)warnStore("스탯 상한 조정 · "+refunded+"점 반환 · 장비에서 다시 배분하세요.")
const trial=styleTrial(key,adFree)
if(!filming){
  s.rough=s.rough&&hasDoodle()
  s.master=s.master&&trial.status().active
}
const routeNames=["이지","노말","하드","헬"]
const limit=campaignEnd
const latest=()=>Math.min(limit,s.unlocked)

const routeInfo=["적이 약하고 덜 아프다 · 보상 85%","제대로 붙는다 · 보상 100%","적이 빠르고 아프다 · 보상 140%","한 번 실수가 크다 · 보상 190%"]
// The next difficulty opens once the previous one is finished.
const openRoute=(i:number)=>i===0||s.routes[i-1]>=campaignEnd||s.routes[i]>1
function routeMenu(){
 const d=document.createElement("dialog");d.className="paperInfo";d.id="difficultyPicker"
 d.innerHTML="<h3 tabindex=-1 autofocus>스토리 난이도</h3><p>레벨과 장비는 유지됩니다.</p>"
 routeNames.forEach((v,i)=>{
  const b=document.createElement("button")
  const two=vol>1,at=two?deck().progress.pages[i]:s.routes[i],open=two?deck().openTier(i):openRoute(i)
  b.textContent=(i===(two?deck().progress.tier:s.difficulty)?"✓ ":"")+v+" · "+(at>(two?deck().lastPage:campaignEnd)?"완결":"P."+at)
  const note=document.createElement("small");note.textContent=open?two?routeInfo[i].split(" · ")[0]:routeInfo[i]:routeNames[i-1]+" 완결 후 열림";b.disabled=!open
  b.append(note);b.onclick=()=>{d.close();const home=document.body.classList.contains("lobby");if(two)deck().pickTier(i);else switchRoute(i);if(home)lobby();else if(two)nightPage(deck().progress.page);else menu("solo")};d.append(b)
 })
 d.onclose=()=>d.remove();document.body.append(d);d.showModal()
}
el("changeRoute").onclick=el("level").onclick=routeMenu
if(!routeNames[s.difficulty])s.difficulty=1
s.routes[s.difficulty]=s.unlocked
s.routes=s.routes.map(n=>Math.min(n,campaignEnd+1))
if(s.pendingRoute>=0&&s.pendingRoute<=3){s.difficulty=s.pendingRoute;s.pendingRoute=-1}
else if(s.unlocked>campaignEnd&&!hasBookRoutes){
 while(s.difficulty<3&&s.routes[s.difficulty]>campaignEnd)s.difficulty++
}

s.unlocked=s.routes[s.difficulty];s.stage=latest()
function switchRoute(d:number){
 s.routes[s.difficulty]=s.unlocked
 s.pendingRoute=-1;s.difficulty=d;s.unlocked=s.routes[d];s.stage=latest();save()
}


function save(){
 return asOwner(write)
}
function write(){
  if(filming)return true
  try{
    if(!currentTab())return false
    const next=JSON.stringify(Object.fromEntries([
      ["bookVersion",1],...fields.map(k=>[k,s[k]]),...sets.map(k=>[k,[...s[k]]])
    ]))
    if(next===published)return true
    if(published&&parseSave(published))localStorage.setItem(key+".previous",published)
    localStorage.setItem(key,next);published=next
    const {ranks:_,...ledger}=s.trialBook
    localStorage.setItem(accountKey,JSON.stringify({trialBook:ledger,...Object.fromEntries(accountFields.map(k=>{const v=s[k as keyof typeof s];return [k,v instanceof Set?[...v]:v]}))}))
    try{mirrorBook(s.trialBook)}catch{warnStore("구매 기록 사본 저장 실패 · 설정에서 구매 기록을 파일로 저장하세요.")}
    return true
  }catch{warnStore("저장 실패 · 브라우저 저장 공간과 권한을 확인하세요.");return false}
}
if(refunded)save()
initReputation(save)
let queuedShot:number[]|undefined
let mirrorDuel=false
let socket:WebSocket|OnlineDuel|undefined
let lastFrame=0,afterKO:(()=>void)|undefined
let attack=0,aim=0,elapsed=0
let group=0
let practice=false
const isBoss=()=>s.mode==="solo"&&page(s.stage).boss
const label=()=>s.mode==="rush"?"전쟁":s.mode==="battle"?"일기토 · 친선전":"P."+s.stage+"  "+page(s.stage).name
function panel(title:string,desc:string,button:string,action:()=>void){
  document.getElementById("huntBoard")?.remove();document.getElementById("trialSwap")?.remove();document.querySelector(".overlay-card")!.classList.remove("hunt")
  reel=[];breathe=0;interlude.hidden=true
  clearPlate()
  paintPanel()
  el("raidAgain").hidden=true;document.getElementById("openRank")?.remove();document.getElementById("nextBook")?.remove()
  el("resetBtn").textContent="설정";s.paused=true
  s.drag.active=false
  el("overlay").classList.add("show")
  el("overlayTitle").textContent=title
  el("story").hidden=true
  el("doubleStage").hidden=true;document.querySelector("#overlay .skipAds")?.remove()
  el("overlayDesc").textContent=desc
  el("overlayDesc").style.whiteSpace="pre-line"
  el("overlayBtn").textContent=button
  el("overlayBtn").onclick=action
  el("episode").hidden=true;el("changeRoute").hidden=true
  el("stages").hidden=true
  document.body.classList.remove("playing")
  updateHud()
}
// War is where one hunts: pick a ground, or take the endless trial for the weekly ranking.
function huntPanel(trial=false){
  setTrial(trial);const g=huntChosen(),lv=levels(s.xp),old=document.getElementById("huntBoard");old?.remove();document.getElementById("trialSwap")?.remove()
  if(trial)panel("무한 생존",(s.warWave?"최고 "+s.warWave+"파 · "+s.warKills+"명 · "+s.warChain+"연참\n":"")+progress()+"\n버틴 파도로 매주 순위를 겨룹니다","도전 시작  ▶",start)
  else panel("사냥터","Lv."+lv.level+" · 다음 레벨까지 "+Math.floor(lv.current/lv.cost*100)+"%",g.name+" 사냥  ▶",start)
  if(trial)rankButton();else el("overlayDesc").after(board(x=>{huntPanel();void x},(coins,tickets)=>{s.coins+=coins;s.tickets+=tickets;save();updateHud();huntPanel()}))
  document.querySelector(".overlay-card")!.classList.toggle("hunt",!trial)
  const swap=document.createElement("button");swap.type="button";swap.id="trialSwap";swap.textContent=trial?"사냥터로 〉":"무한 생존 · 순위전 〉";swap.onclick=()=>huntPanel(!trial);el("overlayBtn").after(swap)
}
function rankButton(){
  const b=document.createElement("button");b.type="button";b.id="openRank";b.textContent="이번 주 순위 〉";b.onclick=openRanking;b.hidden=true;el("overlayDesc").after(b);void rankingReady().then(ok=>{b.hidden=!ok})
}
function paintPanel(){
  const art=el("hero") as HTMLCanvasElement
  const c=art.getContext("2d")!
  c.clearRect(0,0,620,300)
  if(s.rough)embellish(c)
  if(s.mode!=="battle")heroPortrait(art,0,8,s.crowd?330:320,284,paintPanel)
  else{
  c.save()
  c.translate(135,178);c.scale(4,4)
  const st=getStats()
  person(c,s.mode==="battle"?0:st.skin.look,s.mode==="battle"?0:st.armor.tier,s.mode==="battle"?"han":st.weapon.id,.24,0,undefined,s.mode==="battle"?"":s.equippedArmor,s.mode==="battle"?"bare":st.shield.id,"",undefined,false,0,s.mode==="battle"?0:+s.kit.helm||0)
  c.restore()
  }
  if(s.crowd){
    let index=0
    for(const [x,y] of [[404,113],[500,105],[449,176],[535,200],[390,226],[561,115],[468,242],[370,167],[458,77]].slice(0,s.crowd)){c.save();c.translate(x,y);c.scale(-1.6,1.6);const unit=rush.foes[index++]?.unit;person(c,0,unit?.armor??0,unit?.weapon??"jade",.2,0,undefined,"",unit?.shield,unit?.name,undefined,s.mode==="solo"&&battles[s.stage-1]?.entry.kind==="황건");c.restore()}
  }else{
  c.save();c.translate(490,174);c.scale(-4,4)
  const config=page(s.stage),o=s.mode==="solo"?config.officer:undefined
  if(o){c.translate(0,o.mount?-7:-2);c.scale(o.build>1.15?.85:.92,.92)}
  person(c,0,o?3:0,s.mode==="battle"?"han":config.weapon.id,.28,0,undefined,o?.armor??"","bare",s.mode==="solo"&&!o?s.enemy?.unit?.name??"검병":"",o,s.mode==="solo"&&battles[s.stage-1]?.entry.kind==="황건")
  c.restore()
  }
  stamp(c)
}
function preview(anchor?:{x:number,y:number,hp:number}){
  clearWarFX()
  resetFocus();orbit.reset()
  queuedShot=undefined
  s.holes=holes
  s.player=createFighter(true,190,416,getStats().hp)
  if(anchor){
    // 도하전과 유인전은 직전 전투의 종료 위치와 관계없이 남쪽에서 시작한다.
    const tactic=s.mode==="solo"?planAt(s.stage)?.key:undefined
    if(tactic!=="ford"&&tactic!=="lure"){s.player.x=anchor.x;s.player.y=anchor.y}
    s.player.hp=Math.min(s.player.maxHp,anchor.hp+Math.ceil(s.player.maxHp*.22))
  }
  const boss=isBoss()
  s.enemy=createFighter(false,190,164,page(s.stage).hp)
  if(boss){s.enemy.r=26;s.enemy.rally=true}
  if(anchor&&s.player.y<290)s.enemy.y=438
  s.crowd=s.mode==="rush"?5:s.mode==="solo"?groupSize(s.stage):0
  if(s.crowd)beginRush()
  else if(s.mode==="solo"&&s.stage<=campaignEnd&&!page(s.stage).officer){
    s.enemy.unit=storyUnit(s.stage,0)
    if(page(s.stage).elite){s.enemy.rally=true;s.enemy.r=18;s.enemy.veteran=s.enemy.unit.name==="기마병"?"철기병":s.stage<120?"둔장":s.stage<310?"군후":s.stage<490?"군사마":"교위"}
  }
  if(!lastWar())field(s.mode==="solo"?s.stage:0,[s.player,...(s.crowd?rush.foes:[s.enemy])])
  resetMission(s.mode==="solo"?s.stage:0);resetGoal(s.player);if(goalOn())warmGoals()
  resetSiege(s.mode==="solo"?s.stage:0)
  resetPressure(s.stage,s.mode!=="solo"||s.stage<11||lastWar()||!!siege.objects.length||!!planAt(s.stage)||missions.has(s.stage)||!!encounterMode(s.stage)||battles[s.stage-1]?.entry.number===16,s.mode==="rush"?1:0)
  resetScene(s.mode==="solo"?s.stage:0)
  preparePlan(s.mode==="solo"?s.stage:0,rush.foes)
  resetTactics()
  resetPosture();clearBlows();clearScene();warmEnsemble();clearGuard();clearQi();warmMyth(s.equippedWeapon);warmAura();if(!night.on)warmBrutes();clearSwing();clearForms();warmBlows(getStats().weapon.id);warmSlash();if(s.mount)warmMount(s.horse);warmField();warmDesk()
  resetFX()
  s.shake=s.flash=s.hitstop=attack=elapsed=0
  s.sparks=[];s.texts=[];s.stains=[];clearGore();warmGore();clearFelled();warmFelled();warmLast()
  el("caption").textContent=label()
}
function menu(mode:string,browse=false){
  if(loan.on){giveBack();syncStyle()}
  dawn()
  stopReputation()
  if(practice){s.stage=latest();practice=false}
  if(mode==="solo"&&s.pendingRoute>=0)switchRoute(s.pendingRoute)
  if(mode==="solo"&&s.stage>campaignEnd)s.stage=latest()
  if(!browse)group=Math.floor((s.stage-1)/5)
  document.body.classList.remove("shopping","inventory","lobby","cover")
  s.inventory=false
  el("gear").classList.remove("chosen")
  coda.hidden=true;afterKO=undefined
  document.querySelector(".overlay-card")!.classList.remove("leaf");wear(1);document.getElementById("nightPanel")?.remove();document.querySelectorAll(".volumeTabs").forEach(v=>v.remove())
  const old=socket
  el("store").classList.remove("chosen")
  socket=undefined
  old?.close()
  endEffects()
  s.mode=mode
  syncPaper()
  preview()

  document.body.classList.toggle("online",mode==="battle")
  if(mode==="rush")huntPanel()
  else panel(mode==="solo"?"공책게임: 무명전":label(),mode==="solo"?(terrain[0]?.kind==="ink"?"파란 잉크 위에서는 적도 나도 느려져요.":terrain[0]?.kind==="fold"?"접힌 종이에 부딪히면 방향이 꺾여요.":holes.length?"찢긴 종이에선 살짝 튕겨요. 빨간 틈은 낙사!":s.crowd>=15?"방패 뒤에 창병이 숨어 있어요. 양옆을 노리세요!":s.crowd?[...new Set(rush.foes.map(f=>f.unit!.name))].join(" · ")+" 등장":"길게 당길수록 강하게 베고 밀어요. 빨간 틈은 낙사!"):"90초 친선전\n무기와 능력치는 똑같아요. 실력으로만 겨룹니다.",mode==="battle"?"상대 찾기":label()+"  ▶",start)
  if(mode!=="rush")document.getElementById("huntBoard")?.remove()
  document.getElementById("advice")?.remove();document.getElementById("soulOpen")?.remove()
  if(mode==="solo"){
    const opening=Math.max(s.unlocked,...s.routes)<=story[0].steps.length
    if(!opening){
      const want=advised(s.stage,s.difficulty),mine=getStats().power,note=document.createElement("button")
      note.type="button";note.id="advice";note.classList.toggle("short",mine<want)
      note.textContent="권장 "+want.toLocaleString("ko-KR")+" · 내 전투력 "+mine.toLocaleString("ko-KR")+(mine<want?" · 강화하기 〉":"")
      note.onclick=()=>openBag(true)
      el("overlayDesc").after(note)
    }
    el("changeRoute").hidden=opening;el("changeRoute").textContent=routeNames[s.difficulty]+" · 난이도 변경 〉"
    el("stages").hidden=opening
    el("stages").replaceChildren()
    const arrow=(dir:number)=>{
      const b=document.createElement("button")
      b.textContent=dir<0?"‹":"›"
      b.disabled=group+dir<0||group+dir>Math.floor((latest()-1)/5)
      b.onclick=()=>{s.stage=(group+dir)*5+1;menu("solo")}
      el("stages").append(b)
    }
    arrow(-1)
    for(let i=group*5;i<group*5+5;i++){
      const b=document.createElement("button")
      b.disabled=i>=latest()
      b.className=s.stage===i+1?"chosen":""
      b.textContent=String(i+1)
      if(i>=999)b.style.fontSize="12px"
      if(i>=99999){b.textContent="…"+String(i+1).slice(-3);b.setAttribute("aria-label",String(i+1)+"페이지")}
      if(planAt(i+1)||missions.has(i+1))b.classList.add("schemePage")
      b.title=page(i+1).name
      b.onclick=()=>{s.stage=i+1;menu("solo")}
      el("stages").append(b)
    }
    arrow(1)
    const n=group===Math.floor((s.stage-1)/5)?s.stage:group*5+1
    const b=battles[n-1]
    el("overlayTitle").textContent=b?b.entry.number+"장 · "+b.entry.title:"완결"
    el("story").hidden=group*5>=s.unlocked
    el("story").textContent=passage(n)
    if(b&&n===s.stage){
      const o=page(n).officer
      el("overlayDesc").textContent=b.number+"/"+b.entry.steps.length+"전 · "+b.title+"　"+(o?[...new Set([o.mark,manuals.get(o.name)!.title])].join(" · "):el("overlayDesc").textContent)
    }
    const event=missions.get(n)
    if(event)el("overlayDesc").textContent="사건 임무 · "+event.tip
    if(goalAt(n))el("overlayDesc").textContent="목표 · "+goalTitle(n)
    const order=planAt(n)
    if(order&&s.stage===n){
      el("story").textContent=order.story
      el("overlayDesc").textContent=order.title+" · "+order.tip
    }
    if(siegeHint(n))el("overlayDesc").textContent=siegeHint(n)
    if(n===s.stage&&raidAt(n)){
      const name=page(n).officer!.name
      el("overlayDesc").textContent+=" · 인장 "+mastery(name)+"/12"
    }
    const select=el("episode") as HTMLSelectElement
    select.hidden=opening
    select.replaceChildren()
    let first=1
    for(const entry of story){
      if(first>limit)break
      const option=new Option(entry.number+"장 "+entry.title+" · "+entry.steps.length+"전",String(first))
      option.disabled=first>s.unlocked
      select.add(option)
      first+=entry.steps.length
    }

    const raids=document.createElement("optgroup")
    raids.label="장수 재도전 · 공용 강화권"
    for(let i=Math.min(s.unlocked-1,campaignEnd);i>0;i--){
      const o=battles[i-1].officer
      if(!o)continue
      const opt=new Option(o.name+" · P."+i+" · 강화권 "+ticketYield(i)+"장"+(raidAt(i)?" · 인장 "+mastery(o.name)+"/12":""),String(i))
      raids.append(opt)
    }
    if(raids.childElementCount)select.add(raids)
    select.selectedIndex=b?b.entry.number-1:story.length
    select.onchange=()=>{s.stage=Number(select.value);menu("solo")}
    if(s.unlocked>10){
      const jump=document.createElement("button")
      jump.textContent=group===Math.floor((latest()-1)/5)?"처음":"최신"
      jump.onclick=()=>{s.stage=original(jump)==="처음"?1:latest();menu("solo")}
      el("stages").append(jump)
    }
    if(n<=s.unlocked&&b){
      illustrate(n)
      if(b.number>1&&b.number<b.entry.steps.length&&!event&&!order&&original(el("story"))!==passage(n)&&!quotation(n))el("overlayDesc").textContent=b.number+"/"+b.entry.steps.length+"전 · "+passage(n)
    }
    if(!browse||vol===1)tabs2("story")
    if(group*5>=s.unlocked)el("overlayDesc").textContent="앞 페이지를 클리어하면 열립니다. 현재 최고 P."+s.unlocked
  }
}
function go(){
  teachFirst(s.mode==="solo"&&!practice&&s.stage===1&&s.unlocked===1&&s.routes.every(n=>n===1))
  if(learning()){gates.half=0;aim=Math.PI/2;el("caption").textContent="파란 장수 · 손을 놓으면 반대로 돌진!"}
  document.body.classList.remove("cover","lobby")
  el("overlay").classList.remove("show")
  document.body.classList.add("playing")
  requestAnimationFrame(resizeCanvas)
  el("resetBtn").textContent=s.mode==="battle"?"설정":"Ⅱ 정지";s.paused=false
}
const device=el("device") as HTMLDialogElement

device.oncancel=e=>e.preventDefault()
let briefed:typeof s.player=null
function guide(){
  if(loan.on||night.on)return
  
  // A war explains itself in one line on the page; only the story stops for a briefing.
  if(filming||s.mode==="rush")return
  if(s.mode==="solo"&&siege.active){
    const sortie=siege.objects.length>0,key=sortie?"siege-"+siege.objects.map(f=>f.kind).join("-"):"arrow"
    if(s.seenDevices.has(key))return
    s.seenDevices.add(key)
    device.querySelector("small")!.textContent=sortie?"성문 수비":"궁병 경계"
    el("deviceName").textContent=sortie?"성밖으로 출격!":"화살 쳐내기"
    el("deviceEffect").textContent=sortie?"성문이 세 번 맞기 전에 장비를 모두 파괴하세요. 병사를 전멸시킬 필요는 없습니다.":"붉은 점선은 적 궁병의 사격 방향입니다."
    el("deviceTip").textContent=sortie?siege.objects.map(f=>f.kind==="충차"?"충차는 성문을 공격합니다.":f.kind==="망루"?"망루의 화살을 정면 돌진으로 쳐내세요.":"투석기의 붉은 원을 피하세요.").join(" "):"화살을 마주 보고 돌진하거나 칼을 휘둘러 튕겨 내세요. 옆과 뒤는 무방비입니다."
    const c=(el("deviceIcon") as HTMLCanvasElement).getContext("2d")!
    c.clearRect(0,0,172,172);c.save();c.translate(86,86);c.strokeStyle="#194897";c.lineWidth=3
    c.stroke(new Path2D(sortie?"M-56 40H56M-44 40V-4H44V40M-55 -4L0 -42L55 -4ZM-10 -1V54H10V-1M-42 0L-10 34M10 34L42 0":"M-55 -52Q-52 54 52 55L-37 37ZM-37 37L50 -50L43 -25M50 -50L25 -43"))
    c.restore();el("deviceOK").onclick=()=>device.close();device.showModal();return
  }
  const event=missions.get(task.page)
  // The briefing opens once per attempt, not again after a cutscene in mid-fight.
  if(event&&briefed===s.player)return
  if(event){
    briefed=s.player
    device.querySelector("small")!.textContent=event.ch+"장 · 사건 임무"
    el("deviceName").textContent=event.title;el("deviceEffect").textContent=event.tip
    el("deviceTip").textContent=event.ch===16?"목책에 부딪히면 튕겨 나갑니다. 푸른 원을 벗어나면 시간이 초기화됩니다.":"푸른 원을 순서대로 통과하세요. 임무를 마치면 남은 적과 관계없이 승리합니다."
    const c=(el("deviceIcon") as HTMLCanvasElement).getContext("2d")!
    c.clearRect(0,0,172,172);c.save();c.translate(86,86);c.scale(2.8,2.8);c.strokeStyle="#194897";c.stroke(new Path2D("M-17 24L-13 -23Q3 -30 24 -16L9 -9L21 -2L-14 1M-9 -2L-2 -22M-5 -3L2 -21M-1 -4L6 -20"));c.restore()
    el("deviceOK").onclick=()=>device.close();device.showModal();return
  }
  if(plan.spec){
    const {title,tip,story,key}=plan.spec
    const tag="plan-"+key
    if(s.seenDevices.has(tag))return
    device.querySelector("small")!.textContent="책사전 · "+plan.spec.ch+"장"
    el("deviceName").textContent=title
    el("deviceEffect").textContent=story
    el("deviceTip").textContent=tip
    const c=(el("deviceIcon") as HTMLCanvasElement).getContext("2d")!
    c.clearRect(0,0,172,172)
    c.save();c.translate(86,87);c.rotate(-.1);c.strokeStyle=c.fillStyle="#a41e31";c.lineWidth=4
    c.strokeRect(-64,-64,128,128);c.lineWidth=1.6;c.strokeRect(-57,-57,114,114)
    c.font="bold 48px Gaegu";c.textAlign="center"
    const word=title.split(" · ")[1].replaceAll(" ","").slice(-4)
    c.fillText(word.slice(0,2),0,-8);c.fillText(word.slice(2),0,41);c.restore()
    el("deviceOK").onclick=()=>{s.seenDevices.add(tag);save();device.close()}
    device.showModal();return
  }
  device.querySelector("small")!.textContent="새로운 전장 장치"
  const entry=site||terrain[0]||holes[0]
  if(!entry)return
  const key=site?.kind??terrain[0]?.kind??"pit"
  if(s.seenDevices.has(key))return
  const [title,explanation,tip]=guides[key]
  el("deviceName").textContent=title
  el("deviceEffect").textContent=explanation
  el("deviceTip").textContent=tip
  const c=(el("deviceIcon") as HTMLCanvasElement).getContext("2d")!
  c.clearRect(0,0,172,172)
  if(site){
    c.save()
    c.translate(86,86)
    c.scale(2,2)
    c.translate(-site.x,-site.y)
    paintSite(c)
    c.restore()
  }else{
    render()
    c.drawImage(canvas,entry.x*2-86,entry.y*2-86,172,172,0,0,172,172)
  }
  el("deviceOK").onclick=()=>{s.seenDevices.add(key);save();device.close()}
  device.showModal()
}
const coda=el("coda")
function showCoda(){
 const entry=sayings.get(s.stage)
 if(!entry)return
 coda.querySelector("small")!.textContent=entry.speaker
 coda.querySelector("strong")!.textContent=entry.line
 coda.hidden=false
}
coda.onclick=()=>{if(afterKO&&!settings.open)lastFrame=0}
const interlude=document.createElement("div")
interlude.id="interlude";interlude.hidden=true;canvas.after(interlude)
const sceneInk=document.createElement("canvas")
sceneInk.width=760;sceneInk.height=524
const voice=document.createElement("span")
interlude.append(sceneInk,voice)
let breathe=0,episodeGold=0,insert=-1
type StoryPanel=[number,string]
let reel:StoryPanel[]=[]
function playReel(rows:StoryPanel[]){
 const next=rows[0]
 if(!next)return
 reel=rows.slice(1)
 insert=next[0];voice.textContent=next[1];sceneInk.hidden=interlude.hidden=false
 breathe=Math.min(6.5,2.1+next[1].length*.073)
 AudioFX.paper()
}
interlude.onclick=()=>{if(!settings.open&&breathe>0)breathe=.00001}
function showBeat(){
 const beat=rescue()?.beats[task.index]
 if(!beat)return
 if(task.page===225&&task.index===1){playReel([[377,"추격병이 다가오자 미부인은 우물에 몸을 던졌다. 뒤늦게 뻗은 손에는 옷자락도 남지 않았다."],[378,"자룡이 흙담을 밀어 우물을 덮었다. 이를 악물고 아두를 가슴에 묶었다. “공자는 반드시 모셔 가겠습니다.”"]]);return}
 insert=beat.panel;voice.textContent=task.helped&&task.index===2?rescue()?.detour?.line??beat.line:beat.line;sceneInk.hidden=interlude.hidden=false
 breathe=task.index?2.3:3
 AudioFX.paper()
}
const seenCuts=new Set<number>()
function opening(){
  loan.stage=s.stage;markOpening();borrow();warmStrip("dragon");warmMount(18);warmTool("sumi")
  s.stage=16;deployNext();syncStyle();holes.length=terrain.length=0;deploy(undefined)
  rush.mobs=46;rush.mobIn=.1;el("caption").textContent="이것은 훗날의 이야기"
}
// Every volume is a notebook of its own and they all share one lobby and one story page.
// The second notebook opens to whoever has finished the first (대표 2026-12-25). The private build with everything open has it from the start.
const secondEarned=()=>secondOpen()&&(s.routes.some(n=>n>campaignEnd)||(()=>{try{return localStorage.getItem(saveKey+".mode")==="all"}catch{return false}})())
const volumeSpot=saveKey+".volume"
let vol=1
// The third opens to whoever has read the second to its end. In the private build it is open from the start.
const thirdEarned=()=>!!west&&thirdOpen()&&secondEarned()&&(walked.pages.some(n=>n>lastPage)||(()=>{try{return localStorage.getItem(saveKey+".mode")==="all"}catch{return false}})())
const shelfBooks=thirdOpen()?[...shelfVolumes,third]:shelfVolumes
// The later volumes are played the same way; a deck is what differs: whose progress, whose pages, whose pictures.
const deck2={progress:walked,keep,openTier,pickTier,lastPage,book:book2,groups:parts2.map(q=>({label:q.hell+"지옥 · "+q.king,first:q.first,part:q as unknown})),within:(v:{part?:unknown,chapter?:unknown})=>v.part,panel:talePicture,count:120,told:"되찾은 이름",unit:"장"}
const deck3=west?{progress:west.progress,keep:west.keep,openTier:west.openTier,pickTier:west.pickTier,lastPage:west.lastPage,book:west.book,groups:west.chapters.map(q=>({label:q.n+"장 "+q.title,first:q.first,part:q as unknown})),within:(v:{part?:unknown,chapter?:unknown})=>v.chapter,panel:west.westPanel,count:west.book.length,told:"지나온 고비",unit:"고비"}:undefined
const deck=()=>(vol===3&&deck3?deck3:deck2) as typeof deck2
const setVolume=(n:number)=>{vol=n===3&&thirdEarned()?3:n===2&&secondEarned()?2:1;soul.on=vol>1;soul.book=vol===3?3:2;if(!night.on)night.west=vol===3}
try{setVolume(Number(localStorage.getItem(volumeSpot))||1)}catch{}
const begun=()=>deck().progress.page>1||deck().progress.names.length>0
const secondBegun=()=>walked.page>1||walked.names.length>0
function openVolume(n:number){setVolume(n);try{localStorage.setItem(volumeSpot,String(vol))}catch{}}
const filmArt=["ending-sea.webp",...["fight","sink","clerk","night"].map(k=>"opening-"+k+".webp")]
const begin2={label:"1장 시작 〉",go:()=>{openVolume(2);nightGo(Math.min(lastPage,walked.page||1))}}
// The way out of volume two, and the same film again from the list of names.
function goHome(){playFilms([homecomingFilm],()=>openNames(nightGo,()=>lobby(),goHome))}
function secondBook(){
  openVolume(2)
  if(secondBegun()){lobby();return}
  playFilms([openingFilm],()=>lobby(),begin2)
}
// Index tabs along the top edge: the volume in hand sticks out, the others wait behind it.
function volumeTabs(where:"lobby"|"story"){
  const row=document.createElement("div");row.className="volumeTabs";row.setAttribute("role","tablist")
  for(const [n,name] of shelfBooks.map(v=>[v.id,v.id+"권 "+v.name] as const)){
    if(n===3&&!thirdEarned())continue
    const b=document.createElement("button");b.type="button";b.textContent=name;b.setAttribute("role","tab");b.setAttribute("aria-selected",String(vol===n));b.dataset.volume=String(n);const look=shelfBooks[n-1].colours;b.style.setProperty("--tab",look.tab);b.style.setProperty("--tabInk",look.tabInk)
    if(n===2&&!secondEarned())return row.append(row.children[0]),row.hidden=true,row
    b.onclick=()=>{if(vol===n)return;AudioFX.paper();if(n===2&&!secondBegun()){secondBook();return}openVolume(n);where==="lobby"?lobby():n>1?nightPage(deck().progress.page):menu("solo")}
    row.append(b)
  }
  return row
}
function volumes(){
  const open=secondEarned(),one=el("volumeOne"),two=el("volumeTwo") as HTMLButtonElement
  one.querySelector("small")!.textContent=Math.min(campaignEnd,Math.max(s.unlocked,...s.routes,1))+" / "+campaignEnd+"판"
  two.querySelector("small")!.textContent=open?secondBegun()?Math.min(lastPage,Math.max(...walked.pages,walked.page))+" / "+lastPage+"판":vol===2?"지금 펼친 공책":"새 공책 펼치기":"1권을 끝내면 열립니다"
  two.disabled=!open;one.onclick=()=>{shelf.close();openVolume(1);lobby()}
  two.onclick=()=>{shelf.close();secondBook()}
  if(west&&thirdEarned()){
    let last=document.getElementById("volumeThree") as HTMLButtonElement|null;if(!last){last=two.cloneNode(true) as HTMLButtonElement;last.id="volumeThree";two.after(last)}
    const q=west.progress,name=last.querySelector("b,strong");if(name)name.textContent=third.id+"권 "+third.name;last.querySelector("small")!.textContent=q.page>1||q.names.length?Math.min(west.lastPage,Math.max(...q.pages))+" / "+west.lastPage+"판":vol===3?"지금 펼친 공책":"새 공책 펼치기";last.disabled=false
    last.onclick=()=>{shelf.close();openVolume(3);lobby()}
  }
}
// The story page of volume two: same bones as volume one, on black paper.
let shownPage=1
function nightPage(page:number){
  const q=deck(),walked=q.progress,lastPage=q.lastPage
  // With everything open (the private build) any page of the third book can be turned to.
  const reach=vol===3&&(()=>{try{return localStorage.getItem(saveKey+".mode")==="all"}catch{return false}})()?lastPage:walked.page
  shownPage=Math.max(1,Math.min(page,reach,lastPage))
  menu("solo",true);wear(vol)
  lay(shownPage);const t=night.tale,step=night.step
  el("stageBadge").textContent=routeNames[walked.tier]+" P."+shownPage;el("caption").textContent=""
  el("overlayTitle").textContent=t.n+q.unit+" · "+t.title
  document.getElementById("nightArt")?.remove();document.getElementById("advice")?.remove();document.getElementById("soulOpen")?.remove()
  const art=q.panel(vol===3?west!.book[t.n-1] as never:t);art.id="nightPanel";document.getElementById("nightPanel")?.remove();el("hero").before(art)
  el("story").hidden=false;el("story").textContent=t.link
  el("overlayDesc").textContent=(step+1)+"/"+t.lines.length+"전 · "+t.goal
  const names=document.createElement("button");names.type="button";names.id="advice";names.textContent=q.told+" "+walked.names.length+" / "+q.count+" 〉";names.onclick=()=>vol===3?west!.openRoad(nightGo,()=>nightPage(shownPage)):openNames(nightGo,()=>nightPage(shownPage),goHome);document.getElementById("soulOpen")?.remove();el("overlayDesc").after(names)
  el("raidAgain").hidden=true;el("doubleStage").hidden=true
  el("changeRoute").hidden=false;el("changeRoute").textContent=routeNames[walked.tier]+" · 난이도 변경 〉"
  const select=el("episode") as HTMLSelectElement;select.hidden=false;select.replaceChildren()
  for(const part of q.groups){
    const group=document.createElement("optgroup");group.label=part.label
    for(const v of (q.book as typeof book2).filter(v=>q.within(v)===part.part)){const o=new Option(v.n+q.unit+" "+v.title+" · "+v.lines.length+"전",String(v.first));o.disabled=v.first>reach;group.append(o)}
    select.append(group)
  }
  select.value=String(t.first);select.onchange=()=>nightPage(Number(select.value))
  const row=el("stages"),first=Math.floor((shownPage-1)/5)*5;row.hidden=false;row.replaceChildren()
  const key=(text:string,to:number,on=false,off=false)=>{const b=document.createElement("button");b.type="button";b.textContent=text;b.disabled=off;if(on)b.className="chosen";b.onclick=()=>nightPage(to);row.append(b)}
  key("‹",first-4,false,first===0)
  for(let i=1;i<=5;i++)if(first+i<=lastPage)key(String(first+i),first+i,first+i===shownPage,first+i>reach)
  key("›",first+6,false,first+6>Math.min(reach,lastPage));key("처음",1)
  const go=el("overlayBtn");go.textContent="P."+shownPage+" "+(step?"이어 싸우기":"펼치기")+"  ▶";go.onclick=()=>nightGo(shownPage)
  tabs2("story")
}
function tabs2(where:"lobby"|"story"){
  document.querySelectorAll(".volumeTabs").forEach(v=>v.remove())
  if(where==="lobby")el("lobby").prepend(volumeTabs("lobby"));else{const card=document.querySelector(".overlay-card")!;card.classList.add("leaf");card.prepend(volumeTabs("story"))}
}
const nightSay=document.createElement("p");nightSay.id="nightSay";nightSay.hidden=true;el("caption").after(nightSay)
let sayAt=0
function nightTalk(line:string,wait=1.1){
  clearTimeout(sayAt);nightSay.hidden=true;if(!line)return
  sayAt=window.setTimeout(()=>{const {who,text}=said(line);nightSay.innerHTML="";if(who){const b=document.createElement("b");b.textContent=who;b.style.color=(night.west?west!.westInk:moodInk)[night.tale.mood];nightSay.append(b)}nightSay.append(text);nightSay.hidden=false;sayAt=window.setTimeout(()=>nightSay.hidden=true,2100+text.length*75)},wait*1000)
}
function nightGo(page:number,anchor?:{x:number,y:number,hp:number}){
  if(vol<2)openVolume(2)
  const q=deck(),walked=q.progress,keep=q.keep
  if(!night.on){menu("rush");el("overlay").classList.remove("show")}
  if(vol===3)return westGo(page,anchor)
  lay(page);const t=night.tale,fight=()=>{void dusk().then(()=>{deployNext(anchor);nightTalk(night.say||(night.step===0&&t.step===1?rules[t.part.n]:""),night.step?1.1:.6)})}
  if(page>walked.page){walked.page=page;keep()}
  document.body.classList.add("night");nightTalk("")
  void warmTale(page);void warmNight()
  if(!anchor)freshLives()
  if(night.step)return fight()
  s.paused=true;const tell=()=>openTale(t,fight)
  t.step===1?void within(1500,warmTale(page)).then(()=>openPart(t.part,()=>openOmen(t.part.n,tell))):t.n>118?openOmen(t.n-108,tell):tell()
}
// Volume three from a page: the chapter plate, the crossing, and then either the fight or, where nobody is fought, only the reading.
function westGo(page:number,anchor?:{x:number,y:number,hp:number}){
  const w=west!,q=w.progress;if(page>w.lastPage)return westEnd()
  const t=w.book.reduce((a,b)=>b.first<=page?b:a),fresh=page>q.page
  if(fresh){q.page=page;w.keep()}
  document.body.classList.add("west");nightTalk("")
  if(w.scene(t)){
    // The page turns over on the last line of a crossing that is only read.
    s.paused=true;const next=t.first+t.lines.length;void w.warmWest(page)
    void within(1500,w.warmWest(page)).then(()=>w.openScene(t,()=>next>w.lastPage?westEnd():westGo(next)));return
  }
  night.west=true;lay(page)
  const fight=()=>{void dusk().then(()=>{deployNext(anchor);nightTalk(night.say||(night.step===0&&t.step===1?w.rules[t.chapter.n]:""),night.step?1.1:.6)})}
  void w.warmWest(page);void warmNight();if(!anchor)freshLives()
  if(night.step)return fight()
  s.paused=true;const show=()=>w.openCrossing(t,fight)
  void within(1500,w.warmWest(page)).then(()=>t.step===1?w.openChapter(t.chapter,show):show())
}
function westEnd(){
  const w=west!;w.progress.page=w.lastPage+1;w.keep();s.paused=true;w.openCoda(()=>lobby())
}
function start(){
  freshLives()
  if(night.on)return nightGo(night.page)
  if(!practice&&s.mode==="solo"&&!loan.on&&wantsOpening()){opening();return}
  if(!practice)beginEffects()
  seenCuts.clear();if(s.mode==="solo")seenCuts.add(Number(el("hero").dataset.art));episodeGold=0;beginReputation(practice);deployNext()}
function deployNext(anchor?:{x:number,y:number,hp:number}){
  reel=[];breathe=0;interlude.hidden=true
  insert=-1
  if(!anchor||gates.half===0||s.stage===6)Object.assign(gates,newGates())
  if(night.on){Object.assign(gates,newGates());tearPage()}
  if(s.mode==="solo"&&s.difficulty===0&&s.stage<=5)gates.half=s.stage<=3?0:17
  preview(anchor)
  updateHud()
  if(s.mode==="solo"&&!practice&&!night.on&&!loan.on)void warmPages(s.stage)
  if(s.mode==="solo"&&!practice&&!night.on&&!loan.on){void warmGift(s.stage);if(s.stage===campaignEnd)void fetchArt(...filmArt)}
  if(s.mode!=="battle"){
    if(!anchor&&!practice&&!night.on){nativeStats()?.begin(s.mode==="solo"?"story":"war",s.stage);if(s.mode==="rush"&&!hunting())warBegins()}
    go();if(!night.on)queueMicrotask(checkpoint)
    if(!anchor&&!practice){heroMoment(false);arrive()}
    if(!anchor)AudioFX.charge()
    if(rescue())showBeat()
    else if(s.mode==="solo"&&s.stage===99)playReel([[382,"뚝. 화살대가 부러졌다. 하후돈은 고삐를 움켜쥔 채 조성에게 말을 몰았다."]])
    else if(anchor&&!night.on){
      const b=battles[s.stage-1],quote=quotation(s.stage)
      const id=pageCuts[b.entry.number-1][b.number-1]
      const reserved=closingArt[b.entry.number]??pageCuts[b.entry.number-1].slice(-1)[0]
      const cut=!!quote||!seenCuts.has(id)&&(id!==reserved||s.stage===140)&&(s.stage===2||s.stage===3||s.stage===117||s.stage===122||id>=184||id<0||b.final||b.number===b.entry.steps.length-1||!!encounterMode(s.stage)||[16,30,41,49,61,62,84,104,111,113,119].includes(b.entry.number))
      let speech=quote||plan.spec?.story||missions.get(s.stage)?.story||passage(s.stage)
      if(cut){
        seenCuts.add(id)
        illustrate(s.stage)
        if(quote){seenCuts.add(Number(el("hero").dataset.art));(el("hero") as HTMLCanvasElement).click();if(s.stage===334)speech="위공 책봉에 반대한 순욱이 조조의 빈 찬합을 열었다. “이제 내 쓰임이 없구나.”"}
        else speech=el("story").textContent||speech
        AudioFX.paper()
      }
      if(encounterMode(s.stage))speech=page(s.stage).name+" · "+speech
      voice.textContent=speech
      sceneInk.hidden=!cut
      breathe=cut?Math.min(6,1.9+speech.length*.057):Math.min(3.8,1+speech.length*.048)
      interlude.hidden=false
      el("caption").textContent=b.entry.title+" · "+b.number+"전  "+b.title+"   "+gold(episodeGold,true)
    }
    const o=page(s.stage).officer
    if(s.mode==="solo")meetLeader(o?.name)
    if(s.mode==="solo"&&o)el("caption").textContent=page(s.stage).name+" · "+manuals.get(o.name)!.tip
    if(plan.spec)el("caption").textContent=plan.spec.tip
    if(sceneHint())el("caption").textContent=sceneHint()
    if(goalOn())el("caption").textContent=goalCaption()
    if(s.mode==="solo"&&siege.active)el("caption").textContent=siegeHud()||siegeHint(s.stage)
    if(!breathe)guide()
    return
  }
  mirrorDuel=false
  const local=location.protocol==="http:"
  panel("상대 찾는 중",local?"로컬 서버에서 상대를 기다립니다.":"온라인에서 다른 플레이어를 기다립니다.","취소",()=>menu("battle"))
  const ws=socket=local?new WebSocket("ws://"+location.host+"/duel"):new OnlineDuel()
  function end(title:string){
    socket=undefined
    ws.close()
    panel(title,"무기와 능력치는 똑같아요. 실력으로만 겨룹니다.","다시 매칭",start)
  }
  ws.onclose=()=>{if(socket===ws)end("연결 종료")}
  ws.onmessage=(e:{data:string})=>{
    if(ws!==socket)return
    const {id,pair,hit,result,left,seconds,edges,waiting,error}=JSON.parse(e.data)
    if(error)return end(error)
    if(waiting){el("overlayDesc").textContent=waiting;return}
    if(left)return end("상대가 나갔습니다")
    // Transform only the decoded view. Replay, scoring and room coordinates stay canonical.
    mirrorDuel=id===1
    if(edges)Object.assign(gates,mirrorDuel?{...edges,top:edges.bottom,bottom:edges.top,left:580-edges.left,right:580-edges.right}:edges)
    if(mirrorDuel){
      for(const f of pair){
        f.y=580-f.y;f.vy=-f.vy;f.aimY=-f.aimY;f.dashAngle=-f.dashAngle
        for(const node of f.capeNodes??[])node.y=580-node.y
      }
      if(hit){hit.y=580-hit.y;hit.angle=-hit.angle;hit.by=1-hit.by}
    }
    if(s.paused){nativeStats()?.begin("duel",0);go()}
    s.player=pair[id]
    s.enemy=pair[1-id]
    s.player!.isPlayer=true
    s.enemy!.isPlayer=false
    el("caption").textContent="1 vs 1  ·  "+seconds+"초   /   내 시작 위치 ↓"
    if(hit)effects(hit)
    if(result){
      socket=undefined
      const title=result==="draw"?"무승부":(result==="win")===(id===0)?"승리!":"패배"
      nativeStats()?.end(result==="draw"?"draw":title==="승리!"?"win":"lose");knockout(()=>end(title))
    }
  }
}
function knockout(done:()=>void,won=false){
  s.drag.active=false
  if(s.mode==="solo"&&won){
    const boss=page(s.stage).officer
    theatre.closing=theatre.clock>0?"술은 아직 따뜻했다":siege.objects.length?"공성 장비 격파":boss?boss.name+(encounterMode(s.stage)?" · "+encounterMode(s.stage)+" 승리":" 격파"):missions.has(s.stage)||goalOn()?"임무 완수":"전투 승리"
    el("caption").textContent=battles[s.stage-1].entry.title+" · "+theatre.closing
    if(boss)theatre.closing="" // his name is already written large (felled.ts)
    if(boss&&!s.crowd&&s.enemy&&s.enemy.hp<=0)(finishBlow(s.enemy.x,s.enemy.y,s.player!.dashAngle),finisher(s.enemy.x,s.enemy.y,s.player!.dashAngle))
    const quote=sayings.get(s.stage)
    if(!quote)heroMoment(true)
    lastFrame=quote?Math.max(3.65,2.1+quote.line.length*.067):boss?1.7:1.35;afterKO=done
    if(camp.part===10){theatre.closing="";lastFrame=beginMemorial()+3.7;return}
    if(quote)showCoda()
    AudioFX.check()
    return
  }
  lastFrame=.66
  finale()
  afterKO=done
  const fallen=(s.crowd?[s.player!]:[s.player!,s.enemy!]).filter(f=>f.x<22||f.x>358||f.y<22||f.y>558)
  if(fallen.length)AudioFX.fall()
  s.shake=11
  s.texts.push({x:190,y:269,text:fallen.length?night.on?night.west?"종이 밖으로 떨어졌다":"나락으로 떨어졌다":"링 아웃!":"K.O.",color:"#bb2334",life:1.4})
  for(const f of fallen)f.squash=0
}
// War is where strength is saved up. Every cleared wave is paid on the spot, so leaving early never costs anything,
// and the further the story has been read the better the pay.
let headsPaid=0
function warPay(){
  const g0=hunting();if(g0)return huntPay(g0)
  const pace=1+Math.min(campaignEnd,Math.max(...s.routes,s.unlocked))/650
  const coins=Math.round((rush.count-rush.felled+rush.felled*.25+Math.max(0,rush.wave-1)*3)*pace),learned=Math.round(rush.count*.4+Math.max(0,rush.wave-1)*6)
  const g=Math.max(0,coins-war.gold),x=Math.max(0,learned-war.xp),fits=Math.min(maxXP-s.xp,x)
  if(!war.level)war.level=getStats().level
  war.gold+=g;war.xp+=x;s.coins+=g;s.xp+=fits;if(g||x)updateHud()
}
// In a hunting ground every head is paid the moment it falls.
function huntPay(g:NonNullable<ReturnType<typeof hunting>>){
  if(rush.count<headsPaid)headsPaid=0
  const heads=rush.count-headsPaid;if(!heads)return;headsPaid=rush.count
  if(!war.level)war.level=getStats().level
  const before=levels(s.xp).level,{xp,coins}=reward(g,heads);s.xp+=xp;s.coins+=coins;war.xp+=xp;war.gold+=coins
  const now=levels(s.xp).level;updateHud()
  if(now>before&&s.player){
    const p=s.player;p.hp=Math.min(p.maxHp,p.hp+Math.ceil(p.maxHp*.4));s.texts.push({x:p.x,y:p.y-46,text:"레벨 업! Lv."+now,color:"#bb2334",life:1.5});AudioFX.strikeAccent(.7,"heavy" as never,true);save()
  }
}
function finishCampaignBattle(result:string){
  if(result==="loss"&&!practice&&!loan.on&&s.mode!=="battle"&&canRise(s.player)){
    s.paused=true
    const redraw=()=>updateHud()
    openRevive(s.player!,s.crowd?rush.foes:s.enemy?[s.enemy]:[],save,redraw,()=>{queuedShot=undefined;s.drag.active=false;s.paused=false;last=performance.now()},()=>finishLost(result));return
  }
  finishLost(result)
}
function finishLost(result:string){
  if(loan.on){
    endEffects();giveBack();syncStyle();s.paused=true
    firstPage(()=>menu("solo"))
    return
  }
  if(night.on){
    nightTalk("")
    if(result!=="win"){
      s.paused=true;triumph=false;victoryWord(false)
      panel(night.west?"고비가 아직 남았다":"아직 명부에 이름이 없다","다시 일어난다","한 번 더",()=>{freshLives();lay(night.page);void dusk().then(()=>{deployNext();nightTalk(night.say)})})
      const art=document.getElementById("nightArt") as HTMLImageElement??Object.assign(document.createElement("img"),{id:"nightArt",alt:""});art.src="opening-clerk.webp";art.hidden=night.west;el("hero").before(art)
      document.getElementById("nightPanel")?.remove();if(night.west){const a=west!.westPanel(west!.book[night.tale.n-1]);a.id="nightPanel";el("hero").before(a)}
      return
    }
    const p=s.player!,here={x:Math.max(60,Math.min(320,p.x)),y:Math.max(76,Math.min(504,p.y)),hp:p.hp},t=night.tale
    if(night.step<t.lines.length-1){nightGo(night.page+1,here);return}
    s.paused=true
    if(night.west){const q=west!.book[t.n-1];west!.openLast(q,q.boss||night.king?t.part.king:"",()=>nightGo(night.page+1));return}
    partWith(t,t.lines.at(-1)!,()=>{
      if(night.page>=lastPage){walked.page=lastPage+1;keep();void fetchArt(...homecomingArt);openMine(goHome);return}
      nightGo(night.page+1)
    })
    return
  }
  endEffects()
  if(!practice&&s.mode!=="battle")forgetSlot()
  if(!practice)nativeStats()?.end(result==="win"?"win":"lose")
  const win=result==="win"
  if(s.mode==="rush"){
    triumph=win;victoryWord(win)
    warPay();const prize=war.gold,learned=war.xp,rose=getStats().level-war.level
    const ground=hunting(),record=!ground&&(rush.wave>s.warWave||rush.count>s.warKills)
    if(!ground){s.warWave=Math.max(s.warWave,rush.wave)
    s.warKills=Math.max(s.warKills,rush.count)}else keepHunt()
    s.warChain=Math.max(s.warChain,rush.best)
    if(win)AudioFX.win()
    save()
    const done=ground?Promise.resolve(""):warEnds(rush.wave,rush.count)
    panel(ground?ground.name+" 사냥 끝":(record?"신기록! ":"전쟁 종료 · ")+rush.wave+"파",rush.count+"명 처치 · 최고 "+rush.best+"연참 · "+gold(prize,true)+" · 경험치 +"+(ground?learned*10:learned).toLocaleString("ko-KR")+" · Lv."+getStats().level+(rose>0?" (+"+rose+")":"")+" · 강화권 "+war.tickets+"장 · "+(honor()?"「"+honor()+"」 · ":"")+progress()+gains(),ground?"다시 사냥":"다시 전쟁",start)
    bonus(el("doubleStage") as HTMLButtonElement,"war",prize,save)
    if(ground)el("overlayDesc").textContent=rush.count+"명 처치 · "+gold(prize,true)+" · 경험치 +"+(learned*10).toLocaleString("ko-KR")+"\nLv."+levels(s.xp).level+(rose>0?" (+"+rose+")":"")+" · 강화권 "+war.tickets+"장";else rankButton();void done.then(t=>{const b=document.getElementById("openRank");if(t&&b)b.textContent=t+" · 순위 보기 〉"})
    return
  }
  if(result==="timeout"){
    victoryWord(false);if(!practice)save()
    return panel("술이 식었다","30초 안에 화웅을 격파하세요. 조준하는 동안에도 시간이 흐릅니다.","화웅에게 재도전",start)
  }
  if(practice){
    panel(win?"연습 승리":"연습 종료","자유 연습 · 진행도와 보상은 그대로입니다.","다시 연습",start)
    el("raidAgain").hidden=false
    el("raidAgain").textContent="다른 장면 선택"
    el("raidAgain").onclick=()=>{lobby();shelf.showModal()}
    return
  }
  triumph=win
  victoryWord(win,page(s.stage).officer?.name,s.crowd?rush.count:1,s.crowd?rush.best:0)
  const fresh=win&&s.stage===s.unlocked
  const firstWeapon=fresh&&s.stage===1&&!s.ownedWeapons.has("leaf")&&s.routes.every(n=>n===1)
  if(firstWeapon){
    s.ownedWeapons.add("leaf")
    s.equippedWeapon="leaf"
  }
  const gems=fresh&&battles[s.stage-1]?.final?10:0
  s.diamonds+=gems
  const xp=fresh?Math.min(maxXP-s.xp,page(s.stage).boss?35:15):0
  s.xp+=xp
  const tickets=win&&page(s.stage).officer?ticketYield(s.stage):0
  if(tickets)s.trialBook.bosses=(s.trialBook.bosses??0)+1
  s.tickets+=tickets
  const loot=win?collect(s.stage,fresh):""
  const reward=win?(fresh?s.stage===1&&s.difficulty===0?45:Math.round([.85,1,1.4,1.9][s.difficulty]*(18+(page(s.stage).boss?24:0))):raidAt(s.stage)?32:4):0
  const flow=s.stage<limit&&win&&s.mode==="solo"&&!!battles[s.stage-1]&&!battles[s.stage-1].final
  if(win&&!flow&&camp.part!==10)AudioFX.win()
  s.coins+=reward
  if(fresh)roadGift(s.stage)
  const next=win
  const unlocked=next&&s.unlocked===s.stage?rewards.find(r=>r.stage===s.stage&&!s.ownedParts.has(r.slot)&&(r.slot!=="mount"||!s.ownedHorses.has("0"))):undefined
  if(fresh&&s.stage===campaignEnd&&s.difficulty<3)s.pendingRoute=s.difficulty+1
  if(next)s.routes[s.difficulty]=s.unlocked=Math.max(s.unlocked,s.stage+1)
  save()
  episodeGold+=reward
  if(flow){
    const p=s.player!
    s.stage++
    deployNext({x:Math.max(54,Math.min(326,p.x)),y:Math.max(70,Math.min(510,p.y)),hp:p.hp})
    if(firstWeapon)el("caption").textContent="홍영 장창 획득 · 장착 완료! 창끝으로 노리세요"
    else if(s.stage===2&&s.coins>=45&&!s.ownedArmor.has('paper'))el('caption').textContent='첫 보상 · 상점에서 가죽 조끼 교환 가능'
    if(reward){const note=el("coinsBadge");note.textContent=gold(s.coins)+" (+"+reward+")";note.animate?.([{color:"#bb2334",transform:"scale(1.12)"},{color:"#194897",transform:"scale(1)"}],650);setTimeout(()=>{if(note.textContent?.includes("(+"))updateHud()},1400)}
    return
  }
  // Presents first, then the closing film: what follows the film may already be volume two.
  const film=fresh&&s.stage===campaignEnd&&(s.difficulty===0||s.difficulty===3)?()=>playFilms([endingFilm,openingFilm],()=>{},secondEarned()?begin2:undefined):undefined
  if(film){void endingFilm.ready();void warmTale(1)}
  panel(win?(camp.part===10?"완성 · 마지막 문":s.stage===campaignEnd?"삼국지 · 무명전 완결":encounterMode(s.stage)?encounterMode(s.stage)+" 승리!":page(s.stage).boss?"적장 격파!":"페이지 클리어!"):result==="draw"?"동시 탈락":"패배",
    win?"보상 "+gold(reward,true)+" · "+(unlocked?unlocked.name+" 해금! 장비에서 장착하세요.":"아래에서 장비를 바꿀 수 있어요."):s.mode==="solo"&&siege.gate<=0?"성문이 무너졌습니다. 충차가 문에 닿기 전에 부수세요.":s.mode==="solo"&&s.player&&s.player.hp>0&&checkRingOut(s.player)?"붉은 점선은 낭떠러지입니다. 벽과 나란히 돌진해 적을 안쪽에서 노리세요.":s.mode==="solo"&&s.stage===5?"붉은 원에서 벗어나세요. 이어지는 돌진을 옆으로 피하면 장보의 등이 보입니다.":s.mode==="solo"&&s.stage===10?"장량은 두 번 돌진합니다. 두 번째 붉은 길을 비킨 뒤 등을 치세요.":s.mode==="solo"&&s.stage===3?"푸른 원의 봉화에 닿으면 지원군이 적을 밀어냅니다.":s.mode==="solo"&&s.equippedWeapon==="han"?"강철검은 짧게 끊어 치세요. 상대가 돌진하면 옆으로 빠져 등을 노리세요.":"옆으로 피한 뒤 상대의 등을 노려보세요.",
    next?(s.stage===campaignEnd?(s.difficulty===3?"전 난이도 보기":routeNames[s.difficulty+1]+" 1전 시작 ▶"):"다음 페이지"):win?"목록으로":"다시 도전",()=>{
      if(next&&s.stage===campaignEnd){
        if(s.difficulty===3){lobby();routeMenu();return}
        switchRoute(s.difficulty+1);s.stage=1;menu("solo");start();return
      }
      if(next){s.stage++;menu("solo");return}
      start()
    })
  if(win&&s.stage===campaignEnd&&secondOpen()){
    const b=document.createElement("button");b.type="button";b.id="nextBook";b.textContent=secondBegun()?"2권 무명야행 이어서 ▶":"2권 무명야행 시작 ▶";b.onclick=secondBook;el("overlayBtn").before(b)
  }
  if(!win&&s.mode==="solo"){
    const st=getStats(),points=free(st.level)
    const gear=ARMORS.filter(a=>["paper","plate","rune"].includes(a.id)&&a.def>st.armor.def&&a.price<=s.coins&&!s.ownedArmor.has(a.id)).sort((a,b)=>b.def-a.def)[0]
    const shield=grips[s.equippedWeapon]==="한손"&&s.equippedShield==="bare"?SHIELDS.find(v=>v.id==="wall"&&(s.coins>=v.price||s.ownedShields.has(v.id))):undefined
    if(points||gear||shield||s.tickets){
      const link=el("raidAgain")
      link.hidden=false
      link.textContent=points?"남은 스탯 "+points+"점 배분":gear?gear.name+" · "+gold(gear.price)+" 보기":shield?"방패로 넉백 줄이기 · "+(s.ownedShields.has(shield.id)?"장착하러 가기":gold(shield.price)+" 보기"):"강화권 "+s.tickets+"장 · 무기 강화 보기"
      link.onclick=()=>{
        openBag(!!points||(!gear&&!shield))
        if(!points&&!gear&&shield){
          document.querySelector<HTMLButtonElement>('[data-tab=shields]')?.click()
          document.querySelector<HTMLElement>('[data-item=wall]')?.scrollIntoView({block:"center"})
        }else if(!points&&gear){
          document.querySelector<HTMLButtonElement>('[data-tab=armor]')?.click()
          document.querySelector<HTMLElement>('[data-item="'+gear.id+'"]')?.scrollIntoView({block:"center"})
        }else{
          const section=points?"growth":"smith"
          document.querySelector<HTMLButtonElement>('[data-fold='+section+'][aria-expanded=false]')?.click()
          el(section)?.scrollIntoView({block:"center"})
        }
      }
    }
  }
  if(next)bonus(el("doubleStage") as HTMLButtonElement,"stage",episodeGold,save)
  if(tickets){
    el("raidAgain").hidden=false
    el("raidAgain").textContent="장수 재도전 · 강화권 "+tickets+"장"
    el("raidAgain").onclick=start
    el("overlayDesc").textContent+=" · 강화권 +"+tickets+"장"
  }
  if(next&&s.stage<=campaignEnd){
    const upcoming=battles[s.stage]
    el("story").hidden=false
    if(upcoming){
      const ch=battles[s.stage-1].entry.number
      el("overlayTitle").textContent=closingNames[ch]??battles[s.stage-1].entry.title
      illustrate(s.stage,false,true)
    }else illustrate(campaignEnd,true)
    el("overlayDesc").textContent=gold(episodeGold,true)+" · "+(gems?"보석 +10 · ":"")+(tickets?"강화권 +"+tickets+"장 · ":"")+(loot||"경험치 +"+xp+" · Lv."+getStats().level)+(unlocked?" · "+unlocked.name+" 해금!":"")
  }
  
  el("overlayDesc").textContent+=gains()
  if(win&&s.mode==="solo"){if(s.stage<campaignEnd)el("overlayDesc").textContent+=nextRoad(s.stage);el("overlayDesc").textContent+=lateCoins();openGifts(save,()=>updateHud(),film)}else film?.()
}
function fireBlade(x:number,y:number,q=0){
 const w=getStats().weapon
 AudioFX.dash(q,schoolOf.get(w.id))
 launch(s.player!,x,y,560,w,q)
 if(s.mode!=="battle")throwQi(s.player!,w.id,q,s.crowd?rush.foes:s.enemy?[s.enemy]:[])
}
let eased=0
function update(dt:number){
  s.still=breathe>0||!!afterKO
  if(s.paused||choosingOrders()||device.open||settings.open&&s.mode!=="battle")return
  flyQi(dt)
  if(breathe>0){
    breathe=Math.max(0,breathe-dt)
    if(!breathe&&reel.length){playReel(reel);return}
    if(!breathe){interlude.hidden=true;if(s.mode==="solo"&&(!rescue()||task.index===0))guide();el("caption").textContent=siegeHud()||plan.spec?.tip||missionCaption()||goalCaption()||label()}
    return
  }
  if(!afterKO&&waitForGesture(dt))return
  tickReputation(dt)
  fade(dt);tickGore(s.player,s.crowd?rush.foes:[s.enemy])
  if(afterKO){
    if(filming)return
    // Nobody keeps running on the spot once the fight is decided.
    for(const f of [s.player,...(s.crowd?rush.foes:[s.enemy])])if(f){f.vx=f.vy=0;f.dashTime=Math.max(0,f.dashTime-dt);f.swing=Math.max(0,f.swing-dt*4);f.squash+=(1-f.squash)*Math.min(1,dt*14)}
    if(camp.ending){camp.age+=dt;if(lastFrame<=3.7&&coda.hidden)showCoda()}
    lastFrame-=dt
    if(lastFrame<=0){coda.hidden=true;const done=afterKO;afterKO=undefined;camp.ending=false;done()}
    return
  }
  if(s.mode==="battle")return
  if(s.mode==="solo"&&wineTime(dt)){
    s.drag.active=false;queuedShot=undefined
    theatre.closing="술이 식었다"
    lastFrame=1.35;afterKO=()=>finishCampaignBattle("timeout")
    return
  }
  
  if(loan.on){
    s.player!.hp=s.player!.maxHp
    if(rush.clock>17){s.drag.active=false;queuedShot=undefined;lastFrame=1.1;afterKO=()=>finishCampaignBattle("win");return}
  }
  // One blow, one catch. In volume two a stroke passes through many ghosts, and a stop for each of them felt like a stuck screen.
  if(night.on){if(s.hitstop>0&&eased>0)s.hitstop=0;else if(s.hitstop>.075)s.hitstop=.075;eased-=dt}
  if(s.hitstop>0){s.hitstop-=dt;if(s.hitstop<=0)eased=.22;return}
  if(queuedShot){
    if(queuedShot[2]){AudioFX.dash(0,schoolOf.get(getStats().weapon.id));beginSpin(s.player!,getStats().weapon,queuedShot[2],queuedShot[3])}
    else fireBlade(queuedShot[0],queuedShot[1],queuedShot[4])
    queuedShot=undefined
  }
  choosePressers(s.crowd?rush.foes:[s.enemy!])
  dt*=s.drag.active?.35:1
  if(s.mode==="solo"){
    const beforeShout=theatre.used
    directScene(dt,s.crowd?rush.foes:[s.enemy!])
    if(s.stage===232&&!beforeShout&&theatre.used){
      playReel([[380,"장비가 뱀창을 가로질렀다. “누가 감히 나와 죽기로 싸우겠느냐!” 다리 밑 물소리마저 묻혔다."],[375,"“연인 장익덕이 여기 있다!” 조조가 다급히 손을 휘저었다. “일산부터 치워라!”"],[371,"백마에서 옷깃에 적어 둔 그 이름이었다. “운장이 그랬지. 백만 대군 속에서도 장수의 목을 주머니 속 물건 꺼내듯 한다고.”"],[387,"“싸울 테냐, 물러날 테냐!” 세 번째 일갈에 하후걸이 말에서 떨어졌다. 조조가 고삐를 돌리자 대열이 한꺼번에 무너졌다."]])
      return
    }
    if(!s.crowd&&theatre.active)el("caption").textContent=sceneHint()||label()
  }
  tickSpin(s.player!,dt)
  tickArt(dt)
  // Drawing the next stroke puts the last one away, though its mark stays on the page: no ghost swing and no stray cut while gathering strength.
  if(s.player&&pulling()&&s.player.power>0&&s.player.dashTime>0&&clock(s.player)>.36&&!spinning(s.player)){s.player.power=0;leaveSwing(s.player)}
  tickForms(s.crowd?rush.foes:s.enemy?[s.enemy]:[],getStats().weapon.reach)
  if(afloat()){drift(s.player!,dt);if(s.crowd)for(const foe of rush.foes)drift(foe,dt);else if(s.enemy)drift(s.enemy,dt)}
  ground(dt,s.crowd?[s.player!,...rush.foes]:[s.player!,s.enemy!])
  if(s.mode!=="battle"&&!night.on){
    const waiting=s.mode==="rush"&&rush.delay>0
    if(waiting)siege.arrows=[]
    tickPressure(dt,s.mode==="rush"?rush.wave:0,waiting||!!plan.spec&&s.mode==="rush",s.crowd?rush.foes:[s.enemy!])
  }
  if(s.mode!=="battle"&&siege.active){
    const blade=getStats().weapon
    const result=tickSiege(dt,s.player!,blade)
    if(result){knockout(()=>finishCampaignBattle(result),result==="win");return}
  }
  const sheltered=shelter(dt,s.player)
  if(s.crowd){
    const before=war.last,earned=war.tickets,waiting=rush.delay>0
    const kills=s.legend.defeats,chain=s.legend.chain
    const step=task.index
    const result=rushStep(dt)
    if(!result&&task.index!==step)showBeat()
    if(earned!==war.tickets||kills!==s.legend.defeats||chain!==s.legend.chain){if(!night.on){save();checkpoint()}}
    if(s.mode==="rush"&&!night.on&&hunting()){warPay();if(!waiting&&rush.delay>0){save();keepHunt()}}
    if(!result&&s.mode==="rush"&&!night.on){
      if(!waiting&&rush.delay>0&&!hunting()){const before=[war.gold,war.xp];warPay();save();s.texts.push({x:190,y:236,text:gold(war.gold-before[0],true)+" · 경험치 +"+(war.xp-before[1]),color:"#194897",life:1.3})}
      if(!waiting&&rush.delay>0&&rush.wave>s.warClear&&!hunting()){
        const earnedSeal=award(rush.wave)
        if(earnedSeal){war.notice="전장 낙인 획득 · "+earnedSeal;war.noticeTime=2.5}
        save()
      }
      if(!waiting&&rush.delay>0&&rush.wave%5===0){queuedShot=undefined;offer(rush.wave);checkpoint()}
      else if(war.last!==before)guide()
    }
    const caption=(night.on?(night.west?night.tale.goal:playRules[night.trial]??night.tale.goal)+"  "+(night.step+1)+"/"+night.tale.lines.length:"")||(loan.on?"훗날의 이야기"+(rush.count?" · "+rush.count+"명 격파":""):"")||siegeHud()||goalCaption()||(s.mode==="solo"&&sceneHint())||missionCaption()||(plan.spec?(s.mode==="rush"?rush.wave+"파 · ":"")+planCaption():(s.mode==="solo"?"P."+s.stage+" "+rush.formation:(hunting()?hunting()!.name+" "+rush.wave+"파 · Lv."+levels(s.xp).level+(s.enemy?.officer&&s.enemy.hp>0?" · "+s.enemy.officer.name:""):rush.wave+"파 · "+(s.enemy?.officer&&s.enemy.hp>0?s.enemy.officer.name:rush.count+"명 격파")))+" · 남은 적 "+(rush.foes.length+rush.reserves+(rush.mobs||0))+(war.broken?" · 파갑 "+Math.ceil(war.broken)+"초":hunting()?"":" · "+rush.best+"연참"))
    if(original(el("caption"))!==caption)el("caption").textContent=caption
    if(result&&!(sheltered&&result==="loss"&&standAgain(s.player!)))knockout(()=>finishCampaignBattle(result),result==="win")
    return
  }
  elapsed+=dt
  const config=page(s.stage)
  const p=s.player!,e=s.enemy!
  const foe={...config.weapon,atk:config.atk,def:config.def}
  if(config.officer)tickPosture(e,dt)
  const stats=config.officer?command(config.officer,foe,dt):foe
  if(!config.officer){
    const choosing=e.aiCd>.42
    e.aiCd-=dt*pressCharge(e,.42)
    if(choosing){
      const lead=Math.min(.1,36/(Math.hypot(p.vx,p.vy)||1))
      aim=Math.atan2(p.y-e.y+p.vy*lead,p.x-e.x+p.vx*lead)+(config.feint?Math.sin(elapsed*5)*.19:config.spin?.085:0)
      if(config.elite&&attack%2&&Math.hypot(e.x-p.x,e.y-p.y)>90)aim+=attack%4===1?.19:-.19
      if(e.aiCd<=.42)aim=planLunge(e,aim,config.speed,config.weapon)
    }
    if(e.aiCd<=0){
      aim=commitLunge(e,aim,config.speed,config.weapon)
      attack++
      e.aiCd=config.elite?(attack%2?.65:config.delay+.27):config.combo&&attack%2?.54:config.delay
    }
    e.aimX=Math.cos(aim);e.aimY=Math.sin(aim)
    if(Math.abs(e.aimX)>.1)e.facing=Math.sign(e.aimX)
  }
  const st=getStats()
  tickGuard(p,[e])
  const h=step([p,e],[{...st.weapon,atk:st.atk*shoving(p),def:st.def,guarded:raised(st.weapon.id,st.shield.blockPct)},stats],dt,gates,true)
  caughtHit(h,p,st.shield.blockPct)
  if(h){
    if(h.by===1||h.kind==='clash')breakFocus()
    signature(h,e,[e])
    readGeneral(h,e,st.weapon.id,!!config.officer)
    effects(h,false,e.hp<=0)
    s.hitstop=Math.max(s.hitstop,h.follow?.014:(h.kind==="clash"?.10:.043)+(p.pulsed&&p.dashTime>0?.062*(p.charge??0):0))
  }
  tickQi(dt,[e],(f,a,power)=>{const n=Math.max(1,Math.round(strike({...st.weapon,atk:st.atk},foe.def,power,false,false)*.55));f.hp-=n;f.hitFlash=.14;f.vx+=Math.cos(a)*110;f.vy+=Math.sin(a)*110;s.texts.push({x:f.x,y:f.y-22,text:(n*100).toLocaleString("ko-KR"),color:"#194897",life:.78,pop:1,a,weight:.5})})
  if(learning())p.hp=p.maxHp
  const result=outcome([p,e])
  if(result==="win"&&config.officer)markVictory()
  if(!encounterMode(s.stage)&&result==="win"&&e.hp<=0&&isSlash(st.weapon.id)&&e.x>=22&&e.x<=358&&e.y>=22&&e.y<=558){
    e.officer=config.officer
    e.unit??={name:config.officer?"":"검병",weapon:config.weapon.id,shield:"bare",armor:config.officer?3:0,speed:0,delay:0,damage:0}
    defeat(e,st.weapon.id,p.dashAngle,h?.kind==="back")
    e.squash=0
  }
  if(result){teachFirst(false);knockout(()=>finishCampaignBattle(result),result==="win")}
}
function sendDuel(x:number,y:number){socket?.send(JSON.stringify({x,y:mirrorDuel?-y:y}))}
let pointer=-1
canvas.onpointerdown=e=>{
  if(camp.ending&&camp.age>2.2&&afterKO){lastFrame=coda.hidden?3.7:0;return}
  if(s.paused||s.drag.active||afterKO||choosingOrders()||device.open||settings.open)return
  reel=[];breathe=0;interlude.hidden=true
  holdAt(0)
  orbit.begin(e.clientX,e.clientY,canvas.clientWidth)
  pointer=e.pointerId
  canvas.setPointerCapture(pointer)
  s.drag={active:true,startX:e.clientX,startY:e.clientY,curX:e.clientX,curY:e.clientY}
}
canvas.onpointermove=e=>{
  if(pointer!==e.pointerId||!s.drag.active)return
  if(s.mode!=="battle"){
    const was=orbit.ready
    for(const v of e.getCoalescedEvents?.()??[])orbit.move(v.clientX,v.clientY)
    orbit.move(e.clientX,e.clientY)
    if(!was&&orbit.ready&&s.haptic)navigator.vibrate?.(18)
  }
  holdAt(pullVector(canvas,e.clientX,e.clientY).length,!!orbit.ready||orbit.cancelled)
  s.drag.curX=e.clientX
  s.drag.curY=e.clientY
}
canvas.onlostpointercapture=canvas.onpointercancel=e=>{if(pointer===e.pointerId)s.drag.active=false}
canvas.onpointerup=e=>{
  if(!s.drag.active||pointer!==e.pointerId)return
  const q=strength()
  s.drag.active=false
  if(s.paused||afterKO||device.open||choosingOrders()||settings.open)return
  if(learning()){
    const {x,y}=pullVector(canvas,e.clientX,e.clientY)
    const shot=lessonShot(x,y)
    if(shot&&shot[1]===0)aim=Math.PI/2
    if(shot)fireBlade(shot[0],shot[1],0)
    return
  }
  if(s.mode!=="battle"&&(orbit.ready||orbit.cancelled)){
    orbit.move(e.clientX,e.clientY)
    if(orbit.cancelled)return
    if(orbit.ready){
      if(s.hitstop>0)queuedShot=[0,0,orbit.ready,orbit.angle]
      else{
        beginSpin(s.player!,getStats().weapon,orbit.ready,orbit.angle)
        AudioFX.dash(0,schoolOf.get(getStats().weapon.id))
      }
      orbit.reset()
      return
    }
  }
  const {x,y,length}=pullVector(canvas,e.clientX,e.clientY)
  if(!length)return
  if(s.mode!=="battle"&&s.hitstop>0){queuedShot=[x,y,0,0,q];return}
  if(s.mode==="battle"){AudioFX.dash(0,schoolOf.get(getStats().weapon.id));sendDuel(x,y)}
  else fireBlade(x,y,q)
}
for(const tab of document.querySelectorAll<HTMLElement>(".shop-tab")){
  tab.onclick=()=>{
    document.querySelector(".shop-tab.active")?.classList.remove("active")
    tab.classList.add("active")
    s.activeTab=tab.dataset.tab!
    el("gearSummary").replaceChildren()
    document.querySelector(".shop-panel")!.scrollTop=0
    renderShop()
  }
}
el("shopItems").onclick=save
document.addEventListener("hunt",event=>{
  const n=(event as CustomEvent<number>).detail
  if(Number.isInteger(n)&&n>0&&n<=s.unlocked){s.stage=n;menu("solo")}
})
window.addEventListener("pointerdown",AudioFX.unlock)
// The chapter's own picture stands behind him, pale. Volume one borrows the plate the story page has just drawn,
// which may still be on its way; the others hang the panel of the tale at hand.
let landing=0
function lobbyLand(){
  const plate=el("lobbyLand") as HTMLCanvasElement,c=plate.getContext("2d")!,turn=++landing
  document.querySelectorAll("#lobbyScene .lobbyLand").forEach(e=>e.remove());plate.hidden=vol>1;c.clearRect(0,0,plate.width,plate.height)
  if(vol>1){const q=deck(),art=q.panel(vol===3?west!.book[night.tale.n-1] as never:night.tale);art.id="";art.classList.add("lobbyLand");plate.after(art);return}
  const from=el("hero") as HTMLCanvasElement,peek=document.createElement("canvas");peek.width=peek.height=6;const look=peek.getContext("2d",{willReadFrequently:true})!
  const wait=(left:number)=>{
    if(turn!==landing||!document.body.classList.contains("lobby"))return
    look.clearRect(0,0,6,6);if(from.classList.contains("engraving"))look.drawImage(from,0,0,6,6)
    if(look.getImageData(0,0,6,6).data.some((v,i)=>i%4===3&&v>8))c.drawImage(from,0,0,plate.width,plate.height)
    else if(left)setTimeout(wait,140,left-1)
  }
  wait(28)
}
// Before the first page is won the book shows a drawn recruit instead of the bare fighter.
const firstHero=new Image()
if(Math.max(s.unlocked,...s.routes)<=story[0].steps.length){firstHero.onload=()=>{if(document.body.classList.contains("lobby")&&document.body.classList.contains("opening"))lobby()};firstHero.src="first-hero.webp"}
function lobby(){
  if(loan.on){giveBack();syncStyle()}
  if(night.on){dawn();s.mode="solo"}
  warmField()
  if(s.pendingRoute>=0)switchRoute(s.pendingRoute)
  nativeStats()?.end("quit")
  showSlot()
  const opening=Math.max(s.unlocked,...s.routes)<=story[0].steps.length
  document.body.classList.toggle("opening",opening)
  // The walk round the lobby is owed to whoever began on the opening pages, and paid the first time the whole lobby shows.
  if(opening)oweTour();else if(tourDue())setTimeout(()=>{if(document.body.classList.contains("lobby")&&!document.querySelector("dialog[open]"))tour()},450)
  el("books").hidden=opening
  el("renown").hidden=opening
  el("level").hidden=el("openBenefits").hidden=opening
  // Shelved on 2026-12-22: the trials are not finished enough to show.
  el("openTrials").hidden=!openTrials()||localStorage.getItem("notebook.shelf.trials")!=="on"
  el("resumeOrders").hidden=true
  reel=[];breathe=0;interlude.hidden=true;afterKO=undefined
  s.stage=latest()
  menu("solo")
  document.body.classList.add("lobby");wear(vol);tabs2("lobby")
  document.querySelector("nav .chosen")?.classList.remove("chosen")
  const st=getStats()
  const b=battles[s.stage-1]
  el("lobbyStage").textContent=b?b.entry.number+"장 · "+b.entry.title:"완결"
  el("lobbyStage").append(trialClock)
  refreshTrial()
  // The tale itself is told on the story page. Here only the first pages say how to play.
  el("prologue").hidden=!opening;el("prologue").textContent=s.stage===1?"당겼다 놓으면 돌진합니다.":passage(s.stage)
  el("level").textContent="난이도 · "+routeNames[s.difficulty]
  el("continue").textContent=s.unlocked>campaignEnd?"완주 · 전투 다시 보기 〉":"P."+s.stage+" "+(s.stage===1?"출정하기":"이어하기")+"  ▶"
  if(opening)el("continue").textContent="출정하기"
  if(vol>1){
    const q=deck(),walked=q.progress,lastPage=q.lastPage,openTier=q.openTier,pickTier=q.pickTier,secondBegun=begun
    lay(Math.min(lastPage,walked.page));const t=night.tale
    el("stageBadge").textContent=routeNames[walked.tier]+" P."+night.page
    el("books").hidden=el("level").hidden=el("openBenefits").hidden=false
    el("lobbyStage").textContent=t.n+deck().unit+" · "+t.title
    el("level").textContent="난이도 · "+routeNames[walked.tier];el("prologue").hidden=true
    el("continue").textContent=walked.pages[walked.tier]>lastPage?"완주 · 전투 다시 보기 〉":"P."+walked.page+" "+(secondBegun()?"이어하기":"출정하기")+"  ▶"
  }
  el("loadout").textContent=(s.showSkin?st.skin.name:"무명 장수")+"  /  "+st.weapon.name+(st.weapon.rank?" +"+st.weapon.rank:"")
  updateReputation()
  el("lobbyStats").textContent=""
  {
    const want=advised(s.unlocked,s.difficulty),line=document.createElement("span")
    line.id="lobbyAdvice";line.classList.toggle("short",vol===1&&st.power<want)
    line.textContent="전투력 "+st.power.toLocaleString("ko-KR")+(vol>1?" / "+deck().told+" "+deck().progress.names.length:" / 권장 "+want.toLocaleString("ko-KR"))
    el("lobbyStats").append(line)
  }
  lobbyLand()
  const portrait=el("lobbyHero") as HTMLCanvasElement
  if(opening&&vol===1&&firstHero.naturalWidth){portrait.width=960;portrait.height=676;portrait.getContext("2d")!.drawImage(firstHero,0,0)}
  else{if(portrait.width!==720){portrait.width=720;portrait.height=600}
    // On the black notebook he is printed as he is in its fights: the moonlit drawing, turned over with the page.
    const was=underlay.black;underlay.black=vol===2;try{heroPortrait(portrait)}finally{underlay.black=was}}
}
const shelf=el("shelf") as HTMLDialogElement
initShelf()
function initShelf(){
const reader=el("readChapter") as HTMLSelectElement
story.forEach(entry=>reader.add(new Option(entry.number+"장 · "+entry.title)))
function readStory(){
 void chapterPicture(reader.selectedIndex)
 const [first,last]=chronicle[reader.selectedIndex]
 for(const [id,line] of [["turningPoint",turningPoints[reader.selectedIndex][1]],["firstLine",first],["lastLine",reader.selectedIndex===103?last+" "+sayings.get(564)!.line:last]])setVerse(el(id),line)
 el("turnChapter").textContent=reader.selectedIndex===119?"첫 장으로":"다음 장 〉"
}
reader.onchange=readStory
el("chronicle").addEventListener("toggle",readStory)
el("turnChapter").onclick=()=>{reader.selectedIndex=(reader.selectedIndex+1)%story.length;AudioFX.paper();readStory()}
readStory()
pageTaps(shelf,()=>shelf.open&&(el("chronicle") as HTMLDetailsElement).open,by=>{
 reader.selectedIndex=(reader.selectedIndex+by+story.length)%story.length
 AudioFX.paper();readStory()
})
const chapter=el("freeChapter") as HTMLSelectElement
const scene=el("freeScene") as HTMLSelectElement
story.forEach(entry=>chapter.add(new Option(entry.number+"장 · "+entry.title,String(entry.number))))
function listScenes(){
  scene.replaceChildren()
  battles.forEach((b,i)=>{
    if(b.entry.number===Number(chapter.value))scene.add(new Option((i+1)+"쪽 · "+(planAt(i+1)?.title??b.title)+(b.officer?" / "+b.officer.name:""),String(i+1)))
  })
}
const eventList=el("events") as HTMLSelectElement
for(const [n,m] of missions)eventList.add(new Option(m.ch+"장 · "+m.title,String(n)))
function choosePage(n:number){
 chapter.value=String(battles[n-1].entry.number);listScenes();scene.value=String(n)
 eventList.value=missions.has(n)?String(n):"";strategy.value=planAt(n)?String(n):""
}
eventList.onchange=()=>{if(eventList.value)choosePage(+eventList.value)}
el("tryScene").onclick=()=>{
 choosePage(selectedBattle())
 ;(el("album") as HTMLDialogElement).close()
 el("practice").click()
}
const strategy=el("strategies") as HTMLSelectElement
for(const [n,v] of plans)strategy.add(new Option(v.ch+"장 · "+v.title,String(n)))
strategy.onchange=()=>{
  if(!strategy.value)return
  choosePage(+strategy.value)
}
scene.onchange=()=>choosePage(+scene.value)
chapter.onchange=()=>{eventList.value="";strategy.value="";listScenes()}
listScenes()
el("practice").onclick=()=>{
  shelf.close();openVolume(1)
  menu("solo")
  practice=true
  s.stage=Number(scene.value)
  start()
  el("stageBadge").textContent="연습"
}
el("books").onclick=()=>{(el("settings") as HTMLDialogElement).close();readStory();volumes();el("openEnding").hidden=!s.routes.some(n=>n>campaignEnd);shelf.showModal()}
el("openEnding").onclick=()=>{shelf.close();playFilms([endingFilm,openingFilm],()=>{},secondEarned()?begin2:undefined)}
}
initBenefits(save)
paintLabel()
el("tongue").hidden=offered.length<2;el("tongue").onclick=()=>askTongue(()=>{})
void speak().finally(()=>{document.documentElement.classList.remove("hush");if(offered.length>1&&!chosen())askTongue(()=>{})})
el("bookLabel").onclick=()=>writeLabel()
el("enter").onclick=()=>{
 const open=()=>{visitBook();lobby()}
 owner.asked?open():writeLabel(open)
}
el("home").onclick=()=>canStop()?interruptField():lobby()
el("continue").onclick=()=>{if(vol>1){const q=deck();q.progress.page>q.lastPage?nightPage(q.lastPage):nightGo(q.progress.page);return}if(s.unlocked>campaignEnd){routeMenu();return}menu("solo");if(wantsOpening()){start();return}if(!el("hero").classList.contains("engraving"))start()}
el("openTrials").onclick=()=>trials(false,(key,score,hard,more)=>{
 const best=s.challenges[key],first=!best,better=first||(more?score>best:score<best),tickets=first?2+hard:0
 if(!better)return ""
 s.challenges[key]=score;s.tickets+=tickets;save()
 return first?"첫 승리 · 강화권 +"+tickets+"장":"새 기록 "+score+(more?"명":"초")
})
el("loadout").onclick=()=>openBag(true)
// The cover belongs to volume one. When another notebook was left open the button says so, instead of opening it unannounced.
function coverNote(){const n=el("coverNote");n.hidden=vol===1;n.textContent=vol===1?"":vol+"권 "+shelfBooks[vol-1].name+" 이어서"}
coverNote()
el("backTitle").onclick=()=>{settings.close();lobby();coverNote();document.body.classList.remove("lobby");document.body.classList.add("cover")}
el("gearSummary").onclick=save
el("gearSummary").onchange=save
el("gear").onclick=()=>openBag(true)
el("store").onclick=()=>openBag(false)
function openBag(inventory:boolean){
  if(document.body.classList.contains("shopping")&&s.inventory===inventory)return lobby()
  if(s.pendingRoute>=0)switchRoute(s.pendingRoute)
  if(s.mode==="solo"&&original(el("overlayBtn"))==="다음 페이지"&&s.stage<limit)s.stage++
  menu(s.mode==="battle"?"solo":s.mode)
  document.querySelector("nav .chosen")?.classList.remove("chosen")
  el(inventory?"gear":"store").classList.add("chosen")
  el("gearSummary").replaceChildren()
  if(inventory&&s.activeTab==="special"){s.activeTab="weapons";document.querySelector(".shop-tab.active")?.classList.remove("active");document.querySelector("[data-tab=weapons]")?.classList.add("active")}
  s.inventory=inventory
  document.body.classList.toggle("inventory",inventory)
  document.querySelector(".shop-panel")!.scrollTop=0
  renderShop()
  document.body.classList.add("shopping");updateHud()
}
el("soundBtn").onclick=()=>el("soundBtn").textContent=el("hush").textContent=AudioFX.toggle()?"소리 켬":"소리 끔"
el("hush").onclick=()=>el("soundBtn").click()
el("moreSet").onclick=()=>el("settings").toggleAttribute("data-more",true)
const settings=el("settings") as HTMLDialogElement
el("postOpen").onclick=()=>{(el("settings") as HTMLDialogElement).close();openPostbox(save,()=>{updateHud();if(document.body.classList.contains("lobby"))lobby()})}
knock(save,()=>{updateHud();if(document.body.classList.contains("lobby"))lobby()})
el("inviteOpen").onclick=()=>{(el("settings") as HTMLDialogElement).close();openInvite(save,()=>{updateHud();if(document.body.classList.contains("lobby"))lobby()})}
inviteKnock(save,()=>{updateHud();if(document.body.classList.contains("lobby"))lobby()})
watchTrouble()
el("backupOpen").onclick=()=>{(el("settings") as HTMLDialogElement).close();openBackup(save,(document.querySelector("script[src*='?v=']") as HTMLScriptElement|null)?.src.split("?v=")[1]??"")}
el("tourAgain").onclick=()=>{(el("settings") as HTMLDialogElement).close();setTimeout(tour,120)}
el("resetBtn").onclick=()=>{
  refreshTrial()
  s.drag.active=false
  el("resume").textContent=s.mode==="battle"&&!s.paused?"복귀 · 경기 진행 중":"돌아가기"
  el("leave").textContent=s.mode==="battle"&&!s.paused?"대전 나가기":"로비로"
  const stop=canStop()
  settings.toggleAttribute("data-stop",stop);settings.removeAttribute("data-more")
  el("saveExit").textContent="저장하고 로비로"
  settings.querySelector("strong")!.textContent=stop?"일시정지":"게임 설정"
  el("saveExit").hidden=el("saveNote").hidden=!stop||practice||!!afterKO
  if(stop){
    orbit.reset();holdAt(0,true);queuedShot=undefined
    el("resume").textContent="계속하기 ▶";el("leave").textContent="전투 포기"
    el("saveNote").textContent=night.on?"저장됨 · P."+night.page+"부터 이어집니다":checkpoint()?"저장됨 · 새 전투를 시작하면 사라집니다":"자동 저장 불가"
  }
  if(!settings.open)settings.showModal()
  // On a short phone the window scrolls: it opens where the way back is.
  if(stop)settings.scrollTop=settings.scrollHeight
}
const goreSelect=el("goreMode") as HTMLSelectElement;goreSelect.value=goreOn()?"on":"off";goreSelect.addEventListener("change",()=>setGore(goreSelect.value==="on"))
const modeSelect=el("penMode") as HTMLSelectElement
const trialClock=document.createElement("small")
trialClock.id="trialClock"
let trialTimer=0
function visitBook(){
  if(filming)return
  if(trial.visit()){
    s.master=true
    s.rough=false
    syncStyle();stationery();drawNav();save()
  }
  refreshTrial()
}
function refreshTrial(){
  if(filming)return
  const {active,label,remaining,used}=trial.status()
  trialClock.hidden=!active||!label;trialClock.textContent=label
  el("trialNote").textContent=label||(active?"":used?"명화 무료 체험이 끝났어요.":"처음 24시간은 명화를 무료로 쓸 수 있어요.")
  modeSelect.querySelector<HTMLOptionElement>('[value="master"]')!.disabled=!active
  const masterButton=document.querySelector<HTMLButtonElement>('#styles [data-mode="master"]')!
  masterButton.disabled=!active
  const doodle=hasDoodle(),styles=el("styles")
  const scrawl=styles.querySelector<HTMLButtonElement>('[data-mode="rough"]')!
  if(doodle)modeSelect.querySelector<HTMLOptionElement>('[value="rough"]')!.textContent="낙서"
  // Always on the lobby once the first page is cleared. A style not owned yet opens its sample.
  masterButton.disabled=false;masterButton.textContent=active?"명화":"명화 보기";scrawl.textContent=doodle?"낙서":"낙서 보기"
  styles.hidden=Math.max(s.unlocked,...s.routes)<2
  clearTimeout(trialTimer)
  if(active)trialTimer=window.setTimeout(refreshTrial,Math.min(remaining,60_000))
  if(!active&&s.master){applyStyle("detail");return}
  if(document.body.classList.contains("lobby")&&!document.hidden&&!document.querySelector("dialog[open]")&&trial.takeNotice()){
    (el("styleExpiry") as HTMLDialogElement).showModal()
  }
}
window.addEventListener("storage",e=>{if(e.key===trial.key||e.key===null)refreshTrial()})
document.addEventListener("visibilitychange",()=>{if(!document.hidden)refreshTrial()})
settings.addEventListener("close",refreshTrial)
stationery()

function syncStyle(){
  modeSelect.value=s.master?"master":s.rough?"rough":"detail"
  document.body.dataset.pen=modeSelect.value
  for(const b of document.querySelectorAll<HTMLButtonElement>("#styles button")){
    b.setAttribute("aria-pressed",String(b.dataset.mode===modeSelect.value))
  }
}
syncStyle()
refreshTrial()
for(const b of document.querySelectorAll<HTMLButtonElement>("#styles button"))b.onclick=()=>{
  if(!matchMedia("(prefers-reduced-motion: reduce)").matches)b.animate([{transform:"scale(.93) rotate(-2deg)"},{transform:"scale(1.04)"},{transform:"none"}],{duration:210})

  AudioFX.check()
  if(modeSelect.value!==b.dataset.mode){modeSelect.value=b.dataset.mode!;applyStyle(modeSelect.value)}
}

document.body.classList.toggle("rough",s.rough)
modeSelect.onchange=()=>{

  applyStyle(modeSelect.value)
}
let sampled:"rough"|"master"="rough"
function sample(style:"rough"|"master"){
  const d=el("doodlePreview") as HTMLDialogElement,c=d.querySelector("canvas")!,error=d.querySelector("p")!,name=style==="rough"?"낙서":"명화"
  if(d.open)return
  sampled=style;c.hidden=error.hidden=true;el("doodleTitle").textContent="도원결의 · "+name;c.setAttribute("aria-label","도원결의 "+name+" 삽화")
  const buy=d.querySelector("[data-sell]"),note=d.querySelector("[data-note]")!
  if(buy)buy.textContent=name+" 화풍 보기 〉"
  note.textContent=style==="rough"?"싸움도 삽화도 낙서로 바뀝니다.":trial.status().used?"싸움도 삽화도 명화로 바뀝니다.":"처음 24시간은 무료로 써 볼 수 있어요."
  d.showModal()
  void previewIllustration(c,style).then(()=>{if(sampled===style)c.hidden=false},()=>error.hidden=false)
}
function applyStyle(value:string){
  if(value==="rough"&&!hasDoodle()){
    syncStyle();sample("rough");return
  }
  if(value==="master"&&!trial.status().active){syncStyle();refreshTrial();sample("master");return}
  s.master=value==="master";s.rough=value==="rough";syncStyle()
  save()
  stationery();drawNav()
  document.body.classList.toggle("rough",s.rough)
  paintCover()
  if(document.body.classList.contains("shopping"))renderShop()
  else if(document.body.classList.contains("lobby"))lobby()
  else if(s.paused&&el("episode").hidden===false)vol>1&&s.mode==="solo"?nightPage(shownPage):menu(s.mode,true)
  else if(s.paused&&el("overlay").classList.contains("show")){
    const {page,ending,finished}=el("hero").dataset
    if(page)illustrate(Number(page),ending==="true",finished==="true")
    else paintPanel()
  }
  else render()
}
const music=el("music") as HTMLInputElement
music.value=String(s.music)
music.oninput=()=>{s.music=+music.value;save()}
let triumph=false
// Names a reader already fears get the full drums. Everyone else alternates two duels.
const giants=new Set(["여포","관우","장비","조조","허저","전위","하후돈","마초","황충","장료","사마의","맹획","강유"])
function battleTrack():Track{
  if(s.mode==="rush")return rush.wave%5===0?"boss":(["war","fusion","rush","troops"] as const)[Math.floor((rush.wave-1)/5)%4]
  if(s.mode==="battle")return "rush"
  if(s.stage>=268&&s.stage<=271)return "war"
  if(s.stage>=225&&s.stage<=232)return "rush"
  if(isBoss())return giants.has(page(s.stage).officer?.name??"")?"boss":s.stage%2?"rush":"duel"
  if(plan.spec||afloat())return "night"
  return s.crowd>=8?"war":s.stage%3===0?"troops":"fusion"
}
// Volume two. Each tale keeps one take, and the next tale brings the other.
// `told` is a page of the story being read rather than fought.
function nightTrack(told?:boolean):Track{
  const t=night.tale,take=t.n%2?"a":"b" as const
  // No tune of its own yet: until the third volume's music is approved by ear it walks to the approved road music.
  if(vol===3){if(told===false)return `tavern-${take}`;return !told&&(night.king||night.ranks>1)?`swarm-${take}`:`road-${take}`}
  if(told===false)return `tavern-${take}`
  // Farewells, Mukgwi's own story and a lost fight stay quiet. Other tales open on the road.
  if(told)return document.getElementById("nightPart")||document.getElementById("nightTale")&&t.mood!=="애"?`road-${take}`:`name-${take}`
  // Kings close every twelfth tale and Mukgwi every eleventh, so those two alternate by hell instead.
  const turn=night.hell%2?"a":"b" as const
  if(night.muk)return `mukgwi-${turn}`
  if(night.king)return `court-${turn}`
  return t.mood==="노"||night.big?`swarm-${take}`:`road-${take}`
}
function soundtrack(){
  const view=document.body.classList
  if(!s.paused||view.contains("cover")||view.contains("lobby"))triumph=false
  const index:Track=s.paused?view.contains("shopping")?"shop":triumph?"win":vol>1?nightTrack((view.contains("night")||view.contains("west"))&&!view.contains("lobby")):"lobby":night.on?nightTrack():battleTrack()
  if(endingNow>=0){AudioFX.vocalMix(false,true);AudioFX.fieldAudio(0,true);const [tune,level]=filmNow===openingFilm?endingNow<11.6?["war",1] as const:endingNow<27?["night",.7] as const:endingNow<46.6?["night",0] as const:["boss",endingNow>55.6?0:1] as const:[endingNow<25?"night":endingNow<39?"lobby":"boss",endingNow>48.2?0:1] as const;AudioFX.music(tune,document.hidden?0:s.music*level);return}
  if(camp.ending){AudioFX.vocalMix(false,true);AudioFX.fieldAudio(0,true);AudioFX.music(index,document.hidden?0:s.music*.18);return}
  AudioFX.vocalMix(!s.paused&&s.mode!=="battle",document.hidden||device.open||choosingOrders()||settings.open)
  AudioFX.fieldAudio(s.paused?0:s.mode==="rush"?rush.wave:s.mode==="solo"&&s.crowd>=5?1:0,document.hidden||device.open||choosingOrders()||settings.open)
  AudioFX.music(index,document.hidden?0:s.music*(settings.open||device.open||choosingOrders()||!interlude.hidden?.38:1))
  if(settings.open)el("track").textContent=s.music?trackName(index)+" · "+s.music+"%":"꺼짐"
}
setInterval(soundtrack,80)
document.addEventListener("visibilitychange",soundtrack)
const haptic=el("haptic") as HTMLInputElement
haptic.checked=s.haptic
haptic.disabled=typeof navigator.vibrate!=="function"
if(haptic.disabled)haptic.parentElement!.append(" · 기기 미지원")
if(haptic.disabled)for(const id of ["hapticNote","hapticTest"])el(id).hidden=true
el("hapticTest").onclick=()=>{
 if(!s.haptic){haptic.checked=s.haptic=true;save()}
 // Light, hard, half held and fully held, one after another.
 const steps:[number,number,string][]=[[.2,0,"살살"],[1,0,"세게"],[1,.6,"모아서"],[1,1,"끝까지 모아서"]],b=el("hapticTest") as HTMLButtonElement
 b.disabled=true
 steps.forEach(([p,q,name],i)=>setTimeout(()=>{b.textContent=name;navigator.vibrate(strikePattern(p,q)[0])},i*750))
 setTimeout(()=>{b.textContent="진동 시험";b.disabled=false},steps.length*750+300)
}
haptic.onchange=()=>{s.haptic=haptic.checked;navigator.vibrate(s.haptic?20:0);save()}
const slider=el("sensitivity") as HTMLInputElement
slider.value=String(s.sensitivity)
const updateSensitivity=()=>{
  s.sensitivity=Number(slider.value)
  el("gain").textContent=slider.value+"%"
}
slider.oninput=updateSensitivity
slider.onchange=save
updateSensitivity()
el("resume").onclick=()=>{last=performance.now();carry=0;settings.close()}
el("leave").onclick=()=>{if(canStop()&&!practice&&!night.on)forgetSlot();settings.close();device.close();resetOrders();lobby()}
const paths=[
 "M4 25V6L16 3L28 6V25L16 22ZM16 3V22M7 10L13 8M7 15L13 13M20 9L25 11",
 "M16 3a3 3 0 1 0 .01 0M16 9v7l-5 8m5 -8 5 8M11 14l5 -3 5 3M6 9a2.4 2.4 0 1 0 .01 0M6 14v5l-3 5m3 -5 2 4M3 17l3 -2 3 2M26 9a2.4 2.4 0 1 0 .01 0M26 14v5l-2 4m2 -4 3 5M23 17l3 -2 3 2",
 "M4 3L9 4L26 23L24 25L5 8ZM15 21L23 14M28 3L22 5L16 12M11 15L4 24L7 26L14 19M8 14L16 21",
 "M3 8L10 3L16 7L22 3L29 8L26 14L23 12V25L16 22L9 25V12L6 14ZM10 4L16 16L22 4M10 18H22",
 "M4 11L7 4H25L29 11Q25 17 21 11Q16 17 12 11Q7 17 4 11M6 14V25H26V14M12 25V18H19V25"
]
const engravings=[
 "M6 17L12 15M6 19L12 17M19 12L25 14M19 15L25 17M19 18L25 20M14 5V20M18 5V21M2 8L2 27L15 24L29 27V9",
 "M2 23L9 4L12 2L11 6L2 23M20 24L25 4L28 2L27 7M6 23V8L20 11L6 15M8 10L12 11L8 13M13 25L16 15L21 24M21 5L27 8L24 12L21 8Z",
 "M6 5L24 23M26 5L17 14M12 17L5 24M5 21L9 25M23 21L27 24M12 6L17 2L20 6L17 9Z",
 "M5 10L10 6M6 12L11 8M21 7L27 11M22 10L26 13M12 16H20M12 18H20M12 20H20M12 22L16 20L20 22",
 "M10 5L8 12M14 5L13 12M18 5L19 12M22 5L24 12M8 16H23M8 18H10M21 18H24M8 20H10M21 20H24"
]
function drawNav(){
 const quick=["M4 5L15 8L28 3L29 23L15 26L3 23ZM15 8V26M7 11L12 12M20 14L24 12","M2 25L12 10L19 25M12 10C4 -1 21 -2 12 10M19 7L26 25M3 16L28 19","M4 5L26 25M26 4L5 25M4 5L11 6M26 4L20 6M4 18L11 25M25 18L18 26","M1 10L10 3L16 9L21 3L31 10L25 15L23 12L24 25L8 24L9 12L6 15Z","M3 12L5 5L27 3L30 13L3 12M7 14V26L26 24L25 15M14 24V18H19V24"]
 document.querySelectorAll("nav button").forEach((b,i)=>{
   b.querySelector("svg")?.remove()
   b.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="-1 -1 34 30"><path d="'+(s.rough?quick:paths)[i]+'"/>'+(s.master?'<path style="stroke-width:.72" d="'+engravings[i]+'"/>':'')+'</svg>')
 })
}
drawNav()
function embellish(c:CanvasRenderingContext2D){
  c.save()
  c.lineWidth=2;c.strokeStyle="#1c1c24"
  c.stroke(new Path2D("M22 266Q151 251 228 265L94 270M390 267L595 259L473 270M54 133L12 105M50 145L15 137M558 106L588 68M569 115L612 104"))
  c.strokeStyle="#194897";c.lineWidth=3
  c.stroke(new Path2D("M42 46L65 84L27 66L75 57L38 87ZM110 75Q149 24 222 39M112 56L108 80L131 72"))
  c.fillStyle="#194897";c.font="700 31px Gaegu"
  c.fillText("나!",219,45)
  c.translate(307,114);c.rotate(-.17)
  c.strokeStyle="#bb2334";c.lineWidth=4
  c.stroke(new Path2D("M0 -44L5 -18L28 -37L18 -9L51 -6L20 7L36 30L10 18L0 48L-7 20L-34 37L-19 5L-47 0L-20 -6L-31 -35L-6 -18Z"))
  c.restore()
}
const stashKey=key+".camp.v1"
const canStop=()=>!s.paused&&s.mode!=="battle"
let savedAt=0
function snapshot(){
 return {spin:spinning(s.player!),difficulty:s.difficulty,battle:{mode:s.mode,stage:s.stage,time:s.time,player:s.player,enemy:s.enemy,crowd:s.crowd,stains:s.stains},
 rush:{...rush,linked:[]},war,orders:orderSnapshot(),pressure,site,gates,barricades,holes,terrain,camp,theatre,task,plan,siege,duelAI,reputationRun,clock:skillClock(),attack,aim,elapsed,episodeGold,seen:[...seenCuts],caption:el("caption").textContent,reel,breathe,insert,voice:voice.textContent,ink:!sceneInk.hidden}
}
function readSlot(){
 try{
 const v=JSON.parse(localStorage.getItem(stashKey)||"null",(_,x)=>x?.setValues?new Set(x.setValues):x) as ReturnType<typeof snapshot>
 
 if(v?.battle.player&&["solo","rush"].includes(v.battle.mode)&&v.rush&&v.orders&&v.siege&&Number.isInteger(v.battle.stage)&&v.battle.stage>=1&&(v.battle.mode==="rush"||v.battle.stage<=battles.length)&&[v.rush.foes,v.holes,v.terrain,v.barricades,v.seen].every(Array.isArray)&&v.war&&v.plan&&v.task&&v.theatre&&v.camp&&v.gates)return v
 }catch{}
}
function showSlot(){
 const v=readSlot()
 for(const id of ["bookmark","campReturn"]){
  const b=el(id);b.hidden=!v
  if(v)b.textContent=(v.battle.mode==="rush"?"전쟁 "+v.rush.wave+"파":(routeNames[v.difficulty??1]+" ")+"P."+v.battle.stage)+" 계속하기 ▶"
 }
}
function forgetSlot(){
 if(filming)return
 try{if(currentTab())localStorage.removeItem(stashKey)}catch{}
 showSlot()
}
function checkpoint(){
 // Volume two keeps its place page by page, the moment a page opens.
 if(night.on){if(!deck().keep())return false;return true}
 if(loan.on)return false
 if(filming)return false
 if(!canStop()||practice||afterKO||!s.player||s.player.hp<=0)return false
 savedAt=performance.now()
 try{
  if(!currentTab())return false
  localStorage.setItem(stashKey,JSON.stringify(snapshot(),(_,x)=>x instanceof Set?{setValues:[...x]}:x))
  return true
 }catch{return false}
}
function returnToField(){
 const v=readSlot()
 if(!v){showSlot();return}
 visitBook()
 if(v.battle.mode==="solo")openVolume(1)
 practice=false;if(v.battle.mode==="solo")switchRoute(v.difficulty??1);s.stage=v.battle.stage;menu(v.battle.mode)
 if(v.battle.mode==="solo"&&s.stage===1&&s.routes.every(n=>n===1)){start();return}
 beginReputation(false)
 Object.assign(s,v.battle);restoreSpin(s.player!,v.spin)
 Object.assign(rush,v.rush,{linked:new Set()})
 if(s.crowd)s.enemy=rush.foes[0]??s.enemy
 holes.splice(0,holes.length,...v.holes);terrain.splice(0,terrain.length,...v.terrain)
 barricades.splice(0,barricades.length,...v.barricades)
 deploy(v.site?.kind,v.site?.x,v.site?.y)
 if(site&&v.site)Object.assign(site,v.site)
 Object.assign(gates,v.gates);Object.assign(war,v.war);Object.assign(pressure,v.pressure)
 Object.assign(camp,v.camp);Object.assign(theatre,v.theatre);Object.assign(task,v.task)
 Object.assign(plan,{spec:undefined},v.plan);Object.assign(siege,v.siege)
 for(const arrow of siege.arrows)if(arrow.source)arrow.source=siege.objects.find(f=>f.x===arrow.source?.x&&f.kind===arrow.source?.kind)??arrow.source
 for(const stone of siege.stones)stone.source=siege.objects.find(f=>f.x===stone.source.x&&f.kind===stone.source.kind)??stone.source
 Object.assign(duelAI,v.duelAI);Object.assign(reputationRun,v.reputationRun)
 skillClock(v.clock);attack=v.attack;aim=v.aim;elapsed=v.elapsed;episodeGold=v.episodeGold
 seenCuts.clear();v.seen.forEach(n=>seenCuts.add(n))
 reel=v.reel??[];breathe=v.breathe;insert=v.insert;voice.textContent=v.voice;sceneInk.hidden=!v.ink;interlude.hidden=!breathe
 if(breathe&&v.ink&&insert<0)illustrate(s.stage)
 resetGoal(s.player);if(goalOn())warmGoals()
 el("caption").textContent=v.caption
 updateHud();go();restoreOrders(v.orders,rush.wave)
 savedAt=performance.now()
}
el("bookmark").onclick=el("campReturn").onclick=returnToField
el("saveExit").onclick=()=>{
 if(!checkpoint()){el("saveNote").textContent="저장 공간을 확인하세요. 현재 전투는 멈춰 있습니다.";return}
 settings.close();device.close();resetOrders();lobby()
}
settings.oncancel=e=>{if(canStop())e.preventDefault()}
function interruptField(){
 if(canStop()&&!settings.open)el("resetBtn").click()
}
window.addEventListener("pagehide",interruptField)
window.addEventListener("blur",interruptField)
document.addEventListener("visibilitychange",()=>{if(document.hidden)interruptField()})
window.addEventListener("orderPicked",checkpoint)
showSlot()
for(const tab of document.querySelectorAll<HTMLButtonElement>("nav [data-mode]")){
  
  tab.onclick=()=>tab.dataset.mode==="solo"&&vol>1?nightPage(deck().progress.page):menu(tab.dataset.mode!)
}
preview()
function paintCover(){
 const c=(el("coverHero") as HTMLCanvasElement).getContext("2d")!
 if(!frontArt[0].naturalWidth)return
 c.clearRect(0,0,c.canvas.width,c.canvas.height)
 c.drawImage(frontArt[0],0,0,c.canvas.width,c.canvas.height)
}
frontArt[0].decode().then(paintCover,paintCover)

new ResizeObserver(resizeCanvas).observe(canvas.parentElement!)
resizeCanvas()
let last=performance.now(),carry=0
function loop(now:number){
  const dt=Math.max(0,Math.min(.1,(now-last)/1000))
  last=now
  // Every picture must move by exactly the time it stands for. With steps of one fixed length a 120 Hz phone drew half of its pictures
  // after no step or after two, and a fast phone still seemed to tremble (대표 2026-12-25, S26 울트라). So the time that passed is cut
  // into even steps of about 1/120 s and nothing is carried over. Two phones in a duel must agree, so there the step stays fixed.
  const span=filming&&document.body.classList.contains("playing")?dt*(s.rough?.65:.77):dt
  const duel=s.mode==="battle",near=Math.round(span*120)
  const fixed=duel?1/120:span/Math.max(1,near)
  // Within a hair of a whole number of steps it is that number: the clock of the screen wavers, the picture must not.
  if(duel)carry+=near>0&&Math.abs(span-near/120)<.0025?near/120:span
  else carry=span
  while(fixed>0&&carry>=fixed-1e-7){
    const pace=s.mode==="battle"?1:fellPace()
    update(fixed*pace)
    if(!choosingOrders()&&!device.open&&(!settings.open||s.mode==="battle"))s.time+=fixed*pace
    carry-=fixed
  }
  // Volume two is kept when a page opens; saving on a timer here would write to the phone every frame.
  if(!night.on&&canStop()&&!practice&&!settings.open&&now-savedAt>3000)checkpoint()
  if(!s.paused&&(!settings.open||s.mode==="battle"))render()
  if(breathe>0&&!sceneInk.hidden){
    const c=sceneInk.getContext("2d")!
    c.clearRect(0,0,760,524)
    if(insert>=0)drawBeat(sceneInk,insert)
    else c.drawImage(el("hero") as HTMLCanvasElement,0,0,760,524)
  }
  requestAnimationFrame(loop)
}
requestAnimationFrame(loop)




function nativeStats(){return (window as Window&{studioStats?:{begin:(mode:string,stage:number)=>void,end:(result:string)=>void}}).studioStats}
window.addEventListener("studioBack",e=>{if(canStop()){e.preventDefault();interruptField()}})
window.addEventListener("studioPause",interruptField)

window.addEventListener("doodleStyle",()=>{refreshTrial();applyStyle("rough")})
if(shopOpen){const b=document.createElement("button");b.type="button";b.dataset.sell="";b.onclick=()=>{(el("doodlePreview") as HTMLDialogElement).close();if(settings.open)settings.close();sell(sampled==="rough"?"scrawl":"clear")};el("doodlePreview").querySelector("form")!.before(b)}
el("cover").insertAdjacentHTML("beforeend",'<div class="brand">'+brand+"</div>")
window.addEventListener("masterStyle",()=>{refreshTrial();applyStyle("master")})
if(shopOpen){const b=document.createElement("button");b.type="button";b.textContent="명화 계속 쓰기 〉";b.onclick=()=>{(el("styleExpiry") as HTMLDialogElement).close();sell("clear")};el("styleExpiry").querySelector("form")!.before(b)}
initShop(save,()=>{refreshTrial();updateHud();if(document.body.classList.contains("shopping"))renderShop()},paintGift)

// Film only. Keep progress and battle checkpoints isolated from the player's book.
if(new URLSearchParams(location.search).get("trailer")==="styles"){
 void document.fonts.ready.then(styleTrailer)
}else if(filming){
 document.body.classList.add("film")
 s.haptic=false;s.music=0
 let take=0
 function scene(){
  const index=take++%4
  for(const d of document.querySelectorAll("dialog[open]"))(d as HTMLDialogElement).close()
  s.rough=index===0;s.master=index!==0;syncStyle()
  if(index===3){
   openBag(false)
   document.querySelector<HTMLButtonElement>("[data-tab=special]")!.click()
   const show=(tab:string,id:string)=>{
    document.querySelector<HTMLDialogElement>(".paySheet[open]")?.close()
    document.querySelector<HTMLButtonElement>('[data-group="'+tab+'"]')!.click()
    document.querySelector<HTMLButtonElement>('[data-pay="'+id+'"]')!.click()
   }
   show("장수 외형","axis")
   setTimeout(()=>show("탈것","15"),3200)
  }else{
   s.stage=s.unlocked=[4,229,271][index]
   s.equippedWeapon=["han","silver","tiger"][index]
   s.equippedSkin=index===1?"whiteDragon":"changshan";s.showSkin=index===1
   s.mount=index===1;s.horse=0;s.ownedHorses.add("0")
   menu("solo");practice=true;preview();go();resizeCanvas()
   if(index===0)Object.assign(gates,{left:96,right:99,top:92,bottom:258})
   const delay=index===0?1550:450
   if(index===0){
    const begin=performance.now()
    s.paused=false;render();s.paused=true
    const trace=()=>{
     render();const t=Math.min(1,(performance.now()-begin)/1350)
     canvas.style.clipPath="polygon(0 0,100% 0,100% "+(t*115-9)+"%,74% "+(t*115-6)+"%,51% "+t*105+"%,20% "+(t*115-4)+"%,0 "+t*112+"%)"
     if(t<1)requestAnimationFrame(trace)
     else{canvas.style.clipPath="";s.paused=false}
    };trace()
   }
   for(let at=delay;at<6200;at+=790)setTimeout(()=>{
    const p=s.player!
    if(afterKO||s.paused||!p||!document.body.classList.contains("playing"))return
    const distance=(f:typeof p)=>Math.hypot(f.x-p.x,f.y-p.y)
    const foe=[...rush.foes].filter(f=>f.hp>0).sort((a,b)=>Math.abs(distance(a)-136)-Math.abs(distance(b)-136))[0]
    if(foe){const k=(index===0?119:165)/Math.max(1,distance(foe));fireBlade((foe.x-p.x)*k,(foe.y-p.y)*k,.86)}
   },at)
  }
  setTimeout(scene,6400)
 }
 document.fonts.ready.then(styleTrailer).then(()=>{scene();document.body.dataset.reel="on"})
}

// The phone's back key: close what is on top, pause a fight, return to the lobby. False means there is nowhere left to go.
;(window as Window&{studioBack?:()=>boolean}).studioBack=()=>{
  const top=[...document.querySelectorAll<HTMLDialogElement>("dialog[open]")].at(-1)
  if(top){
    if(top===device){el("deviceOK").click();return true}
    if(top.id==="ending"){const b=top.querySelector<HTMLButtonElement>(".later:not([hidden])")??top.querySelector("button");b?.click();return true}
    if(top.classList.contains("nightSheet")&&!top.oncancel){top.close();top.remove();lobby();return true}
    if(top.dispatchEvent(new Event("cancel",{cancelable:true}))&&top.open)top.close()
    return true
  }
  if(canStop()){interruptField();return true}
  if(document.body.classList.contains("cover")||el("lobby").offsetParent)return false
  lobby();return true
}
void openOneStore({pause:()=>{interruptField();window.dispatchEvent(new Event("studioPause"))},resume:()=>{window.dispatchEvent(new Event("studioResume"));soundtrack()},save:()=>{checkpoint();save()},back:()=>(window as Window&{studioBack?:()=>boolean}).studioBack!()}).catch(()=>{})
