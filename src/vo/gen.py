import json,os,hashlib,subprocess,numpy as np,time
from supertonic import TTS
V={'nar':('F2',1.10),'sol':('F2',1.10),'byeol':('F4',1.2),'ppi':('F1',1.32),'dwi':('M1',1.34),'bang':('M2',1.26),'sal':('F5',1.12),'bu':('M3',1.0)}
L=json.load(open('vo/lines.json'));os.makedirs('vo/mp3',exist_ok=True);t=TTS(auto_download=True);ST={v:t.get_voice_style(voice_name=v) for v in {a for a,_ in V.values()}};SR=t.sample_rate;n=0;a=time.time()
order=sorted(L.items(),key=lambda x:(x[1]['v']=='nar',))
for k,x in order:
    p='vo/mp3/'+hashlib.md5(k.encode()).hexdigest()[:12]+'.mp3'
    if os.path.exists(p): continue
    v,r=V[x['v']];tx=x['t'].replace('~','').replace('…','.').strip()
    if tx[-1] not in '.!?': tx+='.' if len(tx)>6 else '!'
    try:
        w,_=t.synthesize(tx,voice_style=ST[v],lang='ko',total_steps=10,speed=.86 if len(tx)>8 else .82);w=np.asarray(w,np.float32).squeeze()
    except Exception as e: print('ERR',tx,e,flush=True);continue
    e=np.abs(w);th=e.max()*.02;nz=np.where(e>th)[0]
    if len(nz)==0: print('EMPTY',tx);continue
    w=w[max(0,nz[0]-int(.03*SR)):nz[-1]+int(.09*SR)];rm=np.sqrt((w[np.abs(w)>th]**2).mean());w=np.tanh(w*(.13/rm)*1.0)
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'asetrate={int(SR*r)},aresample=24000,atempo={1/r*.99:.4f},highpass=f=90','-c:a','libmp3lame','-b:a','40k',p],input=w.tobytes());n+=1
    if n%100==0: print(n,len(L),int(time.time()-a),'초',flush=True)
print('끝',n)
