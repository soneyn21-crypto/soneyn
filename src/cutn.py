# gpt/n/*.png(흰 배경 시트) + sr/*_4.png(4배) → gpt/n/out/*.webp → spr3.js (build.sh에서 spr2 뒤에 붙음)
import numpy as np,os,base64,io
from PIL import Image,ImageFilter
from scipy import ndimage as ni
N='/home/claude/gpt/n/';O=N+'out/';os.makedirs(O,exist_ok=True)
def mask(a,T=250,holes=True,shadow=True):
    mn=a.min(2);cand=ni.binary_opening(mn>=T,structure=np.ones((5,5)))
    lab,n=ni.label(cand);edge=set(lab[0])|set(lab[-1])|set(lab[:,0])|set(lab[:,-1]);edge.discard(0)
    bg=np.isin(lab,list(edge));bg=ni.binary_dilation(bg,iterations=2)&(mn>=T-6);fg=~bg
    if holes:
        pure=ni.binary_opening(mn>=253,structure=np.ones((3,3)));l,n=ni.label(pure&fg)
        if n:
            sz=ni.sum(pure&fg,l,range(1,n+1));big=np.isin(l,[i+1 for i,s in enumerate(sz) if s>=30]);fg&=~(ni.binary_dilation(big,iterations=1)&(mn>=246))
    else: fg=ni.binary_fill_holes(fg)
    l,n=ni.label(fg);sz=ni.sum(fg,l,range(1,n+1));tot=sz.sum();keep=np.zeros_like(fg)
    for i,s in enumerate(sz):
        m=l==i+1
        if s<max(40,tot*.004): continue                      # 부스러기
        if (m[0].any() or m[-1].any() or m[:,0].any() or m[:,-1].any()) and s<tot*.5: continue
        keep|=m
    if shadow:
        ys=np.where(keep.any(1))[0]
        if len(ys):
            y0,y1=ys[0],ys[-1];yy=np.mgrid[:a.shape[0],:a.shape[1]][0];sat=a.max(2)-mn
            soft=keep&(mn>=228)&(sat<14)&(yy>y1-(y1-y0)*.12);l3,_=ni.label(soft|~keep);ids=set(np.unique(l3[~keep]));ids.discard(0);keep&=~(np.isin(l3,list(ids))&soft)
            keep=ni.binary_opening(keep,structure=np.ones((3,3)))
    return keep
def cut(sheet,box,name,mx,**kw):
    eb=kw.pop('eb',False)
    pad=kw.pop('pad',0);box=(box[0],max(0,box[1]-pad),box[2],min(1,box[3]+pad))
    lo=Image.open(N+sheet+'.png').convert('RGB');hi=Image.open('/home/claude/sr/'+sheet+'_4.png').convert('RGB');W,H=lo.size
    b=(round(box[0]*W),round(box[1]*H),round(box[2]*W),round(box[3]*H));a=np.asarray(lo.crop(b)).astype(int);src=Image.open(N+sheet+'.png')
    dark=False
    if src.mode in('RGBA','LA') and np.asarray(src.getchannel('A')).min()<200:      # 이미 투명 배경인 시트는 그 투명도를 그대로 씀
        dark=True
        k=np.asarray(src.getchannel('A').crop(b))>128;l,n=ni.label(k);sz=ni.sum(k,l,range(1,n+1));k=np.isin(l,[i+1 for i,q in enumerate(sz) if q>=max(40,sz.sum()*.004)])
    else: k=mask(a,**kw)
    h=np.asarray(hi.crop(tuple(v*4 for v in b))).astype(np.uint8)
    al=np.asarray(Image.fromarray((k*255).astype('uint8')).resize((h.shape[1],h.shape[0]),Image.BICUBIC).filter(ImageFilter.GaussianBlur(2))).astype(float)/255
    hard=al>.5
    # 가장자리에 남은 배경 얼룩 제거: 바깥에서부터 가장자리 띠(10px) 안의 배경색(흰 시트=희끗한 색, 투명 시트=검은 색) 픽셀을 깎아 냄
    hi=h.astype(int);mnh=hi.min(2);mxh=hi.max(2)
    bgl=((mxh<=26) if dark else ((mnh>=232)&((mxh-mnh)<26)))
    band=hard&~ni.binary_erosion(hard,iterations=10)
    grow=ni.binary_propagation(ni.binary_dilation(~hard,iterations=1),mask=(~hard)|(band&bgl))
    hard=hard&~grow;hard=ni.binary_opening(hard,structure=np.ones((3,3)))
    if eb:      # 칸이 맞붙은 시트: 위아래 가장자리에서 이어진 배경색 주머니를 통째로 걷어 냄
        sd=np.zeros_like(hard);sd[:3]=1;sd[-3:]=1;mk=(~hard)|bgl;hard=hard&~ni.binary_propagation(sd&mk,mask=mk);hard=ni.binary_opening(hard,structure=np.ones((5,5)))
    # 위아래 칸에서 넘어온 조각: 구멍 메우기 전에 떼어 냄(안 그러면 조각과 본체 사이 흰 틈이 구멍으로 메워짐)
    d2=(np.hypot(*np.mgrid[-8:9,-8:9])<=8);cr=ni.binary_opening(hard,structure=d2);lc,nc=ni.label(cr)
    if nc>1:
        szc=ni.sum(cr,lc,range(1,nc+1));big=szc.max();E_=6
        for q in range(1,nc+1):
            m_=lc==q
            if szc[q-1]<big*.2 and (m_[:E_].any() or m_[-E_:].any()): hard=hard&~ni.binary_dilation(m_,structure=d2,iterations=2)
    edge_=np.zeros_like(hard);edge_[:3]=1;edge_[-3:]=1;lt,nt=ni.label(hard&~ni.binary_dilation(cr,structure=d2))
    for q in set(lt[edge_&(lt>0)].ravel()): hard=hard&~(lt==q)      # 가장자리에 닿은 가는 찌꺼기
    hard=ni.binary_fill_holes(hard) if kw.get('holes',True)==False else hard
    # 칸 경계선(옅은 점선) 찌꺼기: 자른 칸 가장자리 근처의 가늘고 희끗한 돌기를 없앰
    yy,xx=np.mgrid[0:hard.shape[0],0:hard.shape[1]];ez=max(24,int(min(hard.shape)*.07));zone=(yy<ez)|(yy>=hard.shape[0]-ez)|(xx<ez)|(xx>=hard.shape[1]-ez)
    disc=(np.hypot(*np.mgrid[-12:13,-12:13])<=12);core=ni.binary_dilation(ni.binary_opening(hard,structure=disc),iterations=5)
    hard=hard&~(hard&~core&zone);hard=ni.binary_opening(hard,structure=np.ones((3,3)))
    l,n=ni.label(hard)
    if n>1:
        sz=ni.sum(hard,l,range(1,n+1));hard=np.isin(l,[i+1 for i,q in enumerate(sz) if q>=max(200,sz.sum()*.003)])
    inner=ni.binary_erosion(hard,iterations=4);idx=ni.distance_transform_edt(~inner,return_distances=False,return_indices=True)
    rgb=h[idx[0],idx[1]];rgb[inner]=h[inner];d=ni.distance_transform_edt(~ni.binary_erosion(hard,iterations=2));alpha=np.clip(1-d/2.4,0,1)
    im=Image.fromarray(np.dstack([rgb,(alpha*255).astype('uint8')]),'RGBA');im=im.crop(im.getbbox());s=mx/max(im.size)
    if s<1: im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    im.save(O+name+'.webp',quality=86,method=6);print(name,im.size,os.path.getsize(O+name+'.webp'));return im
J=[('food1',(.05,.07,.30,.27),'ig_sausage',640,{}),('food1',(.07,.29,.28,.49),'ig_banana',640,{}),('food1',(.06,.51,.28,.75),'pizza',600,{}),('food1',(.06,.79,.285,.95),'ig_wiener',640,{}),
 ('food1',(.36,.10,.565,.25),'hamsl',520,{}),('food1',(.565,.10,.675,.24),'hamdc',360,{}),('food1',(.365,.33,.572,.46),'bansl',520,{}),('food1',(.735,.47,.95,.76),'pizza_hot',640,{}),
 ('egg1',(.725,.33,.955,.67),'egg_fry',520,dict(holes=False,shadow=False)),('egg1',(.045,.31,.285,.67),'egg_two',480,dict(holes=False,shadow=False)),('egg1',(.305,.31,.465,.67),'egg_crk',420,dict(holes=False,shadow=False)),('egg1',(.485,.25,.715,.72),'egg_open',560,dict(holes=False,shadow=False))]
CX=[0,.1715,.335,.495,.66,.83,1];RY=[.02,.247,.488,.74,.98]
KN=[['a_pan','a_pot','a_potw','a_board','a_plate','a_gbowl'],['a_knife','a_spatula','a_ladle','a_wspoon','a_whisk','a_spoon'],['a_blender','a_juicer','a_wjug','a_oil','a_milk','a_spoonrice'],['a_flour','a_ricebowl','a_yogurt','a_sugar','a_salt','a_butter']]
for r in range(4):
    for c in range(6): J.append(('kit1',(CX[c],RY[r],CX[c+1],RY[r+1]),KN[r][c],520,dict(holes=False,shadow=False)))
VR=[.005,.12,.225,.343,.462,.598,.714,.845,.985];VN=['carrot','cucumber','potato','onion','apple','kiwi','orange','strawberry']
for r,k in enumerate(VN):
    y0=VR[r];y1=VR[r+1]
    J.append(('veg1',(.15,y0,.31,y1),'ig_'+k,560,dict(holes=False,shadow=False,eb=True)));J.append(('veg1',(.375,y0,.61,y1),'sl_'+k,520,dict(holes=False,shadow=False,eb=True)));J.append(('veg1',(.65,y0,.86,y1),'dc_'+k,420,dict(holes=False,shadow=False,eb=k not in('onion','potato'))))
KR=[(.01,.315),(.36,.49),(.54,.66),(.675,.985)];KBN=[['kb0','kb1','kb2','kb3'],['kf_dan','kf_ham','kf_car','kf_spi'],['kf_egg','kf_bur','kf_crab','kf_cuc'],['kb4','kb5','kb_roll','kb_pc']]
for r in range(4):
    for c in range(4): J.append(('kb1',(c*.25,KR[r][0],(c+1)*.25,KR[r][1]),KBN[r][c],640 if r in(0,3) else 520,dict(holes=False,shadow=False)))
import sys
ims=[cut(s,b,n,mx,**kw) for s,b,n,mx,kw in J if '--only' not in sys.argv or s==sys.argv[sys.argv.index('--only')+1]] if '--skip' not in sys.argv else []
sh=Image.new('RGB',(4*300,4*230),(120,170,255))
for i,im in enumerate(ims):
    t=im.copy();t.thumbnail((285,215));sh.paste(t,((i%4)*300+8,(i//4)*230+5),t)
sh.save('/tmp/cutn.png')
USE=['ig_sausage','ig_banana','pizza','egg_fry','egg_two','egg_crk','egg_open','hamdc','hamsl','bansl']+[n for r in KN for n in r]+[p+k for k in VN for p in ('ig_','sl_','dc_')]+[n for r in KBN for n in r]+['ig_kimbap']
open('/home/claude/spr3.js','w').write('Object.assign(SP,{'+','.join(f"{n}:'data:image/webp;base64,{base64.b64encode(open(O+n+'.webp','rb').read()).decode()}'" for n in USE)+'});\n')
