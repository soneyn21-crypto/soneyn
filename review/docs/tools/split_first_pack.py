#!/usr/bin/env python3
"""게시자 후처리: 검증된 www(총괄 해시 일치본)를 새 폴더로 복사한 뒤
첫 화면용 선행 팩(pk/pN.wasm)을 추가하고 로더를 '선행 팩 먼저, 나머지는 뒤에서'로 바꾼다.
기존 팩 파일은 바이트 그대로 둔다. 입력 폴더는 건드리지 않는다.
사용: split_first_pack.py <www> <out> <corekeys.json> [corekeys2.json ...]
      split_first_pack.py --patch-r1 <이미 분할된 폴더> <out>   (index.html에 복구 R1만 적용, 나머지 바이트 동일)
복구 R1(2026-12-09): 뒤 팩 실패가 다음 팩을 굶기지 않음·유한 재시도·실패 목록/다시 받기 안내,
대기 중인 그림의 최신 요청 키 보존·중복 등록 제거, 미도착 CSS url() 요청 보류."""
import sys,os,json,shutil,hashlib
PATCH_ONLY=sys.argv[1]=='--patch-r1'
if PATCH_ONLY: del sys.argv[1]
src,out=sys.argv[1],sys.argv[2]
def split(src,out):
    global s
    assert not os.path.exists(out) and os.path.isdir(src)
    ix=json.load(open(os.path.join(src,'pk','index.json')))
    assert 'c' not in ix,'already split'
    keys=set()
    for f in sys.argv[3:]: keys|=set(json.load(open(f)))
    keys={k for k in keys if k in ix['f']}
    keys|={k for k,v in ix['f'].items() if ix['sz'][v[0]]<2<<20}   # 작은 팩(메뉴 그림)은 통째로 선행
    shutil.copytree(src,out)
    packs=[open(os.path.join(src,'pk',f'p{i}.wasm'),'rb').read() for i in range(ix['n'])]
    for i,b in enumerate(packs): assert len(b)==ix['sz'][i],i
    def leb(n):
        o=bytearray()
        while True:
            b=n&127;n>>=7
            if n:o.append(b|128)
            else:o.append(b);return bytes(o)
    body=bytearray();cf={}
    for k in sorted(keys):
        p,off,ln,mime=ix['f'][k];d=packs[p][ix['hd'][p]+off:ix['hd'][p]+off+ln];assert len(d)==ln
        cf[k]=[len(body),ln,mime];body+=d
    nm=b'pk';sec=leb(len(nm))+nm+bytes(body);w=b'\0asm\1\0\0\0'+b'\0'+leb(len(sec))+sec
    n=ix['n'];open(os.path.join(out,'pk',f'p{n}.wasm'),'wb').write(w)
    ix2=dict(ix);ix2['n']=n+1;ix2['hd']=ix['hd']+[len(w)-len(body)];ix2['sz']=ix['sz']+[len(w)];ix2['c']={'p':n,'f':cf}
    json.dump(ix2,open(os.path.join(out,'pk','index.json'),'w'),separators=(',',':'))
    # ---- loader
    p=os.path.join(out,'index.html');s=open(p,encoding='utf-8').read()
    def rep(a,b):
        global s
        assert s.count(a)==1,a[:70];s=s.replace(a,b)
    rep("function norm(u){if(typeof u!=='string')return null;var b=location.href.replace(/[^/]*([?#].*)?$/,'');if(u.indexOf(b)===0)u=u.slice(b.length);u=u.replace(/^\\.\\//,'').split(/[?#]/)[0];return PK[u]?u:null}\nfunction map(u){var k=norm(u);return k?PK[k]:u}",
        "var KN={},WAIT=[],BLANK='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';\nfunction key(u){if(typeof u!=='string')return null;var b=location.href.replace(/[^/]*([?#].*)?$/,'');if(u.indexOf(b)===0)u=u.slice(b.length);u=u.replace(/^\\.\\//,'').split(/[?#]/)[0];return KN[u]?u:null}\nfunction norm(u){var k=key(u);return k&&PK[k]?k:null}\nfunction map(u){var k=key(u);return k&&PK[k]?PK[k]:u}\nfunction pend(el,v){var k=key(v);if(k&&!PK[k]){el.__pkw=k;WAIT.push(el);return true}el.__pkw=null;return false}")
    rep("set:function(v){d.set.call(this,map(v))}","set:function(v){if(pend(this,v))return;d.set.call(this,map(v))}")
    rep("if(n==='src'&&(this.tagName==='IMG'||this.tagName==='AUDIO'))v=map(v);return sa.call(this,n,v)","if(n==='src'&&(this.tagName==='IMG'||this.tagName==='AUDIO')){if(pend(this,v))return;v=map(v)}return sa.call(this,n,v)")
    rep("function fix(el){if(el.tagName==='IMG'){var s=el.getAttribute('src');var m=map(s);if(m!==s)sa.call(el,'src',m)}","function fix(el){if(el.tagName==='IMG'){var s=el.getAttribute('src');if(s&&s!==BLANK&&pend(el,s)){sa.call(el,'src',BLANK)}else{var m=map(s);if(m!==s)sa.call(el,'src',m)}}")
    rep("window.__pkApply=function(){var A=window.AOVR=window.AOVR||{};Object.keys(A).forEach(function(k){var t=norm(A[k]);if(t)A[k]=PK[t]});Object.keys(PK).forEach(function(k){if(!A[k])A[k]=PK[k]})};",
        "window.__pkApply=function(){var A=window.AOVR=window.AOVR||{};Object.keys(A).forEach(function(k){var t=key(A[k]);if(t)A[k]=PK[t]||t});Object.keys(KN).forEach(function(k){if(!A[k]||A[k]===k)A[k]=PK[k]||k})};\nfunction sweep(){try{var w=WAIT;WAIT=[];w.forEach(function(el){var k=el.__pkw;if(!k)return;if(PK[k]){el.__pkw=null;el.src=k}else WAIT.push(el)});document.querySelectorAll('img,[style*=\"url(\"]').forEach(fix);document.querySelectorAll('style').forEach(function(st){var t=st.textContent;if(t.indexOf('url(')<0)return;var n=t.replace(/url\\((['\"]?)([^'\")]+)\\1\\)/g,function(a,q,u){var m=map(u);return m===u?a:'url('+q+m+q+')'});if(n!==t)st.textContent=n});window.__pkApply()}catch(e){console.error(e)}}")
    a=s.index("fetch('pk/index.json').then(function(r){return r.json()}).then(function(ix){");b=s.index("\nif(document.body)start();")
    new=r"""fetch('pk/index.json').then(function(r){if(!r.ok)throw new Error('index '+r.status);return r.json()}).then(function(ix){
Object.keys(ix.f).forEach(function(k){KN[k]=1});
function get(i,onp,tr){return fetch('pk/p'+i+'.wasm').then(function(r){if(!r.ok)throw new Error('pack '+i+' '+r.status);var rd=r.body&&r.body.getReader();if(!rd)return r.arrayBuffer();var ch=[],g=0;return(function pump(){return rd.read().then(function(o){if(o.done)return new Blob(ch).arrayBuffer();ch.push(o.value);g+=o.value.length;if(onp)onp(g);return pump()})})()}).then(function(a){if(a.byteLength!==ix.sz[i])throw new Error('pack '+i+' size '+a.byteLength+'/'+ix.sz[i]);return a}).catch(function(e){if((tr||0)<2)return new Promise(function(res){setTimeout(res,1500*((tr||0)+1))}).then(function(){return get(i,onp,(tr||0)+1)});throw e})}
function put(buf,hd,tab,pick){Object.keys(tab).forEach(function(k){var e=tab[k];if(PK[k]||(pick&&!pick(e)))return;var o=pick?e[1]:e[0],l=pick?e[2]:e[1],m=pick?e[3]:e[2];PK[k]=URL.createObjectURL(new Blob([buf.slice(hd+o,hd+o+l)],{type:m}))})}
function go(){prog(1);['lp','lb'].forEach(function(k){var e=document.getElementById(k);if(e)e.id=k+'_pk'});msg(window.__PK_MEMSTORE?'곧 시작해요 · 이 브라우저는 저장이 막혀 있어 기록이 남지 않아요':'곧 시작해요');setTimeout(function(){if(document.getElementById('load')&&!ERR.length)msg('거의 다 됐어요 · 처음 한 번만 조금 걸려요')},12000);setTimeout(function(){if(document.getElementById('load')&&!ERR.length)shErr('시작이 늦어지고 있어요 · 새로고침해 주세요')},45000);run(0)}
var rest=[];for(var i=0;i<ix.sz.length;i++)if(!ix.c||i!==ix.c.p)rest.push(i);
function bg(j){if(j>=rest.length){window.__pkDone=1;return}var i=rest[j];get(i).then(function(a){put(a,ix.hd[i],ix.f,function(e){return e[0]===i});sweep();bg(j+1)}).catch(function(e){console.error(e);setTimeout(function(){bg(j)},8000)})}
if(ix.c){var cp=ix.c.p;return get(cp,function(g){prog(g/ix.sz[cp])}).then(function(a){put(a,ix.hd[cp],ix.c.f);go();setTimeout(function(){bg(0)},1200)})}
var tot=ix.sz.reduce(function(a,b){return a+b},0),got=[];return Promise.all(rest.map(function(i){return get(i,function(g){got[i]=g;prog(got.reduce(function(a,b){return a+(b||0)},0)/tot)}).then(function(a){put(a,ix.hd[i],ix.f,function(e){return e[0]===i})})})).then(function(){window.__pkDone=1;go()})
}).catch(function(e){msg('그림을 못 받았어요 · 새로고침해 주세요');console.error(e)})}"""
    s=s[:a]+new+s[b:]
    open(p,'w',encoding='utf-8').write(s)
    return {'core_files':len(cf),'core_bytes':len(w),'total_bytes':sum(ix['sz']),'core_pack':h(os.path.join(out,'pk',f'p{n}.wasm'))}
h=lambda f:hashlib.sha256(open(f,'rb').read()).hexdigest()

# ---- 복구 R1: 분할 로더(위 split 출력)의 정확한 앵커만 교체한다.
RX_JS="/url\\((['\"]?)([^'\")]+)\\1\\)/g"
R1=[
 # 대기 등록: 같은 요소는 한 번만 WAIT에 넣고, 최신 요청 키만 __pkw에 둔다.
 ("function pend(el,v){var k=key(v);if(k&&!PK[k]){el.__pkw=k;WAIT.push(el);return true}el.__pkw=null;return false}",
  "function pend(el,v){var k=key(v);if(k&&!PK[k]){el.__pkw=k;if(!el.__pkq){el.__pkq=1;WAIT.push(el)}return true}el.__pkw=null;return false}\n"
  "function cssHold(t,keep){var hold=0,n=t.replace("+RX_JS+",function(a,q,u){var k=key(u);if(k&&!PK[k]){hold=1;return 'url('+q+BLANK+q+')'}var m=map(u);return m===u?a:'url('+q+m+q+')'});keep(hold?t:null);return n}\n"
  "function fixSt(st){var t=st.textContent;if(t.indexOf('url(')<0)return;var src=(st.__pkst&&t.indexOf(BLANK)>=0)?st.__pkst:t;var n=cssHold(src,function(o){st.__pkst=o});if(n!==t)st.textContent=n}\n"
  "window.__pkWaitCount=function(){return WAIT.length};"),
 # fix: 이미 대기 중인 IMG(__pkw)는 현재 src(옛 blob 등)로 대기 키를 덮지 않는다. style url()은 미도착이면 빈 그림으로 보류, 원문은 __pkst에 보관.
 ("function fix(el){if(el.tagName==='IMG'){var s=el.getAttribute('src');",
  "function fix(el){if(el.tagName==='STYLE'){fixSt(el);return}if(el.tagName==='IMG'&&!el.__pkw){var s=el.getAttribute('src');"),
 ("var st=el.getAttribute&&el.getAttribute('style');if(st&&/url\\(/.test(st)){var n=st.replace("+RX_JS+",function(a,q,u){var m=map(u);return m===u?a:'url('+q+m+q+')'});if(n!==st)sa.call(el,'style',n)}}",
  "var st=el.getAttribute&&el.getAttribute('style');if(st&&/url\\(/.test(st)){var src=(el.__pkst&&st.indexOf(BLANK)>=0)?el.__pkst:st;var n=cssHold(src,function(o){el.__pkst=o});if(n!==st)sa.call(el,'style',n)}}"),
 # 관찰자: <style> 내용 교체도 처리
 ("new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='attributes')fix(m.target);else m.addedNodes.forEach(",
  "new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='attributes')fix(m.target);else if(m.target&&m.target.tagName==='STYLE')fixSt(m.target);else m.addedNodes.forEach("),
 # sweep: 대기 해제 시 표시 제거, style 요소는 fixSt로
 ("w.forEach(function(el){var k=el.__pkw;if(!k)return;if(PK[k]){el.__pkw=null;el.src=k}else WAIT.push(el)});document.querySelectorAll('img,[style*=\"url(\"]').forEach(fix);document.querySelectorAll('style').forEach(function(st){var t=st.textContent;if(t.indexOf('url(')<0)return;var n=t.replace("+RX_JS+",function(a,q,u){var m=map(u);return m===u?a:'url('+q+m+q+')'});if(n!==t)st.textContent=n});",
  "w.forEach(function(el){var k=el.__pkw;if(!k){el.__pkq=0;return}if(PK[k]){el.__pkw=null;el.__pkq=0;el.src=k}else WAIT.push(el)});document.querySelectorAll('img,[style*=\"url(\"]').forEach(fix);document.querySelectorAll('style').forEach(fixSt);"),
 # 뒤 팩: 실패해도 다음 팩으로 진행, 실패분은 10초·30초 뒤 두 번 더(각 get 안에서 최대 3회), 그 뒤 실패 목록과 다시 받기 안내
 ("function bg(j){if(j>=rest.length){window.__pkDone=1;return}var i=rest[j];get(i).then(function(a){put(a,ix.hd[i],ix.f,function(e){return e[0]===i});sweep();bg(j+1)}).catch(function(e){console.error(e);setTimeout(function(){bg(j)},8000)})}",
  "var FAILED=window.__pkFailed=[],HADF=0;window.__pkState='loading';\n"
  "function note(){try{var n=document.getElementById('pknote'),st=window.__pkState;if(!HADF){if(n)n.remove();return}if(!n){n=document.createElement('div');n.id='pknote';n.setAttribute('role','status');n.style.cssText='position:fixed;left:calc(8px + env(safe-area-inset-left,0px));bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:2147483000;max-width:calc(100% - 16px);box-sizing:border-box;padding:4px 4px 4px 12px;border-radius:999px;background:#fff7e8;border:2px solid #e3b878;color:#7a4a1e;font:600 12px/1.3 sans-serif;white-space:nowrap;box-shadow:0 2px 8px rgba(80,40,0,.18);display:flex;gap:8px;align-items:center';(document.body||document.documentElement).appendChild(n)}n.textContent='';var t=document.createElement('span');n.appendChild(t);"
  "if(st==='failed'){t.textContent='그림 일부를 못 받았어요 · 게임은 계속돼요';var b=document.createElement('button');b.type='button';b.id='pkretry';b.textContent='다시 받기';b.style.cssText='border:0;border-radius:999px;padding:6px 12px;min-height:32px;white-space:nowrap;background:#f08a3c;color:#fff;font:700 13px sans-serif';b.onclick=function(e){e.stopPropagation();window.__pkRetry()};n.appendChild(b)}"
  "else if(st==='loading'){t.style.padding='6px 8px 6px 0';t.textContent='그림 다시 받는 중…'}else{t.style.padding='6px 8px 6px 0';t.textContent='그림을 모두 받았어요';setTimeout(function(){var m=document.getElementById('pknote');if(m&&window.__pkState==='done')m.remove()},2500)}}catch(e){console.error(e)}}\n"
  "function bgEnd(){if(FAILED.length){window.__pkDone=0;window.__pkState='failed';HADF=1}else{window.__pkDone=1;window.__pkState='done'}note()}\n"
  "function bg(j,list,round){list=list||rest;round=round||0;if(j>=list.length){if(FAILED.length&&round<2){var again=FAILED.splice(0);setTimeout(function(){bg(0,again,round+1)},round?30000:10000);return}bgEnd();return}var i=list[j];get(i).then(function(a){put(a,ix.hd[i],ix.f,function(e){return e[0]===i});sweep();bg(j+1,list,round)}).catch(function(e){console.error(e);if(FAILED.indexOf(i)<0)FAILED.push(i);bg(j+1,list,round)})}\n"
  "window.__pkRetry=function(){if(window.__pkState!=='failed')return false;var again=FAILED.splice(0);window.__pkState='loading';note();bg(0,again,2);return true};"),
]
def r1(s):
    for a,b in R1:
        assert s.count(a)==1,('R1 anchor',a[:80])
        s=s.replace(a,b)
    return s

if __name__=='__main__':
    if PATCH_ONLY:
        assert not os.path.exists(out) and os.path.isdir(src)
        ix=json.load(open(os.path.join(src,'pk','index.json')));assert 'c' in ix,'not split'
        shutil.copytree(src,out);info={}
    else:
        info=split(src,out)
    p=os.path.join(out,'index.html');t=open(p,encoding='utf-8').read();open(p,'w',encoding='utf-8').write(r1(t))
    info.update({'index_html':h(p),'index_json':h(os.path.join(out,'pk','index.json'))})
    print(json.dumps(info))
