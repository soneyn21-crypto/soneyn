# 효과음 묶음 + 배경음악 -> play/m, auds.js (AUD 등록)
import os,hashlib,json,glob
os.makedirs('play/m',exist_ok=True)
for f in glob.glob('play/m/*.mp3'): os.remove(f)
def put(data,pre):
    n=f"m/{pre}_{hashlib.sha1(data).hexdigest()[:10]}.mp3";open('play/'+n,'wb').write(data);return n
pack=bytearray();O={}
def strip(d):
    if d[:3]==b'ID3': d=d[10+((d[6]&127)<<21|(d[7]&127)<<14|(d[8]&127)<<7|(d[9]&127)):]
    return d
idx={}
for f in sorted(glob.glob('sfx/out/s_*.mp3')):
    d=strip(open(f,'rb').read());idx[os.path.basename(f)[:-4]]=(len(pack),len(d));pack+=d
u=put(bytes(pack),'sfx');O={k:f'{u}#{a},{b}' for k,(a,b) in idx.items()}
for f in sorted(glob.glob('bgm/out/bgm_*.mp3')): O[os.path.basename(f)[:-4]]=put(open(f,'rb').read(),os.path.basename(f)[:-4])
if os.path.exists('vo/packs.json'):   # 목소리: {글열쇠: 파일#위치}
    V=json.load(open('vo/packs.json'));
    for p in V['files']: O_=open('vo/pack/'+p,'rb').read();n=put(O_,'v');V['map']={k:v.replace(p+'#',n+'#') for k,v in V['map'].items()}
    extra='const VO='+json.dumps(V['map'],ensure_ascii=False,separators=(',',':'))+';\n'
else: extra='const VO={};\n'
open('auds.js','w').write('Object.assign(AUD,'+json.dumps(O)+');\n'+extra);print(len(O),len(pack))
