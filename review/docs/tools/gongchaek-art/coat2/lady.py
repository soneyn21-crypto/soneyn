# python3 lady.py [ids] : the women's outfits. Each has her own joints: polygons are read off the 1344 x 756 original.
import sys,re,json,base64,io,numpy as np,cv2
from PIL import Image
Z=1456/1344;K=.56;TS='/home/claude/work/game/src/arcSheets.ts';SRC='/home/claude/work/ladies/dash/'
L={
'diaochan':dict(cx=750,hy=155,fy=715,seat=500,
 F=([(635,540),(700,532),(760,498),(800,480),(850,468),(900,478),(890,525),(800,562),(712,602),(680,660),(635,655)],(845,488)),
 B=([(335,610),(435,533),(475,528),(505,516),(538,545),(522,568),(432,622),(400,725),(335,725)],(512,545)),
 A=([(928,235),(1150,205),(1150,285),(1045,292),(1000,372),(925,372)],(940,278),(1085,250))),
'shangxiang':dict(cx=745,hy=145,fy=735,seat=490,
 F=([(615,550),(680,548),(740,508),(790,482),(870,468),(872,512),(822,548),(700,602),(655,672),(615,668)],(840,490)),
 B=([(275,640),(370,565),(365,512),(435,512),(480,518),(522,545),(514,570),(400,662),(345,740),(275,742)],(492,545)),
 A=([(912,245),(1132,205),(1132,292),(1045,302),(940,332),(900,328)],(918,286),(1080,255))),
'zhurong':dict(stub=5,cx=745,hy=160,fy=718,seat=485,
 F=([(605,550),(690,545),(745,492),(800,478),(858,465),(852,505),(775,585),(700,602),(645,676),(605,672)],(822,486)),
 B=([(240,610),(342,560),(300,545),(345,512),(425,508),(455,545),(442,582),(325,680),(322,728),(240,728)],(438,548)),
 A=([(915,245),(1128,175),(1128,258),(1000,302),(920,302)],(930,276),(1080,222))),
'gumiho':dict(stub=10,cx=780,hy=160,fy=712,seat=490,
 F=([(638,555),(700,545),(725,533),(752,513),(808,478),(855,462),(890,480),(872,515),(752,585),(685,674),(638,674)],(858,484)),
 B=([(295,610),(382,587),(420,545),(468,513),(560,540),(548,568),(415,642),(335,718),(295,718)],(525,545)),
 A=([(915,235),(1182,215),(1182,285),(1080,292),(965,328),(905,308)],(930,280),(1120,252))),
}
def cut(id):
    q=L[id];P=lambda p:(p[0]*Z,p[1]*Z);im=cv2.imread(SRC+id+'.png');im=cv2.resize(im,(1456,819),interpolation=cv2.INTER_CUBIC);h,w=im.shape[:2]
    f=im.astype('f4');paper=cv2.GaussianBlur(cv2.dilate(im,np.ones((61,61))),(0,0),30).astype('f4');n=np.clip(f*250/np.maximum(paper,1),0,255);lo=n.min(2)
    # Gaps in a pen line up to five pixels are closed, so the paper outside does not run into white cloth, skin or fur.
    line=(lo<214).astype('u1');line=cv2.morphologyEx(line,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(q.get('gap',9),)*2));free=1-line
    c,l,st,_=cv2.connectedComponentsWithStats(free,connectivity=4);e=(set(l[0])|set(l[-1])|set(l[:,0])|set(l[:,-1]))-{0};bg=np.isin(l,list(e))
    for x,y in q.get('holes',[]):
        j=l[int(y*Z),int(x*Z)]
        if j:bg|=l==j
    bg=cv2.dilate(bg.astype('u1'),np.ones((3,3)),iterations=2).astype(bool)&(lo>226)|bg
    m=(~bg).astype('u1');c,l,st,ce=cv2.connectedComponentsWithStats(m,connectivity=8);big=1+st[1:,4].argmax()
    for j in range(1,c):
        if j!=big and (st[j,4]<16 or ce[j][0]>860*Z or ce[j][1]>560*Z):m[l==j]=0
    d=cv2.distanceTransform(m,cv2.DIST_L2,3);a=np.where(d<=3,np.clip((244-lo)/70,0,1),1)*m;a=cv2.GaussianBlur(a.astype('f4'),(0,0),.5)
    rgb=np.clip((n-250*(1-a[...,None])*(d[...,None]<=3))/np.maximum(np.where(d[...,None]<=3,a[...,None],1),.2),0,255)
    full=np.dstack([rgb*np.array([.95,.985,1.]),a*255]).clip(0,255).astype('u1');yy,xx=np.mgrid[:h,:w]
    def poly(ps):z=np.zeros((h,w),'u1');cv2.fillPoly(z,[np.int32([P(p) for p in ps])],1);return z>0
    far=lambda p,r:np.hypot(xx-P(p)[0],yy-P(p)[1])>r*Z
    front,back,arm=(poly(q[k][0]) for k in 'FBA');coat=full.copy()
    for z,k,r in ((front,'F',30),(back,'B',30),(arm,'A',q.get('stub',16))):coat[...,3][z&far(q[k][1],r)]=0
    # hands and boots just outside a polygon must not stay behind on the coat
    c,l,st,_=cv2.connectedComponentsWithStats((coat[...,3]>30).astype('u1'),connectivity=8);main=1+st[1:,4].argmax()
    for j in range(1,c):
        x,y=st[j,0],st[j,1]
        if j!=main and (x>900*Z or y>505*Z):coat[...,3][l==j]=0
    sm=lambda c:cv2.resize(c,None,fx=K,fy=K,interpolation=cv2.INTER_AREA)
    def part(mask,p):
        s=full.copy();s[...,3][~mask]=0
        c,l,st,_=cv2.connectedComponentsWithStats((s[...,3]>20).astype('u1'),connectivity=8);g=1+st[1:,4].argmax()
        for j in range(1,c):
            if j!=g and st[j,4]<260:s[...,3][l==j]=0
        ys,xs=np.where(s[...,3]>8);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;return sm(s[y0:y1,x0:x1]),(P(p)[0]-x0)*K,(P(p)[1]-y0)*K
    cx,hy=q['cx']*Z,q['hy']*Z;ys,xs=np.where(coat[...,3]>8)
    ps=[(sm(coat[ys.min():ys.max()+1,xs.min():xs.max()+1]),(cx-xs.min())*K,(hy-ys.min())*K),part(front,q['F'][1]),part(back,q['B'][1]),part(arm,q['A'][1])]
    W=max(ps[0][0].shape[1],sum(p[0].shape[1]+4 for p in ps[1:]));H=ps[0][0].shape[0]+4+max(p[0].shape[0] for p in ps[1:]);s=np.zeros((H,W,4),'u1');x=y=0;R=[]
    for i,(p,ax,ay) in enumerate(ps):
        s[y:y+p.shape[0],x:x+p.shape[1]]=p;R.append([x,y,p.shape[1],p.shape[0],round(ax,1),round(ay,1)])
        if i==0:y=p.shape[0]+4
        else:x+=p.shape[1]+4
    o=lambda p:[round((P(p)[0]-cx)*K,1),round((P(p)[1]-hy)*K,1)];A=q['A']
    cc={'r':R,'f':o(q['F'][1]),'b':o(q['B'][1]),'e':o(A[1]),'reach':[round((A[2][0]-A[1][0])*Z*K,1),round((A[2][1]-A[1][1])*Z*K,1)],'k':round(36/((q['fy']-q['hy'])*Z*K),4),'seat':round((q['seat']-q['hy'])*Z*K)}
    im=Image.fromarray(cv2.cvtColor(s,cv2.COLOR_BGRA2RGBA));t=Image.new('RGB',im.size,(120,170,150));t.paste(im,(0,0),im);t.save('/tmp/cut-'+id+'.png');b=io.BytesIO();im.save(b,'WEBP',quality=84,method=6);return cc,base64.b64encode(b.getvalue()).decode()
if __name__=='__main__':
    ts=open(TS).read();m=re.search(r'export const coatCuts[^=]*=(\{.*?\})\n',ts,re.S);cuts=json.loads(m.group(1).rstrip(';'))
    for id in sys.argv[1:] or L:
        c,art=cut(id);cuts[id]=c;new=id+':"data:image/webp;base64,'+art+'"'
        if re.search(r'\b'+id+r':"data:image/webp;base64,[^"]*"',ts):ts=re.sub(r'\b'+id+r':"data:image/webp;base64,[^"]*"',lambda _:new,ts)
        else:ts=ts.replace('\n dragonLord:','\n '+new+',\n dragonLord:',1)
        print(id,len(art)//1024,'KB',c['r'][0],c['k'])
    ts=re.sub(r'(export const coatCuts[^=]*=)(\{.*?\})\n',lambda q:q.group(1)+json.dumps(cuts)+'\n',ts,flags=re.S);open(TS,'w').write(ts)
