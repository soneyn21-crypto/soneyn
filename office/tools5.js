/* 뚝딱 오피스 — 다듬기(UI 검수 반영) · 설정·백업 · 엑셀 뷰어 · 계산기 · 붙여넣기/드롭 라우팅 */
{
const T=window.TT;if(!T)throw new Error('core missing');
const {$,$$,esc,ymd,today,won,safeName,baseName,toast,save,HANDLERS,readWB,toXlsx,kind,bindDrop,TOOLS,loadScript}=T;
const main=document.querySelector('main');
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function sec(id,title,lead,html){const s=document.createElement('section');s.className='tool';s.id='t-'+id;s.hidden=true;s.innerHTML=`<h2>${title}</h2><p class="lead">${lead}</p>${html}`;main.appendChild(s);s.querySelectorAll('.drop').forEach(bindDrop);return s}

/* ---------- 1) 공통 다듬기 CSS ---------- */
const st=document.createElement('style');st.textContent=`
select:empty,select.ph{min-width:150px;color:var(--mute)}
.opts select,.opts input:not([type=checkbox]):not([type=range]){max-width:100%}
.lead{font-size:15.5px}
.drop{min-height:96px;display:grid;place-content:center;gap:2px}
.drop b{font-size:16.5px}
.btn{white-space:nowrap}
.it .nm{font-size:15px}
table input{font-size:15px}
.big div{line-height:1.35}
.empty-hint{color:var(--mute);font-size:14px;padding:10px 0}
@media(max-width:600px){
 .opts{gap:10px 12px}
 .opts>label.f{flex:1 1 calc(50% - 12px)}
 .opts>label.f input:not([type=range]),.opts>label.f select{width:100%!important}
 .opts>label.f[style*="flex"]{flex-basis:100%!important}
 .opts>.btn,.row>.btn{flex:1 1 auto}
 h2{font-size:25px}
 .lead{font-size:15px;margin:6px 0 16px}
 .calcs{grid-template-columns:1fr}
 .card{padding:16px}
 .big{grid-template-columns:repeat(2,minmax(0,1fr))}
 .big b{font-size:24px}
 .star{min-width:40px;min-height:40px;font-size:18px}
 .it input{width:100%;flex:1 1 100%}
}
.calcpad{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:420px}
.calcpad button{min-height:62px;border-radius:14px;border:1.5px solid var(--line);background:var(--panel);font:700 22px Manrope,"Noto Sans KR";cursor:pointer}
.calcpad button.op{background:var(--bg);border-color:var(--ink)}.calcpad button.eq{background:var(--yel);color:var(--yink);border-color:var(--yel)}
.calcpad button:active{transform:scale(.97)}
.calcdisp{max-width:420px;padding:18px;border-radius:16px;background:var(--panel);text-align:right;margin-bottom:10px}
.calcdisp .ex{color:var(--mute);min-height:22px;font-size:16px;overflow-wrap:anywhere}.calcdisp .rs{font:800 clamp(30px,8vw,44px)/1.15 Manrope;overflow-wrap:anywhere}
.vtabs{display:flex;gap:6px;overflow-x:auto;margin:10px 0}.vtabs button{flex:none;min-height:40px;padding:0 14px;border-radius:99px;border:1.5px solid var(--line);background:var(--bg);cursor:pointer}.vtabs button.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
th.sort{cursor:pointer;user-select:none}th.sort:hover{text-decoration:underline}
mark{background:var(--yel);color:var(--yink);border-radius:2px}
`;document.head.appendChild(st);

/* ---------- 2) 빈 선택칸 안내 · 빈 미리보기 숨기기 ---------- */
const PH='파일을 먼저 넣어 주세요';
function fillEmpty(){$$('main select').forEach(s=>{if(!s.options.length){s.innerHTML=`<option value="">${PH}</option>`;s.classList.add('ph')}else if(s.options.length>1||s.options[0].text!==PH)s.classList.remove('ph')})}
fillEmpty();new MutationObserver(m=>{if(m.some(x=>x.target.tagName==='SELECT'))fillEmpty()}).observe(main,{childList:true,subtree:true});
// 급여명세서 빈 제목들
['#slPay','#slDed','#slInfo'].forEach(s=>{const el=$(s);if(el&&!el.innerHTML.trim())el.innerHTML='<div class="empty-hint">파일을 넣으면 나타나요</div>'});
// 직인 미리보기, 사진 가리기 캔버스: 파일 전엔 숨김
const psView=$('#psView');if(psView){const wrap=psView.parentElement;const hint=document.createElement('div');hint.className='empty-hint';hint.textContent='PDF를 넣으면 여기에 미리보기가 나타나요.';wrap.prepend(hint);const show=()=>{const has=$('#psCv').width>0&&$('#psPg').textContent.includes('/');psView.style.display=has?'':'none';hint.style.display=has?'none':'';wrap.querySelectorAll('.row,p').forEach(x=>x.style.display=has?'':'none')};show();new MutationObserver(show).observe($('#psPg'),{childList:true,characterData:true,subtree:true})}
const ieCv=$('#ieCv');if(ieCv){const w=ieCv.parentElement;const sh=()=>{w.style.display=ieCv.width>0&&ieCv.height>0&&ieCv.dataset.ld?'inline-block':'none'};const o=HANDLERS.imgedit;HANDLERS.imgedit=async fs=>{ieCv.dataset.ld=1;await o(fs);sh()};sh()}

/* ---------- 3) 도구 화면에서 아무 데나 놓아도 그 도구로 · Ctrl+V 붙여넣기 ---------- */
const curSec=()=>[...document.querySelectorAll('section.tool')].find(s=>!s.hidden);
function routeTo(sec,fs){const drops=[...sec.querySelectorAll('.drop')].filter(d=>d.offsetParent);if(!drops.length)return false;
 // 받아줄 드롭존 고르기: 파일 종류에 맞는 accept 우선
 const k0=kind(fs[0]);const pick=drops.find(d=>{const a=(d.dataset.accept||'').toLowerCase();return !a||(k0==='img'&&a.includes('image'))||(k0==='pdf'&&a.includes('pdf'))||(k0==='excel'&&/xls|csv/.test(a))||(k0==='docx'&&a.includes('docx'))})||drops[0];
 const h=HANDLERS[pick.dataset.for];if(!h)return false;h(fs);toast('파일을 넣었어요');return true}
addEventListener('drop',e=>{const s=curSec();if(!s||s.id==='t-home')return;const fs=[...(e.dataTransfer?.files||[])];if(!fs.length)return;if(e.target.closest&&e.target.closest('.drop'))return;e.preventDefault();if(routeTo(s,fs))e.stopImmediatePropagation()},true);
addEventListener('paste',e=>{const t=e.target;if(t&&(t.tagName==='TEXTAREA'||(t.tagName==='INPUT'&&t.type!=='file')))return;const fs=[...(e.clipboardData?.files||[])];if(!fs.length)return;const s=curSec();e.preventDefault();const named=fs.map((f,i)=>f.name&&f.name!=='image.png'?f:new File([f],`캡처_${ymd(today,'')}_${i+1}.png`,{type:f.type}));if(s&&s.id!=='t-home'&&routeTo(s,named))return;T.setHomeFiles(named);T.go('home')});

/* ---------- 4) 설정·백업 ---------- */
const ZOOM=[['보통',1],['크게',1.12],['아주 크게',1.25]];
const applyZoom=z=>{document.documentElement.style.zoom=z;document.documentElement.style.setProperty('--zoom',z)};applyZoom(LS.get('tt_zoom',1));
sec('settings','설정 · 백업','글자 크기, 데이터 백업을 관리합니다. 이 앱의 기록(기한 관리판·메모·서식 입력값·회사 정보 등)은 지금 쓰는 기기에만 저장돼요. 폰을 바꾸거나 PC에서도 쓰려면 백업 파일을 옮겨 불러오세요.',
`<div class="calcs">
<div class="card"><h3>글자 크기</h3><div class="row" style="margin-top:10px" id="zBtns">${ZOOM.map(([n,z])=>`<button class="btn" type="button" data-z="${z}" style="font-size:${15*z}px">${n}</button>`).join('')}</div><p class="mute small">눈이 편한 크기로 고르세요. 모든 화면에 적용돼요.</p></div>
<div class="card"><h3>데이터 백업·복원</h3><div class="row" style="margin-top:10px"><button class="btn pri" id="bkAll" type="button">전체 백업 파일 저장</button><button class="btn" id="rsAll" type="button">백업 불러오기</button></div><p class="mute small" id="bkInfo"></p><div class="row" style="margin-top:14px"><button class="btn" id="wipe" type="button" style="border-color:var(--red);color:var(--red)">모든 기록 지우기</button></div></div>
<div class="card"><h3>앱으로 설치</h3><p>폰 홈 화면이나 PC 바탕화면에 아이콘으로 두고 앱처럼 쓸 수 있어요.</p><p class="small"><b>안드로이드·PC 크롬</b>: 오른쪽 위 메뉴 → "앱 설치" 또는 "홈 화면에 추가"<br><b>아이폰</b>: Safari 아래 공유 버튼 → "홈 화면에 추가"</p><p class="small mute">앱 주소: <span style="user-select:all">https://soneyn21-crypto.github.io/soneyn/office/</span></p><button class="btn" id="cpUrl" type="button">주소 복사</button></div>
<div class="card"><h3>개인정보·보안</h3><p class="small">엑셀·PDF·사진은 모두 이 기기 안에서만 처리되고 어디에도 올라가지 않아요. 인터넷이 끊겨도 한 번 열어 둔 도구는 대부분 그대로 작동합니다.</p><p class="small mute">AI 비서(영수증·문장 정리)는 Claude에서 열었을 때만 작동하며, 그때는 내용이 Claude로 전달돼요.</p></div>
</div>`);
const zMark=()=>{const z=LS.get('tt_zoom',1);$$('#zBtns [data-z]').forEach(b=>b.classList.toggle('pri',+b.dataset.z===z))};zMark();
$('#zBtns').onclick=e=>{const b=e.target.closest('[data-z]');if(!b)return;const z=+b.dataset.z;LS.set('tt_zoom',z);applyZoom(z);zMark()};
const ttKeys=()=>{const o={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('tt_'))o[k]=localStorage.getItem(k)}}catch(e){}return o};
const bkInfo=()=>{const o=ttKeys();const n=Object.keys(o).length;const kb=Math.round(Object.values(o).join('').length/1024);$('#bkInfo').textContent=n?`저장된 기록 ${n}종 · 약 ${kb}KB`:'아직 저장된 기록이 없어요'};bkInfo();
$('#bkAll').onclick=()=>save(`뚝딱오피스_백업_${ymd(today,'')}.json`,JSON.stringify({app:'ttukttak-office',v:1,at:new Date().toISOString(),data:ttKeys()}));
$('#rsAll').onclick=()=>T.pickFiles(false,'.json',async fs=>{try{const j=JSON.parse(await fs[0].text());const d=j.data||j;let n=0;Object.entries(d).forEach(([k,v])=>{if(k.startsWith('tt_')&&typeof v==='string'){localStorage.setItem(k,v);n++}});toast(`${n}종을 불러왔어요. 새로고침하면 반영돼요.`);bkInfo();setTimeout(()=>location.reload(),1200)}catch(e){toast('백업 파일이 아니에요')}});
$('#wipe').onclick=()=>{const b=$('#wipe');if(!b.dataset.s){b.dataset.s=1;b.textContent='정말 지울까요? 한 번 더 누르세요';setTimeout(()=>{delete b.dataset.s;b.textContent='모든 기록 지우기'},4000);return}Object.keys(ttKeys()).forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});toast('모두 지웠어요');setTimeout(()=>location.reload(),800)};
$('#cpUrl').onclick=async()=>{try{await navigator.clipboard.writeText('https://soneyn21-crypto.github.io/soneyn/office/');toast('주소를 복사했어요')}catch(e){toast('복사하지 못했어요')}};
// 헤더에 설정 바로가기 (톱니)
const topBar=$('.top');const gear=document.createElement('a');gear.href='#settings';gear.className='kbd';gear.style.cssText='margin-left:8px;padding:0 12px;text-decoration:none';gear.setAttribute('aria-label','설정');gear.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>';topBar.appendChild(gear);

/* ---------- 5) 엑셀 뷰어·검색 ---------- */
const vw={wb:null,f:null,sheet:'',rows:[],h:[],sort:null,q:''};
sec('viewer','엑셀 뷰어 · 검색','엑셀 앱 없이 폰에서도 엑셀·CSV를 열어 보고, 검색하고, 제목을 눌러 정렬합니다. 찾은 행만 따로 저장할 수도 있어요.',
`<div class="drop" data-for="viewer" data-accept=".xlsx,.xls,.csv"><b>엑셀·CSV 끌어다 놓기</b><span class="mute small" id="viewerNm">아직 없음</span></div>
<div class="vtabs" id="vTabs"></div>
<div class="opts"><label class="f" style="flex:1 1 260px">검색 (여러 단어는 띄어 쓰기)<input id="vQ" placeholder="예) 코스모스 2026"></label><label class="f">찾을 열<select id="vC"><option value="">모든 열</option></select></label><button class="btn" id="vSave" type="button">보이는 행만 저장</button></div>
<div class="big" id="vBig"></div><div class="scroll" id="vT" style="max-height:62vh"></div>`);
HANDLERS.viewer=async fs=>{T.go('viewer');try{vw.f=fs[0];vw.wb=await readWB(fs[0]);$('#viewerNm').textContent=fs[0].name;$('#vTabs').innerHTML=vw.wb.SheetNames.map((n,i)=>`<button type="button" data-s="${esc(n)}" class="${i?'':'on'}">${esc(n)}</button>`).join('');vOpen(vw.wb.SheetNames[0])}catch(e){toast('파일을 읽지 못했어요')}};
function vOpen(name){vw.sheet=name;const r=XLSX.utils.sheet_to_json(vw.wb.Sheets[name],{header:1,defval:'',raw:false,blankrows:false});vw.h=(r[0]||[]).map((x,i)=>String(x).trim()||'열'+(i+1));vw.rows=r.slice(1);vw.sort=null;$$('#vTabs button').forEach(b=>b.classList.toggle('on',b.dataset.s===name));$('#vC').innerHTML='<option value="">모든 열</option>'+vw.h.map((x,i)=>`<option value="${i}">${esc(x)}</option>`).join('');vRender()}
$('#vTabs').onclick=e=>{const b=e.target.closest('[data-s]');if(b)vOpen(b.dataset.s)};
let vT;$('#vQ').oninput=()=>{clearTimeout(vT);vT=setTimeout(vRender,120)};$('#vC').onchange=vRender;
const vFiltered=()=>{const ws=$('#vQ').value.trim().toLowerCase().split(/\s+/).filter(Boolean);const ci=$('#vC').value;let L=vw.rows.filter(r=>!ws.length||ws.every(w=>(ci===''?r.join(' '):String(r[+ci]??'')).toLowerCase().includes(w)));if(vw.sort){const[i,d]=vw.sort;const n=v=>{const s=String(v).replace(/[,원\s]/g,'');return s!==''&&isFinite(+s)?+s:null};L=[...L].sort((a,b)=>{const x=n(a[i]),y=n(b[i]);const c=x!==null&&y!==null?x-y:String(a[i]??'').localeCompare(String(b[i]??''),'ko');return d*c})}return L};
function vRender(){if(!vw.wb)return;const L=vFiltered();const ws=$('#vQ').value.trim().split(/\s+/).filter(Boolean);const hl=v=>{let s=esc(v);ws.forEach(w=>{const re=new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi');s=s.replace(re,m=>`<mark>${m}</mark>`)});return s};
 $('#vBig').innerHTML=`<div class="hl"><b>${L.length.toLocaleString()}</b>보이는 행</div><div><b>${vw.rows.length.toLocaleString()}</b>전체 행</div><div><b>${vw.h.length}</b>열</div>`;
 $('#vT').innerHTML=`<table><thead><tr><th style="width:44px" class="num">#</th>${vw.h.map((x,i)=>`<th class="sort" data-i="${i}">${esc(x)}${vw.sort&&vw.sort[0]===i?(vw.sort[1]>0?' ▲':' ▼'):''}</th>`).join('')}</tr></thead><tbody>${L.slice(0,800).map((r,k)=>`<tr><td class="num mute">${k+1}</td>${vw.h.map((_,i)=>`<td>${hl(r[i]??'')}</td>`).join('')}</tr>`).join('')}</tbody></table>${L.length>800?'<p class="mute small" style="padding:8px">앞 800행만 보여요. 검색으로 좁히거나 저장해서 전체를 보세요.</p>':''}`}
$('#vT').onclick=e=>{const th=e.target.closest('th.sort');if(!th)return;const i=+th.dataset.i;vw.sort=vw.sort&&vw.sort[0]===i?(vw.sort[1]>0?[i,-1]:null):[i,1];vRender()};
$('#vSave').onclick=()=>{if(!vw.wb)return toast('파일을 넣어 주세요');save(`${safeName(baseName(vw.f.name))}_검색결과.xlsx`,toXlsx([[vw.sheet,[vw.h,...vFiltered()]]]))};

/* ---------- 6) 계산기 ---------- */
sec('calculator','계산기','키보드로도 됩니다. 계산 기록이 남고, 결과를 눌러 복사할 수 있어요. 부가세 버튼은 지금 숫자에 10%를 더하거나 뺍니다.',
`<div class="row" style="align-items:start;gap:26px"><div style="flex:1 1 320px;max-width:420px"><div class="calcdisp"><div class="ex" id="cEx"></div><div class="rs" id="cRs" title="눌러서 복사" style="cursor:pointer">0</div></div>
<div class="calcpad" id="cPad">${['C','⌫','%','÷','7','8','9','×','4','5','6','−','1','2','3','+','00','0','.','='].map(k=>`<button type="button" data-k="${k}" class="${'÷×−+'.includes(k)?'op':k==='='?'eq':''}">${k}</button>`).join('')}</div>
<div class="row" style="margin-top:8px"><button class="btn" type="button" data-k="vat+">+부가세</button><button class="btn" type="button" data-k="vat-">−부가세</button><button class="btn" type="button" data-k="ko">한글 금액</button></div></div>
<div style="flex:1 1 240px"><h3>계산 기록</h3><div id="cHist" class="lst"></div><button class="btn" type="button" id="cHClr">기록 지우기</button></div></div>`);
let ce='',hist=LS.get('tt_calc',[]);
const fmt=n=>{if(!isFinite(n))return'오류';const r=Math.round(n*1e10)/1e10;return r.toLocaleString('ko-KR',{maximumFractionDigits:10})};
const evalE=src=>{const x=src.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');const tk=x.match(/\d+(?:\.\d+)?%?|[+\-*/()]/g)||[];if(tk.join('')!==x.replace(/\s/g,''))return NaN;let i=0;
 const num=()=>{const t=tk[i];if(t==='('){i++;const v=add();if(tk[i]===')')i++;return v}if(t==='-'){i++;return -num()}if(t==='+'){i++;return num()}if(t==null)return NaN;i++;return t.endsWith('%')?parseFloat(t)/100:parseFloat(t)};
 const mul=()=>{let v=num();while(tk[i]==='*'||tk[i]==='/'){const o=tk[i++];const r=num();v=o==='*'?v*r:v/r}return v};
 const add=()=>{let v=mul();while(tk[i]==='+'||tk[i]==='-'){const o=tk[i++];const r=mul();v=o==='+'?v+r:v-r}return v};
 if(!tk.length)return 0;const v=add();return i===tk.length?v:NaN};
const cShow=()=>{$('#cEx').textContent=ce;const v=evalE(ce.replace(/[+\-×÷−]$/,''));$('#cRs').textContent=ce?fmt(v):'0'};
const cHist=()=>{$('#cHist').innerHTML=hist.slice(0,30).map((h,i)=>`<div class="it" style="cursor:pointer" data-h="${i}"><span class="nm">${esc(h.e)}</span><b>= ${esc(h.r)}</b></div>`).join('')||'<p class="mute small">아직 기록이 없어요</p>'};
function key(k){if(k==='C')ce='';else if(k==='⌫')ce=ce.slice(0,-1);else if(k==='='){const v=evalE(ce);if(ce&&isFinite(v)){hist.unshift({e:ce,r:fmt(v)});hist=hist.slice(0,50);LS.set('tt_calc',hist);ce=String(Math.round(v*1e10)/1e10);cHist()}}
 else if(k==='vat+'||k==='vat-'){const v=evalE(ce);if(isFinite(v)){const r=k==='vat+'?Math.round(v*1.1):Math.round(v/1.1);hist.unshift({e:`${fmt(v)} ${k==='vat+'?'+ 부가세':'− 부가세'}`,r:fmt(r)});LS.set('tt_calc',hist);ce=String(r);cHist()}}
 else if(k==='ko'){const v=evalE(ce);if(isFinite(v))toast(`일금 ${T.korWon(v)}원정`);return}
 else{if('+×÷−'.includes(k)&&/[+×÷−]$/.test(ce))ce=ce.slice(0,-1);ce+=k}cShow()}
$('#t-calculator').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)key(b.dataset.k);const h=e.target.closest('[data-h]');if(h){ce=hist[+h.dataset.h].r.replace(/,/g,'');cShow()}});
addEventListener('keydown',e=>{if($('#t-calculator').hidden||e.target.closest('input,textarea,select'))return;const m={'*':'×','/':'÷','-':'−','+':'+',Enter:'=','=':'=',Backspace:'⌫',Escape:'C','%':'%','.':'.'};const k=/^\d$/.test(e.key)?e.key:m[e.key];if(k){e.preventDefault();key(k)}});
$('#cRs').onclick=async()=>{try{await navigator.clipboard.writeText($('#cRs').textContent.replace(/,/g,''));toast('결과를 복사했어요')}catch(e){}};
$('#cHClr').onclick=()=>{hist=[];LS.set('tt_calc',hist);cHist()};cShow();cHist();

/* ---------- 7) 홈 드롭 후 결과로 부드럽게, 팔레트 안내 ---------- */
const palIn=$('#palIn');if(palIn)palIn.placeholder='도구 이름이나 하고 싶은 일 (예: 직인, 중복, 근무표)';
T.show();fillEmpty();
}

/* ===== 처음 쓰는 사람을 위한 편의 ===== */
{
const T=window.TT;const {$,$$,toast}=T;
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
/* 1) 기본값 칸: 누르면 통째 선택 → 바로 덮어쓰기 */
const okSel=el=>el&&el.matches&&el.matches('input[type=number],input[type=text],input:not([type]),textarea')&&!el.closest('.cmd,#mnB,#mnT,#txIn,#dfA,#dfB,#cvT,#dcIn,#mmIn')&&el.value!==''&&el.value===el.defaultValue;
document.addEventListener('pointerdown',e=>{const el=e.target;if(okSel(el)&&document.activeElement!==el)el._fs=1},true);
document.addEventListener('click',e=>{const el=e.target;if(el&&el._fs){el._fs=0;try{el.select()}catch(_){}}},true);
document.addEventListener('focusin',e=>{const el=e.target;if(okSel(el)&&!el._fs){try{el.select()}catch(_){}}});
/* 2) 도구별 3단계 안내 */
const G={
merge:['엑셀·CSV 파일을 여러 개 넣어요','제목 행 번호만 확인해요 (보통 1)','"합치기" → "엑셀로 저장"'],
compare:['수정 전 파일을 ①에, 수정 후 파일을 ②에 넣어요','사번·품번 같은 기준 열이 있으면 골라요 (없어도 돼요)','"비교하기" → 노란 칸이 바뀐 곳'],
split:['엑셀 파일을 넣어요','나눌 기준 열(현장명·부서 등)을 골라요','"나누기" → 묶음으로 저장'],
viewer:['엑셀·CSV를 넣어요','검색칸에 찾을 말을 적어요','제목을 누르면 정렬, 찾은 행만 저장도 돼요'],
dedupe:['엑셀 파일을 넣어요','같은지 비교할 열에 체크해요 (예: 이름+연락처)','처리 방법 고르고 "실행"'],
clean:['엑셀 파일을 넣어요','고칠 항목에 체크해요 (기본으로 많이 쓰는 것 체크됨)','"정리하기" → 엑셀로 저장'],
lookup:['기준 파일을 ①에, 값을 가져올 파일을 ②에 넣어요','두 파일의 같은 열(사번 등)을 골라요 — 자동으로 맞춰 둬요','가져올 열 체크 → "붙이기"'],
pivot:['엑셀 파일을 넣어요','묶을 기준과 계산할 열을 골라요','"집계" → 표 확인 후 저장'],
convert:['엑셀·CSV 파일을 넣거나, 아래에 표를 붙여 넣어요','원하는 변환 버튼을 눌러요','바로 저장돼요'],
ocr:['영수증·서류 사진을 넣어요 (Ctrl+V로 캡처 붙여넣기도 돼요)','만들 것(글자/영수증 표/엑셀 표)을 골라요','"읽기 시작" → 틀린 글자만 고쳐서 저장'],
pdf:['PDF나 사진을 넣어요','▲▼로 순서를 바꾸고, 필요하면 쪽 번호를 적어요','"하나로 묶기" → 저장'],
pdfstamp:['PDF를 넣어요','"이미지 고르기"로 도장 사진을 넣고, 미리보기에서 찍을 곳을 눌러요','쪽번호·워터마크도 고른 뒤 "적용해서 PDF 저장"'],
pdf2img:['PDF를 넣어요','JPG로 바꿀지, 글자를 뽑을지 골라요','저장하거나 복사해요'],
photoboard:['현장 사진을 넣어요','현장명·일자·배치를 고르고, 사진마다 설명을 적어요','"사진대지 PDF 만들기"'],
imgtool:['사진을 넣어요','크기·형식을 골라요 (보통은 그대로 두면 돼요)','"변환" → 저장'],
imgedit:['사진을 넣어요','모자이크·흐리게·자르기 중 고르고 사진 위를 끌어요','"저장"'],
stampmaker:['도장 찍은 종이 사진을 넣거나, 서명을 그려요','배경이 덜 지워지면 강도를 조절해요','PNG 저장 또는 "PDF 직인에 쓰기"'],
rename:['이름 바꿀 파일들을 넣어요','"자주 쓰는 규칙"을 누르거나 규칙을 적어요','새 이름 확인 → 저장'],
docgen:['{이름}처럼 빈칸을 적은 워드 양식을 넣어요 (모르면 "예시 받기")','명단 엑셀을 넣어요','"서류 만들기"'],
forms:['필요한 서식을 골라요','칸을 채워요 — 적은 내용은 저장돼서 다음에 다시 안 써도 돼요','"워드로 저장"'],
formdoc:['문서 종류를 골라요','제목·본문을 적어요','"워드로 저장"'],
diff:['수정 전 글을 왼쪽, 수정 후 글을 오른쪽에 붙여 넣어요 (파일도 돼요)','비교 단위는 보통 "단어"','"비교하기" → 빨강 지움, 초록 추가'],
label:['라벨 내용을 줄마다 적거나 엑셀로 불러와요','라벨지 종류를 골라요','"PDF 만들기" → 실제 크기(100%)로 인쇄'],
text:['글을 붙여 넣어요','원하는 버튼을 눌러요','"복사"'],
qr:['종류를 골라요','내용을 적으면 QR이 바로 나와요','"PNG 저장"'],
calc:['필요한 계산기 카드를 찾아요','날짜·금액을 넣어요','결과가 바로 나와요'],
pay:['필요한 계산 카드를 찾아요','금액·시간을 넣어요','결과가 바로 나와요'],
payslip:['급여대장 엑셀을 넣어요','지급·공제 항목 체크를 확인해요 (자동으로 골라 둬요)','"명세서 만들기" → 저장'],
shift:['월과 근무 패턴을 골라요','근무자 이름을 줄마다 적어요','표 확인 → "엑셀로 저장"'],
lottery:['이름을 줄마다 적어요','뽑기·순서·조 나누기 중 눌러요','당번표는 아래에서 만들어요'],
memo:['"새 메모"를 눌러요','적으면 자동 저장돼요','왼쪽 목록에서 다시 열어요'],
todo:['할 일과 기한을 적고 "추가"','반복되는 일은 반복을 골라요','끝나면 체크 — 반복이면 다음 기한이 생겨요'],
calculator:['숫자를 누르거나 키보드로 쳐요','"="으로 계산, 기록이 오른쪽에 남아요','결과를 누르면 복사'],
settings:['글자 크기를 골라요','폰을 바꾸기 전엔 "전체 백업"','새 기기에서 "백업 불러오기"'],
ai:['원하는 탭을 골라요','사진을 넣거나 내용을 적어요','결과를 확인하고 저장·복사']
};
const gs=document.createElement('style');gs.textContent='.guide{display:flex;flex-wrap:wrap;gap:8px;margin:-6px 0 20px;align-items:stretch}.guide .gs{flex:1 1 200px;display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:12px;background:var(--panel);font-size:14.5px;line-height:1.5}.guide .gs b{flex:none;width:24px;height:24px;border-radius:50%;background:var(--ink);color:var(--bg);display:grid;place-items:center;font:800 13px Manrope}.guide .gx{flex:none;align-self:center;min-height:36px;padding:0 10px;border:0;background:none;color:var(--mute);cursor:pointer;font-size:13px}.ghelp{margin-left:8px;min-height:40px;padding:0 12px;border-radius:10px;border:1.5px solid var(--line);background:var(--bg);cursor:pointer;font-size:14px;vertical-align:middle}.welcome{margin:0 0 18px;padding:18px 20px;border-radius:16px;border:2px solid var(--ink);display:grid;gap:10px}.welcome ol{margin:0;padding-left:20px;display:grid;gap:6px}.btn.need{animation:shake .3s}@keyframes shake{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}';document.head.appendChild(gs);
let hidden=LS.get('tt_guideoff',[]);
Object.entries(G).forEach(([id,steps])=>{const s=$('#t-'+id);if(!s)return;const lead=s.querySelector('.lead');if(!lead)return;const g=document.createElement('div');g.className='guide';g.innerHTML=steps.map((t,i)=>`<div class="gs"><b>${i+1}</b><span>${t}</span></div>`).join('')+'<button class="gx" type="button" title="안내 숨기기">숨기기 ✕</button>';lead.after(g);
 const h2=s.querySelector('h2');const hb=document.createElement('button');hb.type='button';hb.className='ghelp';hb.textContent='사용법';h2.appendChild(hb);
 const upd=()=>{const off=hidden.includes(id);g.style.display=off?'none':'';hb.style.display=off?'':'none'};upd();
 g.querySelector('.gx').onclick=()=>{hidden=[...new Set([...hidden,id])];LS.set('tt_guideoff',hidden);upd()};hb.onclick=()=>{hidden=hidden.filter(x=>x!==id);LS.set('tt_guideoff',hidden);upd()}});
/* 3) 처음 온 사람 환영 안내 */
if(!LS.get('tt_welcomed',false)){const w=document.createElement('div');w.className='welcome';w.innerHTML=`<b style="font-size:18px">처음이세요? 이것만 알면 돼요</b><ol><li><b>파일을 던지세요</b> — 아래 노란 상자에 엑셀·PDF·사진을 끌어다 놓으면 할 수 있는 일이 버튼으로 나와요.</li><li><b>찾으세요</b> — 위 검색칸(🔍)이나 "전체 도구"에서 "직인", "근무표"처럼 치면 바로 가요.</li><li><b>☆ 즐겨찾기</b> — 자주 쓰는 도구는 제목 옆 ☆를 누르면 홈에 모여요.</li></ol><p class="small mute" style="margin:0">파일은 이 기기 안에서만 처리돼요. 어디에도 올라가지 않아요.</p><div><button class="btn pri" type="button" id="wOk">알겠어요</button></div>`;$('#tray').before(w);$('#wOk').onclick=()=>{LS.set('tt_welcomed',true);w.remove()}}
/* 4) 파일 없이 실행 버튼 → 드롭존 깜빡이며 안내 (토스트에 '넣어 주세요'가 뜨면 해당 화면 드롭존 강조) */
const toastEl=$('#toast');new MutationObserver(()=>{if(toastEl.hidden||!/넣어 주세요|파일을 넣/.test(toastEl.textContent))return;const s=[...document.querySelectorAll('section.tool')].find(x=>!x.hidden);const d=s&&[...s.querySelectorAll('.drop')].find(x=>x.offsetParent);if(d){d.scrollIntoView({behavior:'smooth',block:'center'});d.style.borderColor='var(--red)';d.style.background='light-dark(#fff1f1,#3a1818)';setTimeout(()=>{d.style.borderColor='';d.style.background=''},1600)}}).observe(toastEl,{childList:true,characterData:true,subtree:true,attributes:true});
/* 5) 폰 머리줄 간결하게 */
const hs=document.createElement('style');hs.textContent='@media(max-width:600px){.kbd span{display:none!important}#openPal::before{content:"🔍";font-size:18px}#openPal{padding:0 12px}.logo{font-size:18px}.logo i{width:28px;height:28px}}';document.head.appendChild(hs);
}

/* ===== 쉬운 설명 + 예시 (홈 목록·검색·각 도구 화면) ===== */
{
const T=window.TT;const {$,$$,esc,TOOLS,ICONS}=T;
const D={
merge:['여러 엑셀 파일을 하나로 이어 붙여요','현장 3곳에서 받은 구매리스트 엑셀 3개 → 한 파일로 모으기'],
compare:['같은 엑셀의 수정 전·후를 비교해 바뀐 칸만 찾아요','거래처가 다시 보낸 견적서에서 어떤 금액이 바뀌었는지 확인'],
split:['엑셀 하나를 항목별로 여러 파일로 쪼개요','전 직원 명단을 현장별로 나눠 현장마다 따로 보내기'],
viewer:['엑셀 프로그램 없이 엑셀을 열어 보고 검색해요','폰으로 거래처 연락처 엑셀을 열어 "코스모스" 검색'],
dedupe:['엑셀에서 똑같이 두 번 들어간 줄을 찾아 지워요','명단에 같은 사람이 두 번 들어갔는지 확인'],
clean:['제각각 적힌 전화번호·날짜 모양을 한 가지로 맞춰요','01012345678, 010.1234.5678 → 모두 010-1234-5678'],
lookup:['다른 엑셀에서 같은 사람·품목을 찾아 값을 옆에 붙여요 (VLOOKUP 대신)','직원 명단 옆에 급여대장의 기본급을 이름으로 찾아 붙이기'],
pivot:['엑셀을 항목별로 묶어 합계·건수를 내요','카드 사용내역에서 현장별 사용 금액 합계 내기'],
convert:['엑셀 형식을 바꾸거나, 복사한 표를 엑셀로 만들어요','홈페이지·한글에서 복사한 표를 붙여 넣어 엑셀 파일로 저장'],
ocr:['사진 속 글자를 읽어 복사할 수 있는 글자로 바꿔요','종이 영수증 사진 → 날짜·가게·금액이 들어간 엑셀'],
pdf:['PDF와 사진을 순서대로 묶어 PDF 하나로 만들어요','견적서 PDF + 사업자등록증 사진 → 제출용 PDF 한 파일'],
pdfstamp:['PDF에 도장을 찍고 쪽번호·"대외비" 글씨를 넣어요','계약서 PDF 마지막 쪽에 회사 직인 찍어서 보내기'],
pdf2img:['PDF를 사진(JPG)으로 바꾸거나, PDF 안의 글자를 뽑아요','PDF 공문을 카톡으로 보내기 좋게 사진으로 바꾸기'],
photoboard:['현장 사진을 A4 보고서 양식(사진대지)으로 만들어요','작업 전·후 사진 6장 → 설명 달린 사진대지 PDF'],
imgtool:['사진 용량을 한꺼번에 줄이거나 형식을 바꿔요','메일 첨부 용량 초과일 때 사진 20장 용량 줄이기'],
imgedit:['사진에서 얼굴·차량번호 등을 가리거나 필요한 부분만 잘라요','게시판에 올릴 사진의 차량번호 모자이크'],
stampmaker:['도장 사진의 흰 배경을 지워 깔끔한 직인 이미지로 만들어요','종이에 찍은 도장 사진 → 문서에 붙일 투명 도장'],
rename:['여러 파일 이름을 규칙대로 한꺼번에 바꿔요','현장 주간보고 파일 3개 → "코스모스로지스 12월 1주차 주간보고서"'],
docgen:['명단 엑셀의 사람 수만큼 같은 서류를 자동으로 만들어요','직원 30명의 재직증명서를 한 번에 만들기'],
forms:['자주 쓰는 회사 서식 14종을 칸만 채워 워드로 만들어요','휴가 신청서, 견적서, 거래명세서, 경위서, 회의록'],
formdoc:['결재란 달린 공문·품의서·지출결의서를 워드로 만들어요','소모품 구매 지출결의서 — 합계·한글 금액 자동'],
diff:['두 글을 비교해 바뀐 부분을 색으로 보여 줘요','계약서 수정본에서 무엇이 바뀌었는지 확인'],
label:['라벨지(스티커)에 찍을 내용을 칸에 맞춰 PDF로 만들어요','비품 관리 번호 라벨, 파일철 라벨, 주소 라벨 인쇄'],
text:['글자 수를 세고, 줄 정리·개인정보 가리기를 해요','dkssud → 안녕 (한영 잘못 친 글 고치기), 전화번호 가리기'],
qr:['홈페이지·와이파이 등을 QR코드 그림으로 만들어요','게시판에 붙일 회사 홈페이지 QR, 방문객용 와이파이 QR'],
calc:['근무일수·몇 주차·연차·부가세를 바로 계산해요','이번 달 근무일 며칠? 입사 2년 차 연차는 며칠?'],
pay:['월급의 4대보험 공제, 수당, 퇴직금을 계산해요','월급 260만 원이면 4대보험은 얼마 빠질까?'],
payslip:['급여대장 엑셀로 직원별 급여명세서를 한 번에 만들어요','직원 15명 이번 달 임금명세서 한 파일로'],
shift:['교대 근무 패턴만 고르면 한 달 근무표를 만들어요','3명이 주주야야비비로 돌 때 12월 근무표'],
lottery:['이름 중에서 공정하게 뽑거나 순서·조를 정해요','청소 당번 뽑기, 발표 순서, 2개 조로 나누기'],
memo:['적는 즉시 저장되는 메모장이에요','통화하며 받아 적기, 자주 쓰는 계좌·주소 모아 두기'],
todo:['마감일을 적어 두면 급한 순서로 알려 줘요','계약 만료일, 자격증 갱신, 법정점검 일정 챙기기'],
calculator:['기록이 남는 계산기예요 (부가세 버튼 포함)','견적 금액 합산하고 부가세 붙이기'],
settings:['글자 크기를 바꾸고 기록을 백업해요','글씨가 작을 때 "크게", 폰 바꾸기 전 백업'],
ai:['영수증·메모·긴 문서를 AI가 정리해 줘요 (Claude에서만)','메모 몇 줄 → 주간보고 문장, 공고문 → 체크리스트'],
home:['파일을 넣으면 할 수 있는 일을 골라 줘요','']
};
const NM={home:'홈 · 파일 넣기',dedupe:'중복 줄 찾기',clean:'전화번호·날짜 정리',lookup:'다른 엑셀 값 가져오기',pivot:'항목별 합계 내기',convert:'엑셀 형식 바꾸기',pdf2img:'PDF를 사진·글자로',imgtool:'사진 용량 줄이기',stampmaker:'도장·서명 만들기',forms:'회사 서식 모음',text:'글자 수·글 정리',todo:'마감일 관리',viewer:'엑셀 열어 보기·검색',pdf:'PDF 합치기·나누기',calc:'날짜·연차·부가세 계산'};
TOOLS.forEach(t=>{const x=D[t.id];if(NM[t.id]){t.k+=' '+t.n;t.n=NM[t.id]}if(x){t.d=x[0];t.ex=x[1];t.k+=' '+x[0]+' '+x[1]}});
$$('#nav a[data-id]').forEach(a=>{const t=TOOLS.find(x=>x.id===a.dataset.id);if(!t)return;const svg=a.querySelector('svg');const extra=a.querySelector('span');a.textContent='';if(svg)a.appendChild(svg);a.appendChild(document.createTextNode(t.n));if(extra)a.appendChild(extra)});
// 홈 전체 도구 목록 다시 그리기
{let gg='',out='';TOOLS.filter(t=>t.id!=='home').forEach(t=>{if(t.g!==gg){if(gg)out+='</div>';out+=`<h3 class="allg">${esc(t.g)}</h3><div class="allt">`;gg=t.g}out+=`<a href="#${t.id}"><svg viewBox="0 0 24 24">${ICONS[t.id]||''}</svg><span><b>${esc(t.n)}</b><small class="dd">${esc(t.d||'')}</small>${t.ex?`<small class="ee">예) ${esc(t.ex)}</small>`:''}</span></a>`});$('#allTools').innerHTML=out+'</div>'}
const s=document.createElement('style');s.textContent='.allt{grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}.allt a{align-items:flex-start}.allt svg{margin-top:2px}.allt small.dd{display:block;color:var(--ink);font-size:14px;margin-top:2px;line-height:1.45}.allt small.ee{display:block;color:var(--mute);font-size:13px;margin-top:4px;line-height:1.45}.why-box{display:flex;gap:12px;align-items:flex-start;margin:-4px 0 16px;padding:14px 16px;border-radius:14px;background:light-dark(#fff8d6,#2e2a14);border:1.5px solid light-dark(#f2dc7a,#5a4f1e)}.why-box b{display:block;font-size:16px;margin-bottom:2px}.why-box span{font-size:14.5px;color:var(--mute)}.pal li button small.pd{display:block;margin:2px 0 0;font-size:13px;color:var(--mute)}';document.head.appendChild(s);
// 각 도구 화면: 제목 바로 아래 "이럴 때 써요" 상자
TOOLS.forEach(t=>{if(t.id==='home')return;const sec=$('#t-'+t.id);if(!sec)return;const lead=sec.querySelector('.lead');if(!lead||sec.querySelector('.why-box'))return;const b=document.createElement('div');b.className='why-box';b.innerHTML=`<span style="font-size:22px;line-height:1">💡</span><div><b>${esc(t.d)}</b>${t.ex?`<span>예) ${esc(t.ex)}</span>`:''}</div>`;lead.before(b)});
// 검색창 결과에 설명 붙이기
const pl=$('#palList');new MutationObserver(()=>{pl.querySelectorAll('li button[data-id]').forEach(b=>{if(b.querySelector('.pd'))return;const t=TOOLS.find(x=>x.id===b.dataset.id);if(t&&t.d){const sm=document.createElement('small');sm.className='pd';sm.textContent=t.d;b.appendChild(sm)}})}).observe(pl,{childList:true});
}
/* 제목을 메뉴 이름과 통일 */
{const T=window.TT;T.TOOLS.forEach(t=>{const h=document.querySelector('#t-'+t.id+' h2');if(!h||t.id==='home')return;const tn=[...h.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(tn)tn.textContent=t.n+' '});const q=document.querySelector('.mnav [data-q=todo]');if(q)q.lastChild.textContent='마감일'}
