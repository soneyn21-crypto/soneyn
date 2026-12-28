# Six effect drawings (3 x 2) from one picture onto one strip: python3 cut.py snow gold ...   -> game/cut-<id>.webp
# Cells: 0 crescent, 1 slim crescent, 2 thrust, 3 burst, 4 ground, 5 pillar.
# Both crescents are unbent and laid on a true circle round (176,200): tail at -1.75 rad, point at +1.75, so they sit on the weapon's own path.
import sys,cv2,numpy as np
from PIL import Image
src=open('../cut6/cut.py').read();exec(src.split("S=400")[0].split("import sys,cv2")[0]);
S=400;KEY=dict(snow='m',peacock='m',wisp='m',gold='b',tusk='b',marker='b',crow='g',crayon='g',nib='g',graphite='g',white='g')
ns={};exec(src[src.index("def lift"):src.index("opt=")],{'cv2':cv2,'np':np,'Image':Image},ns);lift=ns['lift'];seal=dict(bolt=5,phoenix=1,sumi=1,wave=5,dragon=1)
def key(im,k,id):
    f=im[...,::-1].astype('f4');r,g,b=f[...,0],f[...,1],f[...,2]
    m=dict(m=np.minimum(r,b)-g,b=b-np.maximum(r,g),g=g-np.maximum(r,b))[k];top=np.median(np.r_[m[4:20].ravel(),m[-20:-4].ravel()]);m=np.clip(m/top,0,1)
    base=np.median(f[4:20].reshape(-1,3),0);soft=1-m;solid=cv2.erode((cv2.GaussianBlur(soft,(0,0),1.2)>.5).astype('u1'),np.ones((5,5)))>0
    # Only the feather and the ghost fire carry purples close to the magenta sheet.
    a=np.where(solid,np.maximum(soft,1-np.clip((m-.42)/.4,0,1)),soft) if id in('peacock','wisp') else soft
    c=np.clip((f-base*(1-a[...,None]))/np.maximum(a[...,None],.05),0,255);r,g,b=c[...,0].copy(),c[...,1].copy(),c[...,2].copy()
    # The glow on the sheet is not part of the drawing: only the drawn edge stays.
    a=np.where(solid&(a>.8),1,np.clip((a-.34)/.5,0,1)) if id in('peacock','wisp') else np.clip((a-.7)/.22,0,1)
    if k=='g':c[...,1]=np.where(solid&(m<.05),np.minimum(g,np.maximum(r,b)+4),np.minimum(g,.55*r+.45*b))
    if k=='b':c[...,2]=np.minimum(b,np.maximum(r,g)*(1 if id=='marker' else .92))
    if k=='m':
        x=np.maximum(0,np.minimum(r,b)-g);e=~solid if id in('peacock','wisp') else np.ones_like(solid);c[...,0]=np.where(e,r-x,r);c[...,2]=np.where(e,b-x*.35,b)
    return Image.fromarray(np.dstack([c,a*255]).clip(0,255).astype('u1'))
def parts(full):
    A=np.array(full);al=(A[...,3]>50).astype('u1');n,l,st,ce=cv2.connectedComponentsWithStats(cv2.dilate(al,np.ones((5,5))),connectivity=8);h,w=al.shape
    mids=[(w*x,h*y) for y in (.265,.75) for x in (.165,.495,.82)]
    big=[max((j for j in range(1,n) if st[j,4]>2500),key=lambda j:st[j,4]-abs(ce[j][0]-x)*400-abs(ce[j][1]-y)*400) for x,y in mids];own=np.zeros(n,int)-1;out=[]
    for j in range(1,n):
        d=[max(0,max(st[b,0]-ce[j][0],ce[j][0]-st[b,0]-st[b,2]))+max(0,max(st[b,1]-ce[j][1],ce[j][1]-st[b,1]-st[b,3]))+.05*np.hypot(*(ce[j]-ce[b])) for b in big];k=int(np.argmin(d))
        if d[k]<70:own[j]=k
    for j,b in enumerate(big):own[b]=j
    near=cv2.distanceTransformWithLabels((l==0).astype('u1'),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
    lab=np.zeros(near[1].max()+1,int);lab[near[1][l>0]]=l[l>0];l2=np.where((l==0)&(near[0]<14),lab[near[1]],l)
    for i in range(6):
        m=own[l2]==i;m[l2==0]=False;c=A.copy();c[...,3]=np.where(m,c[...,3],0);out.append((c,l==big[i]))
    return out
def crop(p):return p.crop(p.getchannel('A').point(lambda v:255 if v>14 else 0).getbbox())
def round_(c,body,name):
    # Middle line: walk the body from tail to point by distance inside it.
    ys,xs=np.nonzero(body);h,w=body.shape;tail=np.argmax(xs*1.0-ys*2.2);tip=np.argmax(xs*1.0+ys*.9)
    k=4;small=cv2.resize(body.astype('u1'),(w//k,h//k),interpolation=cv2.INTER_AREA)>0;small=cv2.dilate(small.astype('u1'),np.ones((3,3)))>0
    import heapq
    D=np.full(small.shape,1e9);s=(min(ys[tail]//k,small.shape[0]-1),min(xs[tail]//k,small.shape[1]-1));D[s]=0;q=[(0,s)]
    # stay off the edges so the walk keeps to the middle
    dt=cv2.distanceTransform(small.astype('u1'),cv2.DIST_L2,3)
    while q:
        d,(y,x)=heapq.heappop(q)
        if d>D[y,x]:continue
        for dy in(-1,0,1):
            for dx in(-1,0,1):
                v,u=y+dy,x+dx
                if (dy or dx) and 0<=v<small.shape[0] and 0<=u<small.shape[1] and small[v,u]:
                    e=d+np.hypot(dy,dx)
                    if e<D[v,u]:D[v,u]=e;heapq.heappush(q,(e,(v,u)))
    end=D[min(ys[tip]//k,small.shape[0]-1),min(xs[tip]//k,small.shape[1]-1)];B=18;P=[(xs[tail],ys[tail])];yy,xx=np.mgrid[:small.shape[0],:small.shape[1]]
    for i in range(1,B):
        m=(D>end*(i-.5)/B)&(D<=end*(i+.5)/B);wt=dt[m]**2;P.append(((xx[m]*wt).sum()/wt.sum()*k+2,(yy[m]*wt).sum()/wt.sum()*k+2))
    P.append((xs[tip],ys[tip]));P=np.array(P,float)
    for _ in range(2):P[1:-1]=.25*P[:-2]+.5*P[1:-1]+.25*P[2:]
    seg=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];L=seg[-1];co=[np.polyfit(seg/L,P[:,i],7) for i in(0,1)]
    f=lambda t:np.stack([np.polyval(co[i],t) for i in(0,1)],-1);g=lambda t:np.stack([np.polyval(np.polyder(co[i]),t) for i in(0,1)],-1)
    # Round page: radius 140, tail at -1.75, point at +1.75, clockwise.
    A0=1.72;R0=130;G=np.mgrid[:S*2,:S*2]/2.;Y,X=G[0],G[1];dx,dy=X-176,Y-200;r=np.hypot(dx,dy);th=np.arctan2(dy,dx);t=(th+A0)/(2*A0);sc=L/(2*A0*R0)*(1)
    tt=np.clip(t,0,1);p=f(tt);v=g(tt);v/=np.linalg.norm(v,axis=-1,keepdims=True);ex=(t-tt)*L;n=np.stack([v[...,1],-v[...,0]],-1)
    mid=f(np.array(.5));cen=(P[0]+P[-1])/2;sg=np.sign(((mid-cen)*np.array([g(np.array(.5))[1],-g(np.array(.5))[0]])).sum());off=(r-R0)*sc*1.0
    q=p+v*ex[...,None]+n*sg*off[...,None];pre=c.astype('f4');pre[...,:3]*=pre[...,3:]/255
    o=cv2.remap(pre,q[...,0].astype('f4'),q[...,1].astype('f4'),cv2.INTER_CUBIC,borderValue=0);o[(np.abs(t-.5)>.62)|(r<40)]=0;o=cv2.resize(o,(S,S),interpolation=cv2.INTER_AREA);o=np.clip(o,0,255)
    o[...,:3]=o[...,:3]*255/np.maximum(o[...,3:],1);return Image.fromarray(o.clip(0,255).astype('u1'))
def cut(id):
    im=cv2.imread(id+'.png')
    if id in KEY:full=key(im,KEY[id],id)
    else:
        im[:6]=im[8];im[-6:]=im[-9];im[:,:6]=im[:,8:9];im[:,-6:]=im[:,-9:-8];full=lift(im,seal[id])
    g=Image.new('RGBA',(S*3,S*2))
    for i,(c,body) in enumerate(parts(full)):
        if i<2:g.alpha_composite(round_(c,body,id),(i*S,0));continue
        p=crop(Image.fromarray(c));k=min((S-6)/p.width,(S-6)/p.height);p=p.resize((round(p.width*k),round(p.height*k)),Image.LANCZOS)
        g.alpha_composite(p,(i%3*S+(S-p.width)//2,i//3*S+((S-p.height-3) if i==5 else (S-p.height)//2)))
    if id in KEY:g=pen(g,len(id)*7+3)
    g.save('out/cut-'+id+'.webp',quality=86,method=6);b=Image.new('RGB',(S*3,S*4),(250,247,235));b.paste(g,(0,0),g);d=Image.new('RGB',g.size,(18,18,26));d.paste(g,(0,0),g);b.paste(d,(0,S*2));b.resize((750,1000)).save('/tmp/six-'+id+'.png')
def pen(img,seed):
    # Turns soft paint into something drawn: flat steps of colour, hatching in the shade, pencil grain, a hard ink edge.
    A=np.array(img).astype('f4');a=A[...,3]/255;c=A[...,:3];bg=np.where(a[...,None]>.02,c,255);sm=bg.astype('u1')
    for _ in range(3):sm=cv2.bilateralFilter(sm,7,34,5)
    lab=cv2.cvtColor(sm,cv2.COLOR_RGB2LAB).astype('f4');L=lab[...,0];n=6;q=L/255*n;st=np.floor(q)+np.clip((q-np.floor(q)-.5)*7+.5,0,1);lab[...,0]=np.clip(st/n*255*.75+L*.25,0,255);lab[...,1:]=128+(lab[...,1:]-128)*1.1
    o=cv2.cvtColor(lab.clip(0,255).astype('u1'),cv2.COLOR_LAB2RGB).astype('f4');h,w=L.shape;Y,X=np.mgrid[:h,:w].astype('f4');rng=np.random.default_rng(seed)
    wob=cv2.GaussianBlur(rng.standard_normal((h,w)).astype('f4'),(0,0),9)*22;gap=cv2.GaussianBlur(rng.standard_normal((h,w)).astype('f4'),(0,0),3)*7
    def hatch(ang,step,wide):
        p=(X*np.cos(ang)+Y*np.sin(ang)+wob)/step;d=np.abs(p-np.round(p))*step;return np.clip(wide+gap*.25-d,0,1)
    dark=1-L/255;ink=.62*hatch(.95,6.2,1.15)*np.clip((dark-.34)*5,0,1)+.6*hatch(-.75,6.8,1.1)*np.clip((dark-.6)*5,0,1)
    mid=np.clip(1-np.abs(dark-.3)*4.2,0,1)*.2*hatch(.95,4.4,1.3)
    line=o*.28;o=o*(1-ink[...,None])+line*ink[...,None];o=o*(1-mid[...,None])+(o*.62)*mid[...,None]
    grain=rng.standard_normal((h,w)).astype('f4');grain=cv2.GaussianBlur(grain,(0,0),.8);o+=grain[...,None]*17*np.clip(dark*2.2,0,1)[...,None]
    g=cv2.cvtColor(sm,cv2.COLOR_RGB2GRAY).astype('f4');dog=cv2.GaussianBlur(g,(0,0),1.1)-cv2.GaussianBlur(g,(0,0),2.6);e=np.clip((-dog-3.2)/9,0,1)*.85;o=o*(1-e[...,None])+np.array([24,20,30])*e[...,None]
    hard=np.clip((a-.42)/.22,0,1);rim=np.clip(cv2.GaussianBlur(1-hard,(0,0),1.3)*2.2,0,1)*hard*.62;o=o*(1-rim[...,None])+(o*.25+np.array([12,10,16]))*rim[...,None]
    return Image.fromarray(np.dstack([o,hard*255]).clip(0,255).astype('u1'))
if __name__=='__main__':
    for id in sys.argv[1:]:cut(id);print(id)
