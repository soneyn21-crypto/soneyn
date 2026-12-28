"""요리몬 자기 음식을 전투 레시피로 넣는다. 능력치가 있는 기존 id 는 이름·재료만 바꾸고, 집이 없는 요리몬은 rNNN 으로 새로 넣는다.
사용: python3 apply.py <nyamnyam/play 경로>   (여러 번 돌려도 같은 결과)"""
import json,sys,re
from pathlib import Path
ROOT=Path(sys.argv[1]);F=ROOT/'data/units.json'
data=json.loads(F.read_text());ING=data['ingredients'];U={u['id']:u for u in data['units']}
I=lambda s:[ING.index(x) for x in s.split()]
# 기존 레시피의 이름·재료를 그 얼굴 요리몬의 음식으로 (None = 그대로)
RETHEME={
 'chickenRice':('닭꼬치 구이','닭고기 대파'),'ex08':('김주먹밥','쌀 김'),'chickenCurry':('닭강정','닭고기 고추장'),
 'ex36':('소떡소떡','돼지고기 떡'),'ex29':('오징어 먹물 파스타','밀가루 오징어 양파'),
 'potatoCurry':('감자 고로케','감자 밀가루 소고기'),'ex27':('에그 베네딕트',None),
 'ex33':('버섯 스테이크','버섯 소고기 양파'),'bulgogi':('함박스테이크',None),'garlicChicken':('닭다리 바비큐','닭고기 고추장 양파'),
 'ex04':('피시 앤 칩스','생선 감자'),'ex01':('규카츠','소고기 밀가루 쌀'),'ex24':('해물 빠에야','쌀 새우 오징어 토마토'),
 'truffleBurger':('트리플 버거 타워',None),'octopusRice':('오징어 타코야키','오징어 밀가루 달걀'),
 'chickenPotatoCurry':('치킨 바비큐 플래터','닭고기 옥수수 감자'),'ex40':('연어 웰링턴',None),
 'scallionPancake':('오코노미야키','밀가루 양배추 오징어 달걀'),'strawberryCake':('웨딩 케이크',None),'pancake':('에그 토스트',None),
}
# 쉬던 옛 레시피를 깨운다 (재료가 그 요리몬 음식과 같다)
WAKE={'cheesePotato':('감자 치즈볼',37),'squidFry':('오징어링',19),'garlicShrimp':('감바스',43),'pantry18':(None,23),'pantry20':(None,16),'pantry29':(None,27)}
# 집이 없는 요리몬: 번호 → 전투 재료
NEW={13:'치즈 밀가루',15:'닭고기 밀가루',17:'돼지고기 밀가루',25:'김 라면 면',26:'고추 치즈',28:'버섯 치즈',32:'달걀 당근',
 34:'밀가루 새우 양배추',36:'옥수수 치즈 우유',41:'꽃게 밀가루',45:'밀가루 소고기 토마토',46:'당근 밀가루',
 49:'옥수수 돼지고기',50:'고추장 소고기 토마토',51:'라면 면 양파 돼지고기',54:'김 쌀 오징어',60:'밀가루 연어 치즈',61:'쌀 새우 밀가루',
 62:'오징어 쌀 당근',63:'꽃게 쌀',64:'버섯 치즈 돼지고기',65:'토마토 마늘 소고기',67:'옥수수 소고기 토마토',68:'양파 밀가루',
 69:'돼지고기 감자 양파',70:'달걀 돼지고기',71:'쌀 김 돼지고기',72:'라면 면 새우 달걀',73:'치즈 우유 밀가루',75:'꽃게 고추장',
 77:'쌀 연어 새우 김',78:'밀가루 소고기 치즈 토마토',81:'꽃게 새우 옥수수 감자',85:'새우 당근 양파 밀가루',86:'쌀 소고기 옥수수 치즈',
 89:'김 쌀 달걀 당근 돼지고기',90:'토마토 가지 호박',91:'소고기 밀가루 버섯 트러플',92:'소고기 생선 달걀 버섯 인삼',
 93:'연어 새우 오징어 꽃게 캐비어',95:'닭고기 감자 당근 양파 허브',96:'밀가루 소고기 달걀 당근 새우',97:'밀가루 치즈 토마토 돼지고기 버섯',
 98:'고추 소고기 새우 버섯 라면 면',99:'옥수수 소고기 고추 치즈 토마토',101:'우유 콩 딸기 떡',102:'쌀 시금치 버섯 당근 달걀',
 103:'닭고기 인삼 대파 쌀',104:'생선 쌀 콩 마늘',105:'라면 면 달걀 오이 소고기',106:'소고기 당근 버섯 대파 콩',107:'쌀 배추 양배추 돼지고기',
 108:'밀가루 꿀 버터 생크림',109:'생선 콩 고추 대파',110:'라면 면 돼지고기 양파 오이 감자',112:'돼지고기 고추장 대파 양파'}
NAME={49:'콘도그 튀김',107:'쌈밥 한상',46:'당근 케이크 조각'}
def I2(s):
    out=[];t=s.split();k=0
    while k<len(t):
        if t[k]=='라면' and k+1<len(t) and t[k+1]=='면':out.append(ING.index('라면 면'));k+=2
        else:out.append(ING.index(t[k]));k+=1
    return out
mons=json.loads((Path(__file__).parent/'mons.json').read_text())   # dump.mjs 가 뽑은 요리몬 114종
M={int(m['id'][1:]):m for m in mons}
for i,(name,need) in RETHEME.items():
    u=U[i];u['name']=name
    if need:u['need']=I2(need)
    u['review']='요리몬 음식으로 맞춤 1226'
for i,(name,no) in WAKE.items():
    u=U[i];u['active']=True;u.pop('result',None)
    if name:u['name']=name
    u['art']={'reusedFoodArt':'art/v53/%03d-1-160.webp'%no} if not u.get('art') else u['art']
    u['names']=[n+'이' if n=='마늘몽' else n for n in u['names']]
    if i=='cheesePotato':u['casts']=[{'kind':'ring','element':'holy','effect':'holy'}]*2;u['motion']='food Y'
    u['review']='요리몬 음식으로 깨움 1226'
EL={'light':'holy','bolt':'magic','dark':'magic','sweet':'holy','water':'water','ice':'ice','fire':'fire','nature':'nature','earth':'earth'}
SK={'bigAoe':('광역','area',['cannon','breath','gust'],['blast','ring','world']),'midAoe':('화력','burst',['fist','blunt','sword','twin'],['strike','blast','fan']),
 'smallAoe':('방깎','burn',['claw','breath','twin'],['fan','strike','cross']),'field':('감속','zone',['frost','food','magic'],['zone','ring','cross']),
 'chain':('속사','chain',['magic','spirit','bow'],['line','cross','fan']),'pierce':('속사','pierce',['spear','dart','bow'],['line','strike','cross']),
 'single':('보스','burst',['sword','charge','blunt'],['strike','line','blast']),'fan':('화력','burn',['breath','claw','charge'],['fan','blast','ring'])}
LET={'holy':'YW','magic':'VP','water':'BS','ice':'IS','fire':'RO','nature':'G','earth':'DO'}
data['units']=[u for u in data['units'] if u.get('source')!='yorimon-1226']
used=set()
for u in data['units']:
    if u['active']:
        for j,f in enumerate(u['casts']):used.add((j,u['motion'].split()[0].split('/')[0 if j==0 else -1],f['kind'],f['element'],f['effect']))
ALLW='sword twin blunt claw charge fist spear breath gust frost food bow dart cannon magic spirit'.split();ALLK='strike ring blast line cross fan zone'.split()
for no,need in sorted(NEW.items()):
    m=M[no];role,skill,ws,ks=SK[m['skill']];el=EL[m['element']];pick=None
    for w in ws+ALLW:
        for k in ks+ALLK:
            if (0,w,k,el,el) not in used and (1,w,k,el,el) not in used:pick=(w,k);break
        if pick:break
    w,k=pick;used.add((0,w,k,el,el));used.add((1,w,k,el,el))
    n=I2(need);star=m['star']
    data['units'].append({'id':m['id'],'name':NAME.get(no,m['food']),'names':[m['name']]*3,'grade':max(2,min(7,star)),'packId':'base','source':'yorimon-1226',
     'active':True,'need':n,'role':role,'skill':skill,'motion':w+' '+LET[el][no%len(LET[el])],
     'casts':[{'kind':k,'element':el,'effect':el}]*2,'power':{2:27,3:30,4:34,5:38}[len(n)],'icon':'🍽️',
     'artTier':'하급' if star<=2 else '희귀' if star<=4 else '영웅' if star<=6 else '전설','pool':'me','art':{'foodEvolutionHQ07':'art/v53/%03d-1-160.webp'%no}})
F.write_text(json.dumps(data,ensure_ascii=False,indent=1)+'\n')
print('바꿈',len(RETHEME),'깨움',len(WAKE),'새로',len(NEW))
