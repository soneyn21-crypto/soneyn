# three breaths of fire on white -> war-flame.webp: three rows, the mouth at the middle of the left edge
import cv2,numpy as np
from PIL import Image
im=cv2.cvtColor(cv2.imread('/home/claude/work/brutes/flame.png'),cv2.COLOR_BGR2RGB);W,H=1296,384;S=np.zeros((H*3,W,4),'u1')
for i,(y0,y1,m,x1) in enumerate([(40,240,150,660),(205,570,410,1408),(566,800,684,1240)]):
    c=im[y0:y1,112:x1].copy()
    if i==1:c[:36,:560]=255
    if i==0:c[180:,300:]=np.where(c[180:,300:]>0,c[180:,300:],255)
    f=c.astype('f4');lo=f.min(2);ink=(lo<235).astype('u1')
    k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(45,45));big=cv2.copyMakeBorder(cv2.morphologyEx(ink,cv2.MORPH_OPEN,np.ones((2,2))),40,40,40,40,cv2.BORDER_CONSTANT)
    solid=cv2.erode(cv2.morphologyEx(big,cv2.MORPH_CLOSE,k),np.ones((9,9)))[40:-40,40:-40];a=np.maximum(np.clip((248-lo)/70,0,1),cv2.GaussianBlur(solid.astype('f4'),(0,0),5)*(.82 if i<2 else .4))
    rgb=np.clip((f-255*(1-a[...,None]))/np.maximum(a[...,None],.2),0,255);p=np.dstack([rgb,a*255]).clip(0,255).astype('u1');t=H*i+H//2-(m-y0);S[t:t+p.shape[0],:p.shape[1]]=p
o=Image.fromarray(S).resize((W//2,H*3//2),Image.LANCZOS);o.save('/home/claude/work/game/war-flame.webp',quality=86,method=6);t=Image.new('RGB',o.size,(190,205,180));t.paste(o,(0,0),o);t.save('/tmp/flame.png');print(o.size)
