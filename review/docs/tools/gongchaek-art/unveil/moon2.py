import cv2,numpy as np
exec(open('/tmp/moon.py').read().split("rows=")[0])
def moon(p,tint,rim=9):
    im=cv2.imread(p,-1).astype('f4');a=im[...,3]/255;rgb=im[...,:3]/255
    hi=rgb.max(2);lo=rgb.min(2);m=(hi*a).sum()/a.sum();need=float(np.clip((.62-m)/.2,0,1))
    sat=np.clip((hi-lo-.1)/.16,0,1)*np.clip(hi/.3,0,1)
    t=np.array(tint[::-1],'f4')/255
    k=np.interp(hi,[0,.08,.2,.35,.55,.8,1],[.09,.2,.36,.6,.86,.98,1]).astype('f4')[...,None]
    # deep shade is the skin's own colour at its richest, then it pales toward white
    w=np.clip((k-.5)/.5,0,1);tt=t*.72+t.mean()*.28;ink=tt*np.minimum(1,k*1.35)*(1-w)+ (t*.12+.88)*w*np.maximum(k,.8)
    col=np.clip(rgb*(1.18+.5*(1-hi[...,None])),0,1)
    out=ink*(1-sat[...,None])+col*sat[...,None];out=rgb*(1-need)+out*need
    up=np.zeros_like(a)
    for n in range(1,rim+1):
        M=np.float32([[1,0,n*.75],[0,1,n]]);up=np.maximum(up,(1-cv2.warpAffine(a,M,a.shape[::-1]))*(1-(n-1)/rim*.6))
    e=(np.minimum(1,up*1.25)*a*need*.95)[...,None];out=out*(1-e)+(t*.15+.85)*e
    return np.dstack([out,a]),m
rows=[('runArt-18',(124,116,226)),('runArt-19',(232,150,96)),('runArt-17',(110,150,215)),('coatArt-dragonLord',(118,92,226)),('coatArt-reaper',(62,152,206)),('coatArt-wildTiger',(232,138,84)),('coatArt-awakened',(140,128,226)),('coatArt-ashWolf',(112,150,205))]
exec("W=[]\n"+open('/tmp/moon.py').read().split("W=[]\n")[1])
