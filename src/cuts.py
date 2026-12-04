# 솔이 표정·동작 시트(gpt/s/pose1_4.png, 4열×3줄, 아래에 글자) → gpt/s/out/*.webp
import numpy as np, scipy.ndimage as ni
from PIL import Image
src='gpt/s/pose1_4.png';im=Image.open(src).convert('RGB');a=np.array(im).astype(int);H,W=a.shape[:2]
NM=['sp_idle','sp_happy','sp_cry','sp_angry','sp_wow','sp_think','sp_hurt','sp_sleep','sp_run','sp_bye','sp_back','sp_cheer']
mn=a.min(2);mx=a.max(2);bgl=(mn>=236)&((mx-mn)<20)
import os;os.makedirs('gpt/s/out',exist_ok=True)
for k,nm in enumerate(NM):
    r,c=k//4,k%4;x0,x1=int(c*W/4),int((c+1)*W/4);y0,y1=int(r*H/3),int((r+1)*H/3)
    sub=a[y0:y1,x0:x1];bg=bgl[y0:y1,x0:x1];h,w=bg.shape
    fg=~bg
    # 글자 줄 찾기: 아래 25% 안에서 진한 회색 글자
    txt=np.zeros_like(fg);dark=(sub.max(2)<110);band=int(h*.8)
    txt[band:]=dark[band:]
    l,n=ni.label(fg)
    keep=np.zeros_like(fg)
    sz=ni.sum(fg,l,range(1,n+1));
    for q in range(1,n+1):
        m=l==q;ys,xs=np.nonzero(m)
        if sz[q-1]<60: continue
        px=sub[m];sat=px.max(1)-px.min(1)
        if sz[q-1]<6000 and px.max(1).mean()<140 and sat.mean()<40: continue  # 글자(진한 회색)
        if ys.min()<=1 or xs.min()<=1 or xs.max()>=w-2: 
            if sz[q-1]<5000: continue
        keep|=m
    keep=ni.binary_fill_holes(ni.binary_closing(keep,iterations=2))&(~bg|ni.binary_erosion(keep,iterations=3))
    keep=ni.binary_opening(keep,structure=np.ones((3,3)))
    d=ni.distance_transform_edt(keep);alpha=np.clip(d/2.2,0,1)
    ys,xs=np.nonzero(keep);bx0,bx1,by0,by1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
    out=np.dstack([sub,(alpha*255).astype(int)])[by0:by1,bx0:bx1].astype('uint8')
    o=Image.fromarray(out,'RGBA');o.thumbnail((520,560),Image.LANCZOS);o.save(f'gpt/s/out/{nm}.webp',quality=90,method=6);print(nm,o.size)
