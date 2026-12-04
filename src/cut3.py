# 흰 배경 시트 → 깨끗한 투명 그림. 테두리에 닿은 흰 배경만 지우고(물체 안 흰 부분은 살림), 가장자리 흰 번짐 제거.
# 사용: python3 cut3.py 시트 접두어 이름,이름,...   (cut2.py와 같은 이름·순서 규칙)
import sys,os,numpy as np,scipy.ndimage as ni
from PIL import Image,ImageDraw
src,pre=sys.argv[1],sys.argv[2];names=sys.argv[3].split(',') if len(sys.argv)>3 else None;HULL=set(sys.argv[4].split(',')) if len(sys.argv)>4 else set()
im=Image.open(src).convert('RGB');a=np.array(im).astype(float);H,W=a.shape[:2];S=max(H,W)/2048
mn=a.min(2);mx=a.max(2)
cand=(mn>=232)&((mx-mn)<=22)
L,n=ni.label(cand);edge=set(np.unique(np.r_[L[0],L[-1],L[:,0],L[:,-1]]))-{0}
bg=np.isin(L,list(edge))
# 큰 흰 덩어리(배경 일부가 물체 사이에 갇힌 것)도 배경으로
sz=ni.sum(cand,L,range(1,n+1))
for q in range(1,n+1):
    if sz[q-1]>H*W*.02:bg|=(L==q)
fg=~bg;fg=ni.binary_opening(fg,iterations=max(1,int(2*S)))
# 글자(어두운 회색 작은 덩어리)·워터마크 빼기
l,k=ni.label(fg);ob=ni.find_objects(l);keep=np.zeros_like(fg)
for q in range(1,k+1):
    sl=ob[q-1];m=l[sl]==q;s=m.sum()
    if s<300*S*S:continue
    px=a[sl][m];sat=(px.max(1)-px.min(1)).mean()
    if s<9000*S*S and px.max(1).mean()<150 and sat<45:continue
    cy,cx=(sl[0].start+sl[0].stop)/2/H,(sl[1].start+sl[1].stop)/2/W
    if s<20000*S*S and px.min(1).mean()>215 and sat<20 and ((cy<.12 and cx<.12) or (cy>.85 and cx>.7)):continue   # 구석 워터마크
    keep[sl]|=m
keep=ni.binary_fill_holes(keep)
cl=ni.binary_dilation(keep,iterations=int(16*S)+2);LL,NN=ni.label(cl);obs=ni.find_objects(LL)
boxes=[(obs[q-1],q) for q in range(1,NN+1) if (LL[obs[q-1]]==q).sum()>30000*S*S]
boxes.sort(key=lambda b:(b[0][0].start+b[0][0].stop)/2);rows=[]
for b in boxes:
    cy=(b[0][0].start+b[0][0].stop)/2
    if rows and abs(cy-rows[-1][0])<H*.08:rows[-1][1].append(b)
    else:rows.append([cy,[b]])
order=[b for r in rows for b in sorted(r[1],key=lambda b:b[0][1].start)]
os.makedirs('gpt/s/out',exist_ok=True);prev=Image.new('RGB',(max(1,len(order))*130,150),'#3a6');dr=ImageDraw.Draw(prev)
for i,(sl,q) in enumerate(order):
    m=(LL[sl]==q)&keep[sl]
    px=a[sl][m]
    if pre in ('ic1_','ic2_') and (px.min(1)>212).mean()>.28:                                  # 흰 원판 위 아이콘: 흰 판은 버리고 색 있는 그림만
        cc=a[sl];col=((cc.max(2)-cc.min(2))>40)|(cc.min(2)<110);m2=ni.binary_fill_holes(ni.binary_opening(col&m,iterations=int(2*S)+1))
        l2,k2=ni.label(m2)
        if k2:
            ss=ni.sum(m2,l2,range(1,k2+1));m2=np.isin(l2,[i+1 for i,v in enumerate(ss) if v>=ss.max()*.06])
        if m2.sum()>m.sum()*.05:m=m2
    if names and i<len(names) and names[i] in HULL:
        from skimage.morphology import convex_hull_image
        m=convex_hull_image(m)
    m=ni.binary_erosion(m,iterations=max(1,int(1.5*S)))          # 흰 번짐 한 겹 깎기
    d=ni.distance_transform_edt(m);al=np.clip(d/(1.6*S+.6),0,1)
    c=a[sl].copy()
    # 가장자리 색 되살리기(흰색 섞인 것 빼기)
    e=(al>0)&(al<1);aa=np.maximum(al[...,None],.35);c=np.where(e[...,None],np.clip((c-(1-aa)*255)/aa,0,255),c)
    ys,xs=np.nonzero(m);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    o=Image.fromarray(np.dstack([c[y0:y1,x0:x1],al[y0:y1,x0:x1]*255]).astype('uint8'),'RGBA');o.thumbnail((560,560),Image.LANCZOS)
    nm=(names[i] if names and i<len(names) else f'{i}');o.save(f'gpt/s/out/{pre}{nm}.webp',quality=90,method=6)
    t=o.copy();t.thumbnail((124,124));prev.paste(t,(i*130+3,3),t);dr.text((i*130+4,132),f'{i}:{nm}',fill='white')
prev.save(f'/tmp/prev3_{pre}.png');print(pre,len(order))
