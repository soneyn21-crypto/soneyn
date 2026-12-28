# Six effect drawings from one picture (3 x 2) onto one strip sheet: python3 cut.py bolt phoenix ...
# Cells out: 0 arc, 1 long arc, 2 thrust, 3 burst, 4 ground, 5 pillar. Arcs are turned so that the belly faces right and the point trails clockwise.
import sys,cv2,numpy as np
from PIL import Image
exec(open('../blade2/cut.py').read().split("A=cv2.imread")[0])
S=400
def lift(im,seal=0,white=252):
    # The sheet of paper is a shade off white, the hot core of an effect is not: that tells a gap from a core.
    f=im.astype('f4');paper=cv2.GaussianBlur(cv2.dilate(im,np.ones((81,81))),(0,0),40).astype('f4');base=np.median(im[4:30].reshape(-1,3),0);n=np.clip(f*252/base,0,255);lo=n.min(2);sat=im.max(2).astype(int)-im.min(2)
    hot=(im.min(2)>=white)
    free=((lo>234)&(sat<14)).astype('u1');q,l,st,_=cv2.connectedComponentsWithStats(free,connectivity=4);part=np.bincount(l.ravel(),hot.ravel().astype(float),len(st))/st[:,4];edge=np.isin(np.arange(len(st)),list(set(l[7])|set(l[-8])|set(l[:,7])|set(l[:,-8])));ok=(st[:,4]>26)&(part<.05) if base.min()<251 else edge|(st[:,4]>(900 if seal!=1 else 60))&(np.bincount(l.ravel(),sat.ravel().astype(float),len(st))/st[:,4]<5);bg=(free>0)&ok[l];core=(free>0)&~ok[l];core|=(base.min()<251)&(free>0)&(cv2.GaussianBlur(hot.astype("f4"),(0,0),3)>.42);bg&=~core
    m=(~bg).astype('u1');d=cv2.distanceTransform(m,cv2.DIST_L2,3);soft=np.clip((250-lo)/50,0,1);a=np.where((d<=5)&~core,soft,1)*m;a=cv2.GaussianBlur(a.astype('f4'),(0,0),.5)
    rgb=np.clip((n-252*(1-a[...,None]))/np.maximum(a[...,None],.25),0,255);return Image.fromarray(np.dstack([rgb[...,::-1],a*255]).clip(0,255).astype('u1'))
opt={'bolt':{},'phoenix':{'seal':1},'sumi':{'seal':1},'wave':{'seal':5},'dragon':{'seal':1}}
def cut(id):
    im=cv2.imread(id+'.png');im[:6]=im[8];im[-6:]=im[-9];im[:,:6]=im[:,8:9];im[:,-6:]=im[:,-9:-8];h,w=im.shape[:2];o=opt.get(id,{});g=Image.new('RGBA',(S*3,S*2))
    full=lift(im,o.get('seal',5));al=(np.array(full)[...,3]>40).astype('u1');n,l,st,ce=cv2.connectedComponentsWithStats(cv2.dilate(al,np.ones((5,5))),connectivity=8)
    # each blot of ink belongs to the cell its middle lies in
    mids=o.get('mids') or [(250,215),(715,215),(1165,215),(250,605),(725,605),(1195,605)]
    big=[max((j for j in range(1,n) if st[j,4]>2500),key=lambda j:st[j,4]-abs(ce[j][0]-x)*400-abs(ce[j][1]-y)*400) for x,y in mids]
    own=np.zeros(n,int)-1
    for j in range(1,n):
        if st[j,2]>14*st[j,3] or st[j,3]>14*st[j,2]:continue
        d=[max(0,max(st[b,0]-ce[j][0],ce[j][0]-st[b,0]-st[b,2]))+max(0,max(st[b,1]-ce[j][1],ce[j][1]-st[b,1]-st[b,3]))+.05*np.hypot(ce[j][0]-ce[b][0],ce[j][1]-ce[b][1]) for b in big];k=int(np.argmin(d))
        if d[k]<60:own[j]=k
    A=np.array(full)
    for i in range(6):
        m=own[l]==i;m[l==0]=False;c=A.copy();c[...,3]=np.where(m,c[...,3],0);p=Image.fromarray(c);p=p.crop(p.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox())
        if i<2:p=p.rotate(o.get('turn',(145,145))[i],Image.BICUBIC,expand=True).transpose(Image.FLIP_TOP_BOTTOM);p=p.crop(p.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox())
        k=min((S-6)/p.width,(S-6)/p.height);p=p.resize((round(p.width*k),round(p.height*k)),Image.LANCZOS)
        # ground marks and pillars keep their feet on the lower edge of the cell
        g.alpha_composite(p,(i%3*S+(S-p.width)//2,i//3*S+((S-p.height-3) if i==5 else (S-p.height)//2)))
    g.save('/home/claude/work/game/cut-'+id+'.webp',quality=86,method=6);b=Image.new('RGB',(S*3,S*4),(250,247,235));b.paste(g,(0,0),g);d=Image.new('RGB',g.size,(18,18,26));d.paste(g,(0,0),g);b.paste(d,(0,S*2));b.resize((900,1200)).save('/tmp/six-'+id+'.png')
for id in sys.argv[1:]:cut(id)
