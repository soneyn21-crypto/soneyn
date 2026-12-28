# 비공개 아티팩트(파일 512개 제한)용: a/·b/ 그림을 묶음 파일로 합치고, 부트 로더가 묶음을 받은 뒤 원래 스크립트를 순서대로 실행
# 사용: python3 mkpack.py <평면빌드폴더> <출력폴더>
import os,sys,re,json,shutil
SRC,OUT=sys.argv[1],sys.argv[2]
KEEP={'a/f.woff2','a/us_u51.webp','a/home_bg.webp','a/ui_btn_orange.webp'}  # index.html CSS가 직접 부르는 파일은 그대로 둠
MIME={'.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.wav':'audio/wav','.mp3':'audio/mpeg'}
shutil.rmtree(OUT,ignore_errors=True);shutil.copytree(SRC,OUT)
files=[]
for d in ('a','b'):
    for r,_,fs in os.walk(os.path.join(OUT,d)):
        for f in fs:
            p=os.path.relpath(os.path.join(r,f),OUT)
            if p not in KEEP:files.append(p)
files.sort();idx={};packs=[];cur=bytearray();LIM=14<<20
def flush():
    global cur
    if cur:packs.append(bytes(cur));cur=bytearray()
for p in files:
    b=open(os.path.join(OUT,p),'rb').read()
    if len(cur)+len(b)>LIM:flush()
    idx[p]=[len(packs),len(cur),len(b),MIME.get(os.path.splitext(p)[1],'application/octet-stream')];cur+=b
flush()
for p in files:
    if p not in KEEP:os.remove(os.path.join(OUT,p))
for d in ('a','b'):
    for r,ds,fs in os.walk(os.path.join(OUT,d),topdown=False):
        if not os.listdir(r):os.rmdir(r)
os.makedirs(os.path.join(OUT,'pk'),exist_ok=True)
def leb(n):
    o=bytearray()
    while True:
        b=n&127;n>>=7
        if n:o.append(b|128)
        else:o.append(b);return bytes(o)
HD=[]
for i,b in enumerate(packs):
    nm=b'pk';body=leb(len(nm))+nm+b
    w=b'\0asm\1\0\0\0'+b'\0'+leb(len(body))+body  # 진짜 wasm(사용자 정의 구역 하나)
    HD.append(len(w)-len(b));open(os.path.join(OUT,'pk',f'p{i}.wasm'),'wb').write(w)
json.dump({'n':len(packs),'hd':HD,'sz':[len(b)+h for b,h in zip(packs,HD)],'f':idx},open(os.path.join(OUT,'pk','index.json'),'w'),separators=(',',':'))
h=open(os.path.join(OUT,'index.html'),encoding='utf8').read()
body=h[h.index('<body'):]
SC=[]
def grab(m):
    a,code=m.group(1),m.group(2)
    s=re.search(r'src="([^"]+)"',a)
    SC.append({'s':s.group(1)} if s else {'c':code});return ''
body2=re.sub(r'<script([^>]*)>(.*?)</script>',grab,body,flags=re.S)
h=h[:h.index('<body')]+body2
# AOVR 인라인 다음에 묶음 경로 적용 단계 끼우기
last=max(i for i,x in enumerate(SC) if 'c' in x and 'AOVR' in x['c'])
SC.insert(last+1,{'c':'__pkApply()'})
boot=open(os.path.join(os.path.dirname(__file__),'pkboot.js'),encoding='utf8').read().replace('__SC__',json.dumps(SC,ensure_ascii=False))
h=h.replace('</head>','<script>'+boot+'</script></head>',1)
open(os.path.join(OUT,'index.html'),'w',encoding='utf8').write(h)
n=sum(len(f) for _,_,f in os.walk(OUT))
print('묶음',len(packs),'개',sum(map(len,packs))>>20,'MB · 그림',len(files),'장 · 전체 파일',n,'개 · 스크립트',len(SC))
