# The vault behind a bought treasure, and its chest shut and burst open (two cells, 640 square).
import cv2,numpy as np
h=cv2.rotate(cv2.imread('hall.png')[:668,:1188,:3],cv2.ROTATE_90_CLOCKWISE);cv2.imwrite('unveil-hall.webp',h,[cv2.IMWRITE_WEBP_QUALITY,86])
im=cv2.imread('chest.png')[:,:,:3];out=np.zeros((640,1280,4),np.uint8)
for i,(x0,x1) in enumerate([(60,690),(760,1400)]):
    c=im[:,x0:x1].astype('f4');lo=c.min(2);ink=(lo<238).astype(np.uint8);ink=cv2.morphologyEx(ink,cv2.MORPH_CLOSE,np.ones((3,3)))
    n,l,st,_=cv2.connectedComponentsWithStats(1-ink,connectivity=4);edge=set(np.unique(np.r_[l[0],l[-1],l[:,0],l[:,-1]]))
    out_=np.isin(l,list(edge-{0}))&(ink==0)
    # Links of the chain keep their holes; the light inside the box keeps its white.
    hole=np.isin(l,[k for k in range(1,n) if k not in edge and st[k,4]<260])&(ink==0)
    clear=(out_|hole).astype(np.uint8);clear=cv2.dilate(clear,np.ones((3,3)));a=np.where(clear>0,np.clip((252-lo)/90,0,1),1)
    rgb=np.clip((c-255*(1-a[...,None]))/np.maximum(a[...,None],.05),0,255);p=np.dstack([rgb*a[...,None],a*255])
    ys,xs=np.where(a>.3);k=1.12;M=np.float32([[k,0,320-k*(xs.min()+xs.max())/2],[0,k,628-k*ys.max()]]);t=cv2.warpAffine(p,M,(640,640),flags=cv2.INTER_LINEAR);al=np.maximum(t[...,3:],1)/255
    out[:,i*640:i*640+640]=np.dstack([np.clip(t[...,:3]/al,0,255),t[...,3]]).astype(np.uint8)
cv2.imwrite('unveil-chest.webp',out,[cv2.IMWRITE_WEBP_QUALITY,88]);bg=np.full((640,1280,3),(60,90,60),'f4');al=out[...,3:]/255.;cv2.imwrite('/tmp/chest.png',bg*(1-al)+out[...,:3]*al)
