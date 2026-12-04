import sys,numpy as np
from PIL import Image
from scipy import ndimage as nd
def clean(p,band=.07,mn=178,sat=16):
    im=Image.open(p).convert('RGBA');a=np.array(im).astype(float);rgb=a[:,:,:3];al=a[:,:,3]
    neu=(rgb.min(2)>=mn)&((rgb.max(2)-rgb.min(2))<=sat)
    solid=al>8;H,W=al.shape;B=max(3,int(band*max(H,W)))
    out=~solid
    dist=nd.distance_transform_edt(solid)
    cand=neu&solid&(dist<=B)
    # 바깥(투명)과 이어진 후보만
    lab,n=nd.label(cand|out)
    keep=set(np.unique(lab[out]))-{0}
    rm=np.isin(lab,list(keep))&cand
    if rm.sum()==0:return 0
    al2=al.copy();al2[rm]=0
    m=al2>8;m=nd.binary_opening(m,iterations=1);m=nd.binary_fill_holes(m)
    lab2,n2=nd.label(m)
    if n2>1:
        s=nd.sum(m,lab2,range(1,n2+1));big=s.max();m=np.isin(lab2,[i+1 for i,v in enumerate(s) if v>=big*.04])
    d=nd.distance_transform_edt(m);f=np.clip(d/1.6,0,1)
    a[:,:,3]=np.minimum(al,f*255)
    o=Image.fromarray(a.astype('uint8'));bb=o.getbbox();o=o.crop(bb);o.save(p,quality=90,method=6);return int(rm.sum())
for p in sys.argv[1:]:print(p.split('/')[-1],clean(p))
