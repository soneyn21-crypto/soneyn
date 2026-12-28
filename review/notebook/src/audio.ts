import {arms} from "./goods"
import {currentEffect} from "./effectLoadout"
import type {School} from "./affinity"
import {voices} from "./voices"
let calls:ReturnType<typeof voices>|undefined
import {music,type Track} from "./music"
declare const STEEL_CLIPS:Record<string,string>
declare const FIELD_CLIPS:Record<string,string>
declare const CUT_CLIPS:Record<string,string>
// Four takes each: 1 flesh, 2 crisp, 3 ringing edge, 4 heavy.
const cuts:Record<string,AudioBuffer>={}
const cutNames=["","slash1_fleshy","slash2_crisp","slash3_ring","slash4_heavy"]
let lastTake=0,ringing:number[]=[]
const fieldBank:Record<number,{buffer:AudioBuffer,offset:number,level:number}>={}
const bank:Record<number,{buffer:AudioBuffer,offset:number,level:number}>={}
const profiles:Record<string,[number,number,number]>={
  cutter:[442903,868049,1.12],axe:[420674,35213,.79],dragon:[370204,580307,.73],lance:[485265,504610,1.19],
  claw:[504610,868049,1.21],nunchaku:[816737,548160,1.17],wheelblade:[580307,35213,1.17],
  katana:[370204,868049,1.06],tonfa:[548160,816737,1.05],katar:[485267,420674,1.12],
  hammer:[71274,816737,.73],staff:[733888,442903,.91],kris:[35213,504610,1.13],
  hook:[420674,442903,.94],club:[548160,71274,.85],ring:[876166,868049,1.18],
  cleaver:[35213,370204,.78],chain:[485267,580307,.96],whip:[733888,868049,1.12],
  fist:[548160,71274,1.08],morning:[816737,71274,.86],trident:[485265,442903,.97],
  saber:[370204,876166,1.03],rings:[580307,420674,.85],twins:[868049,442903,1.19],
  jade:[442903,370204,1.13],saw:[35213,580307,.99],fork:[504610,442903,1.04],
  ge:[485267,420674,.94],willow:[868049,370204,1.18],baton:[580307,442903,1.04],tassel:[504610,35213,1.08],crescent:[876166,420674,.87],maul:[71274,816737,.66],
  han:[442903,370204,1],fan:[868049,442903,1.14],qing:[504610,442903,1.08],whips:[580307,35213,.83],gourd:[733888,420674,.88],
  skyji:[876166,35213,.79],serpent:[485267,868049,.94],silver:[485265,442903,1.2],
  ...Object.fromEntries(arms.map(a=>[a.id,a.sound as [number,number,number]])),jeokso:[504610,876166,1.02],yongyeon:[504610,442903,1.12],
  pairjian:[868049,370204,1.14],yitian:[504610,876166,1.07],tiger:[370204,420674,.97],
  ironji:[580307,35213,.92],breaker:[733888,420674,.73],
  moon:[370204,876166,.76],glaive:[876166,420674,.85],spade:[733888,35213,.8],
  leaf:[485265,485267,1.16],halberd:[485267,35213,.88],cross:[485265,868049,1.07]
}
let variant=0
function preload(c:AudioContext){
  for(const [id,clip] of Object.entries(CUT_CLIPS))void c.decodeAudioData(Uint8Array.from(atob(clip),n=>n.charCodeAt(0)).buffer).then(b=>{cuts[id]=b}).catch(()=>{})
  for(const [id,clip] of Object.entries({...STEEL_CLIPS,...FIELD_CLIPS})){
    const raw=Uint8Array.from(atob(clip),n=>n.charCodeAt(0))
    void c.decodeAudioData(raw.buffer).then(buffer=>{
      const data=buffer.getChannelData(0)
      let peak=0
      for(const n of data)peak=Math.max(peak,Math.abs(n))
      const lead=data.findIndex(n=>Math.abs(n)>peak*.09)
      const target=id in FIELD_CLIPS?fieldBank:bank
      target[+id]={buffer,offset:Math.max(0,lead/buffer.sampleRate-.004),level:Math.min(6,.85/(peak||1))}
    }).catch(()=>{})
  }
}
let ac:AudioContext|undefined
let out:GainNode
let enabled=true
let nib=""
const nibs:Record<string,{gain:GainNode}>={},asked=new Set<string>()
function unlock(){
  if(!enabled||!window.AudioContext)return
  if(!ac){
    ac=new AudioContext()
    preload(ac)
    out=ac.createGain()
    out.gain.value=.52
    const comp=ac.createDynamicsCompressor()
    out.connect(comp).connect(ac.destination)
    calls=voices(ac,out)
  }
  if(ac.state==="suspended")void ac.resume()
  return ac
}
function tone(from:number,to:number,len:number,volume:number,delay=0){
  const c=unlock()
  if(!c)return
  const t=c.currentTime+delay,o=c.createOscillator(),g=c.createGain()
  o.frequency.setValueAtTime(from,t)
  o.frequency.exponentialRampToValueAtTime(to,t+len)
  g.gain.setValueAtTime(.0001,t)
  g.gain.exponentialRampToValueAtTime(volume,t+.003)
  g.gain.exponentialRampToValueAtTime(.0001,t+len)
  o.connect(g).connect(out)
  o.start(t);o.stop(t+len)
}
function noise(from:number,to:number,len:number,volume:number,delay=0){
  const c=unlock()
  if(!c)return
  const t=c.currentTime+delay,b=c.createBuffer(1,Math.ceil(c.sampleRate*len),c.sampleRate)
  const samples=b.getChannelData(0)
  for(let i=0;i<samples.length;i++)samples[i]=2*Math.random()-1
  const src=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain()
  src.buffer=b
  f.type="bandpass";f.Q.value=.82
  f.frequency.setValueAtTime(from,t)
  f.frequency.exponentialRampToValueAtTime(to,t+len)
  g.gain.setValueAtTime(0,t)
  g.gain.linearRampToValueAtTime(volume,t+len*.12)
  g.gain.exponentialRampToValueAtTime(.0001,t+len)
  src.connect(f).connect(g).connect(out)
  src.start(t)
}
let fieldBus:GainNode|undefined,lastWave=0,behind=0,duck=0
function fieldSound(id:number,level:number,pitch:number,length:number,delay=0){
 const sample=fieldBank[id],c=ac
 if(!c||!sample||!fieldBus)return
 const src=c.createBufferSource(),gain=c.createGain(),start=c.currentTime+delay
 src.buffer=sample.buffer
 const pos=Math.min(sample.offset,Math.max(0,src.buffer.duration-length*pitch))
 const duration=Math.min(length,(src.buffer.duration-pos)/pitch)
 src.playbackRate.value=pitch
 const peak=level*sample.level
 gain.gain.setValueAtTime(.0001,start)
 gain.gain.linearRampToValueAtTime(peak,start+Math.min(.008,duration*.1))
 gain.gain.setValueAtTime(peak,start+duration*.6)
 gain.gain.linearRampToValueAtTime(0,start+duration)
 src.connect(gain).connect(fieldBus);src.start(start,pos);src.stop(start+duration)
}
function fieldAudio(wave:number,paused:boolean){
 if(!ac||!out)return
 const now=ac.currentTime
 if(!wave){
   if(fieldBus){fieldBus.gain.setTargetAtTime(0,now,.025);fieldBus=undefined}
   lastWave=0;behind=0;return
 }
 if(!fieldBus){fieldBus=ac.createGain();fieldBus.gain.value=0;fieldBus.connect(out)}
 fieldBus.gain.setTargetAtTime(paused?0:now<duck?.23:.84,now,.035)
 if(paused||!enabled||ac.state!=="running"||Object.keys(fieldBank).length<4)return
 if(lastWave!==wave){
   lastWave=wave
   const boss=wave%5===0
   fieldSound(329027,.57,boss?.86:1,2.6)
   fieldSound(679720,.74,.89,.95)
   tone(154,50,.47,.54);tone(190,70,.31,.32,.28)
   if(boss){
     for(const d of [.32,.52,.72,1.12])fieldSound(679720,.48,d===1.12?.73:1.14,.63,d)
   }
   behind=now+1.6
 }
 if(now>=behind){
   fieldSound(Math.random()<.5?440069:326868,.11,.79+Math.random()*.26,1)
   behind=now+.98+Math.random()*2.4
 }
}
// Steel through a soldier. Never the same take twice running, never more than four at once.
function take(name:string,volume:number,pitch=1){
 if(!ac)return false
 const n=1+Math.floor(Math.random()*4),buffer=cuts[name+"_"+n];if(!buffer)return false
 const src=ac.createBufferSource(),gain=ac.createGain();src.buffer=buffer;src.playbackRate.value=pitch*(.96+Math.random()*.08);gain.gain.value=volume
 src.connect(gain).connect(out);src.start();return buffer.duration
}
function cutSound(power:number,school?:School){
 if(!ac)return false
 const now=ac.currentTime;ringing=ringing.filter(t=>t>now)
 if(ringing.length>3)return true
 if(school==="pole"||school==="blunt"){const long=take(school==="pole"?"44_spear":"45_blunt",ringing.length>1?.6:.95);if(long)ringing.push(now+long*.8);return !!long}
 const crowd=ringing.length>1,kind=power>.82?4:power>.6?3:crowd||Math.random()<.45?2:1
 let shot=1+Math.floor(Math.random()*4);if(shot===lastTake)shot=shot%4+1;lastTake=shot
 const buffer=cuts[cutNames[kind]+"_"+shot];if(!buffer)return false
 const src=ac.createBufferSource(),gain=ac.createGain();src.buffer=buffer
 src.playbackRate.value=.95+Math.random()*.1;gain.gain.value=(kind===4?1.25:kind===3?.95:1)*(crowd?.6:.9)
 src.connect(gain).connect(out);src.start(now);ringing.push(now+buffer.duration*.8);return true
}
// Retune existing voices rather than stacking another sample over the hit.
// Keep every noise buffer length and voice lifetime identical to the weapon
// accent, including the number of random samples drawn during combat.
function styledImpact(id:"stamp"|"hero",power:number,school:School|undefined){
  const seal=id==="stamp",heavy=school==="blunt"
  // Dry contact with paper and the low resonance of wood, or a gliding
  // steel edge ending in a pitched ring.
  if(school==="sword")tone(seal?560:2430,seal?185:2060,.126,seal?.21:.16,.013)
  if(school==="pole")noise(seal?1840:8300,seal?450:5200,.032,seal?.4:.52,.026)
  noise(seal?1790:7900,seal?190:1320,heavy?.089:.052,(seal?.55:.43)+power*.23)
  tone(seal?224:1190,seal?74:890,heavy?.17:.083,(seal?.52:.24)+power*(seal?.21:.1),heavy?0:.007)
  if(heavy)tone(seal?115:265,seal?56:69,.24,.32,.057)
  else if(power>.58){
    tone(seal?126:285,seal?52:66,.205,.36,.043)
    noise(seal?610:4730,seal?125:580,.14,.32,.071)
  }
}
export function previewImpactSound(id:string):void{
  if((id==="stamp"||id==="hero")&&unlock())styledImpact(id,.75,"sword")
}
export const AudioFX={
  strikeAccent(power:number,school:School|undefined,metal:boolean){
    if(!ac||!enabled)return
    duck=ac.currentTime+.12+.14*power
    if(metal){tone(1640,1070,.137,.13);noise(5200,1280,.056,.37);return}
    if(currentEffect("sound")==="stamp")return styledImpact("stamp",power,school)
    if(currentEffect("impact")==="hero")return styledImpact("hero",power,school)
    // Distinct transients also carry through in a crowd, where combo
    // sounds replace the individual weapon recordings.
    if(school==="blunt"){
      const soft=cutSound(power,school)?.5:1
      noise(1420,155,.089,(.47+.28*power)*soft)
      tone(224,68,.17,(.48+.23*power)*soft)
      tone(134,51,.24,.23+.18*power,.057)
      return
    }
    const real=cutSound(power,school),soft=real?.45:1
    if(school==="sword"&&!real)tone(2120,1490,.126,.095+.07*power,.013)
    const pierce=school==="pole"
    if(pierce)noise(8300,4200,.032,.52,.026)
    // Transient, body, then a delayed low tail, audible on phone speakers.
    noise(pierce?6900:3800,490,.052,(.28+.26*power)*soft)
    tone(pierce?440:285,83,.083,.19+.19*power,.007)
    if(power>.58){
      tone(157,47,.205,.37,.043)
      noise(920,115,.14,.35,.071)
    }
  },
  unlock,
  fieldAudio,
  check(){noise(1350,3100,.055,.24);noise(3200,830,.095,.27,.046)},
  charge(){if(unlock())calls?.begin()},
  vocalMix(playing:boolean,paused:boolean){calls?.update(playing,paused||!enabled)},
  react(down:boolean,x:number){if(enabled)calls?.reaction(down,x)},
  music(i:Track,volume:number){music(ac,out,i,enabled?volume*(ac&&ac.currentTime<duck?.46:1):0)},
  hooves(distance:number){
    const v=.54*(1-.82*distance)
    for(const d of [0,.068,.17]){
      noise(590,110,.068,v*.9,d)
      tone(d?132:106,46,.085,v,d)
    }
  },
  // The pen on the page: `flow` for running text, `neat` for careful letters, "" when it is lifted.
  pen(kind:""|"flow"|"neat"){
    if(kind&&!unlock())return
    if(!ac||kind===nib)return
    nib=kind;const now=ac.currentTime
    for(const [k,p] of Object.entries(nibs)){p.gain.gain.cancelScheduledValues(now);p.gain.gain.setTargetAtTime(k===kind?1.15:0,now,k===kind?.012:.035)}
    if(kind&&!nibs[kind]&&!asked.has(kind)){
      asked.add(kind);const c=ac
      void fetch("pen-"+kind+"1.mp3").then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>c.decodeAudioData(b)).then(buffer=>{
        // Both recordings repeat themselves after exactly eighteen seconds.
        const src=c.createBufferSource(),gain=c.createGain();src.buffer=buffer;src.loop=true;src.loopStart=1.5;src.loopEnd=19.5
        gain.gain.value=nib===kind?1.15:0;src.connect(gain).connect(out);src.start(0,1.5);nibs[kind]={gain}
      }).catch(()=>asked.delete(kind))
    }
  },
  paper(){
    noise(1850,4800,.148,.23)
    noise(4600,900,.29,.34,.071)
    noise(1300,390,.135,.26,.246)
    for(let i=0;i<6;i++)noise(3100+i*330,730,.03,.1,.034+i*.036+Math.random()*.014)
  },
  toggle(){enabled=!enabled;if(out)out.gain.value=enabled?.52:0;return enabled},
  playClash(id:string,exchange=false){
    const c=unlock()
    if(!c)return
    duck=c.currentTime+.22

    const [a,b,rate]=profiles[id]||profiles.cutter
    const take=variant++
    const blunt=[816737,71274,548160].includes(a)
    function layer(key:number,delay:number,volume:number,len:number,pitch:number){
      const sample=bank[key]??fieldBank[key]
      if(!sample||!c)return false
      const src=c.createBufferSource(),gain=c.createGain(),cut=c.createBiquadFilter()
      src.buffer=sample.buffer
      src.playbackRate.value=pitch*(.98+Math.random()*.04)
      cut.type="lowpass";cut.frequency.value=blunt?3900:9200
      const t=c.currentTime+delay,level=sample.level*volume
      gain.gain.setValueAtTime(level,t)
      gain.gain.setValueAtTime(level,t+len*.36)
      gain.gain.exponentialRampToValueAtTime(.0001,t+len)
      src.connect(cut).connect(gain).connect(out)
      src.start(t,sample.offset)
      src.stop(t+len)
      return true
    }
    if(!layer(take%2?a:b,0,1,.38/rate,rate))noise(5200,290,.13,.9)
    layer(blunt?733888:rate<.9?71274:485265,.012,.46,.18,rate)
    if(exchange&&!blunt){
      const drag=.105+.065*Math.random()
      noise(2350+Math.random()*650,820,drag,.29,.023)
      noise(1300,4700,drag*.65,.15,.075)
      layer(take%2?364531:342392,drag,.23,.125,1.16)
      layer(take%2?440069:326868,.032,.49,.42,.97+rate*.06)
      layer([364530,364531,342392,30244,30248][take%5],.018,.48,.225,.95+rate*.08)
      layer(take%2?b:a,.077,.48,.21,rate*1.08)
    }
  },
  playBackstab(){
    for(const d of [0,.105]){
      noise(d?9300:6700,340,.21,.98,d)
      noise(2200,120,.12,1.35,d+.017)
      tone(188,42,.19,.85,d+.023)
      tone(1400,410,.075,.11,d)
    }
  },
  pickup(){tone(520,780,.11,.20);tone(780,1040,.15,.16,.064)},
  combo(n:number,kill:boolean,delay:number){
    if(ac)duck=ac.currentTime+.19
    const up=Math.min(n,8)
    noise(4800+up*460,370,.108,.58,delay)
    noise(1700,110,.095,.55,delay+.012)
    noise(1250,160,.045,.46,delay)
    if(kill&&n%3===1){
      noise(780,86,.225,.55,delay+.119)
      fieldSound(485265,.17,.73,.16,delay+.14)
    }
    tone(195+up*4,kill?46:76,kill?.155:.082,kill?.59:.34,delay+.006)
  },
  slice(){noise(8100,510,.155,.95);tone(194,46,.13,.48,.01)},
  drawSteel(){if(take("42_lock",.8))return;noise(700,3400,.125,.3)},
  crush(q:number){tone(123,36,.15,.32*q);noise(1700,96,.19,.63*q);fieldSound(679720,.34*q,.84,.38)},
  // The stroke itself: recorded air, by the kind of weapon. Never a string or a bow (sound-test).
  dash(q=0,school?:School){
    const kind=q>.8?"full":school==="blunt"?"heavy":!school||["pole","sweep","ji","chain"].includes(school)?"long":"blade"
    const air=take("swing_"+kind,q>.8?1.15:.82+.25*q)?.4:1
    noise(330,2300,.092+.1*q,(.36+.18*q)*air);if(q>.35){noise(4600,210,.24,.45*q,.034);noise(8300,690,.095,.72*q,.008);tone(138,40,.14,.32*q,.023);noise(3250,380,.115,.32*q,.093)}
  },
  fall(){tone(630,54,.52,.42);noise(3800,90,.46,.45)},
  win(){if(take("46_victory",.8))return;[440,659,880].forEach((n,i)=>tone(n,n,.48,.3,.095*i))}
}

window.addEventListener("studioPause",()=>void ac?.suspend())
window.addEventListener("studioResume",()=>{if(enabled)void ac?.resume()})
