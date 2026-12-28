# 공격 시트의 몸이 서 있는 그림보다 작게 그려진 요리몬을 같은 키, 같은 발자리로 맞추는 값(fit53)을 잰다.
# 쓰기: python3 fit53.py <nyamnyam/play> [check|missing]
import sys,re,json,numpy as np
from PIL import Image
play=sys.argv[1];mode=sys.argv[2] if len(sys.argv)>2 else 'missing'
s=open(play+'/v53-motion.js').read()
f=json.loads(re.search(r'window\.fit53=(\{.*?\});',s,re.S).group(1))
d=json.loads(open(play+'/v53-data.js').read().split('=',1)[1].rstrip().rstrip(';'))
def box(im):
    a=np.array(im.convert('RGBA'))[...,3]>40
    ys=np.where(a.any(1))[0];xs=np.where(a.any(0))[0]
    h,w=a.shape
    return xs[0]/w*100,(xs[-1]+1)/w*100,ys[0]/h*100,(ys[-1]+1)/h*100
def fit(k,st):
    size=d[k]['static'][int(st)-1]
    S=box(Image.open(f'{play}/art/v53/{k}-{st}-{size}.webp'))
    m=Image.open(f'{play}/art/v53/{k}-m{st}.webp');n=d[k]['motion'][st][0]
    M=box(m.crop((0,0,m.width//n,m.height)))
    sc=(S[3]-S[2])/(M[3]-M[2])
    return [round(sc,3),round((S[0]+S[1])/2-(M[0]+M[1])/2*sc,1),round(S[3]-M[3]*sc,1)]
if mode=='check':
    for key in ['0121','0123','0181','1001','1002','1003','0533','0612']:
        if key in f: print(key,f[key],fit(key[:3],key[3]))
else:
    out={}
    for k in d:
        for st in '123':
            if k+st not in f: out[k+st]=fit(k,st)
    print(json.dumps(out,separators=(',',':')))
