# 게임에서 말하는 문장 모으기 -> vo/lines.json (글열쇠: {t:글, v:목소리})
import re,json
F=['main.html','cook.js','up.js','care.js','more.js','fun.js','tale.js','new.js','cine.js','house.js','lift1.js','lift2.js']
key=lambda t:re.sub(r'[^0-9A-Za-z가-힣ㄱ-ㅎㅏ-ㅣ]','',re.sub(r'<[^>]*>','',t))
L={}
def add(t,v='nar'):
    t=re.sub(r'<[^>]*>','',t).strip();t=re.sub('[\U0001F000-\U0001FFFF\u2600-\u27BF\uFE0F]','',t).strip()
    t=t.strip('[],');
    if '{' in t or '$' in t: return
    if not re.search('[가-힣]',t) or len(t)>110: return
    k=key(t)
    if k and k not in L: L[k]={'t':t,'v':v}
src={f:open(f).read() for f in F}
m=src['main.html'];src['main.html']=m[m.index('<script>'):]
def sayq(s):
    for q in re.finditer(r"K\.say\('([a-z]+)',\s*(['`])((?:(?!\2).)+)\2",s):
        if '${' in q[3]: continue
        if '{야}' in q[3] or '{이름}' in q[3]:
            for a,b in [('승아야','승아'),('세아야','세아'),('얘들아','우리 친구들')]: add(q[3].replace('{야}',a).replace('{이름}',b),q[1])
        else: add(q[3],q[1])
for f in ['cine.js','up.js','new.js']: sayq(src[f])
for f,s in src.items():
    s=re.sub(r"data:[a-z]+/[a-z0-9]+;base64,[A-Za-z0-9+/=]+",'',s)
    # 말하는 함수의 글
    for fn in ['say','setTip','tip','ctip','voiceSay','o.tip','tipf','mkTip','K.tap','K.drag','K.hold','K.stir','K.pour','K.pourHold','K.choose','K.torch','K.end','win']:
        for q in re.finditer(re.escape(fn)+r"\((.{0,240})",s):
            for g in re.findall(r"'([^'\\\n<>{}]*[가-힣][^'\\\n<>{}]*)'",q[1])[:3]: add(g)
    for q in re.finditer(r"K\.say\('([a-z]+)',\s*'([^'\n]+)'",s): add(q[2],q[1])
    for q in re.finditer(r"K\.say\('([a-z]+)',\s*`([^`$]+)`",s): add(q[2],q[1])
    # 삼항·배열 속 문장(마침 어미가 있는 것)
    for g in re.findall(r"'([^'\\\n<>{}=;]*[가-힣][^'\\\n<>{}=;]*)'",s):
        if re.search(r'(요|다|자|까|네|야|죠|지)[.!?~ ]*$',g) and 3<len(g)<70: add(g)
# 낱말(그림 이름)·숫자
l1=src['lift1.js'];N=dict(re.findall(r"(\w+):'([가-힣 ]+)'",l1[l1.index('const N4='):l1.index('const hasB')]))
names=sorted(set(N.values())|{'고래','돌고래','문어','게','꽃게','물고기','바다거북','거북이','해마','불가사리','해파리','흰동가리','파란 물고기','새우','상어','쓰레받기','과자 부스러기','낙엽','빗자루','카트','쓰레기통','장난감 상자','별사탕'})
hb=lambda w:(ord(w[-1])-44032)%28>0
NUM=['하나','둘','셋','넷','다섯','여섯','일곱','여덟','아홉','열','열하나','열둘'];CNT=['한','두','세','네','다섯','여섯','일곱','여덟','아홉','열']
for n in names: add(n)
for n in sorted({N[k] for b in re.findall(r"\w+:'([^']+)'",src['lift2.js'][src['lift2.js'].index('const TH4='):src['lift2.js'].index('const hintIdle')]) for k in b.split() if k in N}): add(n+' 짝꿍!')
for a in NUM: add(a);add(a+'!')
for i in range(len(NUM)-1): add(f'{NUM[i]} 다음은 {NUM[i+1]}!')
for n in ['다섯','여섯','여덟','아홉','열','열둘','셋']: add(f'{n}까지 콩콩 건넜어요!')
CAST=['별이','삐삐','뒤뚱','방울','살랑'];CK=dict(별이='byeol',삐삐='ppi',뒤뚱='dwi',방울='bang',살랑='sal')
for c in CAST:
    add(c);add(c+'!',CK[c]);add(f'{c} 집에 도착!');add(f'{c} 집까지 손가락으로 길을 따라가요');add(f'{c} 안녕? 어서 타!');add(f"{c}{'을' if hb(c) else '를'} 톡! 눌러 태워 줘요");add(f'완성! {c}에게 줘요');add(f'완성! {c}에게 끌어다 줘요');add(f'{c}만 톡! 찾아 줘요');add(f'나는 {c}야',CK[c]);add(c+' 찾았다!');add(f"{c}{'이' if hb(c) else '가'} 원하는 걸 줘요");add(f"{c}{'을' if hb(c) else '를'} 찾아볼까? 흔들리는 곳!")
for a in CNT[:5]: add(a+' 명 탔어요!')
COLS=['빨간색','파란색','노란색','초록색','보라색','주황색','분홍색','갈색','하얀색']
for c in COLS: add(c+'을 찾아 주세요');add(c);add(c+'은 아니에요');add(f'{c} 풍선만 톡! 터뜨려요');add(f'{c} 풍선만 톡! 아기 새는 지켜 줘요')
for c in COLS[:7]:
    for a in ['세','네','다섯','여섯','일곱']: add(f'{c} 풍선을 {a} 개 터뜨려요')
COB=src['lift2.js'];COB=COB[COB.index('var COB='):COB.index('COB.파란색')]
for c,b in re.findall(r"(\S+?):\['#[0-9a-f]+',\[([^\]]+)\]",COB.replace('var COB={','')):
    c=c.strip(',{ ')
    for k in re.findall(r"'(\w+)'",b):
        if k in N: add(f"{N[k]}{'은' if hb(N[k]) else '는'} 무슨 색일까?");add(f'{c}! {N[k]}');add(f'{c} {N[k]}!')
T4=src['lift2.js'];T4=T4[T4.index('const TH4='):T4.index('const hintIdle')]
TG={g:[N[k] for k in b.split() if k in N] for g,b in re.findall(r"(\w+):'([^']+)'",T4)}
al={x for v in TG.values() for x in v}
for n in sorted(al): add(f"{n}{'은' if hb(n) else '는'} 아니에요");add(n+'만 달라요!');add(n+'!')
for g in ['animal','ride','fruit','thing','music']:
    for n in TG[g]: add(n+' 그림자!')
for g in ['animal','ride','fruit','food']:
    for n in TG[g]: add(n+' 완성!')
for n in ['강아지','고양이','젖소','돼지','양','개구리','오리','사자','자동차','기차','로켓']: add(n+' 소리!')
for n in ['우산','칫솔','침대','목도리','숟가락','비누','모자','크레용','빗','운동화','가방','빗자루','돋보기','카트','주먹밥','주스']: add(n+'!');add(f"{n}{'은' if hb(n) else '는'} 아니에요")
for n in ['코끼리','사과','축구공','곰','버스','케이크','호박']: pass
SY=dict(강아지='멍멍',고양이='야옹',젖소='음매',돼지='꿀꿀',양='매애',개구리='개굴개굴',오리='꽥꽥',사자='어흥')
for n,s in SY.items(): add(s);add(f"{s}! {n}{'이' if hb(n) else ''}였구나!")
for n in ['문어','꽃게','거북이','돌고래','고래','해마','불가사리','해파리','흰동가리','파란 물고기','새우','상어']: add(n+', 어디 있을까?');add('나는 '+n);add(n+' 찾았다!');add(n+' 여기 있네!')
FLV=['딸기','초코','바닐라','민트','포도']
for f in FLV: add(f);add(f+' 맛을 찾아봐요')
for f in ['체리','초콜릿','쿠키','별사탕']: add(f+' 찾아봐요')
SH=dict(축구공='동그라미',피자='세모',상자='네모',바나나='달',연='마름모',달걀='타원',빵='직사각형')
for n,s in SH.items(): add(f"{n}{'은' if hb(n) else '는'} 무슨 모양일까?");add(f'{n}! {s} 모양')
for s in ['동그라미','세모','네모','별','하트','직사각형','타원','육각형','달','꽃','구름','마름모']: add(s);add(s+'!')
for a in CNT: add(a+' 개!')
for t in ['동물','과일','탈것','악기']: add(f'나머지는 모두 {t}!')
BN=dict(re.findall(r"\['[a-z]','(?:#[0-9a-f]+|bk_\w+)','([^']+)'()",src['lift2.js']))
SO=src['lift2.js'];SO=SO[SO.index('const SO4='):SO.index('function sorter')]
def grp(b): return re.findall(r"([a-z]):\[([^\]]+)\]",b)
NN=dict(N);NN.update(sea_whale='고래',sea_dolphin='돌고래',sea_octopus='문어',sea_crab='게',fsh_clown='물고기',sea_turtle='바다거북',dustpan='쓰레받기',gm0a='보라 괴물')
CO=dict(r='빨강',y='노랑',g='초록',p='보라');HO=dict(s='바다',l='숲',k='농장')
for g,b in grp(SO[SO.index('color'):SO.index('kind')]):
    for k in re.findall(r"'(\w+)'",b):
        n=NN.get(k); n and add(f"{n}{'은' if hb(n) else '는'} {CO[g]}이에요")
for g,b in grp(SO[SO.index('home:'):]):
    for k in re.findall(r"'(\w+)'",b):
        n=NN.get(k); n and g in HO and add(f"{n}{'은' if hb(n) else '는'} {HO[g]} 친구예요")
TH=src['lift2.js'];TH=TH[TH.index('const TH4='):TH.index('const hintIdle')]
KN=dict(animal='동물',ride='탈것',fruit='먹을 것',food='먹을 것',music='악기')
for g,b in re.findall(r"(\w+):'([^']+)'",TH):
    if g in KN:
        for k in b.split(): n=NN.get(k); n and add(f"{n}{'은' if hb(n) else '는'} {KN[g]} 친구예요")
for n in ['버스','택시','자동차','기차']: add(n+' 출발!')
for t in ['맞아요. 이럴 땐 '+x for x in ['기뻐요','슬퍼요','화나요','놀랐어요','부끄러워요','졸려요','아파요']]: add(t)
for q in re.findall(r"\['([^']+)','\w+','\w+','\w+','[^']*'\]",src['lift2.js']): add(q+'. 무엇이 필요할까?')
for q in re.findall(r"\['\w+','[^']+','([^']+)','\w+'\]",src['lift2.js']): add(q+'. 솔이 마음은 어떨까?')
for f in ['fun.js','lift2.js']:
    for q in re.findall(r"done:'([^']+)'",src[f]): add(q)
add('키가 가장 큰 것은 누구일까?');add('아이스크림 주세요!')
for f in FLV: add(f+' 아이스크림 주세요!')
for q in re.findall(r"t:'([^']+)'",src['house.js'][:src['house.js'].index('const HMAP')]): add(q+' 해 볼까요?');add(f'별이랑 {q} 하자!');add(q)
for q in re.findall(r"\['[^']+','([가-힣 ]+)','(?:game|cat)'",src['house.js']): add(q+'에 가요! 빵빵!')
for n in ['소방차','구급차','경찰차']: add(n+' 출동!');add(n+' 출동 성공!')
for q in re.findall(r"call:'([^']+)'",src['new.js']): add(q)
B=re.findall(r"^(?:const BUILDS=\[)?\['([가-힣]+)',\[\[",src['main.html'],re.M)
for n in B: add(n+' 완성!');add(f"블록을 끌어다 {n}{'을' if hb(n) else '를'} 만들어요")
for c in CAST+['솔이']:
    pass

# 12/24 추가: 조사 붙는 문장 빠짐 보충
def ul(n): return n+('을' if hb(n) else '를')
def iga(n): return n+('이' if hb(n) else '가')
for n in ['당근','오이','햄','바나나','김밥','감자','토마토','사과','키위','오렌지','딸기','양파']:
    add(ul(n)+' 물에 쓱쓱 문질러 씻어요');add(ul(n)+' 칼로 쓱! 썰어요');add(n)
for n in ['주먹밥','새우튀김','브로콜리','토마토','햄버거','김밥','피자','쿠키','케이크','소시지','달걀말이','문어 소시지','딸기','포도','치즈','계란말이']: add(ul(n)+' 톡! 솔이가 쥐고 먹어요')
for n in ['우유병','과일 주스','당근 주스','주스']: add(ul(n)+' 톡! 솔이가 들고 마셔요')
for n in ['죽','밥','볶음밥','야채 수프','과일 샐러드','팬케이크','딸기 팬케이크','감자 수프','토마토 샐러드','케이크','크림 케이크']: add('숟가락으로 '+ul(n)+' 떠요');add(n+' 완성! 냠냠')
for n in ['과일 주스','당근 주스']: add(n+' 완성! 꿀꺽')
for n in ['햄버거','김밥','피자']: add(n+' 완성! 냠냠')
add('한 숟가락 더!');add('한 장 더!')
for n in ['햄','페퍼로니','버섯','올리브','파인애플','옥수수','바질','토마토','치즈','과일','야채','채소']: add(n+' 피자를 만들어요!')
for n in ['물','우유','밀가루','밥','기름','카레','요구르트','달걀 프라이','송송 썬 파','케첩 하트','설탕','소금','버터','지렁이','빵','치즈','새우','떡밥']: add(n)
for n in ['감자','딸기','토마토','당근']: add(iga(n)+' 3개 필요해요. 농장에서 길러 올까요?');add(n+' 씨앗');add(ul(n)+' 심어요');add(n+' 완성!')
for n in ['외투','목도리','장갑','부츠','모자']: add(ul(n)+' 끌어다 솔이에게 입혀 줘요')
for w in ['놀이공원','키즈카페','공원']: add(w+'에 친구들이 숨었어요! 화면을 밀어서 찾아요')
for q in ['개구리가 강을 건너요. 하나부터!','누가 도와 달래요! 출동!','누구 소리지? 귀를 쫑긋!']+[x+' 그림자 맞추기! 그림을 끌어서 그림자에 쏙 넣어요' for x in ['바다 친구','과일과 채소','과일·채소','목욕','목욕 친구','목욕 용품','반짝','반짝이는 것','반짝반짝']]: add(q)
FN=['솔이','별이','뒤뚱','뒤뚱이','방울','방울이','살랑','살랑이','삐삐','또르','반짝','반짝이','부엉 선생님','붕이','쏙쏙','쏙쏙이']
for n in FN:
    add(iga(n)+' 원하는 걸 줘요');add(ul(n)+' 찾아볼까? 흔들리는 곳!');add(n+' 찾았다!')
    for k in range(1,9): add(f'{n} 찾았다! {k}명 남았어요')
json.dump(L,open('vo/lines.json','w'),ensure_ascii=False,indent=0)
import collections;print(len(L),sum(len(x['t']) for x in L.values()),collections.Counter(x['v'] for x in L.values()))
