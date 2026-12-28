import cv2,numpy as np,shutil
L=[l.strip() for l in open('free/list.txt')]
# 받은 순서: 용 넷, 뱀 넷, 고리 넷, 칼 넷, 백마 넷
CW,CH=480,320;out=np.zeros((CH*5,CW*4,4),np.uint8);src=np.zeros((414*5,620*4,3),np.uint8)
for n,f in enumerate(L):
    im=cv2.imread(f)[:414,:620];r,c=n//4,n%4;src[r*414:r*414+im.shape[0],c*620:c*620+im.shape[1]]=im
    m=im.min(2).astype(np.float32)
    white=(m>236).astype(np.uint8);k,lab,st,_=cv2.connectedComponentsWithStats(white,connectivity=4);H,W=m.shape
    bg=np.zeros((H,W),np.uint8)
    for i in range(1,k):
        a=st[i]
        if a[0]==0 or a[1]==0 or a[0]+a[2]==W or a[1]+a[3]==H or a[4]>1500:bg[lab==i]=1
    near=cv2.dilate(bg,np.ones((5,5),np.uint8))
    al=np.where(bg==1,0,np.where(near==1,np.clip((255-m)/255*1.9,0,1),1)).astype(np.float32)
    # 종이에 남은 흐린 얼룩은 버린다
    al[(al<.06)]=0
    a3=np.maximum(al,.02)[...,None];rgb=np.clip((im.astype(np.float32)-255*(1-a3))/a3,0,255);rgb=np.where((near==1)[...,None],rgb,im)
    rgba=np.dstack([rgb*al[...,None],al*255]).astype(np.float32);rgba=cv2.resize(rgba,(CW,CH),interpolation=cv2.INTER_AREA)
    if n==0:rgba=cv2.warpAffine(rgba,np.float32([[1,0,70],[0,1,-52]]),(CW,CH))
    aa=rgba[...,3:4];c3=np.where(aa>0,rgba[...,:3]/np.maximum(aa/255,1e-3),0)
    out[r*CH:(r+1)*CH,c*CW:(c+1)*CW]=np.clip(np.dstack([c3,aa]),0,255).astype(np.uint8)
out[CH*4:CH*4+60,CW*3+230:CW*3+300]=0 # 찍힌 마우스 화살표
fade=np.clip(np.arange(CH)/70,0,1);out[CH*3:CH*4,0:CW,3]=(out[CH*3:CH*4,0:CW,3]*fade[:,None]).astype(np.uint8)
cv2.imwrite('free/sheet.png',out);cv2.imwrite('free/source.png',src)
from PIL import Image
s=Image.open('free/sheet.png');s.save('game/deed-fx.webp',quality=86,method=6)
o=Image.new('RGB',(1920,1600),(250,247,235));o.paste(s,(0,0),s);o.resize((1200,1000)).save('/tmp/ui/deed.jpg')
