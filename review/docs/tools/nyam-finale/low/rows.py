# 그림이 있는 번호만 play/finale.js 표에 넣는다. python3 rows.py  (여러 번 돌려도 같음)
import re,os,motifs
P='/home/claude/nyamnyam/play/';s=open(P+'finale.js').read();add=[]
for n,(name,color,*_) in sorted(motifs.M.items()):
    if not os.path.exists(f'{P}art/fx/finale/{n}.webp') or re.search(rf"\n  {n}:\[",s):continue
    add.append(f"  {n}:['{name}','{color}'],")
if add:
    a="  57:['뇌전 면룡파'";assert a in s;s=s.replace(a,"\n".join(add)+"\n"+a);open(P+'finale.js','w').write(s)
print('넣음',len(add),[x.split(':')[0].strip() for x in add])
