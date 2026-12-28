# RGBA single pictures of new figures among approved ones: python3 lineup2.py out.jpg 101=dir 105=dir ...
import sys,glob
from PIL import Image
P="/home/claude/nyamnyam/play/art/v53/";new=[a.split("=") for a in sys.argv[2:]];old=[91,99,98,95,93,96];cols=[]
for i,x in enumerate(new):
    cols.append(x)
    if i%2==1 and old:cols.append([str(old.pop(0)),None])
T=300;W=Image.new("RGB",(len(cols)*T,3*T),(95,125,70))
for i,(n,d) in enumerate(cols):
  for s in(1,2,3):
    if d:f=f"{d}/{n}-{s}.png"
    else:
        c=[g for g in glob.glob(f"{P}{int(n):03d}-{s}-*.webp") if "-160" not in g];f=max(c,key=lambda g:int(g.split("-")[-1][:-5]))
    try:im=Image.open(f).convert("RGBA")
    except Exception as e:print(e);continue
    im=im.crop(im.getchannel("A").point(lambda v:255*(v>20)).getbbox());k=286/max(im.size);im=im.resize((round(im.width*k),round(im.height*k)),3);W.paste(im,(i*T+(T-im.width)//2,(s-1)*T+294-im.height),im)
W.save(sys.argv[1],quality=90)
