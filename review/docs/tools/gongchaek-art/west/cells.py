# python3 cells.py plates폴더 cells폴더 → 장별 시트를 칸 사이 종이 여백으로 3×3 잘라 west-N-M.png, 확인용 /tmp/cells-N.jpg
import sys,glob,os,numpy as np
from PIL import Image
src,out=sys.argv[1:3]
def gaps(dark,n):
    # dark: 줄마다 어두운 점 비율. 가장 밝은(여백) 띠 n-1 개를 가운데 근처에서 찾는다
    L=len(dark);cuts=[]
    for k in range(1,n):
        c=L*k//n;w=L//(n*4);seg=dark[c-w:c+w]
        sm=np.convolve(seg,np.ones(9)/9,'same');i=int(np.argmin(sm))+c-w
        a=i;b=i
        th=sm.min()+0.04
        while a>c-w and dark[a-1]<=th:a-=1
        while b<c+w-1 and dark[b+1]<=th:b+=1
        cuts.append((a,b))
    return cuts
for f in sorted(glob.glob(src+'/ch[0-9].png')):
    n=int(os.path.basename(f)[2]);im=Image.open(f).convert('RGB');g=np.array(im.convert('L'))<110
    xs=gaps(g.mean(0),3);ys=gaps(g.mean(1),3)
    X=[0]+[v for a,b in xs for v in (a,b)]+[im.width];Y=[0]+[v for a,b in ys for v in (a,b)]+[im.height]
    m=0
    for r in range(3):
        for c in range(3):
            m+=1;im.crop((X[c*2],Y[r*2],X[c*2+1],Y[r*2+1])).save(f'{out}/west-{n}-{m}.png')
    print(n,[b-a for a,b in xs],[b-a for a,b in ys],[X[1]-X[0],X[3]-X[2],X[5]-X[4]],[Y[1]-Y[0],Y[3]-Y[2],Y[5]-Y[4]])
