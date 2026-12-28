import numpy as np,subprocess,glob,json,os
def load(f):return np.frombuffer(subprocess.run(["ffmpeg","-v","quiet","-i",f,"-ac","1","-ar","44100","-f","f32le","-"],capture_output=True).stdout,np.float32)
names={o[0]:o[2] for o in json.load(open("pick.json"))}
for f in sorted(glob.glob("raw/*.wav")):
    x=load(f);h=441
    if len(x)<2000:print("empty",f,os.path.getsize(f));continue
    e=np.sqrt(np.convolve(x**2,np.ones(882)/882,"same"))[::h]
    pk=e.max();i=0;ev=[]
    floor=np.percentile(e,15)
    g=e.copy()
    while len(ev)<4:
        k=int(g.argmax())
        if g[k]<pk*.35:break
        a=k
        while a>0 and e[a]>e[k]*.12:a-=1
        b=k
        while b<len(e)-1 and e[b]>e[k]*.12:b+=1
        y=x[a*h:b*h]
        if len(y)>1500:
            y=np.pad(y,(0,max(0,2100-len(y))))
            n=2048;w=np.hanning(n);S=np.array([np.abs(np.fft.rfft(y[j:j+n]*w))**2 for j in range(0,len(y)-n+1,256)]);fr=np.fft.rfftfreq(n,1/44100);P=S.sum(0)
            q=(fr>150)&(fr<9000);p=P[q];ff=fr[q];m=np.array([np.median(p[max(0,t-12):t+13]) for t in range(len(p))])
            ev.append((round(a*.01,2),(k-a)*10,(b-k)*10,round(float(p[p>8*m].sum()/p.sum()),2),int((p*ff).sum()/p.sum()),round(float(20*np.log10(e[k]/(floor+1e-7))))))
        else:ev.append(("short",(b-a)*10))
        g[a:b+1]=0
    print(os.path.basename(f)[:-4],names[os.path.basename(f)[:-4]][:26],round(len(x)/44100,1),ev)
