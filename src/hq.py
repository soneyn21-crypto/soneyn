# 4배 확대본(sr/*.png)에서 바다 그림을 다시 잘라 gpt/k/out/에 고화질로 저장
import numpy as np,glob,os,sys
from PIL import Image,ImageFilter
from scipy import ndimage as ni
sys.path.insert(0,'/home/claude');import importlib
K='/home/claude/gpt/k/';O=K+'out/'
def mask(a):
    mn=a.min(2);T=251
    cand=ni.binary_opening(mn>=T,structure=np.ones((5,5)))
    lab,n=ni.label(cand);edge=set(lab[0])|set(lab[-1])|set(lab[:,0])|set(lab[:,-1]);edge.discard(0)
    bg=np.isin(lab,list(edge));bg=ni.binary_dilation(bg,iterations=2)&(mn>=T-6)
    fg=~bg
    # 안쪽에 갇힌 순백 종이(잎 사이 등)도 배경으로
    pure=ni.binary_opening(mn>=253,structure=np.ones((3,3)));l,n=ni.label(pure&fg)
    if n:
        sz=ni.sum(pure&fg,l,range(1,n+1));big=np.isin(l,[i+1 for i,s in enumerate(sz) if s>=30])
        fg&=~(ni.binary_dilation(big,iterations=1)&(mn>=246))
    l,n=ni.label(fg);sz=ni.sum(fg,l,range(1,n+1))
    keep=np.zeros_like(fg)
    for i,s in enumerate(sz):
        if s<=60: continue
        m=l==i+1
        if m[0].any() or m[-1].any() or m[:,0].any() or m[:,-1].any(): continue  # 옆 칸 조각
        keep|=m
    # 아래쪽 옅은 그림자 제거
    ys=np.where(keep.any(1))[0]
    if len(ys):
        y0,y1=ys[0],ys[-1];yy=np.mgrid[:a.shape[0],:a.shape[1]][0];sat=a.max(2)-mn
        soft=keep&(mn>=222)&(sat<18)&(yy>y1-(y1-y0)*.14)
        l3,_=ni.label(soft|~keep);ids=set(np.unique(l3[~keep]));ids.discard(0);keep&=~(np.isin(l3,list(ids))&soft)
        keep=ni.binary_opening(keep,structure=np.ones((3,3)))
        l,n=ni.label(keep);sz=ni.sum(keep,l,range(1,n+1));keep=np.isin(l,[i+1 for i,s in enumerate(sz) if s>60])
    return keep
def cut(sheet,n,m,c,r):
    lo=Image.open(K+sheet+'.png').convert('RGB');hi=Image.open('/home/claude/sr/'+sheet+'4.png').convert('RGB')
    W,H=lo.size;box=(round(c*W/n),round(r*H/m),round((c+1)*W/n),round((r+1)*H/m))
    a=np.asarray(lo.crop(box)).astype(int);k=mask(a)
    if not k.any(): return None
    h=np.asarray(hi.crop(tuple(v*4 for v in box))).astype(np.uint8)
    al=Image.fromarray((k*255).astype('uint8')).resize((h.shape[1],h.shape[0]),Image.BICUBIC).filter(ImageFilter.GaussianBlur(2))
    al=np.asarray(al).astype(float)/255
    hard=al>.5
    inner=ni.binary_erosion(hard,iterations=5)          # 흰 테두리 걷어 냄
    # 가장자리 색은 안쪽 가장 가까운 색으로(흰 물 빠짐 방지)
    idx=ni.distance_transform_edt(~inner,return_distances=False,return_indices=True)
    rgb=h[idx[0],idx[1]];rgb[inner]=h[inner]
    d=ni.distance_transform_edt(~ni.binary_erosion(hard,iterations=3))
    alpha=np.clip(1-d/2.2,0,1)
    im=Image.fromarray(np.dstack([rgb,(alpha*255).astype('uint8')]),'RGBA')
    return im.crop(im.getbbox())
def sim(a,b):
    f=lambda x:np.asarray(Image.alpha_composite(Image.new('RGBA',(48,48),'white'),x.convert('RGBA').resize((48,48)))).astype(float)
    return ((f(a)-f(b))**2).mean()
old={os.path.basename(f)[:-5]:Image.open(f) for f in glob.glob(O+'s[dk]_*.webp')+glob.glob(O+'fs_*.webp')}
os.makedirs('/home/claude/gpt/k/hq',exist_ok=True)
MX={'sd':560,'fs':400,'sk':520};tot=0
for sheet,n,m,pre in [('sea',3,3,'sd'),('fish',4,3,'fs'),('shark',3,3,'sk')]:
    for r in range(m):
        for c in range(n):
            im=cut(sheet,n,m,c,r)
            if im is None: continue
            cand={k:v for k,v in old.items() if k[:2]==pre}
            if sheet=='fish': cand.update({k:v for k,v in old.items() if k=='sk_baby'})
            best=min(cand,key=lambda k:sim(im,cand[k]));sc=sim(im,cand[best])
            mx=MX[pre]*(1.3 if best in('sd_sand','sd_reef','sd_rock2','sd_cave') else 1)
            s=mx/max(im.size)
            if s<1: im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
            p=f'/home/claude/gpt/k/hq/{best}.webp';im.save(p,quality=80,method=6);tot+=os.path.getsize(p)
            print(sheet,c,r,'->',best,round(sc),im.size,os.path.getsize(p))
print('total',tot)
