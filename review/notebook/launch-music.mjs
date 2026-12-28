import {build} from 'esbuild'
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {chromium} from 'playwright-core'
const out="./codex_out/gongchaek_launch/music/"
fs.mkdirSync(out,{recursive:true})
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||(process.platform==="win32"?"msedge":undefined)})
const p=await browser.newPage()
const script=await build({stdin:{contents:fs.readFileSync('src/score.ts','utf8')+'\nObject.assign(window,{pieces,band})',loader:'ts'},format:'iife',write:false})
await p.addScriptTag({content:script.outputFiles[0].text})
const ff=process.env.FFMPEG||process.env.TEMP+'/gong-video/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe'
const log=[],mix=[]
for(const i of [0,5,1,2,7,8,3,4,9,6]){
const [name,pcm,peak,rms]=await p.evaluate(async i=>{
 const [name,bpm]=window.pieces[i],dur=32*240/bpm,c=new OfflineAudioContext(2,Math.ceil(24000*dur),24000)
 const b=window.band(c,c.destination,i,0)
 b.master.gain.value=.52
 for(let j=0;j<256;j++)b.step(j)
 const data=await c.startRendering(),a=data.getChannelData(0),d=data.getChannelData(1),v=new Int16Array(2*a.length)
 let max=0,sum=0
 for(let j=0;j<a.length;j++){
 max=Math.max(max,Math.abs(a[j]),Math.abs(d[j]));sum+=a[j]**2+d[j]**2
 const gain=32767*Math.min(1,(a.length-j)/12000)
 v[j*2]=a[j]*gain;v[j*2+1]=d[j]*gain
 }
 const bytes=new Uint8Array(v.buffer),parts=[]
 for(let j=0;j<bytes.length;j+=8192)parts.push(String.fromCharCode(...bytes.subarray(j,j+8192)))
 return [name,btoa(parts.join('')),max,Math.sqrt(sum/v.length)]
},i)
log.push({i,name,peak,rms})
const raw=Buffer.from(pcm,"base64"),clip=raw.subarray(0,8*96000)
function mp3(data,name){execFileSync(ff,['-loglevel','error','-y','-f','s16le','-ar','24000','-ac','2','-i','pipe:0','-b:a','128k',out+name+'.mp3'],{input:data})}
mp3(raw,i+'-'+name)
for(let n=0;n<24000;n++)for(let j=0;j<2;j++){const k=clip.length-4*(n+1)+2*j;clip.writeInt16LE(clip.readInt16LE(k)*n/24000,k)}
mix.push(clip)
if(i===6)mp3(Buffer.concat(mix),'preview')
}
fs.writeFileSync(out+'levels.json',JSON.stringify(log,null,2));await browser.close()

