import cv2,numpy as np
from PIL import Image
exec(open('cut.py').read().split("A=cv2.imread")[0])
im=cv2.imread('fx.png');S=360;g=Image.new('RGBA',(S*3,S*2))
cells=[(20,20,480,400,-145,0),(480,20,945,400,-145,1),(960,20,1456,400,30,0),(20,410,500,800,-150,0),(505,410,950,800,33,0),(945,420,1440,790,0,0)]
for i,(x0,y0,x1,y1,rot,flip) in enumerate(cells):
    c=im[y0:y1,x0:x1];o=lift(c,9 if i==3 else 0)
    if i==5:
        # glow and mist: how far each point is from paper is how much of it there is
        f=c.astype('f4')*252/248;a=np.clip((250-f.min(2))/90,0,1);sat=(f.max(2)-f.min(2))/255;a=np.clip(np.maximum(a,sat*1.6),0,1);yy,xx=np.mgrid[:c.shape[0],:c.shape[1]];r=np.hypot((xx-237)/235,(yy-185)/178);a=np.where(r<.62,1,a);a*=np.clip((1.02-r)*9,0,1)
        rgb=np.clip((f-252*(1-a[...,None]))/np.maximum(a[...,None],.2),0,255);o=Image.fromarray(np.dstack([rgb[...,::-1],a*255]).astype('u1'))
    if rot:o=o.rotate(-rot,Image.BICUBIC,expand=True)
    if flip:o=o.transpose(Image.FLIP_TOP_BOTTOM)
    b=o.getchannel('A').point(lambda v:255 if v>25 else 0).getbbox();o=o.crop(b);k=min((S-8)/o.width,(S-8)/o.height);o=o.resize((round(o.width*k),round(o.height*k)),Image.LANCZOS);g.alpha_composite(o,(i%3*S+(S-o.width)//2,i//3*S+(S-o.height)//2))
g.save('/home/claude/work/game/myth-fx.webp',quality=88,method=6);b=Image.new('RGB',(g.width,g.height*2),(250,247,235));b.paste(g,(0,0),g);d=Image.new('RGB',g.size,(20,20,28));d.paste(g,(0,0),g);b.paste(d,(0,g.height));m=Image.open('/tmp/myth.png').resize((768,1024));w=Image.new('RGB',(b.width+768,1440),(90,90,90));w.paste(b,(0,0));w.paste(m,(b.width,0));w.save('/tmp/fx.png')
