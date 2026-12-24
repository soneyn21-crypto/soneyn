# play2/ -> soneyn/ (GitHub Pages용: PWA 설정 추가). 사용: python3 split.py && python3 site.py
import re,base64,io,os,shutil,json,hashlib,time
from PIL import Image,ImageDraw
SRC='play2/';DST='soneyn/'
os.makedirs(DST+'m',exist_ok=True)
keep=set(os.listdir(SRC+'m'))
for f in os.listdir(DST+'m'):
    if f not in keep: os.remove(DST+'m/'+f)
for f in keep:
    a=SRC+'m/'+f;b=DST+'m/'+f
    if not os.path.exists(b) or os.path.getsize(a)!=os.path.getsize(b) or open(a,'rb').read()!=open(b,'rb').read(): shutil.copyfile(a,b)
# 아이콘: 솔이 얼굴
ch=open('chars.js').read();m=re.search(r"sol:'data:image/[a-z]+;base64,([A-Za-z0-9+/=]+)'",ch)
face=Image.open(io.BytesIO(base64.b64decode(m.group(1)))).convert('RGBA')
def icon(n,name,pad=.16):
    im=Image.new('RGBA',(n,n),(0,0,0,0));bg=Image.new('RGBA',(n,n),(255,214,232,255));d=ImageDraw.Draw(bg)
    for y in range(n): d.line([(0,y),(n,y)],fill=(255,int(226-28*y/n),int(240-22*y/n),255))
    f=face.copy();f.thumbnail((int(n*(1-pad*2)),int(n*(1-pad*2))),Image.LANCZOS);bg.alpha_composite(f,((n-f.width)//2,(n-f.height)//2+int(n*.02)));bg.convert('RGB').save(DST+name)
icon(192,'icon-192.png');icon(512,'icon-512.png');icon(180,'apple-touch-icon.png',.12)
NAME='솔이랑 놀자'
json.dump({"name":NAME,"short_name":"솔이랑 놀자","start_url":"./","scope":"./","display":"fullscreen","display_override":["fullscreen","standalone"],"orientation":"any","background_color":"#ffe6f1","theme_color":"#ffd6e8","lang":"ko","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png","purpose":"any"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},open(DST+'manifest.webmanifest','w'),ensure_ascii=False)
s=open(SRC+'index.html').read()
head='''<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#ffd6e8"><link rel="apple-touch-icon" href="apple-touch-icon.png"><link rel="icon" href="icon-192.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="솔이랑 놀자"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="description" content="솔이랑 놀자 - 아이들을 위한 무료 놀이 모음: 요리, 퍼즐, 이야기 극장, 색칠, 숫자·색깔 놀이. 설치 없이 바로 해요.">
<style>#pwab{position:fixed;left:50%;bottom:max(12px,env(safe-area-inset-bottom));translate:-50% 0;z-index:9999;background:#fff;border-radius:999px;box-shadow:0 6px 0 #e8c6d8,0 10px 30px rgba(0,0,0,.18);padding:8px 10px 8px 16px;display:none;align-items:center;gap:10px;font-size:16px;color:#4a2b3a;max-width:94vw;white-space:nowrap}#pwab.on{display:flex}#pwab img{width:34px;height:34px;border-radius:9px}#pwab button{font:inherit;border:0;border-radius:999px;padding:8px 14px;background:#ff7fb0;color:#fff}#pwab .x{background:#f3e3ea;color:#8a6a78;padding:8px 11px}</style>'''
body='''<div id="pwab"><img src="icon-192.png" alt=""><span id="pwat">앱처럼 설치할 수 있어요</span><button id="pwai">설치</button><button class="x" id="pwax" aria-label="닫기">✕</button></div>
<script>(()=>{if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
const b=document.getElementById('pwab'),t=document.getElementById('pwat'),bi=document.getElementById('pwai'),ua=navigator.userAgent,alone=matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches||navigator.standalone;let ev=null,off=false;try{off=localStorage.getItem('pwa-off')==='1'}catch(e){}
const hubOnly=()=>{const st=document.getElementById('stage');b.style.visibility=(st&&st.children.length&&getComputedStyle(st).display!=='none'&&document.getElementById('game')&&getComputedStyle(document.getElementById('game')).display!=='none')?'hidden':'visible'};setInterval(hubOnly,800);
document.getElementById('pwax').onclick=()=>{b.classList.remove('on');try{localStorage.setItem('pwa-off','1')}catch(e){}};
if(alone||off)return;
if(/KAKAOTALK|NAVER\\(inapp|Instagram|FBAN|FBAV|Line\\//i.test(ua)){t.textContent='크롬·사파리로 열면 앱처럼 설치돼요';bi.textContent='주소 복사';bi.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(location.href).then(()=>{bi.textContent='복사됨!'}).catch(()=>{})};setTimeout(()=>b.classList.add('on'),2500);return}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;b.classList.add('on')});bi.onclick=()=>{if(ev){ev.prompt();ev.userChoice.finally(()=>b.classList.remove('on'));ev=null}};
addEventListener('appinstalled',()=>b.classList.remove('on'));
if(/iPhone|iPad|iPod/.test(ua)&&!/CriOS|FxiOS/.test(ua)){t.textContent='공유 버튼 → "홈 화면에 추가"를 누르면 앱이 돼요';bi.style.display='none';setTimeout(()=>b.classList.add('on'),2500)}})();</script>'''
# 내용이 바뀌는 파일(소리 묶음·이모지 판·글꼴)은 주소 뒤에 내용 표식을 붙여 옛 저장본이 안 쓰이게 함
for f in sorted(os.listdir(SRC+'m')):
    if not re.match(r'[wpj][0-9a-f]{12}\.',f):
        hv=hashlib.sha1(open(SRC+'m/'+f,'rb').read()).hexdigest()[:8];s=s.replace('m/'+f,'m/'+f+'?v='+hv)
ver=hashlib.sha1(s.encode()).hexdigest()[:10]
vchk='<script>(()=>{const V="'+ver+'";fetch("version.txt?"+Date.now(),{cache:"no-store"}).then(r=>r.ok?r.text():"").then(t=>{t=t.trim();if(t&&t!==V&&!location.search.includes(t))location.replace(location.pathname+"?v="+t)}).catch(()=>{})})()</script>'
s=s.replace('</head>',head+vchk+'</head>',1).replace('</body>',body+'</body>',1)
open(DST+'version.txt','w').write(ver)
open(DST+'index.html','w').write(s)
open(DST+'sw.js','w').write('''// 놀이터 서비스 워커 (빌드 %s)
const C='nolite-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png']).catch(()=>{})))});
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('nolite')&&k!==C).map(k=>caches.delete(k))))])));
const fixed=u=>/\\/m\\/([wpj][0-9a-f]{12}\\.(webp|png|jpg)|[a-z_]+_[0-9a-f]{10}\\.mp3)$/.test(u);   // 이름이 내용에 묶인 그림: 한 번 받으면 그대로 씀
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;const rel=u.pathname.slice(new URL(self.registration.scope).pathname.length);if(rel.includes('/')&&!rel.startsWith('m/'))return;
  if(fixed(u.pathname)){e.respondWith(caches.open(C).then(c=>c.match(r).then(h=>h||fetch(r,{cache:'no-cache'}).then(n=>{if(n.ok)c.put(r,n.clone());return n}))));return}
  // 그 밖(첫 화면, 소리 묶음, 이모지 판, 글꼴): 새것 먼저, 안 되면 저장본
  e.respondWith(fetch(r,{cache:'no-cache'}).then(n=>{if(n.ok){const k=n.clone();caches.open(C).then(c=>c.put(r,k))}return n}).catch(()=>caches.match(r).then(h=>h||caches.match('./'))))});
'''%ver)
open(DST+'.nojekyll','w').write('')
open(DST+'README.md','w').write('# '+NAME+'\\n\\n아이들을 위한 놀이 모음 웹게임입니다.\\n')
print('site built',ver,len(os.listdir(DST+'m')),'media files')
