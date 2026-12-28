import numpy as np;from PIL import Image,ImageDraw
O='u/west-u-'
def pad(a,P):
    w=a.shape[1]//4;b=np.zeros((a.shape[0],(w+2*P)*4,4),np.uint8)
    for q in range(4):b[:,q*(w+2*P)+P:q*(w+2*P)+P+w]=a[:,q*w:(q+1)*w]
    return b,w+2*P
def head(im,box,base,rot,to,wipe):
    # box: 2번 자세의 창끝, base: 그 안에서 자루와 만나는 점, rot: 돌릴 각(시계), to: 3번 자세의 만나는 점
    c=im.crop(box);R=160;t=Image.new('RGBA',(R*2,R*2));t.paste(c,(R-(base[0]-box[0]),R-(base[1]-box[1])));t=t.rotate(-rot,Image.BICUBIC,center=(R,R))
    a=np.array(im);a[wipe[1]:wipe[3],wipe[0]:wipe[2]]=0;im=Image.fromarray(a);im.alpha_composite(t.crop((0,0,R*2,R*2)),(0,0)) if False else None
    L=Image.new('RGBA',im.size);L.paste(t,(to[0]-R,to[1]-R));return Image.alpha_composite(im,L)


b,w=pad(np.array(Image.open(O+'nezha.webp').convert('RGBA')),30);im=Image.fromarray(b)
im=head(im,(560,62,634,118),(568,111),26,(931,137),(925,92,962,150))
d=ImageDraw.Draw(im);X=3*60+30
for wd,c in((5,(95,75,55,255)),(3,(190,165,125,255))):d.line([(904+X,104),(917+X,130)],fill=c,width=wd)
im.save(O+'nezha.webp',quality=86,method=6)
S=Image.new('RGB',(1640,620),(239,227,191))
for i,n in enumerate(['nezha','peng']):
  z=Image.open(O+n+'.webp').convert('RGBA');S.paste(z,(0,i*305),z)
S.save('/tmp/c.jpg')
