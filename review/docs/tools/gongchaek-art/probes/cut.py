import cv2,numpy as np
im=cv2.imread('karma/new.png');im=cv2.resize(im,(1200,1500),interpolation=cv2.INTER_AREA);C=300
out=np.zeros((1500,1200,4),np.uint8)
for i in range(18):
    y,x=i//4*C,i%4*C;t=im[y:y+C,x:x+C].copy();l=t.max(2)
    # 이웃 칸에서 넘어온 조각은 가장자리에 붙은 작은 덩어리로 지운다
    dark=(cv2.GaussianBlur(l,(3,3),0)<20).astype(np.uint8)
    n,lab,st,_=cv2.connectedComponentsWithStats(dark,connectivity=4)
    outside=np.zeros_like(dark)
    for k in range(1,n):
        a=st[k];touch=a[0]==0 or a[1]==0 or a[0]+a[2]==C or a[1]+a[3]==C
        m=lab==k
        if (touch and a[4]>40) or (a[4]>(30 if i in (3,16,17,2,14,15,12) else 260) and l[m].mean()<9):outside[m]=1
    solid=1-outside
    n,lab,st,_=cv2.connectedComponentsWithStats(solid.astype(np.uint8),connectivity=8)
    big=st[1:,4].max()
    for k in range(1,n):
        a=st[k];edge=a[0]==0 or a[1]==0 or a[0]+a[2]==C or a[1]+a[3]==C
        if a[4]<9 or edge and a[4]<big*.05:solid[lab==k]=0
    al=cv2.GaussianBlur(solid.astype(np.float32),(0,0),.7)
    g=(t/255.)**.84*255
    out[y:y+C,x:x+C,:3]=np.clip(g,0,255);out[y:y+C,x:x+C,3]=np.clip(al*255,0,255)
cv2.imwrite('karma/sheet.png',out)
from PIL import Image
Image.open('karma/sheet.png').save('game/night-karma.webp',quality=90,method=6)
p=Image.new('RGBA',(1200,1500),(19,20,27,255));import PIL.ImageDraw as D;d=D.Draw(p)
for yy in range(0,1500,40):d.line((0,yy,1200,yy),fill=(70,72,84,255))
p.alpha_composite(Image.open('karma/sheet.png'));p.convert('RGB').resize((900,1125)).save('/tmp/ui/kc.jpg')
