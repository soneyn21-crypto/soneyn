import cv2,numpy as np
from PIL import Image
exec(open('hits.py').read().split("for src,k,ids")[0].replace("G+'sumi.png'","G+'sumi.png'"))
G='/home/claude/work/game/dashes/'
for src,k,ids in (('d1','g',('crayon','graphite')),('d2','b',('gold','marker')),('d3','m',('nib','wisp')),('d4','g',('white','crow'))):
    im=cv2.imread(src+'.png');H,W=im.shape[:2]
    for row,id in enumerate(ids):
        A=key(im,k,'crayon' if id=='crayon' else id)
        if row:y,x=slice(int(H*.8),int(H*.92)),slice(int(W*.88),int(W*.94));A[y,x,3]=np.where(A[y,x,:3].min(2)>150,0,A[y,x,3]) if id!='crow' else 0
        if id=='nib':A[...,0]=(A[...,0]*.35).astype('u1');A[...,1]=(A[...,1]*.5).astype('u1')
        band=A[H*row//2:H*(row+1)//2];out=Image.new('RGBA',(844,230));ps=[]
        for i in range(2):
            c=band[:,W*i//2:W*(i+1)//2].copy();p=Image.fromarray(c);ps.append(p.crop(p.getchannel('A').point(lambda v:255 if v>30 else 0).getbbox()))
        z=min(416/max(p.width for p in ps),224/max(p.height for p in ps))
        for i,p in enumerate(ps):
            p=p.resize((int(p.width*z),int(p.height*z)),Image.LANCZOS);out.alpha_composite(p,(i*422+(422-p.width if i==0 else (422-p.width)//2)-(3 if i==0 else 0),(230-p.height)//2))
        out.save(G+id+'.png')
