import json,re
J=json.load(open("/home/claude/work/skins/four.json"));f="/home/claude/nyamnyam/play/celestial45.js";s=open(f).read()
rows="".join(f"{k}s:{{"+",".join(f"{n}:{json.dumps(v,separators=(',',':'))}" for n,v in p.items())+"},\n" for k,p in J.items())
m="// 신수 스킨 부품판 (nyam-ops/tools/nyam-skins/four.py)\n";a=s.index(m)+len(m);b=s.index("};\n\n// Local coordinates");open(f,"w").write(s[:a]+rows+s[b:])
