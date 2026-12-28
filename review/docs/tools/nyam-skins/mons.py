# evolution and attack sheets -> play/art/v53 files, finale strips. python3 mon.py 101 102 ...
import cv2,numpy as np,sys,os,json
from PIL import Image
P="/home/claude/nyamnyam/play/art/"
def key(f):
    a=cv2.imread(f);a[-5:]=a[-12:-7];H0,W0=a.shape[:2];cx,cy=int(W0*.9113),int(H0*.8425)
    yy,xx=np.mgrid[:H0,:W0];mk=((np.sqrt(abs(xx-cx)/30.)+np.sqrt(abs(yy-cy)/30.))<1.03).astype(np.uint8);a=cv2.inpaint(a,cv2.dilate(mk,np.ones((3,3),np.uint8)),3,cv2.INPAINT_TELEA)
    a=cv2.cvtColor(a,cv2.COLOR_BGR2RGB).astype(np.float32)
    if f[:3]!="fin" or 1:
        t=a[12:46,8:78];bg=np.median(a[2:10].reshape(-1,3),0)
        # the page's own word sits on bare screen: only wipe greyish-white strokes
        w=(t.min(2)>120);w=cv2.dilate(w.astype(np.uint8),np.ones((3,3)))>0
        if w.mean()<.5 and np.abs(t[~w]-bg).mean()<60:t[w]=bg
    k=np.median(a[2:10].reshape(-1,3),0);pink=k[0]>128
    d=np.minimum(a[...,0],a[...,2])-a[...,1] if pink else a[...,1]-np.maximum(a[...,0],a[...,2])
    span=min(k[0],k[2])-k[1] if pink else k[1]-max(k[0],k[2]);al=np.clip(1.05-d/(span*.88),0,1);al[al<.06]=0
    u=np.maximum(al,.08)[...,None];o=np.clip((a-(1-u)*k)/u,0,255)
    if pink:ex=np.maximum(np.minimum(o[...,0],o[...,2])-o[...,1],0);o[...,0]-=ex;o[...,2]-=ex
    else:
        m=np.maximum(o[...,0]*np.where(o[...,2]<o[...,0]-60,.86,1),o[...,2]);o[...,1]=np.where(al<.985,np.minimum(o[...,1],m),o[...,1])
    if pink:   # 자줏빛이 도는 흙과 연기만 흙색으로. 파랑과 청록은 건드리지 않는다
        warm=(o[...,1]>o[...,0]*.5)&(o[...,0]>o[...,2])&(o[...,2]>o[...,1]*.86);o[...,1]=np.where(warm,np.maximum(o[...,1],o[...,0]*.8),o[...,1]);o[...,2]=np.where(warm,np.minimum(o[...,2],o[...,1]*.84),o[...,2])
    return np.dstack([grade(o) if f[:3]!="fin" else o,al*255]).astype(np.float32)
def grade(o):   # the depth of colour of the approved cards
    g=***([.299,.587,.114],np.float32);o=g[...,None]+(o-g[...,None])*1.2;return np.clip(128+(o-128)*1.1-5,0,255)
def blobs(im,k=7):
    m=(im[...,3]>40).astype(np.uint8);return cv2.connectedComponentsWithStats(cv2.dilate(m,np.ones((k,k),np.uint8)))
def small(t,s):
    t=t.copy();t[...,:3]*=t[...,3:]/255;t=cv2.resize(t,None,fx=s,fy=s,interpolation=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC);t=np.clip(t,0,255);t[...,:3]/=np.maximum(t[...,3:]/255,.004);return np.clip(t,0,255)
def put(o,t,x,y):
    x,y=round(x),round(y);H,W=o.shape[:2];h,w=t.shape[:2];a0,b0=max(0,-y),max(0,-x);a1,b1=min(h,H-y),min(w,W-x)
    o[y+a0:y+a1,x+b0:x+b1]=t[a0:a1,b0:b1]
def save(o,f,q=90):Image.fromarray(o.astype(np.uint8)).save(P+f,quality=q,method=4)
def bodies(f,cols,rows):
    im=key(f);h,w=im.shape[:2];q,lab,st,ce=blobs(im,3 if rows==1 else 7);out=[]
    cells=[(r,c) for r in range(rows) for c in range(cols)];big=sorted(sorted(range(1,q),key=lambda j:-st[j][4])[:len(cells)],key=lambda j:ce[j][0]) if rows==1 else None
    gap=lambda j,b:max(st[b][0]-st[j][0]-st[j][2],st[j][0]-st[b][0]-st[b][2],0)+max(st[b][1]-st[j][1]-st[j][3],st[j][1]-st[b][1]-st[b][3],0)
    own={j:big.index(j) if j in big else min(range(len(cells)),key=lambda i:gap(j,big[i])) for j in range(1,q)} if big else {j:min(range(len(cells)),key=lambda i:abs(ce[j][0]-(cells[i][1]+.5)*w/cols)/w*cols+abs(ce[j][1]-(cells[i][0]+.5)*h/rows)/h*rows) for j in range(1,q)}
    for i in range(len(cells)):
        t=im.copy();L=np.zeros(q,bool);L[[j for j in own if own[j]==i and st[j][4]>90]]=True;ok=L[lab];t[~ok]=0
        big=max((j for j in own if own[j]==i),key=lambda j:st[j][4]);ys,xs=np.where(t[...,3]>30)
        out.append((t,(xs.min(),ys.min(),xs.max()+1,ys.max()+1),tuple(st[big][:4])))
    return out
def star(t,b):   # the maker's mark, lower right
    return t
meta={}
KEEP={'106'}
def finale(n):  # FINONLY
    im=key(f"fin{n}.png");h,w=im.shape[:2];m=np.zeros((h,w),np.float32);cv2.circle(m,(int(w*.912),int(h*.84)),int(w*.026),1,-1);im[...,3]*=(1 if n in KEEP else 1-cv2.GaussianBlur(m,(0,0),3))
    if n in('102','107'):im[...,2]=np.minimum(im[...,2],im[...,1]*.8);im[...,1]=np.maximum(im[...,1],im[...,0]*.62)
    S=384;o=np.zeros((S,S*6,4));cw,ch=w/3,h/2
    e=int(w*.02);yy=np.arange(h)%ch;xx=np.arange(w)%cw;r=lambda v,m:np.clip(np.minimum(v,m-1-v)/e,0,1);im[...,3]*=r(yy,ch)[:,None]*r(xx,cw)[None,:]
    for i in range(6):
        c=im[round(i//3*ch):round((i//3+1)*ch),round(i%3*cw):round((i%3+1)*cw)];c=small(c,S/cw);cell=np.zeros((S,S,4));put(cell,c,0,(S-c.shape[0])/2);o[:,i*S:i*S+S]=cell
    save(o,f"fx/finale/{n}s.webp",86)
if sys.argv[1]=='fin':
    for n in sys.argv[2:]:finale(n)
    sys.exit()
for n in sys.argv[1:]:
    ev=bodies(f"evo{n}.png",3,1);static=[]
    for s,(t,(x0,y0,x1,y1),_) in enumerate(ev,1):
        c=t[y0:y1,x0:x1];side=max(c.shape[:2]);S=512
        for size in(160,S):
            k=size*.96/side;r=small(c,k);o=np.zeros((size,size,4));put(o,r,(size-r.shape[1])/2,size*.985-r.shape[0]);save(o,f"v53/{n}-{s}-{size}.webp",92)
        static.append(S)
    def strip(f,pick,name):
        F=192;all_=bodies(f,4,2);at=[all_[i] for i in pick];h0=at[0][1];scale=F*.86/max(h0[3]-h0[1],h0[2]-h0[0]);o=np.zeros((F,F*len(at),4));base=None
        for i,(t,(x0,y0,x1,y1),big) in enumerate(at):
            r=small(t[y0:y1,x0:x1],min(scale,F/(y1-y0)));k=r.shape[1]/(x1-x0);m=t[max(y0,y1-60):y1,:,3]>60;lx=np.where(m.any(0))[0].min()
            if base is None:base=(F-r.shape[1])/2+(lx-x0)*k
            if r.shape[1]>F:r=small(r,F/r.shape[1]);k=r.shape[1]/(x1-x0)
            X=max(0,min(base-(lx-x0)*k,F-r.shape[1]));cell=np.zeros((F,F,4));put(cell,r,X,F*.965-r.shape[0]);o[:,i*F:i*F+F]=cell
        save(o,f"v53/{n}-{name}.webp",90)
    if os.path.exists(f"atk{n}.png"):strip(f"atk{n}.png",{'103':[0,2,2,3,4,4,7,0]}.get(n,range(8)),"m3")
    if os.path.exists(f"atb{n}.png"):strip(f"atb{n}.png",[0,1,3,5,6,7],"m2")
    # lower forms strike with their own figure, squashed and thrown forward
    for s,cnt,F2 in((1,4,128),(2,6,192)):
        if s==2 and os.path.exists(f"atb{n}.png"):continue
        t,(x0,y0,x1,y1),_=ev[s-1];c=t[y0:y1,x0:x1];k=F2*.7/max(c.shape[:2]);r=small(c,k);h,w=r.shape[:2];o=np.zeros((F2,F2*cnt,4))
        P4=[(-.02,1,0),(-.05,.93,-11),(.07,1.04,12),(.03,.98,3)];P6=[(0,1,0),(-.03,.95,-7),(-.055,.92,-12),(.075,1.05,13),(.05,1.02,7),(0,1,0)]
        for i,(dx,sy,an) in enumerate(P4 if cnt==4 else P6):
            cell=np.zeros((F2,F2,4),np.float32);fx,fy=F2/2,F2*.95;A=cv2.getRotationMatrix2D((0,0),-an,1);M=np.zeros((2,3),np.float32)
            B=A[:,:2]@np.diag([2-sy,sy]);M[:,:2]=B;M[:,2]=np.array([fx+dx*F2,fy])***([w/2,h])
            rr=r.copy();rr[...,:3]*=rr[...,3:]/255;q=np.clip(cv2.warpAffine(rr.astype(np.float32),M,(F2,F2),flags=cv2.INTER_CUBIC),0,255);q[...,:3]/=np.maximum(q[...,3:]/255,.004);o[:,i*F2:i*F2+F2]=np.clip(q,0,255)
        save(o,f"v53/{n}-m{s}.webp",90)
    meta[n]={"motion":{"1":[4,2,128],"2":[6,3,192],"3":[8,4,192]},"static":static}
    if os.path.exists(f"fin{n}.png"):
        im=key(f"fin{n}.png");h,w=im.shape[:2];m=np.zeros((h,w),np.float32);cv2.circle(m,(int(w*.912),int(h*.84)),int(w*.026),1,-1);im[...,3]*=1-cv2.GaussianBlur(m,(0,0),3)
        S=384;o=np.zeros((S,S*6,4));cw,ch=w/3,h/2
        e=int(w*.02);yy=np.arange(h)%ch;xx=np.arange(w)%cw;r=lambda v,m:np.clip(np.minimum(v,m-1-v)/e,0,1);im[...,3]*=r(yy,ch)[:,None]*r(xx,cw)[None,:]
        for i in range(6):
            c=im[round(i//3*ch):round((i//3+1)*ch),round(i%3*cw):round((i%3+1)*cw)];c=small(c,S/cw);cell=np.zeros((S,S,4));put(cell,c,0,(S-c.shape[0])/2);o[:,i*S:i*S+S]=cell
        save(o,f"fx/finale/{n}s.webp",86)
print(json.dumps(meta))
ns=sys.argv[1:];V=Image.new("RGB",(1560,len(ns)*560),(120,150,75))
for j,n in enumerate(ns):
    for f,x,y,ww in[(f"v53/{n}-1-512.webp",0,0,260),(f"v53/{n}-2-512.webp",260,0,260),(f"v53/{n}-3-512.webp",520,0,260),(f"v53/{n}-m1.webp",790,0,500),(f"v53/{n}-m2.webp",790,130,750),(f"v53/{n}-m3.webp",0,265,1240),(f"fx/finale/{n}s.webp",0,422,820)]:
        if os.path.exists(P+f):
            i=Image.open(P+f).convert("RGBA");i=i.resize((ww,round(i.height*ww/i.width)));V.paste(i,(x,y+j*560),i)
V.save("mon.png")
