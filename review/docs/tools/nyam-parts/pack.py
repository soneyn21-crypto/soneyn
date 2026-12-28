import cv2,json,sys,numpy as np
from PIL import Image
from cut import label
from spec2 import P,FLIP
import glob
PLAY="/home/claude/nyamnyam/play/";Z=.82
k=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
NAME=lambda n:f"rig{n}"
def fill(rgb,known,need):
  # 가려져 있던 안쪽: 주변 질감을 이어 그리고 안으로 갈수록 그늘지게
  ys,xs=np.where(need);y0,y1,x0,x1=max(0,ys.min()-80),ys.max()+80,max(0,xs.min()-80),xs.max()+80
  s=np.s_[y0:y1,x0:x1];sub=rgb[s].copy();kn=known[s];nd=need[s]
  _,lab=cv2.distanceTransformWithLabels((~kn).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
  d=cv2.distanceTransform((~kn).astype(np.uint8),cv2.DIST_L2,5)
  yy,xx=np.where(kn);idx=np.zeros(lab.max()+1,np.int64);idx[lab[yy,xx]]=np.arange(len(yy))
  h,w=kn.shape;Y,X=np.mgrid[:h,:w];ny,nx=yy[idx[lab]],xx[idx[lab]]
  my,mx=np.clip(2*ny-Y,0,h-1),np.clip(2*nx-X,0,w-1)   # 경계를 거울로 이어 무늬를 살린다
  ok=kn[my,mx];src=np.where(ok[...,None],sub[my,mx],sub[ny,nx])
  soft=cv2.GaussianBlur(src,(0,0),5);shade=np.clip(1-d/60,.64,.95)[...,None]
  out=(src*.35+soft*.65)*shade;sub[nd]=out[nd].astype(np.uint8);rgb[s]=sub
def build(n):
  a,m,names=label(n);h,w=m.shape;al=a[...,3];ox,ps=P[n];b=names.index('B')+1
  p=np.array(Image.open([g for g in glob.glob(f"{PLAY}art/v53/{n:03d}-3-*.webp") if "-160" not in g][0]).convert("RGBA").getchannel("A"))
  ys,xs=np.where(p>24)
  k0=(xs.max()-xs.min()+1)/w*1000/p.shape[1];X0=xs.min()*1000/p.shape[1];Y0=ys.min()*1000/p.shape[1]
  pieces=[];rows=[];ZN=Z if n>100 else min(Z,.70 if n in(94,96,98) else .64)
  for i,q in enumerate(ps,1):
    c,l,st,_c=cv2.connectedComponentsWithStats((m==i).astype(np.uint8))
    for q0 in range(1,c):
      if st[q0,4]<(500 if i!=b else 160):m[l==q0]=0 if i==b else b
  for i,q in enumerate(ps,1):
    al=a[...,3];own=(m==i);front=(m>i)&(al>200);u8=lambda v:v.astype(np.uint8)
    def under(t):
      # 어느 부위 밑인지에 따라 이어 그릴 깊이가 다르다. 관절 쪽은 깊게, 크게 벌어지는 바깥쪽은 얕게.
      z=ps[t-1]
      if i==b:return {'pad':70,'hang':70,'fore':60,'leg':34,'arm':46,'armB':34,'armC':34}.get(z[1],15) if z!='B' else 0
      if z=='B':return 34
      return 34 if z[1] in('pad','hang') else 7
    g=np.zeros_like(own)
    for t in range(i+1,len(ps)+1):
      z=(m==t)&front
      if z.any():g|=z&(cv2.dilate(u8(own),k(under(t)))>0)
    full=own|g;tidy=cv2.morphologyEx(u8(full),cv2.MORPH_OPEN,k(8))>0;g&=tidy|(cv2.dilate(u8(own),k(4))>0)
    g=cv2.GaussianBlur(u8(own|g)*255,(0,0),4)>127;g&=~own&front
    c,l,st,_c=cv2.connectedComponentsWithStats(u8(own|g))
    for q0 in range(1,c):
      if not (own&(l==q0)).any():g&=l!=q0
    rgb=a[...,:3].copy();core=own&(al>200)
    if g.any():
      kn=cv2.erode(u8(core),k(1))>0;fill(rgb,kn if kn.any() else core,g)
      # 새로 드러나는 가장자리에도 원화와 같은 진한 외곽선
      ins=cv2.distanceTransform(u8(own|g|((m>0)&(m<i)&False)),cv2.DIST_L2,5);ln=np.clip((5.5-ins)/2,0,1)*g
      rgb=(rgb*(1-ln[...,None])+np.array([52,24,14])*ln[...,None]).astype(np.uint8)
    if q!='B' and q[1]=='saw':
      cx,cy=q[3][0]-ox,q[3][1]-10;pre=np.dstack([a[...,:3],np.where(own,al,0)]);Y,X=np.mgrid[:h,:w];ring=np.hypot(X-cx,Y-cy)<150;need=ring&~own;g[:]=False;rgb=a[...,:3].copy()
      own=own.copy();al=al.copy()
      for t in (180,150,210,120,240,90,270,60,300):
        r1=cv2.warpAffine(pre,cv2.getRotationMatrix2D((cx,cy),t,1),(w,h),flags=cv2.INTER_LINEAR);z=need&(r1[...,3]>200);rgb[z]=r1[...,:3][z];own|=z;al[z]=255;need&=~z
    aa=np.where(own,al,0).astype(np.float32);aa[g]=255
    inner=u8(own|g);e=cv2.GaussianBlur(inner.astype(np.float32),(0,0),.8);aa=np.where(al<200,aa,aa*np.clip(e*1.7-.5,0,1))
    im=np.dstack([rgb,aa.clip(0,255).astype(np.uint8)])
    ys,xs=np.where(aa>6);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
    c=Image.fromarray(im[y0:y1,x0:x1]);c=c.resize((max(1,round(c.width*ZN)),max(1,round(c.height*ZN))),3);pieces.append(c)
    f=lambda x,y:[round(X0+x*k0,1),round(Y0+y*k0,1)]
    nm,role,par,pv,ed=('B','body','',(ox+w*.5,10+h),None) if q=='B' else q[:5]
    rows.append([nm,role,names.index(par) if par else -1,*f(pv[0]-ox,pv[1]-10),*(f(ed[0]-ox,ed[1]-10) if ed else [0,0]),*f(x0,y0),round((x1-x0)*k0,1),round((y1-y0)*k0,1)])
  if n in FLIP:   # 왼쪽을 보던 그림을 다른 요리몬처럼 오른쪽으로
    pieces=[c.transpose(0) for c in pieces]
    for r0 in rows:
      r0[3]=round(1000-r0[3],1);r0[7]=round(1000-r0[7]-r0[9],1)
      if r0[5]:r0[5]=round(1000-r0[5],1)
  # 선반 쌓기
  order=sorted(range(len(pieces)),key=lambda i:-pieces[i].height);W=max(1060,max(c.width for c in pieces)+4);x=y=2;sh=0;pos={}
  for i in order:
    c=pieces[i]
    if x+c.width+2>W:x=2;y+=sh+4;sh=0
    pos[i]=(x,y);x+=c.width+4;sh=max(sh,c.height)
  A=Image.new("RGBA",(W,y+sh+2))
  for i,c in enumerate(pieces):A.paste(c,pos[i])
  # 투명한 곳 색을 비워 번짐을 막는다
  A.save(f"{PLAY}art/v53/{NAME(n)}.webp",quality=88,method=6)
  for i,c in enumerate(pieces):rows[i]+=[*pos[i],c.width,c.height]
  return rows,A.size
if __name__=="__main__":
  import os
  J="/home/claude/work/idle/rig/rig.json";D=json.load(open(J)) if os.path.exists(J) else {}
  for n in (int(x) for x in sys.argv[1:]):
    D[str(n)],s=build(n);print(n,s,os.path.getsize(f"{PLAY}art/v53/{NAME(n)}.webp")//1024,"KB",len(D[str(n)]))
  json.dump(D,open(J,"w"))
