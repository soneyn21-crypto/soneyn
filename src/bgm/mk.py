import numpy as np,subprocess,glob,os,json
SR=44100
BPM=dict(hub=112,care=76,cook=120,puz=92,play=128,exp=116,sea=88,tale=96,ride=126,night=68)
def load(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
def feat(x):  # 조각별 스펙트럼
    m=x.mean(1);n=2048;h=1024;w=np.hanning(n);F=np.lib.stride_tricks.sliding_window_view(m,n)[::h]*w
    S=np.abs(np.fft.rfft(F,axis=1));f=np.fft.rfftfreq(n,1/SR);b=np.geomspace(60,10000,40);I=np.digitize(f,b);return np.log1p(np.stack([S[:,I==i].sum(1) for i in range(1,40)],1)),S,f
best={}
for k,bpm in BPM.items():
    c=[]
    for f in sorted(glob.glob(f'bgm/raw/{k}_*.mp3')):
        x=load(f);e=np.sqrt((x**2).mean(1));win=2205;env=np.array([e[i:i+win].mean() for i in range(0,len(e)-win,win)]);th=env.max()*.05;nz=np.where(env>th)[0];a=nz[0]*win;z=(nz[-1]+1)*win
        F,S,fr=feat(x);bar=4*60/bpm;hop=1024/SR
        # 음악 중간(끝맺음 전)에서 시작 a0, 길이 L(4마디의 배수) 중 이어지는 부분이 가장 닮은 곳
        cand=[]
        for bars in range(12,33,4):
            L=bars*bar
            for s in np.arange(a/SR+.0,a/SR+3*bar,bar/8):
                if L<34 or (s+L+2.5)*SR>z-SR*3: continue
                i=int(s/hop);j=int((s+L)/hop);n=int(2.4/hop);d=np.abs(F[i:i+n]-F[j:j+n]).mean();cand.append((d-bars*.002,s,L))
        if not cand: print(f,'no loop',(z-a)/SR);continue
        d,s,L=min(cand);harsh=S[:,fr>6000].sum()/S.sum();steady=env[nz].std()/env[nz].mean()
        c.append((d+harsh*2+steady*.3,f,s,L,x));print(os.path.basename(f),'이음',round(d,3),'고음',round(harsh,3),'기복',round(steady,2),'길이',round(L,1))
    c.sort(key=lambda t:t[0]);_,f,s,L,x=c[0]
    a=int(s*SR);n=int(L*SR);cf=int(.35*SR);y=x[a:a+n].copy();t=np.linspace(0,1,cf)[:,None];y[:cf]=y[:cf]*np.sqrt(t)+x[a+n:a+n+cf]*np.sqrt(1-t)
    rms=np.sqrt((y**2).mean());y*=.085/rms;y=np.tanh(y*1.1)/1.1
    p=f'bgm/out/bgm_{k}.mp3';subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar',str(SR),'-i','-','-c:a','libmp3lame','-b:a','80k','-ar','44100',p],input=y.astype(np.float32).tobytes());best[k]=[os.path.basename(f),round(L,3)]
    print('  ->',k,os.path.getsize(p)//1024,'KB')
json.dump(best,open('bgm/pick.json','w'))
