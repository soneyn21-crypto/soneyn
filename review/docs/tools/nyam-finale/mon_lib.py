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
    if pink:ex=np.maximum(np.minimum(o[...,0],o[...,2])-o[...,1],0)*(al<.985);o[...,0]-=ex;o[...,2]-=ex
    else:
        m=np.maximum(o[...,0]*np.where(o[...,2]<o[...,0]-60,.86,1),o[...,2]);o[...,1]=np.where(al<.985,np.minimum(o[...,1],m),o[...,1])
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
