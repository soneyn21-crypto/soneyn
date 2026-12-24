# 제미나이 시트(자홍 바탕) 자르기: 덩어리 단위 + 자홍빛 번짐 제거
import cv2,numpy as np
from scipy import ndimage as nd
N={1:'pane pote plate bowl bun0 patty chez lett toma cucu bun1 praw'.split(),
2:'fr0 pk3 sp0 fs0 fr1 pk1 sp1 fs1 fr2 pk2 sp2 fs2'.split(),
3:'ps0 ps1 ps2 pkst ts0 ts1 ts2 pgr bat0 bat1 bat2 _'.split(),
4:'sink gl0 glo gls glc bushw bushp barrel wbd cbox fpot bench'.split()}
for s,names in N.items():
    im=cv2.imread(f'gpt/gm/g{s}.png');h,w=im.shape[:2];f=im.astype(np.float32);b,g,r=f[...,0],f[...,1],f[...,2]
    m=np.minimum(r,b)-g                       # 자홍 정도
    a=np.clip((200-m)/140,0,1)
    a=np.where(m<45,1,a)
    lab,n=nd.label(nd.binary_dilation(a>.35,iterations=3));sz=nd.sum(np.ones_like(lab),lab,range(1,n+1));ob=nd.find_objects(lab)
    big=sorted([i for i in range(n) if sz[i]>h*w*.004],key=lambda i:-sz[i])
    items=[]
    for i in big:
        y=(ob[i][0].start+ob[i][0].stop)/2;x=(ob[i][1].start+ob[i][1].stop)/2;items.append((int(y/h*3),int(x/w*4),i))
    print(s,w,h,len(items),sorted((a_,b_) for a_,b_,_ in items))
    for ro,co,i in items:
        nm=names[ro*4+co]
        if nm=='_':continue
        sl=ob[i];mk=(lab[sl]==i+1);A=a[sl]*mk;F=f[sl].copy()
        sp=np.maximum(np.minimum(F[...,2],F[...,0])-F[...,1],0)
        edge=nd.binary_dilation(A<.98,iterations=4)
        k=np.where(edge,sp,0)*(0.95); F[...,2]-=k;F[...,0]-=k
        A=np.where(A<.12,0,A); er=nd.minimum_filter(A,3); A=cv2.GaussianBlur(np.minimum(A,er*.5+A*.5).astype(np.float32),(0,0),.7)
        o=np.dstack([np.clip(F,0,255),A*255]).astype(np.uint8);W=o.shape[1];T=460
        if max(o.shape[:2])>T: q=T/max(o.shape[:2]);o=cv2.resize(o,None,fx=q,fy=q,interpolation=cv2.INTER_AREA)
        cv2.imwrite(f'gpt/gm/out/{nm}.png',o)
