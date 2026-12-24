# gpt/gm/out(제미나이 그림) -> spr5.js (키 g_이름)
import os,io,base64,json
from PIL import Image
O='gpt/gm/out/';out={}
SK={'bench','wbd','cbox','fpot','barrel'}
for f in sorted(os.listdir(O)):
    n=f[:-4]
    if n in SK: continue
    im=Image.open(O+f)
    if n in('patty','praw','pgr','bat0','bat1','bat2','bun0','bun1','chez','lett','toma','cucu'): im.thumbnail((380,380),Image.LANCZOS)
    b=io.BytesIO();im.save(b,'WEBP',quality=88,method=5);out['g_'+n]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
s='Object.assign(SP,'+json.dumps(out)+');\n'
# 먹을 때 줄어드는 순서(가득→빈 그릇)
for k,e in dict(fr='plate',sp='bowl',fs='bowl',ps='bowl',ts='bowl').items(): s+=f'SP.gx_{k}0=SP.g_{k}2;SP.gx_{k}1=SP.g_{k}1;SP.gx_{k}2=SP.g_{k}0;SP.gx_{k}3=SP.g_{e};\n'
open('spr5.js','w').write(s);print(len(out),len(s)//1024,'KB')
