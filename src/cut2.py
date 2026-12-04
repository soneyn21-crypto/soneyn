# 흰 배경 캐릭터 시트(글자 이름표 포함, 4배본) → 덩어리별 잘라 내기. 사용: python3 cut2.py 시트_4.png 출력접두어 [이름,...]
import sys,os,numpy as np,scipy.ndimage as ni
from PIL import Image,ImageDraw
src,pre=sys.argv[1],sys.argv[2];names=sys.argv[3].split(',') if len(sys.argv)>3 else None
a=np.array(Image.open(src).convert('RGB')).astype(int);H,W=a.shape[:2]
mn=a.min(2);mx=a.max(2);bg=(mn>=236)&((mx-mn)<20);fg=~bg
l,n=ni.label(fg);sz=ni.sum(fg,l,range(1,n+1));objs=ni.find_objects(l)
keep=np.zeros_like(fg)
for q in range(1,n+1):
    s=sz[q-1]
    if s<80:continue
    sl=objs[q-1];m=l[sl]==q;px=a[sl][m];sat=(px.max(1)-px.min(1)).mean()
    if s<9000 and px.max(1).mean()<150 and sat<45:continue   # 글자
    keep[sl]|=m
cl=ni.binary_dilation(keep,iterations=18);L,N=ni.label(cl);ob=ni.find_objects(L)
boxes=[]
for q in range(1,N+1):
    sl=ob[q-1];area=(L[sl]==q).sum()
    if area<60000:continue
    boxes.append((sl,q))
# 줄 단위 정렬
boxes.sort(key=lambda b:(b[0][0].start+b[0][0].stop)/2)
rows=[];
for b in boxes:
    cy=(b[0][0].start+b[0][0].stop)/2
    if rows and abs(cy-rows[-1][0])<H*.08:rows[-1][1].append(b)
    else:rows.append([cy,[b]])
order=[b for r in rows for b in sorted(r[1],key=lambda b:b[0][1].start)]
os.makedirs('gpt/s/out',exist_ok=True);prev=Image.new('RGB',(len(order)*130,150),'#cde');dr=ImageDraw.Draw(prev)
for i,(sl,q) in enumerate(order):
    m=(L[sl]==q)&keep[sl];m=ni.binary_fill_holes(ni.binary_closing(m,iterations=2))&(m|ni.binary_erosion(m,iterations=3))
    d=ni.distance_transform_edt(m);al=np.clip(d/2.2,0,1)
    ys,xs=np.nonzero(m);sub=a[sl][ys.min():ys.max()+1,xs.min():xs.max()+1];alp=al[ys.min():ys.max()+1,xs.min():xs.max()+1]
    o=Image.fromarray(np.dstack([sub,(alp*255).astype(int)]).astype('uint8'),'RGBA');o.thumbnail((560,560),Image.LANCZOS)
    nm=(names[i] if names and i<len(names) else f'{i}');o.save(f'gpt/s/out/{pre}{nm}.webp',quality=90,method=6)
    t=o.copy();t.thumbnail((124,124));prev.paste(t,(i*130+3,3),t);dr.text((i*130+4,132),f'{i}:{nm}',fill='black')
prev.save(f'/tmp/prev_{pre}.png');print(len(order))
