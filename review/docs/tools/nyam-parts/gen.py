import json
D=json.load(open("/home/claude/work/idle/rig/rig.json"))
s=",\n".join(f' {n}:'+json.dumps(r,separators=(",",":"),ensure_ascii=False) for n,r in sorted(D.items(),key=lambda x:int(x[0])))
open("/home/claude/nyamnyam/play/puppet-data.js","w").write("// 자동 생성: nyam-ops tools/nyam-parts. 이름,역할,부모,축x,축y,끝x,끝y,그릴x,y,w,h,부품판x,y,w,h\nglobalThis.puppetData={\n"+s+"\n}\n")
