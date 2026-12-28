# 115~121 투사체 일곱 칸(4x2, 분홍 바탕) -> play/art/fx/shots.webp 의 (번호-1) 자리. python3 shots7.py <shots7.png>
import sys,numpy as np
from PIL import Image
P="/home/claude/nyamnyam/play/art/fx/shots.webp";T=128
a=np.array(Image.open(sys.argv[1]).convert('RGB')).astype(np.float32);h,w=a.shape[:2]
key=np.median(a[:30].reshape(-1,3),0);span=min(key[0],key[2])-key[1]
d=np.minimum(a[...,0],a[...,2])-a[...,1];al=np.clip(1-d/(span-8),0,1);al[al<.06]=0
u=np.maximum(al,.08)[...,None];o=np.clip((a-(1-u)*key)/u,0,255)
# 분홍 물듦: 빨강과 파랑이 함께 초록보다 센 곳은 파랑을 낮춘다(푸른 물·청록은 파랑>빨강이라 남는다)
r,g,b=o[...,0],o[...,1],o[...,2];m=(b>g*1.02)&(r>b*0.9);o[...,2]=np.where(m,np.minimum(b,g*0.7),b)
im=np.dstack([o,al*255])
old=Image.open(P).convert('RGBA');A=Image.new('RGBA',(12*T,11*T));A.paste(old,(0,0))
for i,n in enumerate(range(115,122)):
    rr,c=divmod(i,4);t=im[round(rr*h/2):round((rr+1)*h/2),round(c*w/4):round((c+1)*w/4)].copy()
    t[...,3]*=np.clip(np.arange(t.shape[1])/50,0,1)[None,:]**1.2
    ys,xs=np.where(t[...,3]>26);t=t[ys.min():ys.max()+1,xs.min():xs.max()+1]
    s=(T-4)/max(t.shape[:2]);p=Image.fromarray(np.clip(t,0,255).astype(np.uint8)).resize((max(1,round(t.shape[1]*s)),max(1,round(t.shape[0]*s))),Image.LANCZOS)
    x,y=(n-1)%12*T,(n-1)//12*T;A.paste(Image.new('RGBA',(T,T)),(x,y));A.paste(p,(x+(T-p.width)//2,y+(T-p.height)//2))
A.save(P,quality=88,method=6,alpha_quality=92);print(A.size)
V=Image.new('RGBA',(7*T,T),(40,44,60,255))
for i,n in enumerate(range(115,122)):x,y=(n-1)%12*T,(n-1)//12*T;t=A.crop((x,y,x+T,y+T));V.alpha_composite(t,(i*T,0))
V.convert('RGB').resize((7*T*2,T*2)).save('/tmp/shots7.jpg',quality=88)
