# a zoom picture holding the same drawing on black (left) and white (right) -> clean cut-out. python3 grab.py out.png shot.png
import sys,numpy as np
from PIL import Image
D="/home/claude/work/shots-old/mcp-claude-in-chrome-blob-"
def cut(f):
    a=np.asarray(Image.open(f).convert("RGB")).astype(np.float32);b,w=a[:,:620],a[:,620:1240]
    al=np.clip(1-(w-b).mean(2)/255,0,1);al[al<.03]=0;al[al>.97]=1
    c=np.where(al[...,None]>.02,b/np.maximum(al[...,None],.02),0);return np.dstack([np.clip(c,0,255),al*255]).astype(np.uint8)
if __name__=="__main__":
    for p in sys.argv[1:]:
        o,f=p.split("=");im=Image.fromarray(cut(D+f+".png"));bb=im.getchannel("A").point(lambda v:255*(v>20)).getbbox();im=im.crop(bb);s=max(im.size);q=Image.new("RGBA",(s+8,s+8));q.paste(im,((s+8-im.width)//2,s+4-im.height));q.save(o);print(o,im.size)
