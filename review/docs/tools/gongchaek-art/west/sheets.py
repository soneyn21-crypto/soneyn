# python3 sheets.py plates폴더 out폴더 → 장별 시트를 줄별 여백으로 9칸 잘라 432×576 으로 맞추고 3×3 으로 다시 붙인 west-N.webp(1296×1728)
import sys,os,numpy as np
from PIL import Image
src,out=sys.argv[1:3];os.makedirs(out,exist_ok=True);CW,CH=432,576
def bands(v,th=0.035,minlen=5):
    o=[];s=None
    for i,x in enumerate(v):
        if x<th and s is None:s=i
        if x>=th and s is not None:
            if i-s>=minlen:o.append((s,i))
            s=None
    if s is not None and len(v)-s>=minlen:o.append((s,len(v)))
    return o
def cuts(v,L,n=3):
    b=[(a,c) for a,c in bands(v) if L*0.15<a<L*0.85]
    # 가운데 근처의 가장 넓은 여백 n-1 개
    pick=[]
    for k in range(1,n):
        c=L*k/n;near=[x for x in b if abs((x[0]+x[1])/2-c)<L*0.12]
        if not near:return None
        pick.append(max(near,key=lambda x:x[1]-x[0]))
    return pick
for n in range(1,10):
    f=f'{src}/ch{n}.png'
    if not os.path.exists(f):print(n,'없음');continue
    im=Image.open(f).convert('RGB');g=np.array(im.convert('L'))<110
    rc=cuts(g.mean(1),im.height)
    if not rc:print(n,'줄 여백 못 찾음');continue
    ys=[0]+[v for a,b in rc for v in (a,b)]+[im.height]
    sh=Image.new('RGB',(CW*3,CH*3),(239,227,191));ok=True
    for r in range(3):
        y0,y1=ys[r*2],ys[r*2+1];cc=cuts(g[y0:y1].mean(0),im.width)
        if not cc:print(n,r,'칸 여백 못 찾음');ok=False;break
        xs=[0]+[v for a,b in cc for v in (a,b)]+[im.width]
        for c in range(3):
            cell=im.crop((xs[c*2],y0,xs[c*2+1],y1))
            # 비율을 지키며 칸을 가득 채우고 가운데를 자른다
            s=max(CW/cell.width,CH/cell.height);cell=cell.resize((round(cell.width*s),round(cell.height*s)),Image.LANCZOS)
            l=(cell.width-CW)//2;t=(cell.height-CH)//2;sh.paste(cell.crop((l,t,l+CW,t+CH)),(c*CW,r*CH))
    if ok:sh.save(f'{out}/west-{n}.webp',quality=86,method=6);print(n,'ok',os.path.getsize(f'{out}/west-{n}.webp')//1024,'KB')
