# Arena 소품 시트(투명 바탕) 자르기 → gpt/pr/out, spr6.js(p_*)
import cv2,numpy as np,os,io,base64,json
from scipy import ndimage as nd
from PIL import Image
N={1:'pit0 pit1 pit2 lcup sugar wspoon lsign wbowl coin tv crate shelf'.split(),
2:'thermo steth tissue bottle msp0 msp1 patch xray cotton roll crutch hotpack'.split(),
3:'wcan soil soilh sprout door0 door1 tmach blanket hydrant dock pad medal'.split(),
4:'mud1 mud2 mud3 snowb dia0 dia1 cushion mat dough0 dough1 pin board'.split()}
import sys
PK='--pack' in sys.argv;P=[f[:-4] for f in sorted(os.listdir('gpt/pr/out')) if f[:-4] not in('wspoonh','cotton2','tiss')] if PK else []
for s,names in ({} if PK else N).items():
    im=cv2.imread(f'gpt/pr/p{s}.png',cv2.IMREAD_UNCHANGED);h,w=im.shape[:2]
    if im.shape[2]==3: print(s,'알파 없음');continue
    a=im[...,3];m=nd.binary_dilation(a>60,iterations=5);lab,n=nd.label(m);sz=nd.sum(a>60,lab,range(1,n+1));cm=nd.center_of_mass(a>60,lab,range(1,n+1))
    main=[i for i in range(n) if sz[i]>h*w*.0016]
    # 작은 조각(진흙 방울 등)은 가장 가까운 칸에
    cell={}
    for i in range(n):
        if sz[i]<30: continue
        y,x=cm[i];cell.setdefault((min(2,int(y/h*3)),min(3,int(x/w*4))),[]).append(i+1)
    print(s,(w,h),len(cell))
    for (r,c),ids in cell.items():
        k=names[r*4+c];mk=np.isin(lab,ids);ys,xs=np.where(mk&(a>40));y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
        o=im[y0:y1,x0:x1].copy();A=(o[...,3].astype(float)*mk[y0:y1,x0:x1]);A=np.where(A<24,0,A);o[...,3]=A.astype(np.uint8)
        cv2.imwrite(f'gpt/pr/out/{k}.png',o);P.append(k)
P+=['wspoonh','cotton2','tiss'];out={}
for k in P:
    im=Image.open(f'gpt/pr/out/{k}.png');b=io.BytesIO();im.save(b,'WEBP',quality=88,method=5);out['p_'+k]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
open('spr6.js','w').write('Object.assign(SP,'+json.dumps(out)+');\nSP.p_sz='+json.dumps({k:Image.open(f'gpt/pr/out/{k}.png').size for k in P})+';\n');print(len(P),os.path.getsize('spr6.js')//1024,'KB')
S=Image.new('RGB',(8*190,-(-len(P)//8)*190),(120,150,190))
for i,k in enumerate(P):
    im=Image.open(f'gpt/pr/out/{k}.png');im.thumbnail((180,180));S.paste(im,((i%8)*190,(i//8)*190),im)
S.save('/tmp/pr.png');print({k:Image.open(f'gpt/pr/out/{k}.png').size for k in P})
