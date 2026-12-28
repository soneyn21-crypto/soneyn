import cv2,numpy as np
from PIL import Image
def key(f):
    a=cv2.cvtColor(cv2.imread(f),cv2.COLOR_BGR2RGB);a[640:740,1280:1370]=(0,255,0)
    r,g,b=[a[...,i].astype(np.int16) for i in range(3)];d=(g-np.maximum(r,b)).astype(np.float32)
    # green joined to the background, and a thin rim round it
    n,l=cv2.connectedComponents((d>60).astype(np.uint8));bg=l==l[100,700]
    rim=cv2.dilate(bg.astype(np.uint8),np.ones((5,5),np.uint8))>0
    al=np.where(rim,np.clip(255-d*255/238.,0,255),255).astype(np.uint8);al[al<14]=0
    o=a.astype(np.float32);u=al[...,None]/255.
    o=np.where((rim&(al>0))[...,None],(o-(1-u)*np.array([8,253,4]))/np.maximum(u,.05),o)
    o=np.clip(o,0,255);G=np.minimum(o[...,1],np.maximum(o[...,0],o[...,2]));o[...,1]=np.where(rim,G,o[...,1])
    return Image.fromarray(np.dstack([o.astype(np.uint8),al]),'RGBA')
def parts(im,gap):
    al=np.array(im)[...,3]>30;m=cv2.dilate(al.astype(np.uint8),np.ones((gap,gap),np.uint8));n,l,s,_=cv2.connectedComponentsWithStats(m)
    q=sorted([i for i in range(1,n) if s[i][4]>9000],key=lambda i:s[i][0]);out=[]
    for i in q:
        a=np.array(im);a[l!=i]=0;t=Image.fromarray(a);out.append(t.crop(t.getbbox()))
    return out
D=parts(key('dish.png'),9);C=parts(key('cover.png'),25)
print([x.size for x in D],[x.size for x in C])
W,H=300,300;sh=Image.new('RGBA',(W*5,H*2))
for i,x in enumerate(D):  # plates share one scale and one foot line
    k=272/258;x=x.resize((round(x.width*k),round(x.height*k)),Image.LANCZOS);sh.paste(x,(i*W+(W-x.width)//2,H-14-x.height),x)
k0=290/C[0].width
for i,x in enumerate(C):
    k=k0 if i<2 else min(290/x.width,290/x.height);x=x.resize((round(x.width*k),round(x.height*k)),Image.LANCZOS);sh.paste(x,(i*W+(W-x.width)//2,H*2-(14 if i<2 else 4)-x.height),x)
sh.save('course.png');out='/home/claude/nyamnyam/play/art/fx/rank/';sh.save(out+'course.webp',quality=88,method=6)
for x,n in zip(parts(key('tables.png'),21),['spread','royal']):x.save(out+n+'.webp',quality=88,method=6);x.save(n+'.png');print(n,x.size)
v=Image.new('RGBA',(1500,1100),(70,20,60,255));v.alpha_composite(sh);[v.alpha_composite(Image.open(n+'.png'),(80+i*700,620)) for i,n in enumerate(['spread','royal'])];v.save('v.png')
