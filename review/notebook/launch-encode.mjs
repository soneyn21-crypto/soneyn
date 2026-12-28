import fs from 'node:fs'
import sharp from 'sharp'
import {execFileSync} from 'node:child_process'
const dir='./codex_out/gongchaek_launch/trailer/',frames=process.env.TEMP+'/gong-film-1221/',ff=process.env.FFMPEG||process.env.TEMP+'/gong-video/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe'
const run=args=>execFileSync(ff,['-loglevel','error','-y',...args])
const src=['sketch','changban','chibi','shop']
for(const [i,name] of src.entries()){
 const art=await sharp(frames+'art'+i+'.png').resize(1180,960,{fit:'inside'}).toBuffer({resolveWithObject:true})
 const bg=Buffer.from('<svg width="1920" height="1080"><defs><pattern id="paper" width="1920" height="57" patternUnits="userSpaceOnUse"><rect width="1920" height="57" fill="#faf7eb"/><path d="M0 55H1920" stroke="#194897" opacity=".22" stroke-width="1.3"/></pattern></defs><rect width="1920" height="1080" fill="url(#paper)"/><path d="M85 0V1080" stroke="#bb2334" opacity=".45" stroke-width="2"/><path d="M1282 0V1080" stroke="#1c1c24" opacity=".3" stroke-width="3"/></svg>')
 await sharp(bg).composite([{input:art.data,top:Math.round((1080-art.info.height)/2),left:Math.round(688-art.info.width/2),blend:'multiply'}]).png().toFile(frames+i+'.png')
 const input=['-framerate','25','-start_number',String(i*160),'-i',frames+'%04d.jpg'],codec=['-frames:v','160','-an','-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-preset','veryfast','-movflags','+faststart']
 run([...input,...codec,dir+name+'-portrait.mp4'])
 run([...input,'-loop','1','-i',frames+i+'.png','-filter_complex','[0:v]scale=608:1080,setsar=1[g];[1:v][g]overlay=1298:0',...codec,dir+name+'-wide.mp4'])
}
for(const k of ['portrait','wide']){
 fs.writeFileSync(dir+k+'.txt',src.map(x=>"file '"+x+"-"+k+".mp4'").join('\n'))
 run(['-f','concat','-safe','0','-i',dir+k+'.txt','-c','copy','-movflags','+faststart',dir+'full-'+k+'.mp4'])
}
