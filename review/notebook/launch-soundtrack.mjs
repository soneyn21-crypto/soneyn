import fs from "node:fs"
import {execFileSync} from "node:child_process"
const base="./codex_out/gongchaek_launch/",ff=process.env.FFMPEG||process.env.TEMP+"/gong-video/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe"
const music=[0,2,8,5].map(i=>base+'music/'+fs.readdirSync(base+'music').find(x=>x.startsWith(i+'-')))
for(const k of ["portrait","wide"]){
 const clip=base+'trailer/full-'+k
 execFileSync(ff,['-loglevel','error','-y','-i',clip+'.mp4',...music.flatMap(n=>['-i',n]),'-filter_complex',music.map((m,i)=>'['+(i+1)+':a]atrim=0:6.4,asetpts=PTS-STARTPTS,afade=t=in:d=0.08,afade=t=out:st=6.07:d=0.33[m'+i+']').join(';')+';[m0][m1][m2][m3]concat=n=4:v=0:a=1,volume=1.65[a]','-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','160k','-movflags','+faststart',clip+'-music.mp4'])
}
