# 신수 스킨 부품판. python3 four.py t8sweet -> play/art/four/<id>s-parts45.webp, <id>s.webp 와 자리표(four.json)
# 원래 부품판에서 어느 픽셀이 어느 부위인지 읽어, 스킨 그림을 같은 자리에서 다시 오린다.
import sys,json,re,cv2,numpy as np
from PIL import Image
P="/home/claude/nyamnyam/play/";N=864
src=open(P+"celestial45.js").read();blk=src[src.index("const plates={"):src.index("\n};",src.index("const plates={"))]
PL={i:{k:[int(v) for v in b.split(',')] for k,b in re.findall(r"(\w+):\[([\d,]+)\]",body)} for i,body in re.findall(r"(t8\w+):\{(.*?),?\},",blk)}
ker=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1));u8=lambda v:v.astype(np.uint8)
def pre(im,size):
  a=np.array(im.convert("RGBA")).astype(np.float32);a[...,:3]*=a[...,3:]/255;return cv2.resize(a,(size,size),interpolation=cv2.INTER_AREA)
def un(a):return np.dstack([np.clip(a[...,:3]/np.maximum(a[...,3:]/255,.004),0,255),a[...,3]])
def align(o,s):
  g=lambda a:cv2.GaussianBlur(cv2.Canny(cv2.cvtColor(u8(a[...,:3]),cv2.COLOR_RGB2GRAY),50,150).astype(np.float32),(0,0),6)
  bb=lambda a:(lambda y,x:(x.min(),y.min(),x.max(),y.max()))(*np.where(a[...,3]>40))
  a,b=bb(o),bb(s);kx,ky=(a[2]-a[0])/(b[2]-b[0]),(a[3]-a[1])/(b[3]-b[1]);M=np.float32([[kx,0,a[0]-b[0]*kx],[0,ky,a[1]-b[1]*ky]])
  t=cv2.warpAffine(s,M,(N,N),flags=cv2.INTER_LINEAR);W=np.eye(2,3,dtype=np.float32)
  try:cc,W=cv2.findTransformECC(g(o),g(t),W,cv2.MOTION_AFFINE,(3,250,1e-6),None,9)
  except cv2.error:cc=0
  A=np.vstack([M,[0,0,1]]);B=np.vstack([W,[0,0,1]]);T=np.float32(np.linalg.inv(np.linalg.inv(A)@B)[:2]);r=cv2.warpAffine(s,T,(N,N),flags=cv2.INTER_AREA)
  i=((r[...,3]>100)&(o[...,3]>100)).sum()/((r[...,3]>100)|(o[...,3]>100)).sum();print('상관',round(float(cc),3),'겹침',round(float(i),3));return r
def fill(rgb,known,need,soft=False):
  if not need.any() or not known.any():return
  if soft:   # 분홍소금처럼 밝고 매끈한 몸: 둘레의 몸빛만 부드럽게 잇는다
    f=rgb.astype(np.float32);ok=(known&(f[...,0]>195)&(f[...,2]>105)&(f[...,0]-f[...,1]>50)&(f[...,0]>f[...,2])).astype(np.float32);ink=0;w=0
    for r in(16,50,160):
      b=cv2.GaussianBlur(f*ok[...,None],(0,0),r);c=cv2.GaussianBlur(ok,(0,0),r);g=np.clip(1-w,0,1)*np.clip(c*9,0,1);ink=ink+b/np.maximum(c,1e-4)[...,None]*g[...,None];w=w+g
    d=cv2.distanceTransform(u8(~known),cv2.DIST_L2,5);v=ink/np.maximum(w,1e-3)[...,None]*np.clip(.92-d/300,.7,1)[...,None];rgb[need]=np.clip(v,0,255)[need];return
  _,lab=cv2.distanceTransformWithLabels(u8(~known),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL);d=cv2.distanceTransform(u8(~known),cv2.DIST_L2,5)
  yy,xx=np.where(known);idx=np.zeros(lab.max()+1,np.int64);idx[lab[yy,xx]]=np.arange(len(yy));Y,X=np.mgrid[:N,:N];ny,nx=yy[idx[lab]],xx[idx[lab]]
  my,mx=np.clip(2*ny-Y,0,N-1),np.clip(2*nx-X,0,N-1);ok=known[my,mx];s=np.where(ok[...,None],rgb[my,mx],rgb[ny,nx]);sm=cv2.GaussianBlur(s,(0,0),4)
  out=(s*.45+sm*.55)*np.clip(1-d/110,.62,.97)[...,None];rgb[need]=out[need]
def build(id):
  ch=PL[id];o=pre(Image.open(P+f"art/four/{id}.webp"),N);sk=align(o,pre(Image.open(f"{id}.png"),N));sheet=np.array(Image.open(P+f"art/four/{id}-parts45.webp").convert("RGBA")).astype(np.float32)
  ou=un(o);su=un(sk);names=list(ch);real={};full={};B=lambda v,r:cv2.GaussianBlur(v,(0,0),r)
  for k in names:
    x,y,w,h,dx,dy=ch[k];c=np.zeros((N,N,4),np.float32);h2,w2=min(h,N-dy),min(w,N-dx);c[dy:dy+h2,dx:dx+w2]=sheet[y:y+h2,x:x+w2];full[k]=c
    # 원래 부품이 원화와 같은 그림인 곳(이웃과 겹쳐 둔 자리 포함)은 스킨의 진짜 그림을 쓴다
    d=np.abs(B(c[...,:3],1.2)-B(ou[...,:3],1.2)).mean(2);m=(c[...,3]>60)&(o[...,3]>60)&(d<34)
    m=cv2.morphologyEx(cv2.morphologyEx(u8(m),cv2.MORPH_OPEN,ker(2)),cv2.MORPH_CLOSE,ker(4))>0;m&=c[...,3]>12
    q,l,st,_=cv2.connectedComponentsWithStats(u8(m))
    for z in range(1,q):
      if st[z,4]<260:m[l==z]=False
    real[k]=m
  # 원래 윤곽 밖으로 넘친 스킨 가장자리: 맞닿은 부위들이 함께 가진다
  ds={k:cv2.distanceTransform(u8(~real[k]),cv2.DIST_L2,5) for k in names};mn=np.min(np.stack(list(ds.values())),0);cover=np.max(np.stack([full[k][...,3] for k in names]),0)
  own=np.argmin(np.stack(list(ds.values())),0)+1;own=np.where(sk[...,3]>3,own,0);out_=(sk[...,3]>3)&(cover<200);pcs=[]
  for i,k in enumerate(names,1):
    pa=full[k][...,3];more=out_&(ds[k]<=mn+2.5)&(ds[k]<34);me=(real[k]|more)&(sk[...,3]>3)
    body=(pa>12)&~me&(sk[...,3]>200);rgb=su[...,:3].copy();solid=me&(sk[...,3]>200)
    fill(rgb,cv2.erode(u8(solid),ker(1))>0,body,id=='t8salty')
    # 안쪽으로 부드럽게 끝나는 자리는 원래 부품의 투명도를 따른다
    al=np.where(me,np.where(more,sk[...,3],np.minimum(sk[...,3],np.where(cover-pa>25,pa,255))),0);al=np.where(body,pa,al)
    ys,xs=np.where(al>6);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;pcs.append((k,np.dstack([rgb,al])[y0:y1,x0:x1],x0,y0))
  W=1536;pos={};x=y=2;sh=0
  for k,im,_,_ in sorted(pcs,key=lambda q:-q[1].shape[0]):
    h,w=im.shape[:2]
    if x+w+2>W:x=2;y+=sh+3;sh=0
    pos[k]=(x,y);x+=w+3;sh=max(sh,h)
  A=np.zeros((y+sh+2,W,4),np.uint8);out={}
  for k,im,dx,dy in pcs:
    x,y=pos[k];h,w=im.shape[:2];A[y:y+h,x:x+w]=np.clip(im,0,255);out[k]=[int(v) for v in(x,y,w,h,dx,dy)]
  Image.fromarray(A).save(P+f"art/four/{id}s-parts45.webp",quality=88,method=6)
  s=pre(Image.open(f"{id}.png"),1254);Image.open(f"{id}.png").save(P+f"art/four/{id}s.webp",quality=88,method=6)
  col=np.array([[230,60,60],[60,200,60],[70,110,255],[240,200,40],[200,70,220],[40,210,210],[250,140,40],[140,90,40],[120,220,140],[250,150,190],[130,130,250],[210,210,210]])
  v=np.zeros((N,N,3));m=own>0;v[m]=col[(own[m]-1)%12]*.55+su[m][:,:3]*.45;Image.fromarray(u8(v)).save(f"own-{id}.png")
  try:J=json.load(open("four.json"))
  except Exception:J={}
  J[id]=out;json.dump(J,open("four.json","w"));print(id,A.shape,len(out))
if __name__=="__main__":
  for i in sys.argv[1:]:build(i)
