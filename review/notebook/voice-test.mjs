import {chromium} from "playwright-core"
import {pathToFileURL} from "node:url"
import {writeFileSync} from "node:fs"
import assert from "node:assert/strict"
const b=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
try{
const p=await b.newPage()
await p.goto(process.argv[2]||pathToFileURL("notebook_game.html").href)
await p.click("#enter")
const data=await p.evaluate(async()=>{
 const c=new OfflineAudioContext(2,22050*4,22050)
 const bus=c.createGain();bus.connect(c.destination)
 const voice=voices(c,bus)
 const pause=c.suspend(.01).then(()=>{voice.begin();voice.update(true,false);return c.resume()})
 c.suspend(2).then(()=>{voice.reaction(false,80);return c.resume()})
 c.suspend(2.75).then(()=>{for(let i=0;i<10;i++)voice.reaction(true,300);return c.resume()})
 const wav=await c.startRendering()
 await pause
 return Array.from(wav.getChannelData(0),(x,i)=>(x+wav.getChannelData(1)[i])/2)
})
const peak=data.reduce((a,v)=>Math.max(a,Math.abs(v)),0)
const rms=(start,end)=>{const d=data.slice(start*22050,end*22050);return Math.sqrt(d.reduce((s,v)=>s+v*v,0)/d.length)}
const levels=[rms(0,2),rms(2,2.7),rms(2.75,4)]
console.log("voice peak, rms",peak,levels)
assert(peak<1&&levels.every(x=>x>.001))
const h=Buffer.from("524946460000000057415645666d742***00***044ac0000020***6100000000","hex")
h.writeUInt32LE(36+data.length*2,4);h.writeUInt32LE(data.length*2,40)
writeFileSync("test-voices.wav",Buffer.concat([h,Buffer.from(Int16Array.from(data,v=>Math.round(30000*v/peak)).buffer)]))
}finally{await b.close()}
