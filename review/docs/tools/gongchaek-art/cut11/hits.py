import cv2,numpy as np
from PIL import Image
G='/home/claude/work/game/hits/';w0,h0=Image.open(G+'sumi.png').size;S=h0;print(w0,h0)
def key(im,k,id):
    f=im[...,::-1].astype('f4');r,g,b=f[...,0],f[...,1],f[...,2]
    m=dict(m=np.minimum(r,b)-g,b=b-np.maximum(r,g),g=g-np.maximum(r,b))[k]/255;m=np.clip(m,0,1);a=np.clip((1-m-.14)/.5,0,1);t=np.clip(1-m,.08,1)[...,None]
    base=dict(m=[255,0,255],b=[0,0,255],g=[0,255,0])[k];c=np.clip((f-np.array(base)*(1-t))/t,0,255)
    if k=='g':c[...,1]=np.minimum(c[...,1],np.maximum(c[...,0],c[...,2])*dict(crayon=.9,nib=.36).get(id,.97))
    if k=='b':c[...,2]=np.minimum(c[...,2],np.maximum(c[...,0],c[...,1]))
    if k=='m':x=np.maximum(0,np.minimum(c[...,0],c[...,2])-c[...,1]);c[...,0]-=x*(a<1);c[...,2]-=x*.4*(a<1)
    return np.dstack([c,a*255]).clip(0,255).astype('u1')
for src,k,ids in (('h1','g',('sumi','crayon')),('h2','b',('marker','gold')),('h3','g',('nib','graphite')),('h4','m',('peacock','white'))):
    im=cv2.imread(src+'.png');H,W=im.shape[:2]
    for row,id in enumerate(ids):
        A=key(im,k,id);
        if row:
            # the maker's four-pointed mark sits in the lower right corner
            y,x=slice(int(H*.8),int(H*.89)),slice(int(W*(.885 if src!='h4' else .945)),int(W*(.935 if src!='h4' else 1)));A[y,x,3]=0
        out=Image.new('RGBA',(S*4,S));band=A[H*row//2:H*(row+1)//2]
        xs=[0,.235,.505,.77,1] if src!='h4' else [0,.235,.532,.81,1]
        boxes=[]
        for i in range(4):
            c=band[:,int(W*xs[i]):int(W*xs[i+1])].copy();n,l,st,_=cv2.connectedComponentsWithStats((c[...,3]>70).astype('u1'));keep=[j for j in range(1,n) if st[j,4]>10];c[~np.isin(cv2.dilate(l.astype('f4'),np.ones((3,3))).astype(int),keep),3]=0
            p=Image.fromarray(c);boxes.append(p.crop(p.getchannel('A').point(lambda v:255 if v>30 else 0).getbbox()))
        z=(S-6)/max(max(p.size) for p in boxes)
        for i,p in enumerate(boxes):p=p.resize((max(1,int(p.width*z)),max(1,int(p.height*z))),Image.LANCZOS);out.alpha_composite(p,(i*S+(S-p.width)//2,(S-p.height)//2))
        out.save(G+id+'.png')
