import cv2,numpy as np,sys
from PIL import Image
def key(im,lo=.12,hi=.62):
    f=im[...,::-1].astype('f4');r,g,b=f[...,0],f[...,1],f[...,2];m=np.clip((g-np.maximum(r,b))/235,0,1);a=np.clip((1-m-lo)/(hi-lo),0,1);t=np.clip(1-m,.06,1)[...,None]
    c=np.clip((f-np.array([0,255,0])*(1-t))/t,0,255);c[...,1]=np.minimum(c[...,1],np.maximum(c[...,0],c[...,2])*.97);return np.dstack([c,a*255]).clip(0,255).astype('u1')
def save(a,n,q=86):Image.fromarray(a).save('/home/claude/work/game/'+n,quality=q,method=6)
if 'road' in sys.argv:
    A=key(cv2.imread('road.png'));A[640:730,1290:1370,3]=np.where(A[640:730,1290:1370,:3].min(2)>90,0,A[640:730,1290:1370,3]) # maker's mark
    r,g_,b=[A[...,i].astype('f4') for i in range(3)];A[...,1]=np.where((g_>r*.74)&(r<232),r*.62,np.minimum(g_,r*.97)).astype('u1')
    W=1200;g=Image.new('RGBA',(W,800))
    b=Image.fromarray(A[20:316,50:650]).resize((608,300),Image.LANCZOS);g.alpha_composite(b,(0,0))
    for i,(y0,y1) in enumerate([(300,478),(515,634),(676,800)]):
        s=Image.fromarray(A[y0:y1,62:1396]).resize((W,int((y1-y0)*.9)),Image.LANCZOS);base=300+(i+1)*160;ln=[.92,.88,.7][i]
        s=np.array(s);k=70 # the two ends melt into each other so the road can run on
        e=s[:,-k:].astype('f4');h=s[:,:k].astype('f4');w=np.linspace(0,1,k)[None,:,None];mix=np.zeros_like(h);al=h[...,3:]*w+e[...,3:]*(1-w);mix[...,:3]=(h[...,:3]*h[...,3:]*w+e[...,:3]*e[...,3:]*(1-w))/np.maximum(al,1);mix[...,3:]=al;s[:,:k]=mix.astype('u1');s=s[:,:-k]
        g.alpha_composite(Image.fromarray(s).resize((W,s.shape[0]),Image.LANCZOS),(0,max(0,int(base-s.shape[0]*ln))))
    g.save('/home/claude/work/game/fire-road.webp',quality=86,method=6);o=Image.new('RGB',g.size,(250,247,235));o.paste(g,(0,0),g);o.save('/tmp/road.jpg')
if 'chart' in sys.argv:
    im=cv2.resize(cv2.imread('chart.png'),(1440,1440),interpolation=cv2.INTER_CUBIC);A=key(im,.2,.6);c=im.shape[0]/515;cx,cy=257*c,257*c;R=241*c
    al=A[...,3].astype('f4');gold=(A[...,0].astype(int)-A[...,2]>45)&(al>60);ink=np.where(gold,0,al).astype('u1');ink=cv2.dilate(ink,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(6,6)));gd=cv2.dilate(np.where(gold,255,0).astype('u1'),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(6,6)))
    o=np.zeros_like(A);o[...,:3]=[26,24,34];o[...,3]=ink;m=gd>0;o[m,:3]=[214,150,24];o[...,3]=np.maximum(ink,gd)
    Y,X=np.mgrid[:1440,:1440];r=np.hypot(X-cx,Y-cy);o[r>R+3.4*c,3]=0;x0=int(cx-R-10*c);o=o[max(0,x0):int(cy+R+10*c),max(0,x0):int(cx+R+10*c)];p=Image.fromarray(o).resize((560,560),Image.LANCZOS);p.save('/home/claude/work/game/star-chart.webp',quality=90,method=6);q=Image.new('RGB',p.size,(250,247,235));q.paste(p,(0,0),p);q.save('/tmp/chart.jpg')
if 'blade' in sys.argv:
    im=cv2.imread('blade.png');im[655:725,1290:1365]=im[600,1330];A=key(im);r=A[...,:3].astype('f4');m=r.mean(2,keepdims=True);sat=r.max(2)-r.min(2);v=np.clip(m+(r-m)*1.75-np.clip(sat-28,0,60)[...,None]*.55,0,255);A[...,:3]=np.where(sat[...,None]<26,np.where(m>150,255,r*.4),v).astype('u1');A[...,3]=cv2.dilate(A[...,3],np.ones((2,2)));h,w=im.shape[:2];g=Image.new('RGBA',(1080,720))
    for i in range(6):
        c=A[h*(i//3)//2:h*(i//3+1)//2,w*(i%3)//3:w*(i%3+1)//3].copy()
        n,l,st,ce=cv2.connectedComponentsWithStats(cv2.dilate((c[...,3]>60).astype('u1'),np.ones((9,9))));k=[j for j in range(1,n) if st[j,4]>260 and st[j,0]>2 and st[j,0]+st[j,2]<c.shape[1]-2];c[~np.isin(l,k),3]=0
        p=Image.fromarray(c);p=p.crop(p.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox());z=min(340/p.width,340/p.height);p=p.resize((int(p.width*z),int(p.height*z)),Image.LANCZOS);g.alpha_composite(p,(i%3*360+(360-p.width)//2,i//3*360+(360-p.height)//2))
    g.save('/home/claude/work/game/gale-fx.webp',quality=88,method=6);o=Image.new('RGB',g.size,(250,247,235));o.paste(g,(0,0),g);o.save('/tmp/blade.jpg')
