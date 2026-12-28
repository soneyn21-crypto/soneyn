import {score as synth} from "./score"
// Recorded score, made on the studio PC and approved by ear. Each file carries
// a slice of its own end before the start and of its start after the end, so the
// loop points sit clear of any encoder padding. `spare` is the synthesised piece
// used when the file cannot be reached.
const tracks={
 lobby:{name:"먹이 마르기 전",length:79.9983,spare:0},
 troops:{name:"깃발을 올려라",length:65.1654,spare:1},
 duel:{name:"두 장수와 한 길",length:88.0001,spare:4},
 war:{name:"만군의 북소리",length:72.4527,spare:9},
 boss:{name:"문 앞의 맹장",length:86.2502,spare:2},
 shop:{name:"비단 골목",length:75.7895,spare:5},
 win:{name:"돌아오는 깃발",length:69.1517,spare:1},
 night:{name:"갈대밭의 복병",length:80,spare:3},
 rush:{name:"장판의 흰 갈기",length:70.7537,spare:2},
 fusion:{name:"붓끝의 난전",length:67.2,spare:9},
 // Volume two. Six pieces share one four-note theme, two takes each.
 "road-a":{name:"저승길",length:90,spare:0},
 "road-b":{name:"저승길 · 둘째 밤",length:89.9979,spare:0},
 "swarm-a":{name:"귀신 떼",length:89.7832,spare:9},
 "swarm-b":{name:"귀신 떼 · 둘째 밤",length:89.781,spare:9},
 "mukgwi-a":{name:"묵귀",length:99.84,spare:2},
 "mukgwi-b":{name:"묵귀 · 둘째 밤",length:99.84,spare:2},
 "court-a":{name:"저승 왕의 재판",length:100.1724,spare:4},
 "court-b":{name:"저승 왕의 재판 · 둘째 밤",length:100.1719,spare:4},
 "name-a":{name:"이름을 불러 줘",length:80,spare:3},
 "name-b":{name:"이름을 불러 줘 · 둘째 밤",length:80,spare:3},
 "tavern-a":{name:"주막의 밤",length:90.3527,spare:5},
 "tavern-b":{name:"주막의 밤 · 둘째 밤",length:90.3427,spare:5}
} as const
export type Track=keyof typeof tracks
export const trackName=(id:Track)=>tracks[id].name
const RATE=32000,HEAD=.1,EDITION="1",KEEP=2
type Tape={buffer?:AudioBuffer,failed?:number,at:number}
const shelf=new Map<Track,Tape>()
function load(id:Track){
 let tape=shelf.get(id)
 if(tape&&!(tape.failed&&Date.now()-tape.failed>30000)){shelf.delete(id);shelf.set(id,tape);return tape}
 tape={at:tape?.at??0};shelf.set(id,tape)
 const mine=tape
 // A 32 kHz context keeps a decoded track near 20 MB instead of 30.
 fetch("music-"+id+".mp3?v="+EDITION).then(r=>{if(!r.ok)throw Error(String(r.status));return r.arrayBuffer()})
  .then(b=>new OfflineAudioContext(2,1,RATE).decodeAudioData(b)).then(b=>{mine.buffer=b;trim()})
  .catch(()=>{mine.failed=Date.now()})
 return tape
}
const places=new Map<Track,number>()
function trim(){
 const full=[...shelf].filter(([k,t])=>t.buffer&&k!==playing?.id)
 for(const [k] of full.slice(0,Math.max(0,full.length-KEEP+1)))shelf.delete(k)
}
let playing:{id:Track,src:AudioBufferSourceNode,gain:GainNode,since:number}|undefined
function stop(now:number,fade:number){
 const old=playing;if(!old)return
 playing=undefined
 // Come back to the same bar next time, so a short fight does not always replay the opening.
 places.set(old.id,(now-old.since)%tracks[old.id].length)
 old.gain.gain.setTargetAtTime(0,now,fade);old.src.stop(now+fade*6)
 old.src.onended=()=>old.gain.disconnect()
}
export function music(c:AudioContext|undefined,out:GainNode|undefined,id:Track,volume:number){
 if(!c||!out||c.state!=="running")return
 const now=c.currentTime
 if(!volume){stop(now,.03);synth(c,out,0,0);return}
 const tape=load(id)
 if(playing&&playing.id!==id)stop(now,.18)
 if(tape.failed){synth(c,out,tracks[id].spare,volume);return}
 synth(c,out,0,0)
 if(!tape.buffer)return
 if(!playing){
  const src=c.createBufferSource(),gain=c.createGain(),length=tracks[id].length,from=id==="win"?0:places.get(id)??0
  src.buffer=tape.buffer;src.loop=true;src.loopStart=HEAD;src.loopEnd=HEAD+length
  gain.gain.value=0;src.connect(gain).connect(out);src.start(now,HEAD+from)
  playing={id,src,gain,since:now-from};trim()
 }
 playing.gain.gain.setTargetAtTime(volume/100*LEVEL,now,.09)
}
const LEVEL=2.4
