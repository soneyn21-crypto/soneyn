# Dreamina 워터마크(왼쪽 위 'AI', 오른쪽 아래 'Dreamina AI') 지우기 → webp
import cv2,numpy as np,sys,os
for f in sys.argv[1:]:
    im=cv2.imread(f);H,W=im.shape[:2];g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY).astype(int)
    bl=cv2.medianBlur(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY),201).astype(int)
    m=np.zeros((H,W),np.uint8)
    for (x0,y0,x1,y1) in [(0,0,int(W*.065),int(H*.085)),(int(W*.72),int(H*.88),W,H)]:
        reg=((g[y0:y1,x0:x1]-bl[y0:y1,x0:x1])>7)&(im[y0:y1,x0:x1].min(2)>170)
        m[y0:y1,x0:x1]=reg*255
    m=cv2.dilate(m,np.ones((7,7),np.uint8),iterations=2)
    out=cv2.inpaint(im,m,9,cv2.INPAINT_NS)
    out=cv2.resize(out,(1920,int(H*1920/W)),interpolation=cv2.INTER_AREA)
    o=os.path.splitext(f)[0]+'.webp';cv2.imwrite(o,out,[cv2.IMWRITE_WEBP_QUALITY,82]);print(o,os.path.getsize(o))
