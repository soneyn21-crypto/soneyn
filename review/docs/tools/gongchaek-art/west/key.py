# python3 key.py 받은그림.png 이름  → 이름-key.png (초록 비움, Gemini 별 덮음) 과 종이색 확인 그림 /tmp/이름-chk.jpg
import sys,numpy as np
from PIL import Image
src,name=sys.argv[1:3]
a=np.array(Image.open(src).convert('RGB')).astype(np.int16)
# Gemini 별: 네모 통째로 지우면 그 자리에 걸친 발끝이 잘린다. 네모 안에서 밝고 초록빛인 점(별)만 지운다.
q=a[656:730,1292:1366];star=(q[...,1]>170)&(q[...,0]>60)&(q.min(2)>60)|((q[...,1]>150)&(q[...,1]-q[...,0]>40));q[star]=(0,255,0)
r,g,b=a[...,0],a[...,1],a[...,2];m=np.maximum(r,b)
key=(g>150)&(g-r>70)&(g-b>70)
al=np.where(key,0,255).astype(np.uint8)
edge=(~key)&(g-m>25);al[edge]=np.clip(255-(g-m)[edge]*3,60,255)
a[...,1]=np.where((g>m)&~key&(g-m>25),m,g)
# 발밑에 그어진 땅 선과 그림자: 맨 아래 띠에서 세로로 얇은(6px 이하) 가로 획만 지운다. 신발은 두꺼워 남는다.
from scipy import ndimage as nd
op=al>0;ys=np.where(op.any(1))[0]
if len(ys):
    y1=ys[-1];y0=max(0,y1-46);band=op[y0:y1+1]
    thick=nd.binary_opening(band,structure=np.ones((9,1),bool));thick=nd.binary_dilation(thick,iterations=3)
    thin=band&~thick;lab,k=nd.label(thin);rows=set()
    for i,sl in enumerate(nd.find_objects(lab),1):   # 길게 누운 획(너비 36 이상, 높이 8 이하)이 있으면 땅 선이 그려진 그림이다
        if sl[1].stop-sl[1].start>=36 and sl[0].stop-sl[0].start<=8: rows.update(range(sl[0].start-6,sl[0].stop+6))
    for r in rows:                                    # 그 높이의 얇은 획(끊긴 선, 그림자 점)만 지운다. 땅 선이 없는 그림은 건드리지 않는다.
        if 0<=r<band.shape[0]: al[y0+r][thin[r]]=0
out=np.dstack([np.clip(a,0,255).astype(np.uint8),al]);Image.fromarray(out,'RGBA').save(name+'-key.png')
bg=Image.new('RGBA',out.shape[1::-1],(239,227,191,255));bg.alpha_composite(Image.fromarray(out,'RGBA'));bg.convert('RGB').save('/tmp/'+name.split('/')[-1]+'-chk.jpg',quality=85)
