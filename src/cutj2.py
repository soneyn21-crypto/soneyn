import sys;sys.path.insert(0,'/home/claude')
from cutj import *
import numpy as np
res=[]
def add(n,im,mx=440,crop=True):res.append((n,save(im,n,mx,crop)))
b=Image.open(D+'bake.png')
for i,bx in enumerate([(0,100,512,478),(512,100,1024,478),(0,478,512,960),(512,478,1024,960)]):
    k=key(b.crop(bx))
    if i<2:
        a=np.array(k);a[330:,180:300,3]=np.where(a[330:,180:300,0]>a[330:,180:300,2]+0,a[330:,180:300,3],a[330:,180:300,3]) ;k=Image.fromarray(a)
    add('jb%d'%i,k)
c=Image.open(D+'care.png');ck=key(c)
add('jtub',ck.crop((80,160,490,470)),mx=520)
add('jspg',ck.crop((770,140,915,255)),mx=200)
add('jcrib',ck.crop((70,520,490,930)),mx=560)
add('jpow',ck.crop((605,570,700,745)),mx=220)
add('jrat',ck.crop((835,770,975,900)),mx=200)
# mat: remove baby+powder by inpainting
import cv2
m=np.array(c.convert('RGB').crop((520,640,960,890)));hsv=cv2.cvtColor(m,cv2.COLOR_RGB2HSV)
yel=((hsv[...,0]>18)&(hsv[...,0]<34)&(hsv[...,1]>40)&(hsv[...,2]>200))
white=(m.min(2)>236)
msk=(~yel&~white).astype('uint8')*255
msk[:, :60]=0;msk[:,400:]=0
# keep mat outer rim (cream) : only mask central blob
lab,n=ni.label(msk>0);sz=ni.sum(msk>0,lab,range(1,n+1));keep=np.zeros_like(msk)
for i,s in enumerate(sz):
    if s>1500: keep[lab==i+1]=255
keep=cv2.dilate(keep,np.ones((9,9),'uint8'))
out=cv2.inpaint(cv2.cvtColor(m,cv2.COLOR_RGB2BGR),keep,9,cv2.INPAINT_TELEA);out=cv2.cvtColor(out,cv2.COLOR_BGR2RGB)
Image.fromarray(keep).save('/tmp/matmask.png')
add('jmat',key(Image.fromarray(out)),mx=560)
s=Image.open(D+'scene.png');sk=key(s)
add('jsk0',sk.crop((40,100,500,490)),mx=640);add('jsk1',sk.crop((530,100,960,490)),mx=640);add('jsk2',sk.crop((60,510,490,900)),mx=640)
add('jso',sk.crop((550,560,970,900)),mx=560)
W=4;sh=Image.new('RGB',(W*300,4*300),(120,170,220))
for k,(n,im) in enumerate(res):
    t=im.copy();t.thumbnail((290,290));sh.paste(t,((k%4)*300+5,(k//4)*300+5),t)
sh.save('/tmp/jsheet2.png');print([(n,im.size) for n,im in res])
