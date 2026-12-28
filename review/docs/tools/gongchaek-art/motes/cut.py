# nine drifting scraps on white -> game/motes.webp (3x3 cells of 128)
import cv2,numpy as np
from PIL import Image
im=cv2.cvtColor(cv2.imread('/home/claude/work/motes/sheet.png'),cv2.COLOR_BGR2RGB).astype('f4');q=im.shape[0]//3
S=Image.new('RGBA',(384,384),(0,0,0,0))
for i in range(9):
    c=im[i//3*q:(i//3+1)*q,i%3*q:(i%3+1)*q];lo=c.min(2);a=np.clip((248-lo)/60,0,1)
    n,l,s,_=cv2.connectedComponentsWithStats((a>.25).astype('u1'));k=1+s[1:,4].argmax();m=cv2.dilate((l==k).astype('u1'),np.ones((3,3)));a*=m
    x,y,w,h=cv2.boundingRect((a>.05).astype('u1'));rgb=np.clip((c-250*(1-a[...,None]))/np.maximum(a[...,None],.15),0,255)
    p=Image.fromarray(np.dstack([rgb,a*255]).clip(0,255).astype('u1')).crop((x,y,x+w,y+h));z=116/max(w,h);p=p.resize((round(w*z),round(h*z)),Image.LANCZOS)
    S.paste(p,(i%3*128+64-p.width//2,i//3*128+64-p.height//2))
S.save('/home/claude/work/game/motes.webp',quality=90,method=6)
