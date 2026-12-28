# 게임 코드에 쓰인 이모지를 모두 찾아 Fluent Emoji 3D(vendor/fl) 그림으로 emj.js를 다시 만든다
import re,collections,os,io,base64,json
from PIL import Image
emo=re.compile('(?:[\U0001F1E6-\U0001F1FF]{2}|[\U0001F300-\U0001FAFF☀-➿⭐⬆⬛⬜❤✨✅❌➕]️?(?:‍[\U0001F300-\U0001FAFF♀♂]️?)*)')
src=''.join(open(f).read() for f in ['cook.js','care.js','fun.js','more.js','new.js','tale.js','cine.js','up.js','house.js','info.js','lift1.js','lift2.js','lift3.js'])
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
REP={'🧩':'ic1_puzzle','🦈':'ic1_shark','🔍':'ic1_search','🍋':'ic1_lemon','🩺':'ic1_steth','🗄':'ic1_drawer','🎵':'ic1_music','🔊':'ic1_speaker','🍞':'ic2_bread','💧':'ic2_drop','🌙':'ic2_moon','❤':'ic2_heart','🪙':'ic2_coin','⭐':'ic2_star','🎁':'ic2_gift','🏠':'ic2_home','⚙':'ic2_gear','🐠':'fsh_clown','🐟':'fsh_tang','🦐':'sea2_shrimp','🐙':'sea2_octopus','🩹':'gt_bandage','🫙':'gt_jar','🐬':'sea_dolphin','🐳':'sea_whale','🐢':'sea_turtle','🦀':'sea_crab','🪼':'sea_jelly'}
for e,f in REP.items():
    if os.path.exists('gpt/s/out/'+f+'.webp'):
        im=Image.open('gpt/s/out/'+f+'.webp').convert('RGBA');im.thumbnail((192,192),Image.LANCZOS);b=io.BytesIO();im.save(b,'WEBP',quality=88);out[e]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
AR={'🐶':'dog','🐱':'cat','🐈':'cat','🐷':'pig','🐮':'cow','🐄':'cow','🐑':'sheep','🐸':'frog','🐥':'chick','🐻':'bear','🐘':'elephant','🦒':'giraffe','🦁':'lion','🐵':'monkey','🐰':'rabbit','🐇':'rabbit','🐿':'squirrel','🐼':'panda','🐴':'horse','🦆':'duck','🐦':'parrot','🐌':'snail','🐞':'ladybug','🐝':'bee','🦋':'butterfly','🐕':'puppy','🦖':'trex','👻':'ghost','🍓':'strawberry','🍌':'banana','🍎':'apple','🍇':'grapes','🍋':'lemon','🍉':'watermelon','🍒':'cherry','🫐':'blueberry','🍍':'pineapple','🍊':'orange','🍐':'pear','🍑':'peach','🥕':'carrot','🥔':'potato','🍅':'tomato','🥒':'cucumber','🌽':'corn','🥦':'broccoli','🧅':'onion','🥬':'lettuce','🍄':'mushroom','🎃':'pumpkin','🍪':'cookie','🍦':'icecream','🧀':'cheese','🍕':'pizza','🍔':'burger','🍙':'riceball','🍩':'donut','🍰':'cakeslice','🧁':'cupcake','🍭':'lollipop','🥚':'egg','🧃':'juice','🥤':'juice','🍞':'bread','🍫':'choco','🍚':'rice','🚗':'car','🚙':'car','🚕':'taxi','🚌':'bus','🚜':'tractor','✈':'plane','🚁':'heli','🚂':'train','⛵':'ship','🚲':'bike','🚀':'rocket','🎈':'balloon','⚽':'soccer','🏐':'beachball','🪁':'kite','🧺':'basket','🦴':'bone','🔍':'magnify','🎪':'circus','🎠':'carousel','🎡':'ferris','🛝':'slide','🪥':'toothbrush','🧼':'soap','🪮':'comb','🛏':'bed','☂':'umbrella','🧣':'scarf','🧢':'cap','👟':'sneakers','🖍':'crayon','🎨':'palette','📖':'book','🥄':'spoon','🥁':'drum','🎹':'toypiano','🔔':'bell','🌳':'tree','🌲':'pine','🌴':'palm','🌷':'tulip','🌻':'sunflower','🌸':'blossom','🍀':'clover','🍃':'leaf','🪨':'rock','🪵':'log','🛖':'hut','📦':'box','🛷':'sled','⛺':'tent','📺':'tv','🧰':'capsule','🏰':'castle','🛒':'cart','🛍':'bag','🚦':'light','🎒':'backpack','🧥':'raincoat','🧦':'socks','🧽':'sponge','🧹':'broom','🪣':'bucket','🗑':'trash','🚿':'shower','🧱':'blocks','📚':'books','⭐':'star','🏅':'medal','👑':'crown','💡':'bulb','🎉':'popper','🐾':'stamp','🍼':'fbot0','🥣':'fbowl0','🚧':'tc_cone','🪙':'tc_star','👆':'paw','🦠':'gm1a','📒':'album0','🥾':'sneakers','🍴':'fspoon0','🌱':'cr_carrot0'}
AR.update({'🩲':'../../pr/out/dia1','🚿':AR.get('🚿','shower'),'🎖':'../../pr/out/medal'}) # 12/28
for e,f in AR.items():
    im=Image.open('gpt/ar/out/'+f+'.png').convert('RGBA')
    if f=='stamp':
        import numpy as np,cv2
        a=np.array(im);k,l,st,_=cv2.connectedComponentsWithStats((a[...,3]>60).astype(np.uint8));a[...,3][l!=1+np.argmax(st[1:,4])]=0;im=Image.fromarray(a);im=im.crop(im.getbbox())
    im.thumbnail((192,192),Image.LANCZOS);b=io.BytesIO();im.save(b,'WEBP',quality=90);out[e]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
open('emj.js','w').write('const EMJ='+json.dumps(out,ensure_ascii=False)+';\n');print(len(out),'miss',''.join(miss))
