# A 3 x 2 green sheet -> six frames in a row, 384 px each. Usage: cut.py 92 93 ...
import sys,cv2,numpy as np
from PIL import Image
for n in sys.argv[1:]:
    a=cv2.cvtColor(cv2.imread(n+'.png'),cv2.COLOR_BGR2RGB).astype(np.float32);h,w=a.shape[:2]
    key=np.median(a[:40].reshape(-1,3),0);pink=key[0]>128;span=min(key[0],key[2])-key[1] if pink else key[1]-max(key[0],key[2])
    d=np.minimum(a[...,0],a[...,2])-a[...,1] if pink else a[...,1]-np.maximum(a[...,0],a[...,2]);al=np.clip(1-d/(span-6),0,1);al[al<.05]=0
    u=np.maximum(al,.06)[...,None];o=np.clip((a-(1-u)*key)/u,0,255)
    if not pink:
        # Warm glows on green used to come out olive: the key took every half-green pixel for nearly solid. Here the glow's
        # own colour is guessed from the solid drawing beside it, and how solid a pixel is follows from where it sits between
        # that colour and the green.
        core=(d<=4).astype(np.float32);sg=w/70
        num=cv2.GaussianBlur(a*core[...,None],(0,0),sg);den=cv2.GaussianBlur(core,(0,0),sg)[...,None]
        F=np.where(den>.02,num/np.maximum(den,.02),a[core>0].mean(0) if core.any() else np.array([230.,170.,60.]))
        F[...,1]=np.minimum(F[...,1],np.maximum(F[...,0],F[...,2])*.82)      # a glow is never greener than this
        v=F-key;al2=np.clip(((a-key)*v).sum(2)/np.maximum((v*v).sum(2),1),0,1)
        soft=core<1;al=np.where(soft,np.minimum(al,al2),al);al[al<.06]=0
        u=np.maximum(al,.06)[...,None];o=np.clip((a-(1-u)*key)/u,0,255)
        o[...,1]=np.where(al<.995,np.maximum(np.minimum(o[...,1],np.maximum(o[...,0],o[...,2])*.9),np.minimum(o[...,0],o[...,2])*.9),o[...,1])
    if pink:
        # The same for magenta: a warm or blue glow keeps its own colour instead of turning pink.
        core=(d<=4).astype(np.float32);sg=w/70
        num=cv2.GaussianBlur(a*core[...,None],(0,0),sg);den=cv2.GaussianBlur(core,(0,0),sg)[...,None]
        F=np.where(den>.02,num/np.maximum(den,.02),a[core>0].mean(0) if core.any() else np.array([240.,190.,70.]))
        m=np.maximum(np.minimum(F[...,0],F[...,2])-F[...,1]*.9,0);F[...,2]-=m;F[...,0]-=m*.25
        v=F-key;al2=np.clip(((a-key)*v).sum(2)/np.maximum((v*v).sum(2),1),0,1)
        soft=core<1;al=np.where(soft,np.minimum(al,al2),al);al[al<.06]=0
        u=np.maximum(al,.06)[...,None];o=np.clip((a-(1-u)*key)/u,0,255)
        ex=np.maximum(np.minimum(o[...,0],o[...,2])-o[...,1],0)*(al<.995);o[...,2]-=ex;o[...,0]-=ex*.3
    else:o[...,1]=np.where(al<.995,np.minimum(o[...,1],np.maximum(o[...,0],o[...,2])),o[...,1])
    # the maker's mark in the last frame
    m=np.zeros((h,w),np.float32);cv2.circle(m,(int(w*.912),int(h*.84)),int(w*.024),1,-1);al*=1-cv2.GaussianBlur(m,(0,0),3)
    # a drawing that runs over its cell fades out there instead of ending in a straight line
    e=int(w*.022);yy=np.arange(h)%(h/2);xx=np.arange(w)%(w/3);r=lambda v,m:np.clip(np.minimum(v,m-1-v)/e,0,1)
    al*=r(yy,h/2)[:,None]*r(xx,w/3)[None,:]
    im=np.dstack([o,al*255]).astype(np.uint8);S=384;out=Image.new('RGBA',(S*6,S));cw,ch=w/3,h/2
    for i in range(6):
        x,y=round(i%3*cw),round(i//3*ch);c=Image.fromarray(im[y:round(y+ch),x:round(x+cw)]).convert('RGBa');s=S/cw;c=c.resize((S,round(ch*s)),Image.LANCZOS).convert('RGBA');out.paste(c,(i*S,(S-c.height)//2))
    out.save('/home/claude/nyamnyam/play/art/fx/finale/'+n+'.webp',quality=86,method=6);v=Image.new('RGBA',out.size,(120,150,60,255));v.alpha_composite(out);v.convert('RGB').resize((1536,256)).save('v'+n+'.png');print(n,out.size,span)
