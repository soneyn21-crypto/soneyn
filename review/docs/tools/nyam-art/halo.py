# python3 halo.py scan <files...>   : 그림마다 "바깥 테두리에 붙은 흰 찌꺼기"를 잰다 (배경을 덜 지운 그림 찾기)
# python3 halo.py fix <files...>    : 투명한 곳에서 이어진 흰 찌꺼기만 지운다. 진한 외곽선 안쪽의 흰색(이빨, 털, 김)은 닿지 않는다.
# 흰 찌꺼기 = 거의 순백(세 값 모두 232 이상, 색 차이 18 미만)이고 투명한 곳과 이어져 있는 불투명 픽셀.
import sys,numpy as np,cv2
from PIL import Image
def halo(a):
    al=a[...,3];rgb=a[...,:3].astype(int);white=(rgb.min(2)>=232)&((rgb.max(2)-rgb.min(2))<18)&(al>40)
    clear=al<=40
    # 투명한 곳에서 흰 픽셀을 따라 번져 간다
    seed=cv2.dilate(clear.astype(np.uint8),np.ones((3,3),np.uint8))>0
    reach=seed&white;k=np.ones((3,3),np.uint8)
    for _ in range(60):
        grow=(cv2.dilate(reach.astype(np.uint8),k)>0)&white
        if grow.sum()==reach.sum():break
        reach=grow
    return reach,clear
def measure(a):
    reach,clear=halo(a);al=a[...,3]
    edge=(cv2.dilate(clear.astype(np.uint8),np.ones((5,5),np.uint8))>0)&(al>40)
    return int(reach.sum()),float(reach.sum())/max(1,int(edge.sum()))
if __name__=="__main__":
    mode,files=sys.argv[1],sys.argv[2:];rows=[]
    if mode in("pockets","glow","check","rim","seal"):files=[]
    for f in files:
        try:im=Image.open(f).convert("RGBA")
        except Exception:continue
        a=np.asarray(im).copy();n,r=measure(a)
        if mode=="scan":rows.append((r,n,f));continue
        if n<40:print("그대로",f,round(r,3));continue
        reach,_=halo(a);a[reach,3]=0
        # 지운 자리와 맞닿은 밝은 반투명 테두리 한 겹을 눌러 준다
        near=(cv2.dilate(reach.astype(np.uint8),np.ones((3,3),np.uint8))>0)&~reach&(a[...,3]>0);lum=a[...,:3].astype(int).mean(2)
        soft=near&(lum>205);a[soft,3]=(a[soft,3]*np.clip((255-lum[soft])/50,0,1)).astype(np.uint8)
        Image.fromarray(a).save(f,quality=92,method=6,lossless=False,exact=True) if f.endswith(".webp") else Image.fromarray(a).save(f)
        print("고침",f,round(r,3),"→",round(measure(np.asarray(Image.open(f).convert("RGBA")))[1],3))
    if mode=="scan":
        for r,n,f in sorted(rows,reverse=True):
            if r>=.03:print(round(r,3),n,f)
        print("본 그림",len(rows),"흰 테두리 의심(6% 이상)",sum(1 for r,_,_ in rows if r>=.06))

# python3 halo.py pockets <files...> : 깃털이나 불꽃 사이에 갇힌 배경 조각까지 지운다. 푸른 기가 도는 흰색(붉은 값 - 푸른 값 < 26)만 지우므로
# 크림색 깃털과 만두는 남는다. 그림마다 눈으로 확인하고 쓸 것(092 봉황 2단계에 씀).
def pockets(f):
    im=Image.open(f).convert("RGBA");a=np.asarray(im).copy();rgb=a[...,:3].astype(int);al=a[...,3]
    m=(rgb.min(2)>=222)&((rgb[...,0]-rgb[...,2])<26)&(al>60)
    cell=min(im.size);least=max(4,int(18*(cell/364)**2))
    n,lab,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8),4);kill=np.zeros_like(m)
    for i in range(1,n):
        if st[i,4]>=least:kill|=lab==i
    a[kill,3]=0
    near=(cv2.dilate(kill.astype(np.uint8),np.ones((3,3),np.uint8))>0)&~kill&(a[...,3]>0);lum=a[...,:3].astype(int).mean(2)
    soft=near&(lum>215);a[soft,3]=(a[soft,3]*np.clip((255-lum[soft])/45,0,1)).astype(np.uint8)
    Image.fromarray(a).save(f,quality=92,method=6,exact=True);print("조각 지움",f,int(kill.sum()))
if __name__=="__main__" and sys.argv[1]=="pockets":
    for f in sys.argv[2:]:pockets(f)

# python3 halo.py glow <files...> : 그림 둘레에 반투명하게 남은 희끄무레한 띠를 지운다. 불투명한 흰 부분(모자, 털)은 닿지 않는다.
def glow(f):
    im=Image.open(f).convert("RGBA");a=np.asarray(im).copy();rgb=a[...,:3].astype(int);al=a[...,3].astype(int)
    pale=((rgb.max(2)-rgb.min(2))<40)&(rgb.mean(2)>150)&(al<215)&(al>0)
    clear=al<=20;reach=(cv2.dilate(clear.astype(np.uint8),np.ones((3,3),np.uint8))>0)&pale;k=np.ones((3,3),np.uint8)
    for _ in range(40):
        grow=(cv2.dilate(reach.astype(np.uint8),k)>0)&pale
        if grow.sum()==reach.sum():break
        reach=grow
    a[reach|(clear&(al>0)),3]=0
    Image.fromarray(a).save(f,quality=92,method=6,exact=True);print("띠 지움",f,int(reach.sum()))
if __name__=="__main__" and sys.argv[1]=="glow":
    for f in sys.argv[2:]:glow(f)

# python3 halo.py check <폴더> : 배포 전 검사용. 흰 찌꺼기(6% 이상)나 희끄무레한 띠(25% 이상)가 있는 그림이 있으면 종료 코드 1.
# 원래 몸이 흰 그림은 눈으로 확인하고 아래 OK 에 적는다.
# 118-(화채 해파리): 반투명 젤리 몸 둘레의 분홍 빛은 그림의 일부(12-27 눈으로 확인).
OK="044- 012- rig103s sigil- 030-1 105- 103s- 032-2 021-1 boss wing 118-".split()
def ringed(a):
    rgb=a[...,:3].astype(int);al=a[...,3].astype(int);clear=al<=20
    near=(cv2.dilate(clear.astype(np.uint8),np.ones((9,9),np.uint8))>0)&(al>20)
    pale=near&((rgb.max(2)-rgb.min(2))<40)&(rgb.mean(2)>150)&(al<215)
    return float(pale.sum())/max(1,int(near.sum())) if near.sum()>400 else 0
if __name__=="__main__" and sys.argv[1]=="check":
    import glob,os;bad=[]
    for f in sorted(glob.glob(os.path.join(sys.argv[2],"*.webp"))):
        n=os.path.basename(f)
        if any(n.startswith(k) for k in OK):continue
        a=np.asarray(Image.open(f).convert("RGBA")).copy();w=measure(a);g=ringed(a)
        if w[1]>=.06 and w[0]>=90:bad.append(n+" 흰 찌꺼기 "+str(round(w[1],2)))
        elif g>=.25:bad.append(n+" 희끄무레한 띠 "+str(round(g,2)))
    print("\n".join(bad) if bad else "덜 지워진 그림 없음");sys.exit(1 if bad else 0)

# python3 halo.py rim <files...> : 몸이 흰 그림에도 쓸 수 있는 조심스러운 방법. 투명한 곳에서 몇 픽셀 안쪽까지만 흰 띠를 지우고,
# 그 띠 뒤가 또 흰색이면(흰 털, 구름) 몸으로 보고 건드리지 않는다. 결과는 눈으로 확인할 것.
def rim(f,write=True):
    im=Image.open(f).convert("RGBA");a=np.asarray(im).copy();rgb=a[...,:3].astype(int);al=a[...,3]
    white=(rgb.min(2)>=232)&((rgb.max(2)-rgb.min(2))<20)&(al>40);clear=(al<=40).astype(np.uint8)
    dist=cv2.distanceTransform(1-clear,cv2.DIST_L2,3);D=max(3.,min(a.shape[:2])*.028)
    cand=(white&(dist<=D)).astype(np.uint8);n,lab,st,_=cv2.connectedComponentsWithStats(cand,8);kill=np.zeros(cand.shape,bool);k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(int(D*2)|1,int(D*2)|1))
    for i in range(1,n):
        if st[i,4]<12:continue
        reg=lab==i
        if not (reg&(dist<=1.6)).any():continue
        behind=(cv2.dilate(reg.astype(np.uint8),k)>0)&(dist>D)&(al>40)
        if behind.sum()>8 and white[behind].mean()>.3:continue      # 뒤가 흰 몸
        kill|=reg
    if not kill.any():return 0
    a[kill,3]=0
    near=(cv2.dilate(kill.astype(np.uint8),np.ones((3,3),np.uint8))>0)&~kill&(a[...,3]>0);lum=a[...,:3].astype(int).mean(2)
    soft=near&(lum>205);a[soft,3]=(a[soft,3]*np.clip((255-lum[soft])/60,0,1)).astype(np.uint8)
    if write:Image.fromarray(a).save(f,quality=92,method=6,exact=True)
    return int(kill.sum())
if __name__=="__main__" and sys.argv[1]=="rim":
    for f in sys.argv[2:]:print("띠",f,rim(f))

# python3 halo.py seal <files...> : 외곽선의 작은 틈을 먼저 막고(외곽선을 몇 픽셀 부풀림) 바깥에서 흰색을 따라 들어간다.
# 틈으로 새어 들어가 흰 몸을 파먹지 않는다. 몸의 5% 넘게 지워지면 손대지 않는다.
def seal(f,write=True,grow=5):
    im=Image.open(f).convert("RGBA");a=np.asarray(im).copy();rgb=a[...,:3].astype(int);al=a[...,3]
    white=(rgb.min(2)>=228)&((rgb.max(2)-rgb.min(2))<24)&(al>40);clear=al<=40;line=(al>40)&~white
    k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(grow,grow));wall=cv2.dilate(line.astype(np.uint8),k)>0
    path=white&~wall;reach=(cv2.dilate(clear.astype(np.uint8),np.ones((3,3),np.uint8))>0)&path;k3=np.ones((3,3),np.uint8)
    for _ in range(400):
        g=(cv2.dilate(reach.astype(np.uint8),k3)>0)&path
        if g.sum()==reach.sum():break
        reach=g
    kill=(cv2.dilate(reach.astype(np.uint8),k)>0)&white
    # 투명과 바로 닿은 얇은 흰 띠(부풀린 벽 안쪽)도 함께
    thin=white&wall&(cv2.dilate(clear.astype(np.uint8),k3)>0)
    for _ in range(grow//2+1):thin|=(cv2.dilate(thin.astype(np.uint8),k3)>0)&white&wall&(cv2.dilate((clear|kill|thin).astype(np.uint8),k3)>0)
    body=(al>40).sum()
    kill|=thin&(cv2.distanceTransform((~clear).astype(np.uint8),cv2.DIST_L2,3)<=grow)
    if not kill.any() or kill.sum()>body*.05:return -int(kill.sum())
    a[kill,3]=0
    near=(cv2.dilate(kill.astype(np.uint8),k3)>0)&~kill&(a[...,3]>0);lum=a[...,:3].astype(int).mean(2)
    soft=near&(lum>205);a[soft,3]=(a[soft,3]*np.clip((255-lum[soft])/60,0,1)).astype(np.uint8)
    if write:Image.fromarray(a).save(f,quality=92,method=6,exact=True)
    return int(kill.sum())
if __name__=="__main__" and sys.argv[1]=="seal":
    for f in sys.argv[2:]:print("막고 지움",f,seal(f))
