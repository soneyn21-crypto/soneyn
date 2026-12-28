// A swing must be air, never a string: no swing take may hold a pitch the way a plucked note does, and every kind of weapon needs its four takes.
import fs from "node:fs"
import {execFileSync} from "node:child_process"
const dir="audio/cuts/",files=process.argv[2]?process.argv.slice(2):fs.readdirSync(dir).filter(f=>/^swing_.*\.mp3$/.test(f)).map(f=>dir+f),rate=11025,bad=[]
for(const f of files){
 const raw=execFileSync("ffmpeg",["-v","error","-i",f,"-ac","1","-ar",""+rate,"-f","f32le","-"],{maxBuffer:1e8}),x=new Float32Array(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length))
 let top=0,at=0
 for(let i=0;i+220<x.length;i+=55){let e=0;for(let j=i;j<i+220;j++)e+=x[j]*x[j];if(e>top){top=e;at=i}}
 // Likeness of the sound to itself several beats later: a string repeats, wind does not.
 const n=Math.min(700,x.length-at-450);let best=0
 for(let lag=Math.ceil(rate*.012);lag<Math.min(440,x.length-at-n);lag++){let a=0,b=0,c=0;for(let i=at;i<at+n;i++){a+=x[i]*x[i+lag];b+=x[i]*x[i];c+=x[i+lag]*x[i+lag]}best=Math.max(best,a/Math.sqrt(b*c+1e-9))}
 console.log(f.split("/").pop(),best.toFixed(2));if(best>.5)bad.push(f)
}
if(!process.argv[2]){
 for(const k of ["blade","long","heavy","full"])for(let i=1;i<5;i++)if(!files.includes(dir+`swing_${k}_${i}.mp3`))bad.push("없음: "+k+i)
 const src=fs.readFileSync("src/audio.ts","utf8");if(!/dash\([^)]*\)\{[^]{0,300}"swing_/.test(src))bad.push("평타가 휘두르는 소리를 쓰지 않음")
}
if(bad.length){console.error("줄 뜯는 소리이거나 빠진 소리: "+bad.join(", "));process.exit(1)}
console.log("휘두르는 소리",files.length)
