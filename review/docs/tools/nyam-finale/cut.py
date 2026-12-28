# 4x3 effect sheets on a flat screen -> one atlas of 128 px tiles, head to the right. python3 cut.py
import cv2,numpy as np,os,json,importlib
from PIL import Image
L=importlib.import_module("list");T=128;COLS=12
def key(a):
    a=cv2.cvtColor(a,cv2.COLOR_BGR2RGB).astype(np.float32);k=np.median(a[2:12].reshape(-1,3),0);pink=k[0]>128
    d=np.minimum(a[...,0],a[...,2])-a[...,1] if pink else a[...,1]-np.maximum(a[...,0],a[...,2])
    span=min(k[0],k[2])-k[1] if pink else k[1]-max(k[0],k[2]);al=np.clip(1.06-d/(span*.86),0,1);al[al<.07]=0
    u=np.maximum(al,.08)[...,None];o=np.clip((a-(1-u)*k)/u,0,255)
    if pink:
        ex=np.maximum(np.minimum(o[...,0],o[...,2])-o[...,1],0)*(al<.97);o[...,0]-=ex;o[...,2]-=ex
    else:o[...,1]=np.where(al<.97,np.minimum(o[...,1],np.maximum(o[...,0],o[...,2])),o[...,1])
    return np.dstack([o,al*255])
TURN={10:48,65:46,22:26,36:30}
tiles={}
for k,ids in L.S.items():
    if not os.path.exists(k+".png"):continue
    a=cv2.imread(k+".png");a[-5:]=a[-12:-7];h,w=a.shape[:2]
    if k in"cpdeqf":a[14:44,8:78]=a[4,200]   # the page's own word in the corner
    im=key(a)
    for i,n in enumerate(ids):
        r,c=divmod(i,4);cw,ch=w/4,h/3;t=im[round(r*ch):round((r+1)*ch),round(c*cw):round((c+1)*cw)].copy()
        # keep the drawing and its sparks, drop crumbs of a neighbour on the rim
        m=(t[...,3]>40).astype(np.uint8);q,lab,st,ce=cv2.connectedComponentsWithStats(cv2.dilate(m,np.ones((5,5),np.uint8)))
        for j in range(1,q):
            x,y,ww,hh,ar=st[j]
            if ar<900 and(x<=1 or y<=1 or x+ww>=t.shape[1]-1 or y+hh>=t.shape[0]-1):t[lab==j,3]=0
        if n in TURN:
            H,W=t.shape[:2];D=int((H*H+W*W)**.5)+4;M=cv2.getRotationMatrix2D((W/2,H/2),-TURN[n],1);M[0,2]+=(D-W)/2;M[1,2]+=(D-H)/2
            t[...,:3]*=t[...,3:]/255;t=cv2.warpAffine(t,M,(D,D),flags=cv2.INTER_CUBIC);t=np.clip(t,0,255);t[...,:3]/=np.maximum(t[...,3:]/255,.004);t[t[...,3]<4]=0
        ys,xs=np.where(t[...,3]>30);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;t=t[y0:y1,x0:x1]
        t[...,:3]*=t[...,3:]/255;s=(T-4)/max(t.shape[:2]);t=cv2.resize(t,None,fx=s,fy=s,interpolation=cv2.INTER_AREA)
        t[...,:3]/=np.maximum(t[...,3:]/255,.004);o=np.zeros((T,T,4),np.uint8);hh,ww=t.shape[:2];yy,xx=(T-hh)//2,(T-ww)//2;o[yy:yy+hh,xx:xx+ww]=np.clip(t,0,255).astype(np.uint8);tiles[n]=o
N=max(tiles);rows=-(-N//COLS);A=np.zeros((rows*T,COLS*T,4),np.uint8)
for n,o in tiles.items():r,c=divmod(n-1,COLS);A[r*T:r*T+T,c*T:c*T+T]=o
im=Image.fromarray(A);im.save("shots.webp",quality=84,method=6,alpha_quality=90);v=Image.new("RGBA",im.size,(118,150,70,255));v.alpha_composite(im);v.convert("RGB").save("view.png")
print(len(tiles),im.size,os.path.getsize("shots.webp"),"없음",[n for n in range(1,N+1) if n not in tiles])
