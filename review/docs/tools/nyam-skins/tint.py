# 효과 그림을 스킨 색으로 다시 입힌다: 밝기는 그대로, 색은 어두움-중간-밝음 세 색 사이로
import sys,numpy as np
from PIL import Image
P="/home/claude/nyamnyam/play/art/"
S={'t8sweet':('holy','#4a2bb8','#a98bff','#eaf4ff'),'t8bitter':('magic','#b8321e','#ff9a3c','#fff0c4'),'t8spicy':('fire','#05705f','#35d98a','#eaff9a'),'t8salty':('lightning','#c22a72','#ff86b4','#fff0f4')}
h=lambda s:np.array([int(s[i:i+2],16) for i in(1,3,5)],np.float32)
def run(src,dst,c,q=86):
  a=np.asarray(Image.open(P+src).convert("RGBA")).astype(np.float32);v=a[...,:3].max(2)/255;m=a[...,:3].min(2)/255;l=np.clip(v*.62+m*.38,0,1)
  k=[0,.2,.55,.84,1];cs=[h(c[0])*.18,h(c[0]),h(c[1]),h(c[2]),np.array([255,255,255.])]
  o=np.stack([np.interp(l,k,[z[i] for z in cs]) for i in range(3)],2);Image.fromarray(np.dstack([o,a[...,3]]).clip(0,255).astype(np.uint8)).save(P+dst,quality=q,method=6)
for id,(sc,*c) in S.items():
  run('v53/sigil.webp',f'v53/sigil-{id}.webp',c)
  for lite in('','lite/'):
    for n in('cast','impact','residue'):run(f'fx/skill/{lite}{sc}_{n}.webp',f'fx/skill/{lite}{id}_{n}.webp',c)
