# eight projectiles (4x2, magenta) for 107-114 into the atlas; tails that touch the cell rim fade out
import cv2,numpy as np
from PIL import Image
import types,re
src=open("cut.py").read();ns={"cv2":cv2,"np":np};exec(src[src.index("def key"):src.index("TURN=")],ns);key=ns["key"]
P="/home/claude/nyamnyam/play/art/fx/shots.webp";T=128;old=Image.open(P).convert("RGBA");A=Image.new("RGBA",(12*T,10*T));A.paste(old,(0,0))
a=cv2.imread("shots8.png");a[-5:]=a[-12:-7];im=key(a);h,w=im.shape[:2]
for i,n in enumerate(range(107,115)):
    r,c=divmod(i,4);t=im[round(r*h/2):round((r+1)*h/2),round(c*w/4):round((c+1)*w/4)].copy()
    if n==114:  # the maker's mark beside the spear
        yy,xx=np.mgrid[:t.shape[0],:t.shape[1]];t[(abs(xx-200)<26)&(abs(yy-241)<26)&(t[...,2]<t[...,0]+25)]=0
    t[...,3]*=np.clip(np.arange(t.shape[1])/70,0,1)[None,:]**1.2;t[...,3]*=np.clip((t.shape[1]-1-np.arange(t.shape[1]))/6,0,1)[None,:]
    ys,xs=np.where(t[...,3]>26);t=t[ys.min():ys.max()+1,xs.min():xs.max()+1];t[...,:3]*=t[...,3:]/255
    if n in(107,111,113):
        q=t[...,3:]/255+1e-3;p=t[...,:3]/q;v=p[...,2]>p[...,1]*.92;f=v&(p[...,0]>90);p[...,1]=np.where(f,np.maximum(p[...,1],p[...,0]*(.84 if n==111 else .74)),p[...,1]);p[...,2]=np.where(f,np.minimum(p[...,2],p[...,1]*(.5 if n==111 else .62)),p[...,2]);t[...,:3]=p*q
    s=(T-4)/max(t.shape[:2]);t=cv2.resize(t,None,fx=s,fy=s,interpolation=cv2.INTER_AREA);t[...,:3]/=np.maximum(t[...,3:]/255,.004)
    o=np.zeros((T,T,4),np.uint8);hh,ww=t.shape[:2];o[(T-hh)//2:(T-hh)//2+hh,(T-ww)//2:(T-ww)//2+ww]=np.clip(t,0,255);x,y=(n-1)%12*T,(n-1)//12*T;A.paste(Image.new("RGBA",(T,T)),(x,y));A.paste(Image.fromarray(o),(x,y))
A.save(P,quality=88,method=6,alpha_quality=92);print(A.size)
V=Image.new("RGB",(8*T,T+2*171),(95,125,70))
for i,n in enumerate(range(107,115)):x,y=(n-1)%12*T,(n-1)//12*T;t=A.crop((x,y,x+T,y+T));V.paste(t,(i*T,0),t)
for j,n in enumerate((113,107)):f=Image.open(f"/home/claude/nyamnyam/play/art/fx/finale/{n}.webp").convert("RGBA").resize((1024,171));V.paste(f,(0,T+j*171),f)
V.save("c2/v.jpg")
