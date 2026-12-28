# props (3x3 on white) -> war-props.webp ; the far battle -> war-front.webp
import cv2,numpy as np
from PIL import Image
G='/home/claude/work/game/';rd=lambda n:cv2.cvtColor(cv2.imread('/home/claude/work/brutes/'+n+'.png'),cv2.COLOR_BGR2RGB)
im=rd('props');q=im.shape[0]//3;S=np.zeros((600,600,4),'u1')
for i in range(9):
    c=im[i//3*q:(i//3+1)*q,i%3*q:(i%3+1)*q];lo=c.min(2);ink=(lo<244).astype('u1')
    body=cv2.morphologyEx(ink,cv2.MORPH_CLOSE,np.ones((7,7)))
    if i in(0,1,2,6,7,8):
        n,l,s,_=cv2.connectedComponentsWithStats((1-body),connectivity=4);e=set(l[0])|set(l[-1])|set(l[:,0])|set(l[:,-1]);solid=~np.isin(l,list(e))
        solid=cv2.morphologyEx(cv2.erode(solid.astype('u1'),np.ones((3,3))),cv2.MORPH_OPEN,np.ones((21,21) if i in(1,2) else (5,5)))
    else:solid=np.zeros_like(ink)
    a=np.maximum(np.clip((248-lo.astype('f4'))/70,0,1),solid*1.);f=c.astype('f4');rgb=np.clip((f-255*(1-a[...,None]))/np.maximum(a[...,None],.2),0,255)
    if i==5:a=np.maximum(a,cv2.GaussianBlur((cv2.morphologyEx(ink,cv2.MORPH_CLOSE,np.ones((25,25)))).astype('f4'),(0,0),6)*.8);rgb=np.where(a[...,None]>0,f,rgb)
    p=cv2.resize(np.dstack([rgb,a*255]).clip(0,255).astype('u1'),(196,196),interpolation=cv2.INTER_AREA);S[i//3*200+2:i//3*200+198,i%3*200+2:i%3*200+198]=p
Image.fromarray(S).save(G+'war-props.webp',quality=88,method=6)
t=Image.new('RGB',(600,600),(247,243,228));o=Image.fromarray(S);t.paste(o,(0,0),o);t.save('/tmp/props.png')
f=rd('front')[276:545].astype('f4');lo=f.min(2);a=np.clip((236-lo)/110,0,1);y=np.linspace(0,1,f.shape[0])[:,None];a*=np.clip(y/.12,0,1)*np.clip((1-y)/.3,0,1)
rgb=np.clip((f-245*(1-a[...,None]))/np.maximum(a[...,None],.25),0,255);Image.fromarray(np.dstack([rgb,a*255]).clip(0,255).astype('u1')).save(G+'war-front.webp',quality=82,method=6)
