import cv2,numpy as np,sys
from PIL import Image
import os,glob
from spec2 import P,FLIP
S="/home/claude/work/nyshot/set/"
def load(n):
  a=Image.open(f"/home/claude/work/idle/rig/{n}.png").convert("RGBA")
  if 0:   # 덜 지워진 흰 배경 구멍
    v=np.array(a);w=((v[...,:3].min(2)>=246)&(v[...,3]>200)).astype(np.uint8);c,l,st,_c=cv2.connectedComponentsWithStats(w)
    for q0 in range(1,c):
      if st[q0,4]>=30:
        z=cv2.dilate((l==q0).astype(np.uint8),np.ones((3,3),np.uint8))>0;v[z,3]=0
    a=Image.fromarray(v)
  a=a.crop(a.getchannel("A").point(lambda v:255*(v>24)).getbbox());s=900/max(a.size)
  return np.array(a.resize((round(a.width*s),round(a.height*s)),3))
def label(n):
  a=load(n);h,w=a.shape[:2];ox,ps=P[n];al=a[...,3]
  names=['B' if p=='B' else p[0] for p in ps];z=np.zeros((h,w),np.uint8)
  for i,p in enumerate(ps):
    if p!='B' and names.index('B')>i:
      cv2.fillPoly(z,[np.array(p[5],np.int32)-[ox,10]],i+1)
  for i,p in enumerate(ps):
    if p!='B' and names.index('B')<i:cv2.fillPoly(z,[np.array(p[5],np.int32)-[ox,10]],i+1)
  b=names.index('B')+1;z[z==0]=b
  # 다각형 안쪽만 씨앗으로 두고 경계는 진한 외곽선에 맡긴다
  k=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
  mk=np.zeros((h,w),np.int32)
  for i in range(1,len(ps)+1):
    m=(z==i).astype(np.uint8);r=(4 if n==104 and names[i-1] in('arm','farm') else 11) if m.sum()>9000 else 6
    e=cv2.erode(m,k(r),borderValue=1 if i==b else 0);mk[(e>0)&(al>40)]=i
  mk[al<=40]=99
  bg=(a[...,:3]*(al[...,None]/255.)).astype(np.uint8)
  lum=cv2.GaussianBlur(cv2.cvtColor(bg,cv2.COLOR_RGB2GRAY),(0,0),1.2)
  # 어두운 선이 산등성이가 되도록 뒤집은 밝기로 물을 채운다
  g=np.repeat((255-lum)[...,None],3,2);cv2.watershed(g,mk)
  for _ in range(6):
    q=(mk==-1)|((mk==99)&(al>8))
    if not q.any():break
    d=cv2.dilate(np.where(q|(mk==99),0,mk).astype(np.uint8),k(1));mk=np.where(q&(d>0),d,mk)
  mk=np.where((al>8)&((mk<=0)|(mk==99)),b,mk);mk[al<=8]=0
  # 본체에서 떨어진 얇은 조각은 맞닿은 부위로 돌려준다
  for _ in range(2):
    for i in range(1,len(ps)+1):
      m=(mk==i).astype(np.uint8)
      if not m.any():continue
      rr=9 if i==b else 5
      o=cv2.morphologyEx(m,cv2.MORPH_OPEN,k(rr));c,l,st,_c=cv2.connectedComponentsWithStats(o)
      if c<2:continue
      big=1+int(np.argmax(st[1:,4]));keep=(l==big)
      for q in range(1,c):
        if st[q,4]>2500 and i==b:keep|=l==q
      near=cv2.dilate(keep.astype(np.uint8),k(5))>0
      rest=(m>0)&~near;c,l,st,_c=cv2.connectedComponentsWithStats(rest.astype(np.uint8))
      for q in range(1,c):
        x,y,w0,h0,ar=st[q];x0,y0=max(0,x-4),max(0,y-4);sl=np.s_[y0:y+h0+4,x0:x+w0+4]
        me=(l[sl]==q);ring=(cv2.dilate(me.astype(np.uint8),k(3))>0)&~me;v=mk[sl][ring];v=v[v>0]
        if not len(v):continue
        cnt=np.bincount(v);t=int(cnt.argmax())
        if t!=i and cnt[t]>cnt.sum()*.55:mk[sl][me]=t
  return a,mk.astype(np.uint8),names
if __name__=="__main__":
  rng=np.random.RandomState(4);col=rng.randint(40,255,(30,3))
  ids=[int(x) for x in sys.argv[1:]]
  for j in range(0,len(ids),2):
    W=np.full((900,1810,3),(96,120,80),np.uint8)
    for q,n in enumerate(ids[j:j+2]):
      a,m,names=label(n);h,w=m.shape;o=a[...,:3]*.5+col[m]*.5
      ed=cv2.morphologyEx(m,cv2.MORPH_GRADIENT,np.ones((3,3),np.uint8))>0;o[ed]=(255,255,255)
      W[:h,q*905:q*905+w]=np.where(m[...,None]>0,o,W[:h,q*905:q*905+w])
      for i,nm in enumerate(names):
        ys,xs=np.where(m==i+1)
        if len(xs):cv2.putText(W,nm,(int(xs.mean())+q*905-20,int(ys.mean())),0,.6,(0,0,0),4);cv2.putText(W,nm,(int(xs.mean())+q*905-20,int(ys.mean())),0,.6,(255,255,0),1)
    Image.fromarray(W).save(f"l{ids[j]}.jpg",quality=85)
