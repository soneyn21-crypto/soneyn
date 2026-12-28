# Four famous weapons onto one page of steel: python3 cut.py
import cv2,numpy as np
from PIL import Image
def lift(im,seal=0):
    f=im.astype('f4');paper=cv2.GaussianBlur(cv2.dilate(im,np.ones((81,81))),(0,0),40).astype('f4');n=np.clip(f*252/np.maximum(paper,1),0,255)
    lo=n.min(2);free=(lo>232).astype('u1');q,l,st,_=cv2.connectedComponentsWithStats(free,connectivity=4);e=(set(l[0])|set(l[-1])|set(l[:,0])|set(l[:,-1]))-{0};bg=np.isin(l,list(e))
    if seal:
        k=np.ones((seal,seal));q,l,_,_=cv2.connectedComponentsWithStats(cv2.erode(cv2.copyMakeBorder(free,30,30,30,30,cv2.BORDER_CONSTANT,value=1),k),connectivity=4);bg=(cv2.dilate((l==l[0,0]).astype('u1'),k)[30:-30,30:-30]>0)&(free>0)
    m=(~bg).astype('u1');d=cv2.distanceTransform(m,cv2.DIST_L2,3);soft=np.clip((250-lo)/46,0,1);a=np.where(d<=5,soft,1)*m;a=cv2.GaussianBlur(a.astype('f4'),(0,0),.5)
    rgb=np.clip((n-252*(1-a[...,None]))/np.maximum(a[...,None],.25),0,255);return Image.fromarray(np.dstack([rgb[...,::-1],a*255]).clip(0,255).astype('u1'))
A=cv2.imread('four.png');B=cv2.imread('sunsin.png')
def poly(im,keep):
    o=im.copy();o[~keep]=o[5,5];return o
h,w=A.shape[:2];yy,xx=np.mgrid[:h,:w]
# each row is fenced by a line drawn through the empty paper between neighbours
one=(yy<np.where(xx<640,290,np.where(xx<1070,265,150)))&~((xx>1080)&(yy>130))
two=(yy>np.where(xx<640,290,np.where(xx<1090,250,120)))&(yy<np.where(xx<640,430,np.where(xx<1000,462,505)))&~one
three=(yy>np.where(xx<640,430,np.where(xx<1000,455,505)))&(yy<618)&(xx<1060)&~two
items=[('myeonghong',poly(A,one),(235,172)),('hobaek',poly(A,two),(520,360)),('saingeom',poly(A,three),(225,527)),('sunsin',B,(250,400))]
sheet=Image.new('RGBA',(1536,1024));out=[]
for i,(id,im,g) in enumerate(items):
    o=lift(im);al=np.array(o)[...,3];n,l,st,_=cv2.connectedComponentsWithStats((al>60).astype('u1'),connectivity=8);big=1+st[1:,4].argmax();x0,y0,W,H=st[big,:4];near=cv2.distanceTransform((l!=big).astype('u1'),cv2.DIST_L2,3);arr=np.array(o)
    for j in range(1,n):
        if j!=big:
            q=l==j;W2,H2=st[j,2],st[j,3]
            if near[q].min()>24 or W2>6*H2 and W2>14:arr[...,3][cv2.dilate(q.astype('u1'),np.ones((5,5)))>0]=0
    if id=='saingeom':
        lo=im.min(2);f=(lo>232).astype('u1');n2,l2,s2,c2=cv2.connectedComponentsWithStats(f,connectivity=4)
        for j in range(1,n2):
            if s2[j,4]>60 and abs(c2[j][1]-527)>34 or s2[j,4]>60 and c2[j][0]<140:arr[...,3][l2==j]=0
    o=Image.fromarray(arr);p=26;x1,y1=min(o.width,x0+W+p),min(o.height,y0+H+p);x0,y0=max(0,x0-p),max(0,y0-p)
    k=min(1500/(x1-x0),246/(y1-y0));c=o.crop((x0,y0,x1,y1)).resize((round((x1-x0)*k),round((y1-y0)*k)),Image.LANCZOS);X,Y=8,5+i*255;sheet.alpha_composite(c,(X,Y));out.append(f"{id} {X-1} {Y-1} {X+c.width+1} {Y+c.height+1} {round(X+(g[0]-x0)*k)} {round(Y+(g[1]-y0)*k)}")
sheet.save('/home/claude/work/game/steel-myth.png');b=Image.new('RGB',(1536,2048),(250,247,235));b.paste(sheet,(0,0),sheet);d=Image.new('RGB',(1536,1024),(30,32,44));d.paste(sheet,(0,0),sheet);b.paste(d,(0,1024));b.save('/tmp/myth.png');print('\n'.join(out))
