# python3 make.py <cut> <act> [<cut> <act> ...] : one drawing of six moments (3 x 2, on a flat green, magenta or blue sheet)
# -> game/act-<cut>-<act>.webp (same six cells, cut out of the sheet) and a line in game/src/acts.json.
# src/<cut>-<act>.png is the picture as Gemini drew it. Nothing is bent or redrawn here: only the sheet colour and the maker's mark go.
import sys,json,os,cv2,numpy as np
from PIL import Image
GAME="/home/claude/work/game";KEY=json.load(open("keys.json"))
def cut_out(im,k):
    f=im.astype("f4");r,g,b=f[...,0],f[...,1],f[...,2]
    m=dict(m=np.minimum(r,b)-g,b=b-np.maximum(r,g),g=g-np.maximum(r,b))[k]
    top=np.median(np.r_[m[3:14].ravel(),m[-14:-3].ravel()]);m=np.clip(m/top,0,1)
    base=np.median(f[3:14].reshape(-1,3),0)
    a=np.clip((1-m-.08)/.62,0,1)                      # washes stay thin, lines stay whole
    c=np.clip((f-base*(1-a[...,None]))/np.maximum(a[...,None],.06),0,255)
    r,g,b=c[...,0],c[...,1],c[...,2]
    if k=="g":c[...,1]=np.minimum(g,np.maximum(r,b)+2)
    if k=="b":c[...,2]=np.minimum(b,np.maximum(r,g))
    if k=="m":x=np.maximum(0,np.minimum(r,b)-g);c[...,0]=r-x;c[...,2]=b-x
    # Specks of the sheet left alone in the open are swept away.
    solid=(a>.2).astype("u1");n,l,st,_=cv2.connectedComponentsWithStats(solid,connectivity=8);small=np.isin(l,[j for j in range(1,n) if st[j,4]<6]);a[small]=0
    return np.dstack([c,a*255]).clip(0,255).astype("u1")
def circle(al):
    ys,xs=np.nonzero(al>90);x=xs.astype("f8");y=ys.astype("f8");A=np.c_[2*x,2*y,np.ones(len(x))];s=np.linalg.lstsq(A,x*x+y*y,rcond=None)[0]
    return float(s[0]),float(s[1]),float(np.sqrt(s[2]+s[0]**2+s[1]**2))
book=json.load(open(GAME+"/src/acts.json")) if os.path.exists(GAME+"/src/acts.json") else {}
for cut,act in zip(sys.argv[1::2],sys.argv[2::2]):
    im=np.array(Image.open(f"src/{cut}-{act}.png").convert("RGB"));H,W=im.shape[:2];W-=W%3;H-=H%2;im=im[:H,:W];out=cut_out(im,KEY[cut])
    if cut=="phoenix":out[...,2]=np.minimum(out[...,2],(out[...,1]*.85).astype("u1"))   # fire is never bluer than it is yellow
    if cut=="wave":out[...,0]=np.minimum(out[...,0],out[...,1])   # sea water is never redder than it is green: what is, is the sheet showing through
    # The maker's four-pointed mark in the last cell.
    out[H-150:H-90,W-150:W-90,3]=0
    w,h=W//3,H//2;meta={"w":w,"h":h}
    cells=[out[j*h:(j+1)*h,i*w:(i+1)*w] for j in (0,1) for i in (0,1,2)]
    # Nothing may touch the edge of its cell: a drawing cut by the edge shows as a straight line in the game.
    # A stream that runs off its cell is let fade into the edge (36 px); a body cut by the edge is told, for a new drawing.
    F=36;ramp=np.linspace(0,1,F,dtype="f4")
    for n,c in enumerate(cells):
        for side,line in (("L",c[:,0,3]),("R",c[:,-1,3]),("T",c[0,:,3]),("B",c[-1,:,3])):
            if line.max()<=120:continue
            a=c[...,3].astype("f4")
            if side=="L":a[:,:F]*=ramp
            if side=="R":a[:,-F:]*=ramp[::-1]
            if side=="T":a[:F,:]*=ramp[:,None]
            if side=="B":a[-F:,:]*=ramp[::-1][:,None]
            c[...,3]=a.astype("u1");print(f"  ! {cut}-{act} {n+1}칸 {side}쪽이 칸 끝에 닿아 흐리게 함 ({int((line>120).sum())}px)")
    # The same for a stream that the drawing itself ends on a straight upright line inside the cell.
    for n,c in enumerate(cells if act=="thrust" else []):
        al=c[...,3]>60;cols=np.nonzero(al.any(0))[0]
        if not len(cols):continue
        count=al.sum(0).astype(int);w_=al.shape[1]
        for step in (1,-1):
            xs=range(3,int(w_*.45)) if step>0 else range(w_-4,int(w_*.55),-1)
            for x in xs:
                # A wall: nearly nothing on one side, a tall run two pixels on.
                if count[x-2*step]<8 and count[x+2*step]>46:
                    a=c[...,3].astype("f4")
                    for i in range(56):a[:,x+i*step]*=i/56
                    a[:,:x] *= 1 if step<0 else 1
                    c[...,3]=a.astype("u1");print(f"  ! {cut}-{act} {n+1}칸 {'왼' if step>0 else '오른'}쪽 곧은 끝을 흐리게 함");break
    meta["box"]=[[int(v) for v in (lambda ys,xs:(xs.min(),ys.min(),xs.max(),ys.max()) if len(xs) else (0,0,0,0))(*np.nonzero(c[...,3]>40))] for c in cells]
    if act=="finish":meta["foot"]=round(float(np.median([b[3] for b in meta["box"] if b[3]>0]))/h-.06,3)   # where the ground of the scene lies in a cell
    if act=="swing":
        full=json.load(open("extras.json")).get(cut,{}).get(act,{}).get("full",max(range(6),key=lambda n:(cells[n][...,3]>90).sum()));cx,cy,r=circle(cells[full][...,3]);meta["circle"]=[round(cx,1),round(cy,1),round(r,1)];meta["full"]=full
    Image.fromarray(out).save(f"{GAME}/act-{cut}-{act}.webp",quality=80,alpha_quality=88,method=6)
    meta.update(json.load(open("extras.json")).get(cut,{}).get(act,{}))   # e.g. from: the first moment an ordinary blow shows (the creature itself is kept for heavy ones)
    book.setdefault(cut,{})[act]=meta;print(cut,act,meta.get("circle",""),os.path.getsize(f"{GAME}/act-{cut}-{act}.webp")//1024,"KB")
json.dump(book,open(GAME+"/src/acts.json","w"),ensure_ascii=False,indent=1)
