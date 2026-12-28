from PIL import Image;import glob,sys
f=sorted(glob.glob('/tmp/ui/*.png'));c=7
for k in range(0,len(f),14):
  g=f[k:k+14];w,h=Image.open(g[0]).size;W=280;H=W*h//w;o=Image.new('RGB',(c*(W+6),((len(g)+c-1)//c)*(H+8)),'white')
  for n,x in enumerate(g):o.paste(Image.open(x).convert('RGB').resize((W,H),Image.LANCZOS),(n%c*(W+6),n//c*(H+8)))
  o.save(f'/tmp/ui{k//14}.jpg',quality=90)
print([x.split('/')[-1] for x in f])
