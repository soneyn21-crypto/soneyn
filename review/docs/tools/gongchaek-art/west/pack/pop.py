# 누런 종이 위에서 몸이 배경과 붙어 보이지 않게: 밝은 살은 더 밝게, 선은 더 진하게
import numpy as np,glob,os,shutil;from PIL import Image
D='/home/claude/work/game/west/'
for f in glob.glob('/home/claude/work/west-art/west-u-*.webp'):
    a=np.array(Image.open(f).convert('RGBA'));c=a[...,:3].astype(np.float32);l=c.max(-1,keepdims=True)/255
    k=np.where(l>.42,1+.2*np.clip((l-.42)/.4,0,1),.72+.28*np.clip(l/.42,0,1));a[...,:3]=np.clip(c*k,0,255);Image.fromarray(a.astype(np.uint8)).save(D+os.path.basename(f),quality=86,method=5)
