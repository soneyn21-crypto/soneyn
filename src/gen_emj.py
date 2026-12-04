# 게임 코드에 쓰인 이모지를 모두 찾아 Fluent Emoji 3D(vendor/fl) 그림으로 emj.js를 다시 만든다
import re,collections,os,io,base64,json
from PIL import Image
emo=re.compile('(?:[\U0001F1E6-\U0001F1FF]{2}|[\U0001F300-\U0001FAFF☀-➿⭐⬆⬛⬜❤✨✅❌➕]️?(?:‍[\U0001F300-\U0001FAFF♀♂]️?)*)')
src=''.join(open(f).read() for f in ['cook.js','care.js','fun.js','more.js','new.js','tale.js','cine.js','up.js'])
m=open('main.html').read();src+=m[m.index('<body'):]
c=collections.Counter(emo.findall(src));A='vendor/fl/package/assets/'
def fn(e):
    cps=[f'{ord(ch):04x}' for ch in e]
    for cand in ['-'.join(cps),'-'.join(x for x in cps if x!='fe0f'),'-'.join(cps)+'-fe0f']:
        if os.path.exists(A+cand+'.webp'): return A+cand+'.webp'
nj=open('new.js').read();i=nj.index('const SK2=');big=set(e.replace('\ufe0f','') for e in emo.findall(nj[i:nj.index('function seek2',i)]))|set(e.replace('\ufe0f','') for e in emo.findall(open('cine.js').read()))
out={};miss=[]
for e,n in c.most_common():
    p=fn(e)
    if not p: miss.append(e);continue
    im=Image.open(p).convert('RGBA');sz=192;im.thumbnail((sz,sz),Image.LANCZOS);b=io.BytesIO();im.save(b,'WEBP',quality=88,method=3);out[e.replace('️','')]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
for e,f in {'🚒':'ve_fire','🚓':'ve_pol','🚑':'ve_amb','🧸':'teddy'}.items():
    if os.path.exists('gpt/k/out/'+f+'.webp'): out[e]='data:image/webp;base64,'+base64.b64encode(open('gpt/k/out/'+f+'.webp','rb').read()).decode()
open('emj.js','w').write('const EMJ='+json.dumps(out,ensure_ascii=False)+';\n');print(len(out),'miss',''.join(miss))
