# new figures placed among approved ones: python3 lineup.py 101 103
import sys,glob,mon_lib as M
from PIL import Image
P="/home/claude/nyamnyam/play/art/v53/";W=Image.new("RGB",(7*320,3*320),(95,125,70));new=[int(a) for a in sys.argv[1:]]
for s in(1,2,3):
    for i,n in enumerate([91,new[0],99,new[1],98,new[2],95]):
        if n>100:
            t,(x0,y0,x1,y1),_=M.bodies(f"evo{n}.png",3,1)[s-1];im=Image.fromarray(t[y0:y1,x0:x1].astype("uint8"))
        else:
            f=[g for g in glob.glob(f"{P}{n:03d}-{s}-*.webp") if "-160" not in g];im=Image.open(max(f,key=lambda g:int(g.split("-")[-1][:-5]))).convert("RGBA");im=im.crop(im.getbbox())
        k=300/max(im.size);im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS);W.paste(im,(i*320+(320-im.width)//2,(s-1)*320+310-im.height),im)
W.save("lineup.jpg",quality=90)
