import sys,cv2,numpy as np
sys.path.insert(0,"/home/claude/nyam-ops/tools/nyam-parts")
from PIL import Image
import cut
def crop900(im):
  im=im.crop(im.getchannel("A").point(lambda v:255*(v>24)).getbbox());s=900/max(im.size);return np.array(im.resize((round(im.width*s),round(im.height*s)),3))
def fit(n,pad=0):
  o=cut.load(n);h,w=o.shape[:2];s=np.array(Image.open(f"{n}-3.png"));t=s[...,3].astype(np.float32);oa=o[...,3].astype(np.float32)
  # 원화의 자리로 옮기는 크기와 위치: 윤곽과 밝기선이 가장 겹치는 값
  g=lambda a:cv2.GaussianBlur(cv2.Canny(cv2.cvtColor((a[...,:3]*(a[...,3:]/255.)).astype(np.uint8),cv2.COLOR_RGB2GRAY),60,160).astype(np.float32),(0,0),5)
  ys,xs=np.where(t>24);k0=w/(xs.max()-xs.min());M=np.float32([[k0,0,-xs.min()*k0],[0,h/(ys.max()-ys.min()),-ys.min()*h/(ys.max()-ys.min())]])
  s2=cv2.warpAffine(s,M,(w,h),flags=cv2.INTER_AREA)
  a=g(o);b=g(s2);W=np.eye(2,3,dtype=np.float32)
  try:cc,W=cv2.findTransformECC(a,b,W,cv2.MOTION_AFFINE,(3,200,1e-6),None,9)
  except cv2.error as e:cc=0
  A=np.vstack([M,[0,0,1]]);B=np.vstack([W,[0,0,1]]);T=np.linalg.inv(np.linalg.inv(A)@B)[:2]
  T=np.float32(T);T[:,2]+=pad;T0=T.copy();T0[:,2]-=pad;r=cv2.warpAffine(s,T0,(w,h),flags=cv2.INTER_AREA)
  # 투명 가장자리 색이 번지지 않게 색을 미리 곱해 줄인다
  z=s.astype(np.float32);z[...,:3]*=z[...,3:]/255;z=cv2.GaussianBlur(z,(0,0),.45);z=cv2.warpAffine(z,T,(w+2*pad,h+2*pad),flags=cv2.INTER_LINEAR);full=np.dstack([np.clip(z[...,:3]/np.maximum(z[...,3:]/255,.004),0,255),z[...,3]]).astype(np.uint8)
  i=((r[...,3]>100)&(oa>100)).sum()/((r[...,3]>100)|(oa>100)).sum();print(n,'상관',round(float(cc),3),'겹침',round(float(i),3),np.round(W,3).tolist());return (o,full) if pad else (o,r)
if __name__=="__main__":
  rows=[]
  for n in(103,104,106):
    o,r=fit(n);h,w=o.shape[:2];e=cv2.Canny(o[...,3],60,160)>0;v=np.full((h,w,3),(96,120,79),np.float32);al=r[...,3:]/255.;v=v*(1-al)+r[...,:3]*al;v[cv2.dilate(e.astype(np.uint8),np.ones((3,3)))>0]=(255,0,0);q=np.zeros((900,900,3),np.uint8);q[:h,:w]=v;rows.append(q)
  Image.fromarray(np.hstack(rows)).resize((1500,500)).save("al.jpg")
