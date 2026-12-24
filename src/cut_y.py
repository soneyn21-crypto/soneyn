import numpy as np,cv2
from PIL import Image
D='gpt/ar/';O=D+'out/'
def sv(a,n,box=None):
    im=Image.fromarray(a);im=im.crop(box or im.getbbox());im.save(O+n+'.png');print(n,im.size)
# 빨래 4단계: 본체 중심을 맞춰 같은 틀로 자르기
w=np.array(Image.open(D+'y_washing.png').convert('RGBA'));k,l,st,ce=cv2.connectedComponentsWithStats((w[...,3]>90).astype(np.uint8),8)
R=[];
rows=[(0,440),(440,820),(820,1199)]
for r,(y0,y1) in enumerate(rows):
    nm=['shirt','socks','window'][r]
    for c in range(4):
        x0,x1=c*328,(c+1)*328
        idx=[i for i in range(1,k) if st[i,4]>25 and y0<=ce[i][1]<y1 and x0<=ce[i][0]<x1+10]
        big=sorted(idx,key=lambda i:-st[i,4])[:2 if nm=='socks' else 1];big=[i for i in big if st[i,4]>4000]
        bx0=min(st[i,0] for i in big);bx1=max(st[i,0]+st[i,2] for i in big);by0=min(st[i,1] for i in big)
        cx=(bx0+bx1)//2;by1=max(st[i,1]+st[i,3] for i in big);S=330;X0=cx-S//2;Y0=(by0+by1)//2-S//2
        m=cv2.dilate(np.isin(l,idx).astype(np.uint8),np.ones((5,5),np.uint8));a=w.copy();a[...,3]=np.where(m>0,a[...,3],0)
        pad=np.zeros((S,S,4),np.uint8);
        for (dy) in [0]:
            ys=max(0,Y0);xs=max(0,X0);ye=min(w.shape[0],Y0+S);xe=min(w.shape[1],X0+S);pad[ys-Y0:ye-Y0,xs-X0:xe-X0]=a[ys:ye,xs:xe]
        Image.fromarray(pad).resize((450,450),Image.LANCZOS).save(O+f'w_{nm}{c}.png')
# 이·칫솔·불꽃 (흰 배경)
t=np.array(Image.open(D+'y_tooth_items.png').convert('RGB'));h,wd=t.shape[:2]
near=(t.min(2)>=246).astype(np.uint8);near=cv2.morphologyEx(near,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
k,l,st,_=cv2.connectedComponentsWithStats(near,4);bgc=l[2,2];bg=(l==bgc)
# 갇힌 배경(치아 뿌리 사이는 바깥과 이어짐)
fg=(~bg).astype(np.uint8)*255;fg=cv2.erode(fg,np.ones((3,3),np.uint8));al=cv2.GaussianBlur(fg,(3,3),0)
A=np.dstack([t,al])
G=['tooth0','tooth1','tooth2','tooth3','toothbr','ptube','rcup','faucet','flame0','flame1','flame2','smoke']
ys=[(0,420),(420,850),(850,1280)]
for i,n in enumerate(G):
    r,c=divmod(i,4);y0,y1=ys[r];y0=785 if n=='flame0' else y0;xs=[0,520,960,1430,1920] if r!=1 else [0,560,960,1430,1920];cell=A[y0:y1,xs[c]:xs[c+1]].copy()
    k,l,st,_=cv2.connectedComponentsWithStats((cell[...,3]>120).astype(np.uint8),8);keep=[j for j in range(1,k) if st[j,4]>(2500 if n!='tooth3' else 40)]
    cell[...,3]=np.where(np.isin(l,keep)|(cv2.dilate(np.isin(l,keep).astype(np.uint8),np.ones((3,3),np.uint8))>0),cell[...,3],0);sv(cell,n)
# 건물·의자
s=np.array(Image.open(D+'y_structures.png').convert('RGBA'));b=s.copy();b[:,790:]=0;sv(b,'bldg');ch=s.copy();ch[:,:790]=0;bb=Image.fromarray(ch).getbbox();sv(ch,'hchair',bb)
hsv=cv2.cvtColor(ch[...,:3],cv2.COLOR_RGB2HSV);y0,y1=bb[1],bb[3];H=y1-y0;m=((hsv[...,1]<52)&(ch[...,3]>60)).astype(np.uint8);m[:int(y0+H*.25)]=0;m[int(y0+H*.47):]=0;k,l,st,_=cv2.connectedComponentsWithStats(m,8);m=(l==1+np.argmax(st[1:,4])).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((25,25),np.uint8));tr=ch.copy();tr[...,3]=np.minimum(tr[...,3],cv2.GaussianBlur(m*255,(3,3),0));sv(tr,'hctray',bb)
# 입안: 바탕 + 잇몸 덮개
mo=np.array(Image.open(D+'y_mouth.png').convert('RGB'));n=mo.shape[0];ov=np.zeros((n,n),np.uint8);xsn=np.arange(n)
edge=np.zeros(n)
for x in range(n):
    col=mo[:,x,0].astype(int);yy=np.where(col[int(n*.2):int(n*.42)]<150)[0];edge[x]=(int(n*.2)+yy[0]) if len(yy) else np.nan
g=np.where(~np.isnan(edge))[0];edge=np.interp(xsn,g,edge[g]);edge=cv2.GaussianBlur(edge.reshape(1,-1).astype(np.float32),(41,1),0)[0]
low=n*(.856-.143*((xsn/n-.5)/.417)**2)
yy=np.arange(n)[:,None];ov=np.where((yy<edge-4)|(yy>low),255,0).astype(np.uint8);ov=cv2.GaussianBlur(ov,(7,7),0)
Image.fromarray(np.dstack([mo,ov])).resize((900,900),Image.LANCZOS).save(O+'mgum.png');Image.fromarray(mo).resize((900,900),Image.LANCZOS).save(O+'mouthbg.png')
# 요리 과정(볶음밥 팬·수프 냄비): 같은 틀에 맞춰 8장
c=np.array(Image.open(D+'y_cook.png').convert('RGBA'));k,l,st,ce=cv2.connectedComponentsWithStats((c[...,3]>90).astype(np.uint8),8)
big=[i for i in range(1,k) if st[i,4]>8000]
for r,(nm,cw,chh,ox,oy) in enumerate([('krice',326,283,14,28),('kpot',326,298,10,48),('kcake',326,283,14,28)]):
    row=sorted([i for i in big if [0,400,760][r]<=ce[i][1]<[400,760,1199][r]],key=lambda i:ce[i][0])
    for j,i in enumerate(row):
        x,y,w,h=st[i,:4];m=cv2.dilate((l==i).astype(np.uint8),np.ones((3,3),np.uint8));a=c.copy();a[...,3]=np.where(m>0,a[...,3],0);pc=Image.fromarray(a[max(0,y-2):y+h+2,max(0,x-2):x+w+2])
        cv_=Image.new('RGBA',(cw,chh),(0,0,0,0));cv_.alpha_composite(pc,(min(ox,cw-pc.width),min(oy,chh-pc.height)));cv_.resize((cw*2,chh*2),Image.LANCZOS).save(O+f'{nm}{j}.png')
