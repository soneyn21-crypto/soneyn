# 3권 적 시트: *-key.png(네 자세 한 줄) → west-u-NAME.webp (칸 너비 같음, 발끝 정렬)
import cv2,numpy as np,glob,os,sys
from PIL import Image
S='/home/claude/nyam-ops/tools/gongchaek-art/west/';O=sys.argv[1]
only=sys.argv[2:]
rep={}
for f in sorted(glob.glob(S+'*-key.png')):
    n=os.path.basename(f)[:-8]
    if n.endswith('-alt') or only and n not in only:continue
    im=np.array(Image.open(f).convert('RGBA'));A=im[...,3]
    m=(A>50).astype(np.uint8);k,lab,st,ce=cv2.connectedComponentsWithStats(m,connectivity=8)
    ids=[i for i in range(1,k) if st[i,4]>=30]
    tot=sum(st[i,4] for i in ids);big=sorted([i for i in ids if st[i,4]>.07*tot],key=lambda i:-st[i,4])
    own=np.full(k,-1);note=''
    W=A.shape[1]
    if len(big)>4:
        # 큰 덩어리가 넷보다 많으면 가까운 것끼리 합친다
        g=[[i] for i in big];box=lambda G:(min(st[i,0] for i in G),max(st[i,0]+st[i,2] for i in G))
        while len(g)>4:
            best=None
            for a in range(len(g)):
                for b in range(a+1,len(g)):
                    A1,A2=box(g[a]);B1,B2=box(g[b]);ov=max(A1,B1)-min(A2,B2)
                    if best is None or ov<best[0]:best=(ov,a,b)
            _,a,b=best;g[a]+=g.pop(b)
        note='merge'
    elif len(big)==4:g=[[i] for i in big]
    else:g=None;note='CUT%d'%len(big)
    cells=[]
    if g:
        g.sort(key=lambda G:np.average([ce[i,0] for i in G],weights=[st[i,4] for i in G]))
        for q,G in enumerate(g):
            for i in G:own[i]=q
        for i in ids:
            if own[i]>=0:continue
            x=ce[i,0];y=ce[i,1];d=[]
            for G in g:
                d.append(min(np.hypot(max(st[j,0]-x,0,x-st[j,0]-st[j,2]),max(st[j,1]-y,0,y-st[j,1]-st[j,3])) for j in G))
            own[i]=int(np.argmin(d))
        for q in range(4):
            sel=np.isin(lab,[i for i in range(k) if own[i]==q]);sel=cv2.dilate(sel.astype(np.uint8),np.ones((3,3)))>0
            other=np.isin(lab,[i for i in range(k) if own[i]>=0 and own[i]!=q]);c=im.copy();c[~sel|other]=0;cells.append(c)
    else:
        # 닿아 있는 그림: 줄여 가며 네 덩어리가 될 때까지 떼고, 그 씨앗에서 다시 번져 나가 나눈다
        for e in range(1,40):
            r=cv2.erode(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*e+1,2*e+1)));k2,l2,s2,c2=cv2.connectedComponentsWithStats(r)
            top=sorted([i for i in range(1,k2) if s2[i,4]>.05*r.sum()],key=lambda i:-s2[i,4])[:4]
            if len(top)==4:break
        else:raise SystemExit(n+' 못 나눔')
        top.sort(key=lambda i:c2[i,0]);own2=np.zeros(m.shape,np.int32)
        for q,i in enumerate(top):own2[l2==i]=q+1
        ker=np.ones((3,3),np.uint8)
        while True:
            grown=cv2.dilate(own2.astype(np.uint8),ker).astype(np.int32);new=(own2==0)&(m>0)&(grown>0)
            if not new.any():break
            own2[new]=grown[new]
        # 떨어진 조각은 가장 가까운 몸으로
        rest=((own2==0)&(m>0)).astype(np.uint8);k3,l3,s3,c3=cv2.connectedComponentsWithStats(rest)
        dist=[cv2.distanceTransform((own2!=q+1).astype(np.uint8),cv2.DIST_L2,3) for q in range(4)]
        for i in range(1,k3):
            w=l3==i;own2[w]=1+int(np.argmin([d[w].min() for d in dist]))
        for q in range(4):
            sel=cv2.dilate((own2==q+1).astype(np.uint8),ker)>0;c=im.copy();c[~sel|((own2>0)&(own2!=q+1))]=0;cells.append(c)
    boxes=[]
    for c in cells:
        ys,xs=np.where(c[...,3]>50);boxes.append((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
    # 몸 중심: 아래 절반의 무게중심
    half=0;cx=[]
    for c,(x0,y0,x1,y1) in zip(cells,boxes):
        low=c[y0+(y1-y0)*45//100:y1,:,3].astype(float).sum(0);x=(low*np.arange(W)).sum()/low.sum();cx.append(x);half=max(half,x-x0,x1-x)
    half=int(half)+4;hh=max(b[3]-b[1] for b in boxes);stand=boxes[0][3]-boxes[0][1]
    out=np.zeros((hh+6,half*8,4),np.uint8)
    for q,(c,(x0,y0,x1,y1)) in enumerate(zip(cells,boxes)):
        ox=int(q*half*2+half-(cx[q]-x0));oy=hh+4-(y1-y0);out[oy:oy+y1-y0,ox:ox+x1-x0]=c[y0:y1,x0:x1]
    H=304;z=min(1,H/out.shape[0]);i=Image.fromarray(out).resize((round(half*2*z)*4,round(out.shape[0]*z)),Image.LANCZOS)
    i.save(f'{O}/west-u-{n}.webp',quality=84,method=6);rep[n]=(note,i.size,round(stand/hh,2))
for n,v in rep.items():
    if v[0]:print(n,v)
print(len(rep),sum(os.path.getsize(x) for x in glob.glob(O+'/west-u-*.webp'))//1024,'KB')
