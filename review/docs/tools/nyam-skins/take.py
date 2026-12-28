# 화면에서 원본 크기로 떠 온 위아래 두 장 -> 배경을 지운 1254 그림. python3 take.py 104-3 위.png 아래.png [green]
import sys,numpy as np,cv2
from PIL import Image
D="/tmp/claude-tool-results/805c7dd0-ca9b-5a02-9b23-af68e86700f4/mcp-claude-in-chrome-blob-"
n,t,b=sys.argv[1:4];g='green' in sys.argv;M='pink' in sys.argv;CUT=[int(v) for q in sys.argv if q.startswith('cut=') for v in q[4:].split(',')]
a=np.vstack([np.asarray(Image.open(D+f+".png").convert("RGB")) for f in(t,b)]);print(a.shape)
f=a.astype(np.float32)
if g or M:
  k=np.median(f[2:12].reshape(-1,3),0);d=(f[...,1]-np.maximum(f[...,0],f[...,2])) if g else np.minimum(f[...,0],f[...,2])-f[...,1];span=(k[1]-max(k[0],k[2])) if g else min(k[0],k[2])-k[1]
  near=np.linalg.norm(f-k,axis=2)<46
  c,l,st,_=cv2.connectedComponentsWithStats(near.astype(np.uint8),connectivity=4)
  bg=np.isin(l,[i for i in range(1,c) if st[i,4]>140])
else:
  k=np.array([254,254,254.]);near=f.min(2)>=247
  c,l,st,_=cv2.connectedComponentsWithStats(near.astype(np.uint8),connectivity=4)
  edge=set(np.unique(np.r_[l[0],l[-1],l[:,0],l[:,-1]]))-{0};bg=np.isin(l,list(edge))
  # 안쪽에 갇힌 흰 바탕: 큰 것만 후보로 적고, 진짜 빈틈만 cut=번호 로 지운다
  for i in range(1,c):
    if i in edge or st[i,4]<60:continue
    p=f[l==i];flat=p.mean()
    if flat>251.5:
      if st[i,4]>250:print('hole',i,st[i].tolist(),'지움' if i in CUT else '')
      if i in CUT:bg|=l==i
ker=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
zone=(cv2.dilate(bg.astype(np.uint8),ker(3))>0)&~bg
al=np.where(bg,0,1.).astype(np.float32)
# 가장자리: 안쪽 색과 배경색 사이의 비율로 투명도를 구한다
inn=~(bg|zone);_,lab=cv2.distanceTransformWithLabels((~inn).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
yy,xx=np.where(inn);idx=np.zeros(lab.max()+1,np.int64);idx[lab[yy,xx]]=np.arange(len(yy));q=idx[lab[zone]];F=f[yy[q],xx[q]]
v=F-k;x=((f[zone]-k)*v).sum(1)/np.maximum((v*v).sum(1),1);al[zone]=np.clip(x,0,1)
o=f.copy();o[zone]=F
if g or M:   # 배경색이 섞인 만큼만 빼서 진한 외곽선을 살린다
  wide=(cv2.dilate(bg.astype(np.uint8),ker(4))>0)&~bg
  al=np.where(bg,0,1.).astype(np.float32);gd=np.clip(d/span,0,1);al[wide]=np.clip(1-gd[wide]*1.04,0,1)
  u=np.maximum(al,.12)[...,None];o=np.where(wide[...,None],np.clip((f-(1-u)*k)/u,0,255),f)
  if g:m=np.maximum(o[...,0],o[...,2]);o[...,1]=np.where(wide,np.minimum(o[...,1],m),o[...,1])
  else:ex=np.maximum(np.minimum(o[...,0],o[...,2])-o[...,1],0)*wide*(gd>.04);o[...,0]-=ex;o[...,2]-=ex
  al[al<.05]=0
out=np.dstack([np.clip(o,0,255),al*255]).astype(np.uint8);Image.fromarray(out).save(n+".png")
for i,bgc in enumerate(((30,34,70),(150,190,120))):
  m=Image.new("RGBA",(1254,1254),(*bgc,255));m.alpha_composite(Image.fromarray(out));m.convert("RGB").resize((760,760)).save(f"chk{i}.png")
