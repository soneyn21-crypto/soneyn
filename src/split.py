# play/index.html(한 파일) -> play2/ (index.html + m/ 그림·소리 파일, 512개 이하). 공개 공유용 구조.
import re,base64,hashlib,os,shutil,json,io,math
from PIL import Image
s=open('play/index.html').read()
shutil.rmtree('play2',ignore_errors=True);os.makedirs('play2/m')
# 1) 안 쓰는 그림 제거
DEAD='read prank tbrush tpaste broom vacuum web smoothie uplay kegg0 kegg1 kegg2 kegg3 kcake0 kcake1 kcake2 kcake3 kbat0 kbat1 kbat2 kbat3 hs_fire kit sk_baby u_byeol_fire u_byeol_med u_byeol_pol ustar0 ustar1 ustar2 utrophy3 va0 va1 va2 va3 vp0 vp1 vp2 vp3 jsk0'.split()
DUP='kpot0 kpot1 kpot2 kpot3 krice0 krice1 krice2 krice3'.split()
def drop2(s,k):
    ent=r"['\"]?"+re.escape(k)+r"['\"]?\s*:\s*['\"]data:image/[a-z]+;base64,[A-Za-z0-9+/=]+['\"]"
    m=list(re.finditer(r"(?<![A-Za-z0-9_'\"])"+ent,s))[-1];a,b=m.start(),m.end()
    if re.match(r'\s*,',s[b:b+3]): b+=re.match(r'\s*,\s*',s[b:b+6]).end()
    else:
        pre=re.search(r',\s*$',s[max(0,a-6):a]);a-=len(pre.group(0))
    return s[:a]+s[b:]
def drop(s,k,first=False):
    ent=r"['\"]?"+re.escape(k)+r"['\"]?\s*:\s*['\"]data:image/[a-z]+;base64,[A-Za-z0-9+/=]+['\"]"
    ms=list(re.finditer(r"(?<![A-Za-z0-9_'\"])"+ent,s))
    if first: assert len(ms)==2,(k,len(ms));ms=ms[:1]
    else: assert len(ms)==1,(k,len(ms))
    m=ms[0];a,b=m.start(),m.end()
    t=s[b:b+3]
    if re.match(r'\s*,',t): b+=re.match(r'\s*,\s*',s[b:b+6]).end()
    else:
        pre=re.search(r',\s*$',s[max(0,a-6):a]);assert pre,k;a-=len(pre.group(0))
    return s[:a]+s[b:]
def dropall(s,k):
    while True:
        try:s=drop(s,k)
        except AssertionError as e:
            if e.args and e.args[0][1]==0:return s
            n=e.args[0][1];s=drop2(s,k)
for k in DEAD: s=dropall(s,k)
for k in DUP: s=drop(s,k,True)
# 2) 이모지 -> 그림판 2장
i0=s.index('const EMJ=');i1=s.index('};\n',i0)+1
EM=json.loads(s[i0+10:i1]);CELL=192;PER=182;ks=list(EM)
EMA=[];EMJ2={}
for gi in range(0,len(ks),PER):
    g=ks[gi:gi+PER];cols=14;rows=math.ceil(len(g)/cols);at=Image.new('RGBA',(cols*CELL,rows*CELL),(0,0,0,0))
    for i,e in enumerate(g):
        im=Image.open(io.BytesIO(base64.b64decode(EM[e].split(',')[1]))).convert('RGBA');im.thumbnail((CELL,CELL),Image.LANCZOS)
        c,r=i%cols,i//cols;at.paste(im,(c*CELL+(CELL-im.width)//2,r*CELL+(CELL-im.height)//2));EMJ2[e]=[gi//PER,c,r]
    p=f'm/e{gi//PER}.webp';at.save('play2/'+p,quality=92,method=6);EMA.append([p,CELL])
s=s[:i0]+'const EMJ='+json.dumps(EMJ2,ensure_ascii=False,separators=(',',':'))+',EMA='+json.dumps(EMA)+s[i1:]
a="st.textContent=Object.keys(EMJ).map(e=>`.${cls(e)}{background-image:url(${EMJ[e]})}`).join('');document.head.appendChild(st);";assert a in s
# 그림판을 불러와 이모지 한 칸씩 잘라 CSS 규칙으로(크기 규칙은 예전과 같은 contain)
s=s.replace(a,"""{const ims=EMA.map(a=>{const m=new Image();m.src=a[0];return m}),ks=Object.keys(EMJ),cv=document.createElement('canvas'),x=cv.getContext('2d');let i=0,n=0;
const step=()=>{let css='';for(let k=0;k<30&&i<ks.length;k++,i++){const e=ks[i],q=EMJ[e],cs=EMA[q[0]][1];cv.width=cv.height=cs;x.clearRect(0,0,cs,cs);x.drawImage(ims[q[0]],q[1]*cs,q[2]*cs,cs,cs,0,0,cs,cs);css+='.'+cls(e)+'{background-image:url('+cv.toDataURL('image/webp',.92)+')}'}const t=document.createElement('style');t.textContent=css;document.head.appendChild(t);if(i<ks.length)setTimeout(step,0)};
ims.forEach(m=>{const f=()=>{if(++n===ims.length)step()};if(m.complete&&m.naturalWidth)f();else m.onload=f})}""")
# 3) 소리 -> MP3 한 파일(이어 붙임) + 위치
pack=bytearray(b'ID3\x03\x00\x00\x00\x00\x00\x00')
def fa(m):
    raw=base64.b64decode(m.group(1))
    if raw[:3]==b'ID3': raw=raw[10:]
    o=len(pack);pack.extend(raw);return f'm/a.mp3#{o},{len(raw)}'
s=re.sub(r'data:audio/mpeg;base64,([A-Za-z0-9+/=]+)',fa,s);open('play2/m/a.mp3','wb').write(pack)
mf=re.search(r'data:font/woff2;base64,([A-Za-z0-9+/=]+)',s)
if mf: open('play2/m/f.woff2','wb').write(base64.b64decode(mf.group(1)));s=s.replace(mf.group(0),'m/f.woff2')
import glob
for x in glob.glob('play/m/*.mp3'): shutil.copy(x,'play2/m/')
# 4) 나머지 그림 -> 파일
EXT={'image/webp':'webp','image/png':'png','image/jpeg':'jpg'};PRE={'webp':'w','png':'p','jpg':'j'}
files={'m/a.mp3':len(pack)};files.update({a[0]:0 for a in EMA})
MAP=json.load(open('play2.map.json')) if os.path.exists('play2.map.json') else {'byh':{},'cnt':{}}
byh=MAP['byh'];cnt=MAP['cnt'];used=set();new=[]
def f(m):
    raw=base64.b64decode(m.group(2));h=hashlib.sha1(raw).hexdigest();e=EXT[m.group(1)]
    p=f"m/{PRE[e]}{h[:12]}.{e}"   # 이름=내용 해시: 같은 이름에 다른 그림이 들어가는 일이 없음(기기 캐시에 옛 그림이 남아 그림이 뒤바뀌던 문제 방지)
    if h not in byh: new.append(p)
    byh[h]=p
    if p not in used: open('play2/'+p,'wb').write(raw);files[p]=len(raw);used.add(p)
    return p
s2=re.sub(r'data:(image/webp|image/png|image/jpeg);base64,([A-Za-z0-9+/=]+)',f,s)
assert 'base64,' not in s2, re.findall(r'.{40}base64,.{20}',s2)[:3]
L=sorted(p for p in files if not p.endswith('.mp3'))
pre='<script>addEventListener("load",()=>setTimeout(()=>{const L='+json.dumps(L)+';let i=0;const nx=()=>{const h=document.getElementById("hub");if(!h||!h.classList.contains("on")||document.hidden)return setTimeout(nx,2500);const u=L[i++];if(!u)return;fetch(u,{priority:"low"}).catch(()=>0).finally(()=>setTimeout(nx,40))};nx();nx()},4000))</script>'
s2=s2.replace('</body>',pre+'</body>')
open('play2/index.html','w').write(s2)
old=json.load(open('play2.pub.json')) if os.path.exists('play2.pub.json') else {}
import shutil
for x in os.listdir('play2/m'):
    if 'm/'+x not in files and not x.endswith('.mp3') and not x.endswith('.woff2'): os.remove('play2/m/'+x)
cur={x:hashlib.sha1(open('play2/m/'+x,'rb').read()).hexdigest() for x in sorted(os.listdir('play2/m'))}
chg=[x for x in cur if old.get(x)!=cur[x]];rm=[x for x in old if x not in cur]
json.dump({'upload':['m/'+x for x in chg],'remove':['m/'+x for x in rm]},open('play2.todo.json','w'))
json.dump(cur,open('play2.cur.json','w'))
print('올릴 파일',len(chg),chg[:40],'지울 파일',len(rm),rm[:40])
# 게시가 끝나면: cp play2.cur.json play2.pub.json ; 그리고 MAP 저장
json.dump({'byh':{h:p for h,p in byh.items() if p in used},'cnt':cnt},open('play2.map.new.json','w'))
tot=sum(os.path.getsize('play2/m/'+x) for x in os.listdir('play2/m'))
print(cnt,'files',len(os.listdir('play2/m'))+1,'media bytes',tot,'html',len(s2))
