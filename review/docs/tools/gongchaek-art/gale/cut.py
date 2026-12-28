# The six torn scars of Gan Jiang and Mo Ye: white page out, every scar laid level, 3 x 2 cells of 360.
import cv2,numpy as np
im=cv2.imread('src.png')[:,:,:3];H,W=im.shape[:2];out=np.zeros((720,1080,4),np.uint8)
for i,turn in enumerate([12,8,0,10,-36 and 36,24]):
    c=im[i//3*H//2:(i//3+1)*H//2,[0,540,905][i%3]:[540,905,1456][i%3]].astype('f4')
    lo=c.min(2);ink=(lo<236).astype(np.uint8)
    flood=1-ink;n,l,st,_=cv2.connectedComponentsWithStats(flood,connectivity=4)
    edge=set(np.unique(np.r_[l[0],l[-1],l[:,0],l[:,-1]]));hole=np.isin(l,[k for k in range(1,n) if k not in edge and st[k,4]<9000])&(flood>0)
    a=np.clip((250-lo)/70,0,1);solid=cv2.erode((ink|hole).astype(np.uint8),np.ones((3,3)));a=np.maximum(a,cv2.GaussianBlur(solid.astype('f4'),(0,0),.8))
    rgb=np.clip((c-255*(1-a[...,None]))/np.maximum(a[...,None],.05),0,255)
    hsv=cv2.cvtColor((rgb/255).astype('f4'),cv2.COLOR_BGR2HSV);hsv[...,1]=np.clip(hsv[...,1]*1.22,0,1);rgb=cv2.cvtColor(hsv,cv2.COLOR_HSV2BGR)*255
    p=np.dstack([rgb*a[...,None],a*255]);ys,xs=np.where(a>.3);cx,cy=(xs.min()+xs.max())/2,(ys.min()+ys.max())/2
    k=1.0;M=cv2.getRotationMatrix2D((cx,cy),-turn,1);q=np.array([[x,y,1] for x,y in zip(xs,ys)])@M.T
    x0,x1,y0,y1=q[:,0].min(),q[:,0].max(),q[:,1].min(),q[:,1].max();k=336/max(x1-x0,y1-y0);M*=k;M[0,2]+=180-k*(x0+x1)/2;M[1,2]+=180-k*(y0+y1)/2
    t=cv2.warpAffine(p,M,(360,360),flags=cv2.INTER_AREA);al=np.maximum(t[...,3:],1)/255
    out[i//3*360:i//3*360+360,i%3*360:i%3*360+360]=np.dstack([np.clip(t[...,:3]/al,0,255),t[...,3]]).astype(np.uint8)
cv2.imwrite('gale-fx.webp',out,[cv2.IMWRITE_WEBP_QUALITY,90]);bg=np.full((720,1080,3),(190,215,200),'f4');al=out[...,3:]/255.;cv2.imwrite('/tmp/gale.png',bg*(1-al)+out[...,:3]*al)
