import re,base64,subprocess,sys,os
s=open('audio_orig.js').read() if os.path.exists('audio_orig.js') else open('audio.js').read()
if not os.path.exists('audio_orig.js'): open('audio_orig.js','w').write(s)
m=re.findall(r'"([^"]+)":\s*"data:audio/(\w+);base64,([^"]+)"',s)
out=[];a=b=0
for k,t,d in m:
    raw=base64.b64decode(d);open('/tmp/au/i.mp3','wb').write(raw)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/au/i.mp3','-af','silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.08,areverse','-ac','1','-ar','24000','-b:a',sys.argv[1],'-map_metadata','-1','-write_xing','0','-id3v2_version','0','/tmp/au/o.mp3'],check=True)
    new=open('/tmp/au/o.mp3','rb').read();a+=len(raw);b+=len(new)
    out.append('"%s": "data:audio/mpeg;base64,%s"'%(k,base64.b64encode(new).decode()))
open('audio.js','w').write('Object.assign(AUD,{'+', '.join(out)+'});\n');print(a,b)
