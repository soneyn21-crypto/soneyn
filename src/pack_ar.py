# gpt/ar/out 낱개 + 배경 -> spr4.js (키: a4_이름, bk_이름) + 옛 스티커 그림 교체
import os,io,base64,json,colorsys
import numpy as np,cv2
from PIL import Image
O='gpt/ar/out/';D='gpt/ar/'
def b64(im,q=88):
    b=io.BytesIO();im.save(b,'WEBP',quality=q,method=5);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
def recol(im,h,s=1,v=1,lo=0,hi=1):
    a=np.array(im.convert('RGBA'));hsv=cv2.cvtColor(a[...,:3],cv2.COLOR_RGB2HSV).astype(np.float32)
    n=int(a.shape[0]*hi);hsv[:n,:,0]=h/2;hsv[:n,:,1]=np.clip(hsv[:n,:,1]*s,0,255);hsv[:n,:,2]=np.clip(hsv[:n,:,2]*v,0,255)
    a[...,:3]=cv2.cvtColor(hsv.clip(0,255).astype(np.uint8),cv2.COLOR_HSV2RGB);return Image.fromarray(a)
out={}
BIGK={'cart','chest0','chest1','album0','album1','washo','washc','carousel','ferris','circus','castle','tent'}
HUGE={**{f'{a}{i}':560 for a in ['krice','kpot','kcake'] for i in range(4)},'bldg':760,'hchair':760,'hctray':760,'mgum':900,'mouthbg':900}
for f in sorted(os.listdir(O)):
    n=f[:-4];im=Image.open(O+f)
    if n=='stamp':
        a=np.array(im);k,l,st,_=cv2.connectedComponentsWithStats((a[...,3]>60).astype(np.uint8));m=1+np.argmax(st[1:,4]);a[...,3][l!=m]=0;im=Image.fromarray(a);im=im.crop(im.getbbox())
    z=HUGE.get(n,430 if n.startswith('w_') else 340 if n in BIGK else 280);im.thumbnail((z,z),Image.LANCZOS);out['a4_'+n]=im
b=Image.open(O+'balloon.png')
for i,(h,s,v) in enumerate([(336,.62,1.12),(204,.95,1.05),(46,.95,1.18),(145,.75,.95),(268,.62,1.05),(24,1,1.1)]): out[f'a4_bal{i}']=recol(b,h,s,v,0,.70)
ic=Image.open(O+'icecream.png');w,h=ic.size
a=np.array(ic);hsv=cv2.cvtColor(a[...,:3],cv2.COLOR_RGB2HSV);pink=((hsv[...,0]>160)|(hsv[...,0]<4))&(a[...,3]>30)
k,l,st,_=cv2.connectedComponentsWithStats(pink.astype(np.uint8));m=(l==1+np.argmax(st[1:,4])).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))
sc=a.copy();sc[...,3]=np.where(m>0,sc[...,3],0);sc[...,3]=cv2.GaussianBlur(sc[...,3],(3,3),0);S=Image.fromarray(sc);S=S.crop(S.getbbox());yb=int(np.where(m.any(1))[0].max())
cone=a.copy();m2=cv2.dilate(m,np.ones((5,5),np.uint8));cone[...,3]=np.where(m2>0,0,cone[...,3]);k2,l2,s2,_=cv2.connectedComponentsWithStats((cone[...,3]>120).astype(np.uint8));cone[...,3]=np.where(l2==1+np.argmax(s2[1:,4]),cone[...,3],0);C=Image.fromarray(cone);C=C.crop(C.getbbox());print('scoop',S.size,'cone',C.size,ic.size,yb)
out['a4_cone']=C
for i,(hh,s,v) in enumerate([(340,1,1),(22,1.25,.5),(46,.38,1.06),(158,.62,.92),(270,.62,.86)]): out[f'a4_scoop{i}']=recol(S,hh,s,v)
for q,n in [('jd_star','ckstar'),('jd_bear','ckbear'),('jd_heart','ckheart'),('jd_moon','ckmoon')]:
    f='gpt/k/out/'+q+'.webp'
    if os.path.exists(f):
        im=Image.open(f).convert('RGBA');im.thumbnail((300,300));a=np.array(im).astype(np.float32);a[...,0]*=.93;a[...,1]*=.74;a[...,2]*=.50;out['a4_'+n]=Image.fromarray(a.clip(0,255).astype(np.uint8));print(n,im.size)
js={k:b64(v) for k,v in out.items()}
BG={'forest':'bg_forest','stage':'bg_stage','table':'bg_table','town':'bg_town','farm':'bg_farm','mart':'bg_mart','space':'bg_space','sea':'bg_sea','camp':'x_camp_site','clinic':'x_clinic_room','dessert':'x_dessert_shop','dino':'x_dino_valley','laundry':'x_laundry_room','night':'x_night_street','school':'x_school_yard','sky':'x_sky_meadow','snow':'x_snow_hill','roadtop':'x_roadtop'}
for k,f in BG.items():
    im=Image.open(D+f+'.png').convert('RGB')
    if im.width>1536: im=im.resize((1536,round(im.height*1536/im.width)),Image.LANCZOS)
    js['bk_'+k]=b64(im,84)
# x
# 옛 스티커 그림체 -> 같은 이름에 새 그림
AL={'spray':'spray','sponge':'sponge','shower':'shower','towel':'ftowel','mop':'mop','broom':'broom','vacuum':'vacuum','dust':'dust','burger':'burger','tree':'tree','box':'box','tent':'tent','bfly0':'butterfly','ustar3':'star','soap':'soap','b2_soap':'soap','pizza':'pizza','ball':'soccer','jbc0':'ckbear','jbc1':'ckstar','crown':'crown'}
for q in ['krice','kpot']:
    for i in range(4): AL[f'{q}{i}']=f'{q}{i}'
for q in ['shirt','socks','window']:
    for i in range(4): AL[f'{q}{i}']=f'w_{q}{i}'
for i in range(4): AL[f'bowl{i}']=f'fbowl{i}';AL[f'meal{i}']=f'fbowl{i}';AL[f'bottle{i}']=f'fbot{i}'
for i in range(8): AL[f'germ{i}']=f'gm{i%4}a';AL[f'germx{i}']=f'gm{i%4}b'
import re as _r
src=''.join(open(f).read() for f in ['spr2.js','spr3.js'])
for k in ['ig_tomato','ig_tomato_nl','ig_tomato_lf','pc_tomato0','pc_tomato1','pc_tomato2','pc_tomato3']:
    m=_r.findall(r"(?<![A-Za-z0-9_])[\"']?"+k+r"[\"']?\s*:\s*[\"']data:image/\w+;base64,([^\"']+)",src)
    if not m: continue
    a=np.array(Image.open(io.BytesIO(base64.b64decode(m[-1]))).convert('RGBA'));h=cv2.cvtColor(a[...,:3],cv2.COLOR_RGB2HSV).astype(int);mm=(h[...,0]>150)|(h[...,0]<4);h[...,0]=np.where(mm&(h[...,1]>40),(h[...,0]+np.where(h[...,0]>150,14,3))%180,h[...,0]);h[...,2]=np.where(mm,np.clip(h[...,2]*1.12,0,255),h[...,2]);a[...,:3]=cv2.cvtColor(h.astype(np.uint8),cv2.COLOR_HSV2RGB);js[k]=b64(Image.fromarray(a),90);print(k,a.shape);Image.fromarray(a).save('/tmp/tom.png')
s='// 자동 생성: pack_ar.py\nObject.assign(SP,'+json.dumps(js)+');\n{const AL='+json.dumps(AL)+';for(const k in AL)SP[k]=SP["a4_"+AL[k]]}\n'
open('spr4.js','w').write(s);json.dump(list(AL),open('spr4_alias.json','w'));print(len(js),len(s)//1024,'KB')
