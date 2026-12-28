import sys
from PIL import Image
for n in sys.argv[1:]:
    W=Image.new("RGB",(1200,600),(40,40,48))
    for i,s in enumerate((3,2)):
        try:a=Image.open(f"set/{n}-{s}.png")
        except:a=Image.open(f"set/{n}-2.png")
        a=a.convert("RGBA").resize((590,590),3);W.paste(a,(i*600+5,5),a)
    W.save(f"c2/now-{n}.jpg",quality=90)
