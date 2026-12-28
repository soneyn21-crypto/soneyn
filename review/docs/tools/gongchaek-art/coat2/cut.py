# One dash drawing per outfit, all in the same pose, so one set of joints fits them all: python3 cut.py [ids]
import sys,re,json,base64,io,numpy as np,cv2
from PIL import Image
K=.56;cx,hy,fy=880,285,806
F=((752,596,1090,730),(1000,604));B=((372,604,652,815),(632,612));A=((1066,346,1312,592),(1092,486),(1252,408))
SRC='/home/claude/work/coat2/';TS='/home/claude/work/game/src/arcSheets.ts'
def cut(id):
    im=cv2.imread(SRC+id+'.png');im=cv2.resize(im,(1456,821),interpolation=cv2.INTER_AREA) if im.shape[1]!=1456 else im
    h,w=im.shape[:2];f=im.astype('f4');paper=cv2.GaussianBlur(cv2.dilate(im,np.ones((61,61))),(0,0),30).astype('f4');n=np.clip(f*250/np.maximum(paper,1),0,255)
    lo=n.min(2);free=(lo>226).astype('u1');free=cv2.morphologyEx(free,cv2.MORPH_OPEN,np.ones((2,2)))
    q,l,st,_=cv2.connectedComponentsWithStats(free,connectivity=4);e=(set(l[0])|set(l[-1])|set(l[:,0])|set(l[:,-1]))-{0}
    bg=np.isin(l,list(e))
    # daylight shut in by the strands of the cloak, away from the body, is paper too
    for j in range(1,q):
        if j not in e and st[j,4]>25 and st[j,0]+st[j,2]<760 and id!='snowTiger':bg|=l==j
    # and the pocket between the arm and the thigh
    for j in range(1,q):
        if j not in e and st[j,4]>120 and st[j,0]>=930 and st[j,1]>420 and st[j,1]+st[j,3]<625:bg|=l==j
        if j not in e and (st[j,4]>700 and 880<=st[j,0]<1000 and st[j,1]>=430 and st[j,1]+st[j,3]<625 or st[j,4]>250 and 770<=st[j,0]<=780 and 280<=st[j,1]<=294 and st[j,3]<22 or id=='reaper' and st[j,4]>2500 and st[j,0]<760):bg|=l==j
    m=(~bg).astype('u1');q,l,st,_=cv2.connectedComponentsWithStats(m,connectivity=8);big=1+st[1:,4].argmax()
    for j in range(1,q):
        if j!=big and (st[j,4]<14 or st[j,0]>1290 and st[j,1]>600):m[l==j]=0
    d=cv2.distanceTransform(m,cv2.DIST_L2,3);a=np.where(d<=3,np.clip((244-lo)/70,0,1),1)*m;a=cv2.GaussianBlur(a.astype('f4'),(0,0),.5)
    rgb=np.clip((n-250*(1-a[...,None])*(d[...,None]<=3))/np.maximum(np.where(d[...,None]<=3,a[...,None],1),.2),0,255)
    full=np.dstack([rgb*np.array([.95,.985,1.]),a*255]).clip(0,255).astype('u1');yy,xx=np.mgrid[:h,:w]
    box=lambda b:(xx>=b[0])&(xx<b[2])&(yy>=b[1])&(yy<b[3])
    front,back,arm=box(F[0]),box(B[0]),box(A[0])&~((xx<1172)&(yy<386));lap=26
    coat=full.copy();coat[...,3][front&(yy>F[0][1]+lap)|back&(yy>B[0][1]+lap)|arm&(xx>A[0][0]+lap)|(xx>1245)]=0
    sm=lambda c:cv2.resize(c,None,fx=K,fy=K,interpolation=cv2.INTER_AREA)
    def part(mask,px,py):
        p=full.copy();p[...,3][~mask]=0;ys,xs=np.where(p[...,3]>8);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;return sm(p[y0:y1,x0:x1]),(px-x0)*K,(py-y0)*K
    ps=[part(coat[...,3]>0,cx,hy),part(front,*F[1]),part(back,*B[1]),part(arm,*A[1])]
    ps[0]=(lambda ys,xs:(sm(coat[ys.min():ys.max()+1,xs.min():xs.max()+1]),(cx-xs.min())*K,(hy-ys.min())*K))(*np.where(coat[...,3]>8))
    W=max(ps[0][0].shape[1],sum(p[0].shape[1]+4 for p in ps[1:]));H=ps[0][0].shape[0]+4+max(p[0].shape[0] for p in ps[1:])
    s=np.zeros((H,W,4),'u1');x=y=0;R=[]
    for i,(p,ax,ay) in enumerate(ps):
        s[y:y+p.shape[0],x:x+p.shape[1]]=p;R.append([x,y,p.shape[1],p.shape[0],round(ax,1),round(ay,1)])
        if i==0:y=p.shape[0]+4
        else:x+=p.shape[1]+4
    o=lambda p:[round((p[0]-cx)*K,1),round((p[1]-hy)*K,1)]
    c={'r':R,'f':o(F[1]),'b':o(B[1]),'e':o(A[1]),'reach':[round((A[2][0]-A[1][0])*K,1),round((A[2][1]-A[1][1])*K,1)],'k':round(36/((fy-hy)*K),4),'seat':round((640-hy)*K)}
    im=Image.fromarray(cv2.cvtColor(s,cv2.COLOR_BGRA2RGBA));t=Image.new('RGB',im.size,(250,247,235));t.paste(im,(0,0),im);t.save('/tmp/cut-'+id+'.png');b=io.BytesIO();im.save(b,'WEBP',quality=84,method=6);return c,base64.b64encode(b.getvalue()).decode()
ts=open(TS).read()
m=re.search(r'export const coatCuts[^=]*=(\{.*?\})\n',ts,re.S);cuts=json.loads(m.group(1).rstrip(';'))
for id in sys.argv[1:]:
    c,art=cut(id);cuts[id]=c;new=id+':"data:image/webp;base64,'+art+'"'
    if re.search(r'\b'+id+r':"data:image/webp;base64,[^"]*"',ts):ts=re.sub(r'\b'+id+r':"data:image/webp;base64,[^"]*"',lambda _:new,ts)
    else:ts=ts.replace('\n dragonLord:','\n '+new+',\n dragonLord:',1)
    print(id,len(art)//1024,'KB',c['r'][0])
ts=re.sub(r'(export const coatCuts[^=]*=)(\{.*?\})\n',lambda q:q.group(1)+json.dumps(cuts)+'\n',ts,flags=re.S);open(TS,'w').write(ts)
