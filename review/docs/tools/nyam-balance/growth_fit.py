#!/usr/bin/env python3
"""성장 수단(손맛, 족보 숙련, 주방)을 넣은 뒤에도 진행 속도가 그대로이게 적 체력 곡선을 다시 맞춘다.
python3 growth_fit.py            : 재 보기만 (지금 곡선에서 성장 전/후 완료일, 새 곡선)
python3 growth_fit.py --write    : play/data/sys-balance.js 의 recPower, hpMult, difficulty.hp, version 만 고쳐 쓴다
게임의 실제 자료(요리몬, 뽑기 확률)를 읽는다. tools/balance_sim.py 는 12-15 뒤 손으로 고친 값과 달라서 통째로 다시 만들면 안 된다.
성장 규칙 숫자는 play/sys-core.js 의 GROW 와 같아야 한다(아래 GROW)."""
import json,math,random,sys,statistics
P='/home/claude/nyamnyam/play/data/sys-balance.js'
src=open(P).read();D=json.loads(src[src.index('{'):src.rindex('}')+1])
R=D['rarities'];G=D['gacha'];GS={int(k):v for k,v in G['star'].items()};K=D['k'];PREF=D['pRef'];LV=10;W=40
# 2판(12-26 밤): 대표 "성장한도가 이거밖에안돼? 헬까지 사이클 돈다고 치고 재화 단위와 클리어 시점을 맞물려서".
#  - 주방은 깬 단계 수만큼만 열린다(화덕·칼 100단계: 12단계마다 한 칸, 바구니 20단계: 60단계마다). 골드를 쌓아 둬도 한 번에 끝까지 못 올린다.
#  - 단계 값은 "그 칸이 열려 있는 동안 버는 골드의 절반"에서 나온다(아래 costs). 나머지 절반은 뽑기권, 소모품, 카드 테두리 몫.
#  - 손맛 20단계(1,130승), 족보 숙련 10단계(전체 주기에서 그 족보가 나오는 횟수에 맞춤).
MAST=[3,8,15,25,40,60,85,115,150,200,250,310,380,460,550,650,760,880,1000,1130]
GROW={'mastery':MAST,'masteryPer':.01,'rankPer':.001,'rankLevels':10,'rankSpan':30000,
      'ovenPer':.003,'ovenMax':100,'knifeMax':100,'pantryMax':20,'ovenStep':12,'pantryStep':60}
SHARE=.5;SPLIT=(.5,.35,.15)
WIN_GOLD,LOSE_GOLD,DAY_GOLD=380,200,1500     # economy.js goldFor(이기면 100+웨이브*12+처치/2), 방치·출석·주문
COST={'oven':[10**9]*100,'knife':[10**9]*100,'pantry':[10**9]*20}
def rank_need(f):
    T=max(10,GROW['rankSpan']*f);out=[]
    for i in range(1,GROW['rankLevels']+1):out.append(max((out[-1]+1) if out else 1,round(T*(i/GROW['rankLevels'])**2)))
    return out
RANKF={"5":1,"1,1,1,1,1":12551,"2,2,1":1117,"2,1,1,1":10178,"fourStep":3059,"pairStraight":1082,"straight":837,"4,1":34,"pairFlush":149,"3,2":43,"3,1,1":877,"flush":54,"fullFlush":13,"straightFlush":5,"royal":1}
RANKG={"5":6,"4,1":5,"3,2":4,"3,1,1":3,"2,2,1":3,"2,1,1,1":2,"1,1,1,1,1":2,"straightFlush":5,"royal":5,"flush":3,"straight":3,"fourStep":2,"pairStraight":3,"pairFlush":3,"fullFlush":4}
TOT=sum(RANKF.values());COOKS=11
RNEED={k:rank_need(RANKF[k]/TOT) for k in RANKF}
pool={s:[u for u in D['units'] if u['star']==s and u['kind']=='recipe'] for s in range(1,8)};byid={u['id']:u for u in D['units']}
def lvl(v,need):
    n=0
    for t in need:
        if v>=t:n+=1
    return n
class A:
    def __init__(s,rng):s.rng=rng;s.cards={};s.pulls=0;s.s7=0;s.s6=0;s.exp={};s.rank={k:0. for k in RANKF};s.gold=0.;s.k=[0,0,0]
    def pull(s):
        lv=min(G['levelMax'],s.pulls//G['levelEvery']);s.pulls+=1
        b7=GS[7];since=s.s7
        p7=100. if since+1>=G['pity7'] else b7 if since+1<=G['soft7'] else b7+(since+1-G['soft7'])/(G['pity7']-G['soft7'])*30
        p7+=lv*G['levelStar7'];p6=GS[6]+lv*G['levelStar6'];x=s.rng.random()*100
        if x<p7:star=7
        elif s.s6+1>=G['pity6'] or x<p7+p6:star=6
        else:
            y=s.rng.random()*sum(GS[i] for i in range(1,6))
            for star in range(1,6):
                y-=GS[star]
                if y<0:break
        s.s7=0 if star==7 else s.s7+1;s.s6=0 if star>=6 else s.s6+1
        rr=dict(G['rarity']);rr['UR']+=lv*G['levelUR'];y=s.rng.random()*sum(rr.values())
        for rar in R:
            y-=rr[rar]
            if y<0:break
        u=s.rng.choice(pool[star]);c=s.cards.setdefault(u['id'],{});c[rar]=c.get(rar,0)+1
    def power(s,grow):
        distinct=sum(len(v) for v in s.cards.values());fulls=0;sc=[]
        for uid,o in s.cards.items():
            u=byid[uid];full=all(r in o for r in R);fulls+=full
            copies=sum(o.values())-1+4*o.get('UR',0)
            b=sum(D['passive'][r] for r in o)+D['dupeMax']*(1-D['dupeBase']**max(0,copies))+(D['setUnit'] if full else 0)
            if grow:b+=lvl(s.exp.get(uid,0),GROW['mastery'])*GROW['masteryPer']
            sc.append((u['base']*D['starCoef'][str(u['star'])]*(1+b),u))
        total=0;picked=[]
        for sl in D['slots']:
            c=sorted(((v,u['id']) for v,u in sc if sl['lo']<=u['star']<=sl['hi']),reverse=True)[:sl['size']]
            total+=sum(v for v,_ in c);picked+=[i for _,i in c]
        m=(1+min(D['codexMax'],distinct*D['codexPer'])+fulls*D['setAccount'])*1.05
        if grow:m*=(1+s.k[0]*GROW['ovenPer'])*(1+sum(lvl(s.rank[k],RNEED[k]) for k in RANKF)*GROW['rankPer'])
        return total*m,picked
    def shop(s,total):
        capO=min(GROW['ovenMax'],-(-total//GROW['ovenStep']));capP=min(GROW['pantryMax'],-(-total//GROW['pantryStep']))
        while True:
            opts=[]
            if s.k[0]<capO:opts.append((COST['oven'][s.k[0]],0))
            if s.k[1]<capO:opts.append((COST['knife'][s.k[1]],1))
            if s.k[2]<capP:opts.append((COST['pantry'][s.k[2]],2))
            if not opts:return
            c,i=min(opts)
            if s.gold<c:return
            s.gold-=c;s.k[i]+=1
def run(hp,grow,seed,days=500,trace=False):
    rng=random.Random(seed);a=A(rng);I=D['income']
    for st in (1,2,3):a.cards[pool[st][0]['id']]={'N':1}
    a.cards[pool[6][0]['id']]={'R':1};a.cards[pool[4][0]['id']]={'N':1};a.cards[pool[5][0]['id']]={'N':1}
    tk=10;stage=[0,0,0];done=[None]*3;tr={};earned=0.;G={}
    def spend():
        nonlocal tk
        while tk>=10:
            for _ in range(10):a.pull()
            tk-=10
    for day in range(1,days+1):
        a.gold+=DAY_GOLD*SHARE;earned+=DAY_GOLD*SHARE
        tk+=I['daily']+I['passFreePerDay']+(I['attend7'] if day<=7 else 0)
        if day%7==0:tk+=I['weekly']
        spend();att=16
        while att>0:
            d=0 if stage[0]<400 else 1 if stage[1]<400 else 2
            if stage[d]>=400:break
            n=stage[d];w,l=n//LV+1,n%LV+1;Pw,picked=a.power(grow);Rp=PREF*hp[d][w-1][l-1]**(1/K);att-=1
            for k in RANKF:a.rank[k]+=COOKS*RANKF[k]/TOT
            if not rng.random()<1/(1+math.exp(-(Pw/Rp-1)*25-1.1)):
                a.gold+=LOSE_GOLD*SHARE;earned+=LOSE_GOLD*SHARE;a.shop(sum(stage));continue
            stage[d]+=1
            for i in picked:a.exp[i]=a.exp.get(i,0)+1
            g=SHARE*(WIN_GOLD+(60+w*6+l*4)*(d+1));a.gold+=g;earned+=g;G[sum(stage)]=earned;a.shop(sum(stage))
            tk+=[1,I['clearHardMul'],I['clearHellMul']][d]*(I['clearBoss10'] if l==10 else I['clearBoss5'] if l==5 else I['clearNormal'])+(I['starChestPerWorld'] if l==10 else 0);spend()
            if trace=='all':
                bb,_=a.power(False);gg,_=a.power(True);tr[(d,stage[d])]=(gg/bb,list(a.k))
            if trace is True and stage[d]%100==0:
                b,_=a.power(False);g,_=a.power(True);tr[(d,stage[d])]=(day,round(g/b,3),list(a.k),sum(lvl(a.rank[k],RNEED[k]) for k in RANKF),round(statistics.mean(lvl(a.exp.get(i,0),GROW['mastery']) for i in picked),1))
        for d in range(3):
            if stage[d]>=400 and done[d] is None:done[d]=day
        if done[2]:break
    tr['G']=G;tr['days']=done
    return done,tr
SEEDS=range(1215,1223)
def med(hp,grow):
    r=[run(hp,grow,s)[0] for s in SEEDS];return [statistics.median(x[d] or 999 for x in r) for d in range(3)]
def curve(gend,dh):
    def g(w,l):
        x=((w-1)*LV+l-1)/(W*LV-1);return math.exp(math.log(gend)*x)*(1.06 if l==10 else 1.03 if l==5 else 1)
    return [[[dh[d]*g(w,l) for l in range(1,LV+1)] for w in range(1,W+1)] for d in range(3)]
def costs(hp):
    """칸이 열려 있는 동안 버는 골드(이미 절반만 센 것)를 세 도구에 나눠 단계 값을 정한다."""
    runs=[run(hp,True,sd,trace='all')[1]['G'] for sd in SEEDS]
    def g(n):
        v=[r[n] for r in runs if n in r];return statistics.median(v) if v else None
    Gs=[0.];last=0.
    for n in range(1,1201):
        x=g(n);last=max(last,x) if x is not None else last;Gs.append(last)
    for n in range(1,1201):                      # 끝까지 못 간 구간은 마지막 기울기로 잇는다
        if Gs[n]<=Gs[n-1]:Gs[n]=Gs[n-1]+max(50.,(Gs[n-1]-Gs[max(0,n-40)])/40)
    def nice(v):
        v=max(150.,v);m=10**(len(str(int(v)))-2);return int(round(v/m)*m)
    def table(step,count,share):
        raw=[(Gs[step*(i+1)]-Gs[step*i])*share for i in range(count)]
        sm=[statistics.mean(raw[max(0,i-3):i+4]) for i in range(count)];out=[];top=0
        for v in sm:top=max(top,v);out.append(nice(top))
        return out
    return {'oven':table(12,100,SPLIT[0]),'knife':table(12,100,SPLIT[1]),'pantry':table(60,20,SPLIT[2])},Gs
def factor(hp):
    """기대 플레이어의 성장 배수 f[난이도][단계 0..399] 와 주방 단계(되돌려 줄 때 씀)."""
    runs=[run(hp,True,sd,trace='all')[1] for sd in SEEDS];f=[];kit=[]
    for d in range(3):
        row=[];kr=[]
        for n in range(1,401):
            v=[r[(d,n)][0] for r in runs if (d,n) in r and isinstance(r[(d,n)],tuple)];k=[r[(d,n)][1] for r in runs if (d,n) in r and isinstance(r[(d,n)],tuple)]
            row.append(statistics.median(v) if v else None);kr.append([int(statistics.median(x[i] for x in k)) for i in range(3)] if k else None)
        f.append(row);kit.append(kr)
    flat=[x for row in f for x in row];last=1.
    for i,x in enumerate(flat):                       # 빈 곳은 앞 값, 줄어들지 않게
        last=max(last,x or last);flat[i]=last
    sm=[statistics.mean(flat[max(0,i-12):i+13]) for i in range(len(flat))]
    for i in range(1,len(sm)):sm[i]=max(sm[i],sm[i-1])
    for i in range(30):sm[i]=1+(sm[30]-1)*i/30*(i/30)   # 첫 세 월드는 거의 그대로 (입문 구간)
    return [sm[d*400:(d+1)*400] for d in range(3)],kit
if __name__=='__main__':
    import os;old=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'base_hp_1215a.json')))   # 성장을 넣기 전 곡선(1215a). 여러 번 돌려도 겹쳐 오르지 않게 항상 여기서 시작한다
    base=med(old,False);now=med(old,True)
    print('지금 곡선, 성장 없음  완료일(노말,하드,헬):',base);print('지금 곡선, 성장 있음            :',now)
    hp=old
    for it in range(4):
        c,Gs=costs(hp);COST.update(c)
        f,kit=factor(hp);hp=[[[old[d][w][l]*f[d][w*10+l]**K for l in range(10)] for w in range(40)] for d in range(3)]
    res=med(hp,True);print('새 곡선, 성장 있음  완료일:',res)
    for d in range(3):print(' 난이도',d,'성장 배수(전력) 100단계마다',[round(f[d][n],3) for n in (0,29,99,199,299,399)],'체력 배수',[round(f[d][n]**K,2) for n in (0,29,99,199,299,399)],'주방',[kit[d][n] for n in (99,399)])
    seedk=[[kit[d][n] or [0,0,0] for n in range(49,400,50)] for d in range(3)]
    for d in range(3):
        for i,row in enumerate(seedk[d]):
            if row==[0,0,0] and (i or d):seedk[d][i]=seedk[d][i-1] if i else seedk[d-1][-1]
    json.dump({'base':base,'now':now,'res':res,'f':f,'seedKitchen':seedk,'cost':COST,'rankNeed':RNEED,'mastery':MAST,'gold':[round(Gs[n]) for n in range(0,1201,100)]},open('fit.json','w'));print('주방 단계(50단계마다)',seedk)
    print('화덕 값',COST['oven'][::10],COST['oven'][-1],'합',sum(COST['oven']));print('칼 합',sum(COST['knife']),'바구니',COST['pantry'],'합',sum(COST['pantry']));print('주방 몫 누적 골드(100단계마다)',[round(Gs[n]) for n in range(0,1201,100)])
    if '--write' in sys.argv:
        D['hpMult']=[[[round(v,1 if v>=100 else 3) for v in row] for row in d] for d in hp]
        D['recPower']=[[[round(PREF*v**(1/K)) for v in row] for row in d] for d in hp]
        D['version']='1226h'
        open(P,'w').write(src[:src.index('{')]+json.dumps(D,ensure_ascii=False,separators=(',',':'))+src[src.rindex('}')+1:]);print('썼음',P)
