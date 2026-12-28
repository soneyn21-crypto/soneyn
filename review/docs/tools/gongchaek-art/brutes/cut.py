# four states in a row on white -> game/brute-<id>.webp, feet on one line: python3 cut.py [ids]
import sys,cv2,numpy as np
from PIL import Image
for id in sys.argv[1:]:
    im=cv2.cvtColor(cv2.imread(f'/home/claude/work/brutes/{id}.png'),cv2.COLOR_BGR2RGB)
    # the mouse pointer the screenshot caught
    if id in('giant','tiger','ram'):
        cx,cy={'giant':(918,408),'tiger':(920,408),'ram':(862,408)}[id];m=np.zeros(im.shape[:2],'u1');g=im[cy:cy+26,cx:cx+18].min(2)
        q=(g<70).astype('u1');n,l,s,_=cv2.connectedComponentsWithStats(q)
        if n>1:k=1+s[1:,4].argmax();m[cy:cy+26,cx:cx+18]=cv2.dilate((l==k).astype('u1'),np.ones((5,5)));im=cv2.inpaint(im,m,4,cv2.INPAINT_TELEA)
    f=im.astype('f4');lo=f.min(2);h,w=lo.shape
    # the ruled floor line is long, thin and grey
    dark=lo<225;floor=[y for y in range(int(h*.55),h) if dark[y].sum()>w*.42]
    fy=max(floor) if floor else 0
    if floor:
        for y in floor:
            for x in range(w):
                if dark[y,x] and lo[max(0,y-4):y-1,x].min()>205 and lo[min(h-1,y+2):y+5,x].min()>205:lo[y-1:y+2,x]=255
    free=(lo>240).astype('u1');n,l,s,_=cv2.connectedComponentsWithStats(free,connectivity=4);e=(set(l[0])|set(l[-1])|set(l[:,0])|set(l[:,-1]))-{0};out=np.isin(l,list(e))
    # daylight between beams and legs is paper as well
    for j in range(1,n):
        if j not in e and (s[j,4]>(60 if id not in('giant','tiger','elephant') else 4000) or id=='tiger' and s[j,4]>900 and s[j,1]>440):out|=l==j
    ink=(~out).astype('u1');near=cv2.dilate(ink,np.ones((9,9)));n,l,s,_=cv2.connectedComponentsWithStats(near);big=sorted(range(1,n),key=lambda i:-s[i,4])[:4]
    big.sort(key=lambda i:s[i,0]);cells=[]
    d=cv2.distanceTransform(ink,cv2.DIST_L2,3)
    a=np.where(d<=2,np.clip((250-lo)/60,0,1),1)*ink
    rgb=np.clip((f-255*(1-a[...,None]))/np.maximum(a[...,None],.2),0,255)
    for i in big:
        m=l==i;y,x=np.where(m&(ink>0));b=max(y);x0,x1,y0=x.min(),x.max()+1,y.min();p=np.dstack([rgb,a*255*m]).astype('u1')[y0:b+1,x0:x1]
        foot=np.where((ink*m)[max(0,b-14):b+1].any(0))[0];cells.append((p,(foot.min()+foot.max())//2-x0))
    H=max(c.shape[0] for c,_ in cells);W=2*max(max(m,c.shape[1]-m) for c,m in cells)+6;S=np.zeros((H+4,W*4,4),'u1')
    for i,(c,m) in enumerate(cells):S[H+2-c.shape[0]:H+2,W*i+W//2-m:W*i+W//2-m+c.shape[1]]=c
    out=Image.fromarray(S);out.save(f'/home/claude/work/game/brute-{id}.webp',quality=86,method=6)
    t=Image.new('RGB',out.size,(247,243,228));t.paste(out,(0,0),out);t.save(f'/tmp/br-{id}.png');print(id,out.size,[c.shape[:2] for c,_ in cells],fy)
