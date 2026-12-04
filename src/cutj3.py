import sys;sys.path.insert(0,'/home/claude')
from cutj import *
import numpy as np,cv2
res=[]
def obj(src,box,cond,name,mx=260,close=7,all_=False):
    im=np.array(src.convert('RGB').crop(box));h=cv2.cvtColor(im,cv2.COLOR_RGB2HSV).astype(int);H,S,V=h[...,0],h[...,1],h[...,2]
    m=cond(H,S,V).astype('uint8');m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((close,close),'uint8'))
    lab,n=ni.label(m)
    if not all_:
        sz=ni.sum(m,lab,range(1,n+1));m=(lab==1+int(np.argmax(sz))).astype('uint8')
    m=ni.binary_fill_holes(m).astype('uint8')*255
    m=cv2.GaussianBlur(cv2.erode(m,np.ones((3,3),'uint8')),(0,0),.8)
    out=Image.fromarray(np.dstack([im,m]).astype('uint8'),'RGBA');res.append((name,save(out,name,mx)))
c=Image.open(D+'care.png');s=Image.open(D+'scene.png')
obj(c,(770,140,915,275),lambda H,S,V:(H>12)&(H<32)&(S>90),'jspg',200)
obj(c,(600,600,705,750),lambda H,S,V:(H>95)&(H<130)&(S>22),'jpow',220,close=9)
obj(s,(570,610,700,810),lambda H,S,V:(S<75)&(V>70)&(V<238)&((H>100)|(S<30)),'jo_bin',260)
obj(s,(685,570,845,725),lambda H,S,V:(H>4)&(H<24)&(S>85),'jo_st1',260,close=11)
obj(s,(655,725,830,870),lambda H,S,V:(H>4)&(H<24)&(S>85),'jo_st2',260,close=11)
obj(s,(780,620,950,800),lambda H,S,V:(S>45)&(((H>145)|(H<4))|((H>90)&(H<125))),'jo_sl',260,close=9)
sh=Image.new('RGB',(4*300,2*300),(120,170,220))
for k,(n,im) in enumerate(res):
    t=im.resize((im.width*290//max(im.size),im.height*290//max(im.size)));sh.paste(t,((k%4)*300+5,(k//4)*300+5),t)
sh.save('/tmp/jsheet3.png');print([(n,im.size) for n,im in res])

b=Image.open(D+'jb1.webp').convert('RGB')
obj(b,(182,58,296,140),lambda H,S,V:(H>6)&(H<26)&(S>110)&(V>120),'jbc0',160,close=7)
obj(b,(78,125,183,212),lambda H,S,V:(H>6)&(H<26)&(S>110)&(V>120),'jbc1',160,close=7)
