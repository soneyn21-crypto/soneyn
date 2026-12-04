import re,base64,io,sys,json
from PIL import Image
import numpy as np
from scipy import ndimage as nd
from skimage.segmentation import watershed
from skimage.morphology import h_maxima
def split(im,H=7,minpx=1400):
    """굵은 선 사이의 큰 영역을 잘록한 곳에서 나누고, 나눈 자리에 회색 선을 그려 넣는다."""
    a=np.asarray(im.convert('L')).copy();free=nd.minimum_filter(a,size=3)>=235
    dist=nd.distance_transform_edt(free);ds=nd.gaussian_filter(dist,1.2)
    mk,_=nd.label(h_maxima(ds,H)&free);lab=watershed(-ds,mk,mask=free)
    # 너무 작은 조각은 이웃에 합침
    sz=np.bincount(lab.ravel());small=[i for i in range(1,len(sz)) if sz[i]<minpx]
    if small:
        keep=mk.copy();keep[np.isin(lab,small)&(mk>0)]=0
        # 원래 영역(선으로 막힌)마다 최소 하나의 표식은 남김
        reg,_=nd.label(free);has=np.unique(reg[keep>0]);
        for r in np.unique(reg[free]):
            if r not in has:
                m=(reg==r);i=np.argmax(np.where(m,ds,-1));keep.flat[i]=mk.max()+1+r
        lab=watershed(-ds,keep,mask=free)
    b=np.zeros_like(free)
    b[:,:-1]|=(lab[:,:-1]!=lab[:,1:])&(lab[:,:-1]>0)&(lab[:,1:]>0);b[:-1,:]|=(lab[:-1,:]!=lab[1:,:])&(lab[:-1,:]>0)&(lab[1:,:]>0)
    b=nd.binary_dilation(b,iterations=1)
    out=a.copy();out[b&(a>200)]=150
    return Image.fromarray(out),int(len(np.unique(lab))-1)
if __name__=='__main__':
    s=open('sk.js').read();d=dict(re.findall(r'"(s\d+)": ?"data:image/png;base64,([^"]+)"',s))
    ks=sys.argv[1:] or ['s000','s022','s112','s131']
    sh=Image.new('RGB',(640*len(ks),561*2),'white')
    for i,k in enumerate(ks):
        im=Image.open(io.BytesIO(base64.b64decode(d[k]))).convert('L').resize((640,561),Image.LANCZOS)
        o,n=split(im);print(k,n);sh.paste(im,(i*640,0));sh.paste(o,(i*640,561))
    sh.save('/tmp/split.png')
