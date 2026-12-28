#!/usr/bin/env python3
"""T008: real Chromium, isolated B/C policies. Python stdlib + Playwright."""
import argparse, csv, functools, hashlib, http.server, json, pathlib, threading, time
from contextlib import contextmanager

HERE = pathlib.Path(__file__).resolve().parent
PROBE = (HERE / 'probe.js').read_text(encoding='utf-8')

def pct(values, q):
    if not values: return None
    a = sorted(values); return a[int((len(a)-1)*q)]

def integrate(points, horizon):
    area = weighted = wave = empty = 0.0
    for a,b in zip(points,points[1:]):
        dt = max(0, min(horizon,b[0])-max(0,a[0]))
        if a[3]!='wave' or dt<=0: continue
        area += a[1]*dt; weighted += a[2]*dt; wave += dt
        if a[1]==0: empty += dt
    return {'risk':area,'weightedRisk':weighted,'waveSeconds':wave,'emptyRatio':empty/wave if wave else None}

def summarize(raw, horizon=90):
    f=raw['final']; end=min(horizon,f['t']); points=raw['points']; mons=raw['monsters']
    born=[m for m in mons if m['born']<=end]
    killed=[m for m in born if m['dead'] is not None and m['dead']<=end]
    ages=[max(0,m['dead']-m['born']) for m in killed if m['exactBirth'] and m['exactDeath']]
    r2=[m for m in born if m['r']==2]; r2closed=any(x[4] and x[4]>2 and x[0]<=end for x in points)
    r2clear=None
    if r2 and r2closed and all(m['dead'] is not None and m['dead']<=end for m in r2):
        r2clear=max(m['dead'] for m in r2)-min(m['born'] for m in r2)
    acts=[a for a in raw['actions'] if a['t']<=end]; sums=[a for a in acts if a['kind']=='summon' and a['success']]
    defeat=raw.get('outcome') and raw['outcome']['type']=='defeat'
    outcome='defeat' if defeat else ('win' if raw.get('outcome') and raw['outcome']['type']=='win' else 'observed-horizon' if end>=horizon-.05 else 'finished-60-unclassified' if f['state']=='over' and end>=59.9 else 'early-stop-unclassified')
    return {**integrate(points,end),'seconds':end,'outcome':outcome,'defeatObserved':bool(defeat),'first60Observed':end>=59.9,'directActions':sum(a['delta'] for a in sums)+sum(a['kind'] in ('merge','skill') and bool(a['success']) for a in acts),'born':len(born),'killsObserved':len(killed),'censored':len(born)-len(killed),'exactDeathSamples':len(ages),'p10':pct(ages,.1),'p50':pct(ages,.5),'p90':pct(ages,.9),'loopCrossings':sum(m['loop'] is not None and m['loop']<=end for m in born),'warningCrossings':sum(m['warning'] is not None and m['warning']<=end for m in born),'r2ClearSeconds':r2clear,'r2Spawned':len(r2),'r2Remaining':sum(m['dead'] is None or m['dead']>end for m in r2),'summons':sum(a['delta'] for a in sums),'summonAttempts':sum(a['kind']=='summon' for a in acts),'directMerges':sum(a['kind']=='merge' and bool(a['success']) for a in acts),'skillConfirmed':sum(a['kind']=='skill' and bool(a['success']) for a in acts),'skillAttempts':sum(a['kind']=='skill' for a in acts),'autoMergesOnSummon':sum(a['autoMerges'] for a in sums),'netSummonSpend':sum(a['coinsDelta'] for a in sums),'cards':sum(a['kind']=='card' for a in acts),'finalRound':f['r'],'finalWeight':f['weight'],'nativeLeaks':f.get('leaks')}

def pair(b,c):
    horizon=min(b['metrics']['seconds'],c['metrics']['seconds']); x=integrate(b['raw']['points'],horizon); y=integrate(c['raw']['points'],horizon)
    def enemy(row): return [(m['r'],m['k'],m['hp']) for m in row['raw']['monsters'] if m['born']<=horizon]
    def sums(row): return [a for a in row['raw']['actions'] if a['kind']=='summon' and a['success'] and a['t']<=horizon]
    def summons(row): return [[k for _,k in a['changed']] for a in sums(row)]
    return {'seed':b['seed'],'commonSeconds':horizon,'B_risk':x['risk'],'C_risk':y['risk'],'riskReduction':(x['risk']-y['risk'])/x['risk'] if x['risk'] else None,'sameEnemySequence':enemy(b)==enemy(c),'sameSummonChanges':summons(b)==summons(c),'sameInitial':b['initial']==c['initial'],'sameOrLessSpend':sum(a['coinsDelta'] for a in sums(c))<=sum(a['coinsDelta'] for a in sums(b)),'R2FasterSeconds':b['metrics']['r2ClearSeconds']-c['metrics']['r2ClearSeconds'] if b['metrics']['r2ClearSeconds'] is not None and c['metrics']['r2ClearSeconds'] is not None else None}

@contextmanager
def serve(root):
    root=pathlib.Path(root).resolve(); required=['index.html','game.js','pk/index.json']
    for k in required:
        if not (root/k).is_file(): raise RuntimeError('Missing local source: '+k)
    ix=json.loads((root/'pk/index.json').read_text(encoding='utf-8'))
    missing=[f'pk/p{i}.wasm' for i in range(len(ix['sz'])) if not (root/f'pk/p{i}.wasm').is_file()]
    ledger=root/'SOURCE-200.SHA256SUMS'
    if ledger.is_file():
        for line in ledger.read_text(encoding='utf-8').splitlines():
            if not line.strip(): continue
            name=line.split(None,1)[1].removeprefix('./'); target=root/name
            if not target.is_file(): missing.append(name)
    if missing: raise RuntimeError(f'Incomplete www ({len(set(missing))} missing): '+', '.join(sorted(set(missing))[:12])+'; src/live code-only is not a playable root. Use complete private www or published URL.')
    class Handler(http.server.SimpleHTTPRequestHandler):
        def log_message(self,*args): pass
        def end_headers(self): self.send_header('Cache-Control','no-store'); super().end_headers()
    server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(root)))
    worker=threading.Thread(target=server.serve_forever,daemon=True); worker.start()
    try: yield f'http://127.0.0.1:{server.server_port}/index.html'
    finally: server.shutdown();server.server_close();worker.join()

def digest(b): return hashlib.sha256(b).hexdigest()
def frame_game(page, timeout=45):
    until=time.monotonic()+timeout
    while time.monotonic()<until:
        for fr in page.frames:
            try:
                if fr.evaluate("typeof G !== 'undefined' && typeof seedGR==='function' && typeof summon==='function' && typeof M!=='undefined' && typeof state!=='undefined'"): return fr
            except Exception: pass
        page.wait_for_timeout(250)
    raise RuntimeError('Game frame not found; login/pack/boot required. No authentication bypass.')

def visible(frame,selector):
    try: return frame.locator(selector).first.is_visible() and frame.locator(selector).first.is_enabled()
    except Exception: return False

def call(frame,method,*args):
    return frame.evaluate('([name,args])=>window.__core60Measure[name](...args)',[method,list(args)])

def run(browser,url,seed,policy,a):
    context=browser.new_context(viewport={'width':812,'height':375},device_scale_factor=1,has_touch=True,service_workers='block')
    page=context.new_page(); errors=[]; failed=[]; provenance={}
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('requestfailed',lambda req:failed.append({'url':req.url,'error':req.failure}))
    def response(res):
        if res.url.split('?')[0].endswith(('/game.js','/core60.js','/index.html')):
            try: provenance[res.url]={'status':res.status,'sha256':digest(res.body())}
            except Exception: pass
    page.on('response',response)
    try:
        page.goto(url,wait_until='domcontentloaded',timeout=60000); fr=frame_game(page)
        # Wait for a genuine fresh-start control; do not invoke newRun to bypass boot/storage.
        deadline=time.monotonic()+45
        while not any(visible(fr,s) for s in a.start_selector) and time.monotonic()<deadline: page.wait_for_timeout(200)
        if not any(visible(fr,s) for s in a.start_selector): raise RuntimeError('No start control; boot not complete')
        fr.evaluate(PROBE); armed=call(fr,'arm',seed)
        if armed['runs']!=0: raise RuntimeError('Nonfresh profile; refusing test')
        for _ in range(4):
            sel=next((s for s in a.start_selector if visible(fr,s)),None)
            if not sel: break
            fr.locator(sel).first.click(timeout=3000);page.wait_for_timeout(120)
            if call(fr,'snapshot')['state']=='play': break
        init=call(fr,'snapshot'); marker=call(fr,'marker')
        if init['state']!='play' or init['r'] not in (0,1): raise RuntimeError('Normal first game did not start')
        if not a.allow_legacy and init['coins']!=a.expected_coins: raise RuntimeError(f'core60 active evidence missing: initial coins {init["coins"]}, expected {a.expected_coins}; use --expected-coins if tuned')
        if a.active_js and not fr.evaluate(a.active_js): raise RuntimeError('core60 active expression false')
        start=time.monotonic(); next_sum=0.;next_merge=5.;next_skill=20.;card_done=False
        while time.monotonic()-start<a.wall_limit:
            s=call(fr,'snapshot');t=s['t']
            if s['state']!='play' or t>=a.seconds-.001: break
            if not s['paused']:
                if t+1e-6>=next_sum:
                    next_sum=(int(t/a.every)+1)*a.every
                    before=s
                    if visible(fr,a.summon_selector): fr.locator(a.summon_selector).first.click(timeout=1000)
                    elif a.api_summon: fr.evaluate('summon()')
                    else: raise RuntimeError('Summon control unavailable (use --api-summon only if intentional)')
                    s=call(fr,'recordSummon',before)
                if policy=='C' and t>=next_merge:
                    next_merge=t+a.every;call(fr,'merge')
                if policy=='C' and t>=next_skill:
                    next_skill=t+1
                    before=call(fr,'snapshot')
                    if a.skill_cd_js: before['cd']=fr.evaluate(a.skill_cd_js)
                    ready=fr.evaluate(a.skill_ready_js) if a.skill_ready_js else (before['enemyCount']>0 and (before['cd'] is None or before['cd']<=.15))
                    if ready and visible(fr,a.skill_selector):
                        fr.locator(a.skill_selector).first.click(timeout=1000);page.wait_for_timeout(180)
                        after=call(fr,'snapshot')
                        if a.skill_cd_js: after['cd']=fr.evaluate(a.skill_cd_js)
                        call(fr,'recordSkill',before,after)
            if a.card_selector and not card_done and 40<=t<50 and visible(fr,a.card_selector):
                fr.locator(a.card_selector).first.click(timeout=1000);card_done=True;call(fr,'recordCard',a.card_selector)
            page.wait_for_timeout(100)
        raw=call(fr,'finish');raw['wallSeconds']=time.monotonic()-start
        raw['skillSelector']=a.skill_selector
        metrics=summarize(raw,a.seconds)
        return {'seed':seed,'policy':policy,'initial':{'coins':init['coins'],'cells':init['cells'],'rng':init['rng'],'owned':armed['owned']},'marker':marker,'frameUrl':fr.url,'provenance':provenance,'metrics':metrics,'first60':summarize(raw,60),'raw':raw,'pageErrors':errors,'requestFailures':failed}
    except Exception as e:
        return {'seed':seed,'policy':policy,'error':str(e),'pageErrors':errors,'requestFailures':failed,'provenance':provenance}
    finally: context.close()

def report(rows,out):
    good=[x for x in rows if 'metrics' in x];pairs=[]
    for seed in sorted({x['seed'] for x in good}):
        b=next((x for x in good if x['seed']==seed and x['policy']=='B'),None);c=next((x for x in good if x['seed']==seed and x['policy']=='C'),None)
        if b and c:pairs.append(pair(b,c))
    out.mkdir(parents=True,exist_ok=False)
    (out/'results.json').write_text(json.dumps({'rows':rows,'pairs':pairs},ensure_ascii=False,indent=2),encoding='utf-8')
    keys=['seed','policy','seconds','outcome','first60Observed','defeatObserved','summons','directActions','directMerges','skillConfirmed','risk','weightedRisk','loopCrossings','nativeLeaks','r2ClearSeconds','p50','emptyRatio','censored','finalWeight']
    with (out/'results.csv').open('w',encoding='utf-8-sig',newline='') as f:
        writer=csv.DictWriter(f,fieldnames=keys,extrasaction='ignore');writer.writeheader()
        for row in good: writer.writerow({**row,**row['metrics']})
    def fmt(x):return '—' if x is None else f'{x:.2f}' if isinstance(x,float) else str(x)
    lines=['# CORE60 B/C 90초 비교 (실제 관측시간 표기)','| '+' | '.join(keys)+' |','| '+' | '.join(['---']*len(keys))+' |']
    for row in good: lines.append('| '+' | '.join(fmt(({**row,**row['metrics']}).get(k)) for k in keys)+' |')
    lines+=['','공통 관측 구간 B/C 비교:','| seed | seconds | B risk | C risk | reduction | R2 faster(s) | same enemy | same summon | same initial | same/lower spend |','|---|---|---|---|---|---|---|---|---|---|']
    for p in pairs:lines.append('| '+' | '.join(fmt(p[k]) for k in ['seed','commonSeconds','B_risk','C_risk','riskReduction','R2FasterSeconds','sameEnemySequence','sameSummonChanges','sameInitial','sameOrLessSpend'])+' |')
    lines+=['','주의: 60초 정상 체험 종료를 90초 생존으로 간주하지 않음. loopCrossings는 실제 패배가 아닌 p>=PL 고유 몬스터의 경로 한바퀴 관측. R2 해소는 R2 생성 코호트가 모두 관측 처치되고 다음 라운드 진입으로 생성 종료가 확인된 경우만. 동일 seed는 같은 난수 소비 보장 아님. 수동 기술 확인은 지정 쿨다운 초기화 관측이며 피해 귀속은 미확정. 별도 기력 기술은 성공에 합산하지 않음.']
    for x in rows:
        if 'error' in x:lines.append(f"- ERROR {x['seed']} {x['policy']}: {x['error']}")
        elif x['pageErrors']:lines.append(f"- PAGEERROR {x['seed']} {x['policy']}: {x['pageErrors'][:3]}")
    (out/'summary.md').write_text('\n'.join(lines)+'\n',encoding='utf-8');print('\n'.join(lines))
    return good,pairs

def main():
    p=argparse.ArgumentParser(description=__doc__);g=p.add_mutually_exclusive_group(required=True);g.add_argument('--root');g.add_argument('--url');p.add_argument('--out',required=True);p.add_argument('--seeds',default='941,2173,3881');p.add_argument('--seconds',type=float,default=90);p.add_argument('--wall-limit',type=float,default=125);p.add_argument('--every',type=float,default=2.5);p.add_argument('--start-selector',action='append',default=[]);p.add_argument('--summon-selector',default='#nyac_summon');p.add_argument('--skill-selector',default='#nyac_skill');p.add_argument('--skill-ready-js');p.add_argument('--skill-cd-js');p.add_argument('--card-selector');p.add_argument('--active-js');p.add_argument('--expected-coins',type=int,default=48);p.add_argument('--allow-legacy',action='store_true');p.add_argument('--api-summon',action='store_true');p.add_argument('--headed',action='store_true');p.add_argument('--executable');a=p.parse_args()
    if not a.start_selector:a.start_selector=['#fw_go','#h_go','#s1']
    if a.seconds<=0 or a.every<=0 or a.wall_limit<=0: p.error('positive durations required')
    seeds=[int(x) for x in a.seeds.split(',')];assert len(seeds)==len(set(seeds)) and len(seeds)>0
    out=pathlib.Path(a.out);assert not out.exists(),'fresh output folder required'
    from playwright.sync_api import sync_playwright
    @contextmanager
    def url_context():
        if a.root:
            with serve(a.root) as u:yield u
        else:
            if not a.url.startswith(('https://','http://')):raise ValueError('HTTP(S) URL only')
            yield a.url
    with url_context() as url,sync_playwright() as pw:
        browser=pw.chromium.launch(headless=not a.headed,**({'executable_path':a.executable} if a.executable else {}))
        rows=[]
        try:
            for seed in seeds:
                for policy in ['B','C']:
                    print(f'RUN {seed} {policy}',flush=True);rows.append(run(browser,url,seed,policy,a))
        finally:browser.close()
    good,pairs=report(rows,out)
    return 2 if len(good)!=len(rows) or any(x['pageErrors'] for x in good) else 0

if __name__=='__main__':raise SystemExit(main())
