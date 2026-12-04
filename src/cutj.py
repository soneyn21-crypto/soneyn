import numpy as np,sys
from PIL import Image,ImageFilter
from scipy import ndimage as ni
D='/home/claude/gpt/j/'
def key(im,T=246):
    a=np.asarray(im.convert('RGB')).astype(int);mn=a.min(2)
    lab,n=ni.label(mn>=T);edge=set(lab[0])|set(lab[-1])|set(lab[:,0])|set(lab[:,-1]);edge.discard(0)
    bg=np.isin(lab,list(edge))
    # soft shadow: near-gray light pixels connected to bg
    sat=a.max(2)-mn;soft=(mn>=205)&(sat<14)
    lab2,_=ni.label(bg|soft);e2=set(np.unique(lab2[bg]));e2.discard(0);sh=np.isin(lab2,list(e2))&~bg
    al=np.where(bg,0,255).astype(float);al[sh]=np.clip((T-mn[sh])/(T-205),0,1)*255
    al=np.asarray(Image.fromarray(al.astype('uint8')).filter(ImageFilter.GaussianBlur(.7))).astype(float)
    al=np.minimum(al,np.where(bg,0,255)+0*al) if False else al
    out=np.dstack([a,al]).astype('uint8');return Image.fromarray(out,'RGBA')
def save(im,name,mx=440,crop=True):
    if crop: im=im.crop(im.getbbox())
    s=mx/max(im.size)
    if s<1: im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    im.save(D+name+'.webp',quality=82,method=6);return im
if __name__=='__main__':
    res=[]
    w=Image.open(D+'wash.png')
    for i,(x0,x1) in enumerate([(30,275),(275,512),(512,765),(765,1010)]):
        res.append(('jw%d'%i,save(key(w.crop((x0,190,x1,800))),'jw%d'%i,mx=520,crop=False)))
    for f,p in [('kimbap','jk'),('bake','jb'),('lunch','jl')]:
        im=Image.open(D+f+'.png')
        for i,(x,y) in enumerate([(0,0),(512,0),(0,512),(512,512)]):
            y0=y+ (80 if y==0 else 20); 
            res.append((p+str(i),save(key(im.crop((x,y0,x+512,y0+440))),p+str(i))))
    W=5;sh=Image.new('RGB',(W*300,4*300),(120,170,220))
    for k,(n,im) in enumerate(res):
        t=im.copy();t.thumbnail((290,290));sh.paste(t,((k%4)*300+5,(k//4)*300+5),t)
    sh.save('/tmp/jsheet.png');print([(n,im.size) for n,im in res])
