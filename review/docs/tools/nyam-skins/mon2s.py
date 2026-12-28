# transparent stage pictures (set/<n>-<s>.png) -> stills and attack strips. python3 mon2.py 101 102 ...
# The attack is the approved drawing itself bent like rubber: feet stay, the upper body winds back and is thrown forward.
import sys,cv2,numpy as np
from PIL import Image
P="/home/claude/nyamnyam/play/art/v53/"
def load(n,s):
    im=Image.open(f"/home/claude/work/skins/{n}-{s}.png").convert("RGBA");im=im.crop(im.getchannel("A").point(lambda v:255*(v>24)).getbbox());a=np.asarray(im).astype(np.float32).copy();a[...,:3]*=a[...,3:]/255;return a
def size(a,k):return cv2.resize(a,None,fx=k,fy=k,interpolation=cv2.INTER_AREA if k<1 else cv2.INTER_CUBIC)
def out(o):
    o=np.clip(o,0,255);al=o[...,3:];return np.dstack([np.clip(o[...,:3]/np.maximum(al/255,.004),0,255),al]).astype(np.uint8)
def save(o,f,q=92):Image.fromarray(o).save(P+f,quality=q,method=6,alpha_quality=95)
def pose(a,F,lean,sq,rot,dx,bulge):
    # a is the figure at drawing size; the feet sit on the line at .965F
    h,w=a.shape[:2];yy,xx=np.mgrid[:F,:F].astype(np.float32);cx=F/2+dx*F;fy=F*.965
    X=xx-cx;Y=fy-yy
    t=np.clip(Y/(h*sq),0,1.3);X=X-lean*F*t**1.6;r=np.deg2rad(rot)*np.clip(t,0,1);piv=h*sq*.35
    X2=X*np.cos(r)-(Y-piv)*np.sin(r);Y2=X*np.sin(r)+(Y-piv)*np.cos(r)+piv
    X2=X2/((2-sq)*(1+bulge*np.sin(np.pi*np.clip(t,0,1))));Y2=Y2/sq
    return cv2.remap(a.astype(np.float32),(X2+w/2).astype(np.float32),(h-Y2).astype(np.float32),cv2.INTER_CUBIC,borderValue=(0,0,0,0))
def fit(a,F,m):
    # whatever the lunge, the whole figure stays inside its own frame
    big=np.zeros((a.shape[0],a.shape[1],4));G=F+F//2;o=pose(a,G,m[0]*F/G,m[1],m[2],m[3]*F/G,m[4]);xs=np.where((o[...,3]>12).any(0))[0];l,r=xs[0],xs[-1]+1;x0=(G-F)//2
    x0=min(max(x0,r-F+2),l-2) if r-l<F-4 else (l+r-F)//2
    ys=np.where((o[...,3]>12).any(1))[0];y1=round(G*.965)+round(F*.035);y0=max(0,y1-F);t=o[y0:y0+F,x0:x0+F];q=np.zeros((F,F,4),np.float32);q[:t.shape[0],:t.shape[1]]=t;return q
#        lean  squash rot  shift bulge
M4=[(-.01,1,0,0,0),(-.05,.95,-5,-.02,.02),(.09,1.04,9,.05,0),(.03,.99,3,.01,0)]
M6=[(0,1,0,0,0),(-.045,.965,-4,-.015,.01),(-.075,.92,-8,-.03,.03),(.10,1.05,9,.045,0),(.07,1.0,6,.035,.02),(.015,1,1,.005,0)]
M8=[(0,1,0,0,0),(-.035,.975,-3,-.01,.01),(-.07,.925,-7,-.025,.03),(-.02,1.05,-3,0,0),(.105,1.04,9,.045,0),(.09,.95,8,.045,.035),(.04,.985,3,.02,.01),(0,1,0,0,0)]
for n in sys.argv[1:]:
    for s,F,mv in((1,128,M4),(2,192,M6),(3,192,M8)):
        a=load(n,s);side=max(a.shape[:2])
        for S in(160,512):
            r=size(a,S*.96/side);o=np.zeros((S,S,4),np.float32);h,w=r.shape[:2];x,y=(S-w)//2,round(S*.985)-h;o[max(y,0):y+h,x:x+w]=r[max(-y,0):];save(out(o),f"{n}s-{s}-{S}.webp",93)
        r=size(a,F*.78/side*2);strip=np.zeros((F*2,F*2*len(mv),4),np.float32)
        for i,m in enumerate(mv):strip[:,i*F*2:(i+1)*F*2]=fit(r,F*2,m)
        save(out(cv2.resize(strip,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA)),f"{n}s-m{s}.webp",92)
