# Two halves of a drawn floor -> one sheet of white pen lines (alpha = ink): python3 join.py 1 2 3
import sys,cv2,numpy as np
from PIL import Image
for n in sys.argv[1:]:
    im=np.vstack([cv2.imread(n+'a.png'),cv2.imread(n+'b.png')])[:,:,:].min(2).astype('f4');h,w=im.shape
    # the maker's sparkle in the lower right corner
    m=np.zeros((h,w),'u1');cx,cy=int(w*.856),int(h*.904)
    m[cy-34:cy+34,cx-34:cx+34]=0
    a=np.clip((im-62)/150,0,1)**1.1;a*=.5 if n=="7" else 1;keep=cv2.GaussianBlur((a>.22).astype('f4'),(0,0),2)>.02;a*=keep
    a=cv2.resize(a,(760,1140),interpolation=cv2.INTER_AREA)
    out=np.zeros((1140,760,4),'u1');out[...,3]=(a*255).astype('u1');Image.fromarray(out).save(f'/home/claude/work/game/floor-{n}.webp',quality=70,method=6,alpha_quality=70)
    p=np.repeat((20+a*225)[...,None],3,2).astype('u1');Image.fromarray(p).save(f'/tmp/floor{n}.png')
