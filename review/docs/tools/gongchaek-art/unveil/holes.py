# Paper left shut in between the legs and behind the reins shows as white blocks on volume two's black page. Take it out.
import cv2,numpy as np,re,base64
p='/home/claude/work/game/src/arcSheets.ts';t=open(p).read();show=[]
for kind,k in [('runArt','19'),('runArt','17'),('coatArt','awakened')]:
    i=t.index('export const '+kind);j=t.index('\n}',i);m=re.search(r'"?\b'+k+r'"?\s*:"data:image/webp;base64,([^"]+)"',t[i:j]);raw=base64.b64decode(m[1])
    im=cv2.imdecode(np.frombuffer(raw,np.uint8),-1);a=im[...,3];c=im[...,:3].astype(int);w=((c.min(2)>222)&(c.max(2)-c.min(2)<34)&(a>180)).astype(np.uint8)
    core=cv2.erode(w,np.ones((3,3)));n,l,st,_=cv2.connectedComponentsWithStats(core);kill=np.zeros_like(w)
    for q in range(1,n):
        x,y,ww,hh,s=st[q]
        if s>220 and s/(ww*hh)>.3 and c[l==q].std(0).mean()<6:kill|=(l==q).astype(np.uint8);print(kind,k,(x,y,ww,hh),s)
    kill=cv2.dilate(kill,np.ones((7,7)))&((c.min(2)>150)).astype(np.uint8);im[...,3]=(a*(1-cv2.GaussianBlur(kill.astype('f4'),(0,0),.7))).astype(np.uint8)
    ok,b=cv2.imencode('.webp',im,[cv2.IMWRITE_WEBP_QUALITY,92]);s,e=m.span(1);t=t[:i+s]+base64.b64encode(b).decode()+t[i+e:]
    al=im[...,3:]/255.;z=(im[...,:3]*al+30*(1-al)).astype(np.uint8);show.append(cv2.resize(z,(900,int(z.shape[0]*900/z.shape[1]))));print(len(raw),len(b))
open(p,'w').write(t);cv2.imwrite('/tmp/holes.png',np.vstack(show))
