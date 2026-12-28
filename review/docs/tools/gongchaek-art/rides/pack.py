# python3 pack.py : <id>.png (2 x 2 running poses on green) -> <id>.webp, four cells of 540 x 470 with the saddle seat at (268,165) in every one.
import cv2,json,numpy as np,os,sys
from PIL import Image
src=open('/home/claude/work/acts/make.py').read();src=src[:src.index('def circle')].replace('open("keys.json")','open("/home/claude/work/acts/keys.json")');exec(src)
SEAT=json.load(open('seats.json'))
for n,(z,pts) in SEAT.items():
    if len(sys.argv)>1 and n not in sys.argv[1:]:continue
    im=np.array(Image.open(n+'.png').convert('RGB'));o=cut_out(im,'g');H,W=o.shape[:2];o[H-150:H-90,W-150:W-90,3]=np.where(o[H-150:H-90,W-150:W-90,3]>200,o[H-150:H-90,W-150:W-90,3],0)
    al=(o[...,3]>60).astype('u1');k,l,st,ce=cv2.connectedComponentsWithStats(cv2.dilate(al,np.ones((13,13),'u1')),connectivity=8)
    sheet=np.zeros((470,2160,4),'u1')
    for i,(sx,sy) in enumerate(pts):
        # everything whose centre lies in this quarter belongs to this pose: drops of water and sparks too
        ids=[j for j in range(1,k) if (ce[j][0]>W/2)==(i%2==1) and (ce[j][1]>H/2)==(i>1)]
        q=o.copy();q[~np.isin(l,ids),3]=0;a=q[...,3:4]/255.;pm=np.dstack([q[...,:3]*a,q[...,3]]).astype('f4')
        M=np.float32([[z,0,268-sx*z],[0,z,165-sy*z]]);d=cv2.warpAffine(pm,M,(540,470),flags=cv2.INTER_AREA if z<1 else cv2.INTER_CUBIC);A=np.maximum(d[...,3:4]/255,1e-3);d[...,:3]/=A;sheet[:,i*540:(i+1)*540]=d.clip(0,255).astype('u1')
        e=d[...,3]>90;t=[int(e[:,0].sum()),int(e[:,-1].sum()),int(e[0].sum()),int(e[-1].sum())]
        if any(t):print('  !',n,i+1,'칸 끝에 닿음 (왼 오 위 아래)',t)
    Image.fromarray(sheet).save(n+'.webp',quality=84,alpha_quality=88,method=6);print(n,os.path.getsize(n+'.webp')//1024,'KB')
