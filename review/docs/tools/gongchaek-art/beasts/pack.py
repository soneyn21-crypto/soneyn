# python3 pack.py <name>.. : a 2 x 2 sheet of four poses on green -> game/night-<name>.webp, four equal cells in a row, feet on the bottom line.
import sys,cv2,numpy as np
from PIL import Image
names=sys.argv[1:];sys.argv=['x']
src=open('/home/claude/work/acts/make.py').read();src=src[:src.index('def circle')].replace('open("keys.json")','open("/home/claude/work/acts/keys.json")');exec(src)
for n in names:
    im=np.array(Image.open(n+'.png').convert('RGB'));o=cut_out(im,'g');H,W=o.shape[:2];o[H-150:H-90,W-150:W-90,3]=0;o[...,1]=o[...,2]=np.minimum(o[...,1],o[...,2])   # white, grey and red only
    # each body is one connected thing: found on the whole sheet, so a tail over the middle line is not cut
    al=(o[...,3]>60).astype('u1');k,l,st,ce=cv2.connectedComponentsWithStats(cv2.dilate(al,np.ones((9,9),'u1')),connectivity=8)
    big=sorted(range(1,k),key=lambda j:-st[j,4])[:4];big=sorted(big,key=lambda j:(ce[j][1]>H/2,ce[j][0]))
    poses=[]
    for j in big:
        m=l==j;q=o.copy();q[~m,3]=0;ys,xs=np.nonzero(q[...,3]>40);poses.append(q[ys.min():ys.max()+1,xs.min():xs.max()+1])
    hh=max(p.shape[0] for p in poses);ww=max(p.shape[1] for p in poses)+8;z=300/hh
    cw=int(np.ceil(ww*z/2)*2);sheet=np.zeros((304,cw*4,4),'f4')
    for i,p in enumerate(poses):
        a=p[...,3:4]/255.;pm=np.dstack([p[...,:3]*a,p[...,3]]).astype('f4');w,h=int(p.shape[1]*z),int(p.shape[0]*z);s=cv2.resize(pm,(w,h),interpolation=cv2.INTER_AREA);x=i*cw+(cw-w)//2;sheet[302-h:302,x:x+w]=s
    al=np.maximum(sheet[...,3:4]/255,1e-3);sheet[...,:3]/=al
    Image.fromarray(sheet.clip(0,255).astype('u1')).save(f'/home/claude/work/game/night-{n}.webp',quality=86,alpha_quality=92,method=6);print(n,cw,[p.shape[:2] for p in poses])
