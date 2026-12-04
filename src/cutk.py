import sys;sys.path.insert(0,'/home/claude')
import cutj
from cutj import key
from PIL import Image
K='/home/claude/gpt/k/';O=K+'out/';res=[]
def sv(im,name,mx,crop=True):
    if crop: im=im.crop(im.getbbox())
    s=mx/max(im.size)
    if s<1: im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    im.save(O+name+'.webp',quality=82,method=6);res.append((name,im))
import numpy as np
from scipy import ndimage as ni
from PIL import ImageFilter
def key2(im,T=251):
    a=np.asarray(im.convert('RGB')).astype(int);mn=a.min(2)
    cand=ni.binary_opening(mn>=T,structure=np.ones((5,5)))
    lab,n=ni.label(cand);edge=set(lab[0])|set(lab[-1])|set(lab[:,0])|set(lab[:,-1]);edge.discard(0)
    bg=np.isin(lab,list(edge));bg=ni.binary_dilation(bg,iterations=2)&(mn>=T-6)
    fg=ni.binary_fill_holes(~bg)
    # 작은 떨어진 조각(그림자 부스러기) 제거
    lab2,n2=ni.label(fg);sz=ni.sum(fg,lab2,range(1,n2+1));keep=np.isin(lab2,[i+1 for i,s in enumerate(sz) if s>60])
    ys=np.where(keep.any(1))[0]
    if len(ys):
        y0,y1=ys[0],ys[-1];yy=np.mgrid[:a.shape[0],:a.shape[1]][0];sat=a.max(2)-mn
        soft=keep&(mn>=222)&(sat<18)&(yy>y1-(y1-y0)*.14)
        l3,_=ni.label(soft|~keep);ids=set(np.unique(l3[~keep]));ids.discard(0);kill=np.isin(l3,list(ids))&soft
        keep=keep&~kill;keep=ni.binary_opening(keep,structure=np.ones((3,3)))
        lab2,n2=ni.label(keep);sz=ni.sum(keep,lab2,range(1,n2+1));keep=np.isin(lab2,[i+1 for i,s_ in enumerate(sz) if s_>60])
    al=np.asarray(Image.fromarray((keep*255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8)))
    return Image.fromarray(np.dstack([a,al]).astype('uint8'),'RGBA')
def grid(f,n,m,T=246):
    im=Image.open(K+f).convert('RGB');W,H=im.size
    if T>=250: return lambda c,r,pad=0:key2(im.crop((round(c*W/n)+pad,round(r*H/m)+pad,round((c+1)*W/n)-pad,round((r+1)*H/m)-pad)))
    k=key(im,T);return lambda c,r,pad=0:k.crop((round(c*W/n)+pad,round(r*H/m)+pad,round((c+1)*W/n)-pad,round((r+1)*H/m)-pad))
g=grid('playground_NEW_A12-000.png',2,2)
for i,nm in enumerate(['star','heart','moon','bear']): sv(g(i%2,i//2),'jd_'+nm,170)
g=grid('playground_I1-K3-004.png',3,3,250)
for i,nm in enumerate(['pol','amb','fire']): sv(g(i,0),'ve_'+nm,300)
for i,nm in enumerate(['pol','amb','fire']):
    t=g(i,1);t=t.crop(t.getbbox()).rotate(-90,expand=True);sv(t,'vt_'+nm,260)
g=grid('playground_I1-K3-005.png',4,4,250)
for r,nm in [(0,'vp'),(1,'vf'),(2,'va')]:
    for c in range(4): sv(g(c,r,4),nm+str(c),260,crop=False)
g=grid('playground_I1-K3-006.png',3,3,250)
for r,who in [(0,'sol'),(1,'byeol')]:
    for c,job in enumerate(['pol','med','fire']): sv(g(c,r),f'u_{who}_{job}',330)
sv(g(0,2),'hs_fire',360);sv(g(1,2),'hs_ok',360);sv(g(2,2),'kit',200)
g=grid('playground_I1-K3-002.png',4,4,250)
for c in range(4): sv(g(c,0,6),'wc'+str(c),200,crop=False);sv(g(c,1,6),'ws'+str(c),200,crop=False)
g=grid('playground_I1-K3-001.png',4,4,250)
for c in range(4):
    t=g(c,3,9);sv(t.crop((0,26,t.width,t.height)),'rb'+str(c),300,crop=False)
sv(g(3,0,9),'crown',160)
W=6;sh=Image.new('RGB',(W*260,((len(res)+W-1)//W)*260),(110,160,215))
for k,(n,im) in enumerate(res):
    t=im.copy();t.thumbnail((250,250));sh.paste(t,((k%W)*260+5,(k//W)*260+5),t)
sh.save('/tmp/ksh.png');print(len(res))
