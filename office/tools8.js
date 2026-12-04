/* 뚝딱 오피스 — 현장 방문 점검 (아이이레서비스 현장 정기방문 점검표 앱 버전) */
{
const T=window.TT;if(!T)throw new Error('core missing');
const {$,$$,esc,ymd,pdate,today,toast,save,TOOLS,ICONS,loadScript}=T;
const main=document.querySelector('main');
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const IN_CLAUDE=window.parent!==window;
const EXJS='https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js';

/* ---------- 점검표 구조 (수기용 8쪽 점검표 기준) ---------- */
const C=(n,w=3,o={})=>({n,w,...o});
const SEC=[
{t:'1. 주요 지적사항 및 요청사항',subs:[{id:'s1a',t:'지난 지적사항 이행 확인 · 새 요청사항',free:3,cols:[C('지적 및 요청 내용',6),C('이행 여부',3,{opts:['완료','진행','미조치']}),C('비고',3)],hint:'"지난 지적사항 불러오기"를 누르면 같은 현장의 지난번 조치 계획이 자동으로 들어와요.'}]},
{t:'2. 인사·근태',subs:[
 {id:'s2a',t:'2-1. 입·퇴사자 서류',free:2,cols:[C('구분',2,{opts:['입사','퇴사']}),C('성명',2),C('직급',1),C('입·퇴사일',2,{type:'date'}),C('서류 및 반납 내역',3),C('미비 서류',2)],hint:'입사: 입사지원서·근로계약서·신분증 사본·통장 사본·근로자명부 등 / 퇴사: 피복(반팔·긴팔·조끼·안전화·파카)·명찰 반납'},
 {id:'s2b',t:'2-2. 근로계약서 갱신',free:2,cols:[C('성명',2),C('직급',1),C('계약 만료일',2,{type:'date'}),C('갱신 기간',3),C('갱신 내용 (급여·기간 등)',4)]},
 {id:'s2c',t:'2-3. 근태·인력 운영',rows:['근무표·출퇴근 기록','연차 사용 현황','연장·휴일 근무','결원 및 대체인력'],cols:[C('확인 내용',9)]},
 {id:'s2d',t:'2-4. 직원 개별 면담',free:3,cols:[C('성명',2),C('직급',1),C('애로·건의사항',4),C('필요 물품',2),C('조치 계획',3)]}]},
{t:'3. 건강검진·법정의무교육·선임',subs:[
 {id:'s3a',t:'3-1. 정기 일반건강검진',free:1,fixedCount:true,cols:[C('대상 인원',2),C('수검 완료',2),C('미수검자',4),C('수검 계획일',2,{type:'date'}),C('비고',2)]},
 {id:'s3b',t:'3-2. 특수건강검진',free:2,cols:[C('성명',2),C('직급',1),C('최근 수검일',2,{type:'date'}),C('다음 예정일',2,{type:'date'}),C('판정·사후관리',3),C('비고',2)]},
 {id:'s3c',t:'3-3. 법정의무교육',rows:['정기 안전보건교육','채용 시 교육','특별교육 (해당 작업)','직장 내 성희롱 예방','개인정보 보호','장애인 인식개선','퇴직연금 교육'],cols:[C('최근 실시일',2,{type:'date'}),C('이수 인원',2),C('미이수자',2),C('다음 계획일',3,{type:'date'})]},
 {id:'s3d',t:'3-4. 자격·선임 현황',rows:['전기안전관리자 (보조자 포함)','소방안전관리자 (보조자 포함)','고압가스(냉동) 안전관리자 (보조자 포함)','기타'],cols:[C('선임자',2),C('자격증',2),C('선임일',2,{type:'date'}),C('유효기간·보수교육',3)]}]},
{t:'4. 월말 서류',subs:[{id:'s4a',t:'월말 서류 작성·제출 상태',rows:['근무일지','출근부·근태표','연차사용대장','순찰·설비 점검일지','유지보수 내역','소모품 사용대장','법인카드 영수증·운영비','월간 업무보고','기타'],cols:[C('작성·제출 상태',3,{opts:['완료','미비']}),C('미비 내용',4),C('제출 예정일',2,{type:'date'})],quick:{col:0,val:'완료',label:'모두 완료로'}}]},
{t:'5. 안전보건',subs:[
 {id:'s5a',t:'5-1. 사고사례 전파',free:2,cols:[C('전파 일자',2,{type:'date'}),C('사고사례 내용',5),C('전파 방법',3,{opts:['TBM','게시','교육']}),C('참석 인원',2)]},
 {id:'s5b',t:'5-2. 게시판 최신화',rows:['안전보건게시판 전체','위험성평가 결과','MSDS','비상연락망','사고사례','교육·행사 일정','최저시급'],cols:[C('최근 갱신일',2,{type:'date'}),C('게시 상태',3,{opts:['최신','갱신 필요']}),C('조치 내용',4)],quick:{col:1,val:'최신',label:'모두 최신으로'}},
 {id:'s5c',t:'5-3. 안전 활동',rows:['위험성평가','TBM 운영','아차사고 보고','보호구 지급·착용'],cols:[C('실시 일자 및 내용',9)]},
 {id:'s5d',t:'5-4. 비상 대비',rows:['소화기·소화전','비상구·피난통로','유도등·비상조명'],cols:[C('확인 내용',9)]},
 {id:'s5e',t:'5-5. 비상벨 작동 시 조치 숙지 확인',free:3,cols:[C('성명',2),C('직급',1),C('근무조',3,{opts:['주간','야간','비번']}),C('숙지 내용',4),C('확인',2,{opts:['적정','보완']})],hint:'주간·야간·비번 근무조는 조별 필수 확인, 그 외 인원은 일부 인원만 확인하여 작성'}]},
{t:'6. 소모품·비품·공구',subs:[
 {id:'s6a',t:'6-1. 소모품 재고',free:4,cols:[C('품목',3),C('현재 수량',2,{num:1}),C('월 사용량',2,{num:1}),C('사용 가능 기간',2,{calc:r=>{const a=+r[1],b=+r[2];return a&&b?`약 ${(a/b).toFixed(1)}개월`:''}}),C('구매 필요량',2),C('비고',1)],hint:'사용 가능 기간은 현재 수량 ÷ 월 사용량으로 자동 계산돼요.'},
 {id:'s6b',t:'6-2. 비품·공구·장비',free:3,cols:[C('품목',3),C('보유 수량',2),C('상태',3,{opts:['양호','파손','분실']}),C('조치 필요 사항',4)]}]},
{t:'7. 시설·유지보수',subs:[
 {id:'s7a',t:'7-1. 유지보수 이력 및 일정',free:3,cols:[C('설비·구역',2),C('작업 일자',2,{type:'date'}),C('작업 내용 및 결과',4),C('수행',2,{opts:['자체','외부']}),C('다음 일정',2)]},
 {id:'s7b',t:'7-2. 법정점검·검사',rows:['소방시설 자체점검','전기설비 정기검사','승강기 정기검사','고압가스(냉동) 검사','저수조 청소·수질검사','기타'],cols:[C('최근 실시일',2,{type:'date'}),C('결과·지적사항',4),C('다음 예정일',3,{type:'date'})],hint:'승강기 자체점검 이력은 국가승강기정보센터(elevator.go.kr)에서 승강기번호로 조회할 수 있어요.'},
 {id:'s7c',t:'7-3. 현장 순회 특이사항',lines:1,hint:'설비 가동 상태, 누수·파손·오염 구간, 계절 대비(동파·폭염·장마·제설) 등'}]},
{t:'8. 고객사·임차업체',subs:[
 {id:'s8a',t:'8-1. 고객사 면담',rows:['면담자 (직책·성명)','만족도·불만사항','요청사항','추가 업무·영업 기회','고객사 동향'],cols:[C('내용',9)]},
 {id:'s8b',t:'8-2. 임차업체 현황 및 추가 임차계획',free:2,cols:[C('임차업체명',3),C('사용 구역·면적',2),C('계약 기간',2),C('변동 사항',2),C('추가 임차 계획',3)]}]},
{t:'9. 사고·민원·고장',subs:[{id:'s9a',t:'사고·민원·고장 발생 현황',free:2,cols:[C('발생 일자',2,{type:'date'}),C('구분',2,{opts:['사고','민원','고장']}),C('내용',4),C('처리 경과·후속 조치',4)]}]},
{t:'10. 종합 의견',subs:[{id:'s10a',t:'종합 의견 및 건의',lines:1}]},
{t:'11. 지적·요청사항 조치 계획',subs:[{id:'s11a',t:'조치 계획 (다음 방문 때 이행 확인)',free:3,cols:[C('지적 및 요청 내용',6),C('조치 기한',2,{type:'date'}),C('조치 담당',4)]}]}
];
const SUBS=SEC.flatMap((s,si)=>s.subs.map(u=>{u.si=si;return u}));const U7=SUBS.find(u=>u.id==='s7b');const U7DEF=[...U7.rows];

/* ---------- 현장 정보 (불러오기 파일로 넣고 이 기기에 저장) ---------- */
let PROF=LS.get('tt_sv_prof',{sites:[]});let HQ=[];const profOf=n=>{n=String(n||'').trim();if(!n)return null;return PROF.sites.find(x=>x.name===n||(x.aliases||[]).includes(n))||null};
const visitMonth=()=>{const d=pdate(D.info.date);return d?d.getMonth()+1:today.getMonth()+1};
const dueOf=p=>p?(p.insp||[]).filter(i=>(i.m||[]).includes(visitMonth())):[];
function applyRows(){const p=profOf(D.info.site);const want=p&&p.insp&&p.insp.length?[...p.insp.map(i=>i.n),'기타']:U7DEF;const old={};(D.s7bL||U7.rows).forEach((l,i)=>{if(D.v.s7b&&D.v.s7b[i])old[l]=D.v.s7b[i]});U7.rows=want;D.v.s7b=want.map(l=>old[l]||U7.cols.map(()=>''));D.s7bL=[...want]}
/* ---------- 상태 ---------- */
const blankRow=u=>(u.cols||[]).map(c=>'');
const fresh=()=>{const d={memo:{},info:{site:LS.get('tt_sv_lastsite',''),date:ymd(today),who:LS.get('tt_sv_who',''),conf:'',kind:'정기'},na:{},v:{}};SUBS.forEach(u=>{d.v[u.id]=u.lines?'':u.rows?u.rows.map(()=>blankRow(u)):Array.from({length:u.free},()=>blankRow(u))});return d};
let D=LS.get('tt_sv_draft',null);if(!D||!D.v)D=fresh();if(!D.memo)D.memo={};if(D.s7bL)U7.rows=[...D.s7bL];SUBS.forEach(u=>{if(D.v[u.id]==null)D.v[u.id]=u.lines?'':u.rows?u.rows.map(()=>blankRow(u)):[blankRow(u)]});
let photos=[];let sigs={who:null,conf:null};
const dsave=()=>{LS.set('tt_sv_draft',D);LS.set('tt_sv_who',D.info.who);if(D.info.site)LS.set('tt_sv_lastsite',D.info.site)};
const filled=u=>D.na[u.id]||(D.memo&&String(D.memo[u.id]||'').trim()!=='')||(u.lines?String(D.v[u.id]).trim()!=='':D.v[u.id].some(r=>r.some(x=>String(x).trim()!=='')));

/* ---------- 화면 ---------- */
const st=document.createElement('style');st.textContent=`
.sv-top{position:sticky;top:0;z-index:5;background:var(--bg);padding:10px 0;border-bottom:1px solid var(--line);margin-bottom:14px}
@media(max-width:860px){.sv-top{top:64px}}
.sv-prog{height:10px;border-radius:99px;background:var(--panel);overflow:hidden}.sv-prog i{display:block;height:100%;background:var(--yel);transition:width .3s}
.sv-steps{display:flex;gap:6px;overflow-x:auto;margin-top:10px;padding-bottom:2px}.sv-steps button{flex:none;min-height:38px;padding:0 12px;border-radius:99px;border:1.5px solid var(--line);background:var(--bg);cursor:pointer;font-size:13.5px}.sv-steps button.done{border-color:var(--grn);color:var(--grn)}.sv-steps button.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.sv-sec{display:none}.sv-sec.on{display:block}
.sv-sub{border:1.5px solid var(--line);border-radius:16px;padding:16px;margin-bottom:14px}.sv-sub.na{opacity:.55}
.sv-sub h4{margin:0;font-size:17px;display:flex;gap:10px;align-items:center;flex-wrap:wrap}.sv-sub h4 .sp{flex:1}
.sv-na{min-height:36px;padding:0 12px;border-radius:99px;border:1.5px solid var(--line);background:var(--bg);cursor:pointer;font-size:13.5px}.sv-na.on{background:var(--ink);color:var(--bg)}
.sv-hint{font-size:13.5px;color:var(--mute);margin:6px 0 0}
.sv-rows{display:grid;gap:10px;margin-top:12px}
.sv-row{border-radius:12px;background:var(--panel);padding:12px}
.sv-row .rl{font-weight:700;font-size:15px;margin-bottom:8px;display:flex;justify-content:space-between;gap:8px}
.sv-f{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,200px),1fr));gap:8px 12px}
.sv-f label{display:grid;gap:3px;font-size:13px;color:var(--mute)}.sv-f input,.sv-f textarea{width:100%;color:var(--ink);background:var(--bg)}.sv-f textarea{min-height:44px;resize:vertical}
.sv-f .wide{grid-column:1/-1}
.chips{display:flex;flex-wrap:wrap;gap:6px}.chips button{min-height:40px;padding:0 14px;border-radius:10px;border:1.5px solid var(--line);background:var(--bg);cursor:pointer;font-size:14.5px;color:var(--ink)}.chips button.on{background:var(--yel);border-color:var(--yel);color:var(--yink);font-weight:700}
.chips button.on.bad{background:#ffd9d9;border-color:#f3a5a5;color:#8a1c1c}
.site-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,210px),1fr));gap:10px;margin-top:12px}
.site-tile{text-align:left;padding:16px;border-radius:14px;border:2px solid var(--line);background:var(--bg);cursor:pointer;min-height:72px;color:var(--ink)}.site-tile b{display:block;font-size:17px}.site-tile small{color:var(--mute);font-size:13px}.site-tile.on{border-color:var(--ink);background:var(--yel);color:var(--yink)}.site-tile.on small{color:var(--yink)}
@media(max-width:600px){.site-grid{grid-template-columns:1fr 1fr;gap:8px}.site-tile{padding:12px;min-height:64px;border-radius:12px}.site-tile b{font-size:15px}.site-tile small{font-size:12px}}
.chips.mini{margin-top:6px}.chips.mini button{min-height:36px;padding:0 10px;font-size:14px}.chips.mini small{color:var(--mute);font-size:12px}.chips.mini button.on small{color:var(--yink)}
.chip-etc{flex:1 1 140px;min-height:40px;font-size:14px;padding:6px 10px}
.sv-memo{display:grid;gap:4px;margin-top:12px;font-size:13px;color:var(--mute)}.sv-memo textarea{min-height:44px;color:var(--ink);background:var(--bg)}
.due{display:inline-block;font-size:12px;font-weight:700;background:var(--yel);color:var(--yink);padding:2px 8px;border-radius:99px;margin-left:4px;vertical-align:middle}
.due-box{margin:12px 0;padding:12px 14px;border-radius:12px;background:light-dark(#fff8d6,#2e2a14);border:1.5px solid light-dark(#f2dc7a,#5a4f1e);font-size:14.5px}.due-box ul{margin:6px 0 0;padding-left:20px}
.sv-nav{position:sticky;bottom:0;z-index:5;background:var(--bg);border-top:1px solid var(--line);padding:10px 0;display:flex;gap:10px}
@media(max-width:860px){.sv-nav{bottom:calc(64px + env(safe-area-inset-bottom))}}
.sv-nav .btn{flex:1}
.sigbox{user-select:none;-webkit-user-select:none}.sigbox canvas{width:100%;aspect-ratio:5/2;border:1.5px dashed var(--line);border-radius:12px;background:#fff;touch-action:none}
.sv-ph{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin-top:10px}.sv-ph div{border-radius:10px;overflow:hidden;background:var(--panel)}.sv-ph img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block}.sv-ph input{width:100%;border:0;border-radius:0;min-height:38px;font-size:14px}
`;document.head.appendChild(st);
const BAD=['미조치','미비','갱신 필요','보완','파손','분실'];
const sec=document.createElement('section');sec.className='tool';sec.id='t-visit';sec.hidden=true;
const STEPS=[{t:'기본 정보'},...SEC.map(s=>({t:s.t})),{t:'사진·서명·보내기'}];
sec.innerHTML=`<h2>현장 방문 점검 <button class="star" type="button" data-star="visit" aria-label="즐겨찾기">☆</button></h2>
<div class="why-box"><span style="font-size:22px;line-height:1">💡</span><div><b>현장 정기방문 점검표를 폰으로 작성하고 엑셀로 바로 보내요</b><span>예) 현장 돌며 체크 → 사진·서명 → "보내기" → 카톡·메일로 엑셀 전송</span></div></div>
<div class="sv-top"><div class="row" style="justify-content:space-between;align-items:center;gap:8px"><b id="svSite" style="font-size:16px"></b><span class="small mute" id="svPct"></span></div><div class="sv-prog" style="margin-top:8px"><i id="svBar"></i></div><div class="sv-steps" id="svSteps"></div></div>
<div id="svBody"></div><datalist id="svStaffList"></datalist>
<div class="sv-nav"><button class="btn" id="svPrev" type="button">← 이전</button><button class="btn pri" id="svNext" type="button">다음 →</button></div>`;
main.appendChild(sec);
let step=LS.get('tt_sv_step',0);
function fieldHTML(u,ri,ci,c,val){const id=`${u.id}|${ri}|${ci}`;
 if(c.calc)return`<label>${esc(c.n)}<input value="${esc(c.calc(D.v[u.id][ri])||'')}" readonly tabindex="-1" data-calc="${id}" style="background:transparent;border-style:dashed"></label>`;
 if(c.opts){const etc=val&&!c.opts.includes(val)?val:'';return`<label class="wide">${esc(c.n)}<div class="chips" data-chip="${id}">${c.opts.map(o=>`<button type="button" data-o="${esc(o)}" class="${val===o?'on'+(BAD.includes(o)?' bad':''):''}">${esc(o)}</button>`).join('')}<input class="chip-etc" data-etc="${id}" value="${esc(etc)}" placeholder="기타 직접 입력"></div></label>`}
 const p=profOf(D.info.site);
 if(c.n==='성명'&&p&&p.staff&&p.staff.length){return`<label class="wide">${esc(c.n)}<input data-f="${id}" value="${esc(val)}" list="svStaffList" placeholder="아래에서 고르거나 직접 입력"><div class="chips mini" data-pick="${id}">${p.staff.map(x=>`<button type="button" data-n="${esc(x.n)}" class="${val===x.n?'on':''}">${esc(x.n)}<small> ${esc(x.p||'')}</small></button>`).join('')}</div></label>`}
 if(u.id==='s8a'&&ri===0&&p&&p.cust&&p.cust.length){return`<label class="wide">${esc(c.n)}<textarea data-f="${id}" rows="1">${esc(val)}</textarea><div class="chips mini" data-pickc="${id}">${p.cust.map(x=>`<button type="button" data-n="${esc(x)}">${esc(x)}</button>`).join('')}</div></label>`}
 if(c.type==='date')return`<label>${esc(c.n)}<input type="date" data-f="${id}" value="${esc(val)}"></label>`;
 const long=c.w>=4;return`<label class="${long?'wide':''}">${esc(c.n)}${long?`<textarea data-f="${id}" rows="1">${esc(val)}</textarea>`:`<input data-f="${id}" value="${esc(val)}" ${c.num?'inputmode="numeric"':''}>`}</label>`}
const LOADERS={s2d:{label:'직원 전체 불러오기',fn:p=>p.staff.map(x=>({성명:x.n,직급:x.p}))},s5e:{label:'근무자 불러오기',fn:p=>p.staff.map(x=>({성명:x.n,직급:x.p,근무조:''}))},s3b:{label:'검진 대상 불러오기',fn:p=>(p.health||[]).map(n=>({성명:n,직급:(p.staff.find(x=>x.n===n)||{}).p||''}))}};
function subHTML(u){const na=!!D.na[u.id];let body='';
 if(u.lines)body=`<div class="sv-f" style="margin-top:10px"><label class="wide"><textarea data-line="${u.id}" style="min-height:120px" placeholder="${esc(u.hint||'')}">${esc(D.v[u.id])}</textarea></label></div>`;
 else body=`<div class="sv-rows">${D.v[u.id].map((r,ri)=>`<div class="sv-row"><div class="rl"><span>${u.rows?esc(u.rows[ri])+(u.id==='s7b'&&dueOf(profOf(D.info.site)).some(i=>i.n===u.rows[ri])?' <span class="due">이번 달 예정</span>':'')+(u.id==='s7b'&&profOf(D.info.site)?.insp?.find(i=>i.n===u.rows[ri])?.note?`<small class="mute" style="font-weight:400;display:block">${esc(profOf(D.info.site).insp.find(i=>i.n===u.rows[ri]).note)}</small>`:''):(u.fixedCount?'':`${ri+1}번`)}</span>${!u.rows&&!u.fixedCount&&D.v[u.id].length>1?`<button class="ib" type="button" data-delrow="${u.id}|${ri}" aria-label="이 줄 삭제" style="min-height:34px;min-width:34px">✕</button>`:''}</div><div class="sv-f">${u.cols.map((c,ci)=>fieldHTML(u,ri,ci,c,r[ci]??'')).join('')}</div></div>`).join('')}</div>${!u.rows&&!u.fixedCount?`<button class="btn" type="button" data-addrow="${u.id}" style="margin-top:10px">+ 줄 추가</button>`:''}<label class="sv-memo">기타 사항 <span class="mute">(선택 · 항목에 없는 내용)</span><textarea data-memo="${u.id}" rows="1" placeholder="모르는 것, 따로 적을 것이 있으면 여기에">${esc((D.memo||{})[u.id]||'')}</textarea></label>`;
 return`<div class="sv-sub ${na?'na':''}" id="sub-${u.id}"><h4><span>${esc(u.t)}</span><span class="sp"></span>${u.quick?`<button class="sv-na" type="button" data-quick="${u.id}">${u.quick.label}</button>`:''}${LOADERS[u.id]&&profOf(D.info.site)?`<button class="sv-na" type="button" data-load="${u.id}">${LOADERS[u.id].label}</button>`:''}<button class="sv-na ${na?'on':''}" type="button" data-na="${u.id}">해당 없음</button></h4>${u.hint&&!u.lines?`<p class="sv-hint">${esc(u.hint)}</p>`:''}${na?'':body}</div>`}
function render(){step=Math.max(0,Math.min(step,STEPS.length-1));LS.set('tt_sv_step',step);
 const done=SUBS.filter(filled).length;$('#svBar').style.width=Math.round(done/SUBS.length*100)+'%';$('#svPct').textContent=`${done} / ${SUBS.length} 항목 작성`;$('#svSite').textContent=(D.info.site||'현장명 미입력')+' · '+(D.info.date||'');
 $('#svSteps').innerHTML=STEPS.map((s,i)=>{const isDone=i>0&&i<=SEC.length&&SEC[i-1].subs.every(filled);return`<button type="button" data-step="${i}" class="${i===step?'on':''} ${isDone?'done':''}">${isDone?'✓ ':''}${esc(i===0?'기본 정보':i===STEPS.length-1?'보내기':s.t.replace(/^\d+\.\s*/,(m)=>m))}</button>`}).join('');
 let h='';
 if(step===0){const p=profOf(D.info.site);const due=dueOf(p);const H=LS.get('tt_sv_hist',[]);
  const tiles=PROF.sites.map(x=>{const last=H.find(h=>h.site===x.name);return`<button type="button" class="site-tile ${D.info.site===x.name?'on':''}" data-site="${esc(x.name)}"><b>${esc(x.name)}</b><small>${x.staff&&x.staff.length?`직원 ${x.staff.length}명`:'직원 정보 없음'}${last?` · 지난 방문 ${esc(last.date)}`:''}${last&&last.plan.length?` · 조치 ${last.plan.length}건`:''}</small></button>`}).join('');
  h=`<div class="sv-sub"><h4>어느 현장인가요?</h4>${PROF.sites.length?`<div class="site-grid">${tiles}</div>`:`<div class="msg" style="margin-top:10px">현장 정보가 잠겨 있어요. <a href="#site"><b>현장 정보 열기</b></a>에서 회사 비밀번호를 한 번만 넣으면, 현장을 누르기만 해도 직원·점검 항목이 자동으로 나와요.</div>`}
  <div class="sv-f" style="margin-top:12px"><label class="wide">현장명 (목록에 없으면 직접 입력)<input data-info="site" value="${esc(D.info.site)}" placeholder="예) 안성 코스모스로지스"></label><label>방문일<input type="date" data-info="date" value="${esc(D.info.date)}"></label><label class="wide">점검자 (본사 담당자)${HQ.length?' — 눌러서 고르기, 없으면 직접 입력':''}<input data-info="who" value="${esc(D.info.who)}" placeholder="기타 직접 입력 · 예) 대리 홍길동">${HQ.length?`<div class="chips mini" data-pickwho="1">${HQ.map(x=>{const v=(x.p?x.p+' ':'')+x.n;return`<button type="button" data-n="${esc(v)}" class="${D.info.who===v?'on':''}">${esc(x.n)}<small> ${esc(x.p||'')}</small></button>`}).join('')}</div>`:''}</label><label class="wide">현장 확인자${p&&p.staff&&p.staff.length?' — 눌러서 고르기':''}<input data-info="conf" value="${esc(D.info.conf)}" placeholder="예) 소장 김철수">${p&&p.staff&&p.staff.length?`<div class="chips mini" data-pickconf="1">${p.staff.map(x=>`<button type="button" data-n="${esc((x.p?x.p+' ':'')+x.n)}" class="${D.info.conf===(x.p?x.p+' ':'')+x.n?'on':''}">${esc(x.n)}<small> ${esc(x.p||'')}</small></button>`).join('')}</div>`:''}</label><label class="wide">방문 구분<div class="chips" data-infochip="kind">${['정기','수시'].map(o=>`<button type="button" data-o="${o}" class="${D.info.kind===o?'on':''}">${o}</button>`).join('')}</div></label></div>
  ${p?`<div class="due-box"><b>${visitMonth()}월에 예정된 점검 ${due.length}건</b>${due.length?`<ul>${due.map(i=>`<li>${esc(i.n)}${i.note?` <span class="mute">— ${esc(i.note)}</span>`:''}</li>`).join('')}</ul>`:'<p class="mute small" style="margin:4px 0 0">이번 달 예정된 정기점검이 없어요.</p>'}</div>`:''}
  <div class="row" style="margin-top:14px"><button class="btn" type="button" id="svLoadPrev">지난 지적사항 불러오기</button><button class="btn" type="button" id="svNew">새 점검 시작 (모두 비우기)</button></div><p class="sv-hint" id="svPrevInfo"></p></div>
  <details class="sv-sub"><summary style="cursor:pointer;font-weight:700;min-height:44px;display:flex;align-items:center">현장 정보 관리 (직원·정기점검·고객사 담당)</summary>
  <p class="sv-hint">받은 현장 정보 파일을 불러오거나, 아래에서 직접 고칠 수 있어요. 이 기기에만 저장되고 앱 주소에는 올라가지 않아요. 다른 담당자에게는 "내보내기"한 파일을 카톡으로 주면 돼요.</p>
  <div class="row" style="margin-top:10px"><button class="btn pri" type="button" id="pfImp">현장 정보 불러오기</button><button class="btn" type="button" id="pfExp">내보내기 (공유용 파일)</button><button class="btn" type="button" id="pfAdd">+ 현장 추가</button></div>
  <div class="sv-f" style="margin-top:12px"><label class="wide">고칠 현장<select id="pfSel">${PROF.sites.map((x,i)=>`<option value="${i}" ${x.name===D.info.site?'selected':''}>${esc(x.name)}</option>`).join('')||'<option value="">현장 없음</option>'}</select></label></div><div id="pfEd"></div></details>
  <div class="sv-sub"><h4>지난 점검 기록</h4><div id="svHist" class="lst" style="margin-top:8px"></div></div>`}
 else if(step<=SEC.length){const s=SEC[step-1];const p=profOf(D.info.site);const due=dueOf(p);h=`<h3 style="margin:4px 0 12px;font-size:20px">${esc(s.t)}</h3>`+(s.t.startsWith('7.')&&due.length?`<div class="due-box"><b>${visitMonth()}월 예정 점검</b>: ${due.map(i=>esc(i.n)).join(', ')} — 실시일을 꼭 확인하세요</div>`:'')+s.subs.map(subHTML).join('')}
 else{const miss=SUBS.filter(u=>!filled(u));const bad=[];SUBS.forEach(u=>{if(u.lines||D.na[u.id])return;D.v[u.id].forEach((r,ri)=>u.cols.forEach((c,ci)=>{if(c.opts&&BAD.includes(r[ci]))bad.push(`${u.t.replace(/^\d+-\d+\.\s*/,'')} · ${u.rows?u.rows[ri]:(ri+1)+'번'}: ${r[ci]}`)}))});
  h=`<div class="sv-sub"><h4>현장 사진 <span class="small mute" style="font-weight:400">(선택)</span></h4><p class="sv-hint">지적사항·작업 사진을 넣고 설명을 적으면 엑셀 "사진" 시트에 들어가요.</p><div class="row" style="margin-top:10px"><button class="btn" type="button" id="svPhoto">📷 사진 추가</button></div><div class="sv-ph" id="svPh"></div></div>
  <div class="sv-sub"><h4>서명</h4><div class="calcs" style="margin-top:10px"><div class="sigbox"><div class="small" style="margin-bottom:4px">점검자: ${esc(D.info.who||'')}</div><canvas id="sgWho" width="600" height="240"></canvas><button class="btn" type="button" data-sgclr="who" style="margin-top:6px;min-height:36px">다시 쓰기</button></div><div class="sigbox"><div class="small" style="margin-bottom:4px">현장 확인자: ${esc(D.info.conf||'')}</div><canvas id="sgConf" width="600" height="240"></canvas><button class="btn" type="button" data-sgclr="conf" style="margin-top:6px;min-height:36px">다시 쓰기</button></div></div></div>
  <div class="sv-sub"><h4>작성 확인</h4><div class="big" style="margin-top:10px"><div class="hl"><b>${SUBS.length-miss.length}/${SUBS.length}</b>작성한 항목</div><div style="${bad.length?'background:#ffe3e3;color:#8a1c1c':''}"><b>${bad.length}건</b>미흡·미비 표시</div><div><b>${(D.v.s11a||[]).filter(r=>r[0]).length}건</b>조치 계획</div></div>
  ${miss.length?`<p class="sv-hint">아직 안 적은 항목: ${miss.map(u=>`<a href="#visit" data-goto="${u.id}">${esc(u.t)}</a>`).join(', ')}</p>`:'<p class="sv-hint">모든 항목을 작성했어요.</p>'}
  ${bad.length?`<details style="margin-top:8px"><summary style="cursor:pointer;min-height:40px;display:flex;align-items:center">미흡·미비 항목 보기</summary><ul style="margin:6px 0;padding-left:18px">${bad.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`:''}</div>
  <div class="sv-sub" style="border-color:var(--ink)"><h4>보내기</h4><div class="sv-f" style="margin-top:10px"><label class="wide">받는 사람 이메일 (메일로 보낼 때)<input id="svMail" type="email" value="${esc(LS.get('tt_sv_mail',''))}" placeholder="예) office@회사.com"></label></div>
  <div class="row" style="margin-top:12px"><button class="btn yel" type="button" id="svSend" style="flex:1 1 220px;min-height:52px;font-size:17px">📤 카톡·메일로 보내기</button><button class="btn" type="button" id="svSave" style="flex:1 1 160px">엑셀 파일로 저장</button></div>
  <p class="sv-hint" id="svSendHint">${IN_CLAUDE?'Claude 화면 안에서는 바로 보내기가 막혀 있어 파일로 저장돼요. 앱 주소에서 열면 카톡·메일 앱이 바로 떠요.':'누르면 폰의 공유 창이 떠요. 카카오톡이나 메일 앱을 고르면 엑셀 파일이 첨부된 채로 보내져요.'}</p></div>`}
 $('#svBody').innerHTML=h;$('#svPrev').disabled=step===0;$('#svNext').textContent=step===STEPS.length-1?'처음으로':step===STEPS.length-2?'마지막: 사진·서명 →':'다음 →';
 if(step===0){histRender();pfEditor()}if(step===STEPS.length-1){phRender();sigSetup('who','#sgWho');sigSetup('conf','#sgConf')}
 $$('#svBody textarea').forEach(autoGrow)}
const autoGrow=t=>{t.style.height='auto';t.style.height=Math.min(400,t.scrollHeight+2)+'px'};
/* 입력 반영 (다시 그리지 않고 값만) */
let svT;const quietSave=()=>{clearTimeout(svT);svT=setTimeout(()=>{dsave();const done=SUBS.filter(filled).length;$('#svBar').style.width=Math.round(done/SUBS.length*100)+'%';$('#svPct').textContent=`${done} / ${SUBS.length} 항목 작성`;$('#svSite').textContent=(D.info.site||'현장명 미입력')+' · '+(D.info.date||'')},250)};
$('#svBody').addEventListener('input',e=>{const t=e.target;if(t.dataset.f){const[id,ri,ci]=t.dataset.f.split('|');D.v[id][+ri][+ci]=t.value;const u=SUBS.find(x=>x.id===id);u.cols.forEach((c,k)=>{if(c.calc){const el=$(`[data-calc="${id}|${ri}|${k}"]`);if(el)el.value=c.calc(D.v[id][+ri])||''}});if(t.tagName==='TEXTAREA')autoGrow(t);quietSave()}
 else if(t.dataset.line){D.v[t.dataset.line]=t.value;autoGrow(t);quietSave()}else if(t.dataset.memo){D.memo[t.dataset.memo]=t.value;autoGrow(t);quietSave()}else if(t.dataset.etc){const[id,ri,ci]=t.dataset.etc.split('|');D.v[id][+ri][+ci]=t.value;t.closest('.chips').querySelectorAll('button').forEach(x=>x.className='');quietSave()}else if(t.dataset.info){D.info[t.dataset.info]=t.value;quietSave()}else if(t.id==='svMail')LS.set('tt_sv_mail',t.value)});
$('#svBody').addEventListener('click',e=>{const b=e.target.closest('button,a[data-goto]');if(!b)return;
 const pk=b.closest('[data-pick]');if(pk&&b.dataset.n!=null){const[id,ri,ci]=pk.dataset.pick.split('|');const u=SUBS.find(x=>x.id===id);const row=D.v[id][+ri];row[+ci]=b.dataset.n;const st=(profOf(D.info.site).staff||[]).find(x=>x.n===b.dataset.n);const pi=u.cols.findIndex(c=>c.n==='직급');if(pi>=0&&st&&st.p)row[pi]=st.p;dsave();render();return}
 const pc=b.closest('[data-pickc]');if(pc&&b.dataset.n!=null){const[id,ri,ci]=pc.dataset.pickc.split('|');D.v[id][+ri][+ci]=b.dataset.n;dsave();render();return}
 if(b.dataset.load){const u=SUBS.find(x=>x.id===b.dataset.load);const p=profOf(D.info.site);const list=LOADERS[u.id].fn(p);if(!list.length)return toast('현장 정보에 해당 명단이 없어요');const have=new Set(D.v[u.id].map(r=>r[0]).filter(Boolean));const rows=D.v[u.id].filter(r=>r.some(x=>x));list.forEach(o=>{if(have.has(o['성명']))return;rows.push(u.cols.map(c=>o[c.n]??''))});D.v[u.id]=rows.length?rows:[blankRow(u)];dsave();render();toast(`${list.length}명을 넣었어요`);return}
 if(b.dataset.site!=null){pickSite(b.dataset.site);return}
 const chip=b.closest('[data-chip]');if(chip&&b.dataset.o!=null){const[id,ri,ci]=chip.dataset.chip.split('|');const cur=D.v[id][+ri][+ci];const v=cur===b.dataset.o?'':b.dataset.o;D.v[id][+ri][+ci]=v;chip.querySelectorAll('button').forEach(x=>{const on=x.dataset.o===v;x.className=on?'on'+(BAD.includes(v)?' bad':''):''});const et=chip.querySelector('.chip-etc');if(et)et.value='';quietSave();return}
 const ic=b.closest('[data-infochip]');if(ic){D.info[ic.dataset.infochip]=b.dataset.o;ic.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));quietSave();return}
 if(b.dataset.na){D.na[b.dataset.na]=!D.na[b.dataset.na];dsave();const u=SUBS.find(x=>x.id===b.dataset.na);$('#sub-'+u.id).outerHTML=subHTML(u);render();return}
 if(b.dataset.quick){const u=SUBS.find(x=>x.id===b.dataset.quick);D.v[u.id].forEach(r=>r[u.quick.col]=u.quick.val);dsave();render();toast('모두 표시했어요. 다른 것만 바꾸세요');return}
 if(b.dataset.addrow){const u=SUBS.find(x=>x.id===b.dataset.addrow);D.v[u.id].push(blankRow(u));dsave();render();return}
 if(b.dataset.delrow){const[id,ri]=b.dataset.delrow.split('|');D.v[id].splice(+ri,1);dsave();render();return}
 if(b.dataset.goto){e.preventDefault();const u=SUBS.find(x=>x.id===b.dataset.goto);step=u.si+1;render();setTimeout(()=>$('#sub-'+u.id)?.scrollIntoView({behavior:'smooth',block:'start'}),50);return}
 if(b.dataset.sgclr){const c=$(b.dataset.sgclr==='who'?'#sgWho':'#sgConf');c.getContext('2d').clearRect(0,0,c.width,c.height);sigs[b.dataset.sgclr]=null;return}
 if(b.id==='svNew'){if(!b.dataset.s){b.dataset.s=1;b.textContent='한 번 더 누르면 모두 비워요';setTimeout(()=>{if(b.isConnected){delete b.dataset.s;b.textContent='새 점검 시작 (모두 비우기)'}},3000);return}const keep={site:D.info.site,who:D.info.who};D=fresh();Object.assign(D.info,keep);photos=[];sigs={who:null,conf:null};dsave();render();toast('새 점검을 시작했어요');return}
 const pw=b.closest('[data-pickwho]');if(pw&&b.dataset.n!=null){D.info.who=b.dataset.n;LS.set('tt_sv_who',b.dataset.n);dsave();render();return}
 const pcf=b.closest('[data-pickconf]');if(pcf&&b.dataset.n!=null){D.info.conf=b.dataset.n;dsave();render();return}
 if(b.id==='pfImp'){T.pickFiles(false,'.json',async fs=>{try{const j=JSON.parse(await fs[0].text());const arr=j.sites||j;if(!Array.isArray(arr))throw 0;const map=new Map(PROF.sites.map(x=>[x.name,x]));arr.forEach(x=>{if(x&&x.name)map.set(x.name,{name:String(x.name),aliases:x.aliases||[],staff:(x.staff||[]).map(y=>({n:String(y.n||''),p:String(y.p||''),w:String(y.w||'')})).filter(y=>y.n),insp:(x.insp||[]).map(y=>({n:String(y.n||''),m:(y.m||[]).map(Number).filter(v=>v>=1&&v<=12),note:String(y.note||'')})).filter(y=>y.n),cust:(x.cust||[]).map(String),health:(x.health||[]).map(String),memo:String(x.memo||'')})});PROF={sites:[...map.values()]};LS.set('tt_sv_prof',PROF);applyRows();dsave();render();toast(`현장 ${arr.length}곳 정보를 넣었어요`)}catch(e){toast('현장 정보 파일이 아니에요')}});return}
 if(b.id==='pfExp'){save(`현장정보_${ymd(today,'')}.json`,JSON.stringify({app:'ttukttak-sites',v:1,sites:PROF.sites},null,1));return}
 if(b.id==='pfAdd'){const n='새 현장 '+(PROF.sites.length+1);PROF.sites.push({name:n,aliases:[],staff:[],insp:[],cust:[],health:[],memo:''});LS.set('tt_sv_prof',PROF);render();setTimeout(()=>{const sel=$('#pfSel');if(sel){sel.value=String(PROF.sites.length-1);pfEditor();sel.closest('details').open=true}},30);return}
 if(b.id==='pfSave'){pfSave();return}if(b.id==='pfDel'){const i=+$('#pfSel').value;if(!b.dataset.s){b.dataset.s=1;b.textContent='한 번 더 누르면 삭제';return}PROF.sites.splice(i,1);LS.set('tt_sv_prof',PROF);render();toast('현장을 지웠어요');return}
 if(b.id==='svLoadPrev'){loadPrev();return}
 if(b.id==='svPhoto'){T.pickFiles(true,'image/*',async fs=>{for(const f of fs){photos.push({f,cap:'',url:URL.createObjectURL(f)})}phRender()});return}
 if(b.id==='svSend'){send(true);return}if(b.id==='svSave'){send(false);return}});
$('#svSteps').addEventListener('click',e=>{const b=e.target.closest('[data-step]');if(b){step=+b.dataset.step;render();window.scrollTo({top:sec.offsetTop-10,behavior:'smooth'})}});
$('#svPrev').onclick=()=>{step--;render();window.scrollTo({top:sec.offsetTop-10})};
$('#svNext').onclick=()=>{step=step===STEPS.length-1?0:step+1;render();window.scrollTo({top:sec.offsetTop-10})};
/* 현장 선택·편집 */
function pickSite(name){D.info.site=name;LS.set('tt_sv_lastsite',name);applyRows();const p=profOf(name);const dl=$('#svStaffList');if(dl)dl.innerHTML=(p&&p.staff||[]).map(x=>`<option value="${esc(x.n)}">${esc(x.p||'')}</option>`).join('');dsave();render();toast(`${name} 현장으로 맞췄어요`)}
function pfEditor(){const el=$('#pfEd');if(!el)return;const i=+($('#pfSel')?.value);const x=PROF.sites[i];if(!x){el.innerHTML='';return}
 el.innerHTML=`<div class="sv-f" style="margin-top:8px"><label class="wide">현장 이름<input id="pfName" value="${esc(x.name)}"></label><label class="wide">직원 <span class="mute">— 한 줄에 한 명: 이름 직급 근무형태</span><textarea id="pfStaff" style="min-height:120px" placeholder="정승원 관리소장
유동석 주임 3교대">${esc((x.staff||[]).map(y=>[y.n,y.p,y.w].filter(Boolean).join(' ')).join('\n'))}</textarea></label><label class="wide">정기점검 <span class="mute">— 한 줄에 하나: 점검명 | 예정월(쉼표) | 메모</span><textarea id="pfInsp" style="min-height:140px" placeholder="소방시설 자체점검 | 6,12 | 작동 6월·종합 12월">${esc((x.insp||[]).map(y=>[y.n,(y.m||[]).join(','),y.note].join(' | ').replace(/( \| )+$/,'')).join('\n'))}</textarea></label><label class="wide">고객사 담당자 <span class="mute">— 한 줄에 한 명</span><textarea id="pfCust" placeholder="대리 최대형 (KD로직스)">${esc((x.cust||[]).join('\n'))}</textarea></label><label class="wide">특수건강검진 대상 <span class="mute">— 이름을 쉼표로</span><input id="pfHealth" value="${esc((x.health||[]).join(', '))}"></label></div><div class="row" style="margin-top:10px"><button class="btn yel" type="button" id="pfSave">저장</button><button class="btn" type="button" id="pfDel" style="border-color:var(--red);color:var(--red)">이 현장 지우기</button></div>`;
 $('#pfSel').onchange=pfEditor}
function pfSave(){const i=+$('#pfSel').value;const x=PROF.sites[i];if(!x)return;const old=x.name;x.name=$('#pfName').value.trim()||old;x.staff=$('#pfStaff').value.split('\n').map(l=>l.trim().split(/\s+/)).filter(a=>a[0]).map(a=>({n:a[0],p:a[1]||'',w:a.slice(2).join(' ')}));x.insp=$('#pfInsp').value.split('\n').map(l=>l.split('|').map(t=>t.trim())).filter(a=>a[0]).map(a=>({n:a[0],m:(a[1]||'').split(/[,\s]+/).map(Number).filter(v=>v>=1&&v<=12),note:a[2]||''}));x.cust=$('#pfCust').value.split('\n').map(t=>t.trim()).filter(Boolean);x.health=$('#pfHealth').value.split(/[,\n]/).map(t=>t.trim()).filter(Boolean);x.edited=true;LS.set('tt_sv_prof',PROF);if(D.info.site===old)D.info.site=x.name;applyRows();dsave();render();toast('현장 정보를 저장했어요')}
/* 지난 기록 */
const hist=()=>LS.get('tt_sv_hist',[]);
function histRender(){const H=hist();$('#svHist').innerHTML=H.length?H.slice(0,10).map((h,i)=>`<div class="it"><span class="nm"><b>${esc(h.site)}</b> · ${esc(h.date)}<br><span class="small mute">${esc(h.who||'')} · 조치 계획 ${h.plan.length}건${h.bad?` · 미흡 ${h.bad}건`:''}</span></span></div>`).join(''):'<p class="mute small">보내거나 저장한 점검이 여기에 쌓여요.</p>'}
function loadPrev(){const site=(D.info.site||'').trim();if(!site)return toast('현장명을 먼저 적어 주세요');const h=hist().find(x=>x.site===site);if(!h||!h.plan.length){$('#svPrevInfo').textContent=`"${site}"의 지난 조치 계획 기록이 없어요.`;return}const rows=h.plan.map(p=>[`[${h.date} 지적] ${p[0]}${p[2]?` (담당 ${p[2]})`:''}`,'','']);const cur=D.v.s1a.filter(r=>r.some(x=>x));D.v.s1a=[...rows,...cur];if(D.v.s1a.length<3)while(D.v.s1a.length<3)D.v.s1a.push(['','','']);dsave();$('#svPrevInfo').textContent=`${h.date} 점검의 조치 계획 ${rows.length}건을 1번 항목에 넣었어요. 이행 여부만 눌러 주세요.`;toast('지난 지적사항을 불러왔어요')}
/* 사진 */
function phRender(){const el=$('#svPh');if(!el)return;el.innerHTML=photos.map((p,i)=>`<div><img src="${p.url}" alt=""><input data-cap="${i}" value="${esc(p.cap)}" placeholder="사진 설명"><button class="ib" type="button" data-phx="${i}" style="width:100%;border-radius:0;min-height:36px">삭제</button></div>`).join('');el.oninput=e=>{const t=e.target;if(t.dataset.cap!=null)photos[+t.dataset.cap].cap=t.value};el.onclick=e=>{const b=e.target.closest('[data-phx]');if(b){photos.splice(+b.dataset.phx,1);phRender()}}}
/* 서명 */
function sigSetup(k,sel){const c=$(sel);if(!c)return;const x=c.getContext('2d');x.lineCap='round';x.lineJoin='round';x.lineWidth=5;x.strokeStyle='#101418';if(sigs[k]){const im=new Image();im.onload=()=>x.drawImage(im,0,0);im.src=sigs[k]}let dn=false;const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
 c.onpointerdown=e=>{e.preventDefault();dn=true;c.setPointerCapture(e.pointerId);const[a,b]=pos(e);x.beginPath();x.moveTo(a,b)};c.onpointermove=e=>{if(!dn)return;const[a,b]=pos(e);x.lineTo(a,b);x.stroke()};c.onpointerup=c.onpointercancel=()=>{if(dn){dn=false;sigs[k]=c.toDataURL('image/png')}}}
/* ---------- 엑셀 만들기 (ExcelJS: 서식·테두리·사진·서명 포함) ---------- */
const NAVY='FF1F3864',SECF='FFD9E1F2',HEAD='FF2F5597',LAB='FFF2F2F2';
const bd={style:'thin',color:{argb:'FF8C8C8C'}};const BORDER={top:bd,left:bd,bottom:bd,right:bd};
const toB64=b=>new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(b)});
async function shrink(f,max=1400){const b=await createImageBitmap(f);const s=Math.min(1,max/Math.max(b.width,b.height));const c=document.createElement('canvas');c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);return{url:c.toDataURL('image/jpeg',.82),w:c.width,h:c.height}}
async function buildXlsx(){await loadScript(EXJS);const wb=new ExcelJS.Workbook();wb.creator='뚝딱 오피스';const ws=wb.addWorksheet('점검표',{pageSetup:{paperSize:9,orientation:'portrait',fitToPage:true,fitToWidth:1,fitToHeight:0,horizontalCentered:true,margins:{left:0.35,right:0.35,top:0.45,bottom:0.45,header:0.2,footer:0.2}},views:[{showGridLines:false}]});
 const N=12;ws.columns=Array.from({length:N},()=>({width:8.6}));ws.headerFooter.oddFooter=`&L${(D.info.site||'').replace(/&/g,'&&')} 현장 정기 방문 점검표&R&P / &N`;
 let r=1;const F=(o={})=>({name:'맑은 고딕',size:o.s||10,bold:!!o.b,color:{argb:o.c||'FF000000'}});
 const put=(row,c1,c2,val,o={})=>{if(c2>c1)ws.mergeCells(row,c1,row,c2);const cell=ws.getCell(row,c1);cell.value=val??'';cell.font=F(o);cell.alignment={vertical:'middle',horizontal:o.h||'center',wrapText:true};for(let c=c1;c<=c2;c++){const x=ws.getCell(row,c);if(o.fill)x.fill={type:'pattern',pattern:'solid',fgColor:{argb:o.fill}};if(!o.nob)x.border=BORDER}};
 const lines=(txt,chars)=>String(txt||'').split('\n').reduce((s,l)=>s+Math.max(1,Math.ceil([...l].reduce((a,ch)=>a+(ch.charCodeAt(0)>255?2:1),0)/Math.max(4,chars))),0);
 const height=(cells)=>Math.max(24,Math.max(...cells.map(([t,span])=>lines(t,span*8.6*1.05)))*15+8);
 // 제목 + 결재란
 put(r,1,8,'현장 정기 방문 점검표',{s:20,b:1,c:'FFFFFFFF',fill:NAVY});['담당','부서장','대표이사'].forEach((t,i)=>put(r,9+i,9+i,t,{b:1,fill:LAB}));ws.getRow(r).height=26;r++;
 put(r,1,8,`${D.info.site||''}   ·   ${D.info.date||''}   ·   ${D.info.kind||''} 방문`,{s:12,b:1,fill:'FFE8EDF7'});[9,10,11].forEach(c=>put(r,c,c,''));ws.getRow(r).height=46;r++;r++;
 [['현장명',D.info.site,'방문일',D.info.date,'방문 구분',D.info.kind],['점검자',D.info.who,'현장 확인자',D.info.conf,'작성 항목',`${SUBS.filter(filled).length} / ${SUBS.length}`]].concat(dueOf(profOf(D.info.site)).length?[]:[]).forEach(row=>{put(r,1,2,row[0],{b:1,fill:LAB});put(r,3,4,row[1]);put(r,5,6,row[2],{b:1,fill:LAB});put(r,7,8,row[3]);put(r,9,10,row[4],{b:1,fill:LAB});put(r,11,12,row[5]);ws.getRow(r).height=24;r++});{const due=dueOf(profOf(D.info.site));if(due.length){put(r,1,2,`${visitMonth()}월 예정 점검`,{b:1,fill:LAB});put(r,3,N,due.map(i=>i.n+(i.note?` (${i.note})`:'')).join(' / '),{h:'left'});ws.getRow(r).height=Math.max(24,lines(due.map(i=>i.n).join(' / '),(N-2)*8.6)*15+8);r++}}r++;
 for(const s of SEC){put(r,1,N,s.t,{s:12,b:1,c:'FFFFFFFF',fill:NAVY,h:'left'});ws.getRow(r).height=24;r++;
  for(const u of s.subs){if(s.subs.length>1||u.t!==s.t){put(r,1,N,u.t,{b:1,fill:SECF,h:'left'});ws.getRow(r).height=22;r++}
   if(D.na[u.id]){put(r,1,N,'해당 없음',{c:'FF7F7F7F'});ws.getRow(r).height=22;r++;continue}
   if(u.lines){const t=(D.v[u.id]||'')+((D.memo||{})[u.id]?'\n'+D.memo[u.id]:'');put(r,1,N,t,{h:'left'});ws.getRow(r).height=Math.max(60,lines(t,N*8.6)*15+10);r++;continue}
   const labW=u.rows?3:0,total=u.cols.reduce((a,c)=>a+c.w,0),avail=N-labW;let spans=u.cols.map(c=>Math.max(1,Math.round(c.w/total*avail)));let diff=avail-spans.reduce((a,b)=>a+b,0);for(let i=spans.length-1;diff!==0;i=(i-1+spans.length)%spans.length){if(diff>0){spans[i]++;diff--}else if(spans[i]>1){spans[i]--;diff++}}
   let c=1;if(labW){put(r,1,labW,'항목',{b:1,c:'FFFFFFFF',fill:HEAD});c=labW+1}u.cols.forEach((col,k)=>{put(r,c,c+spans[k]-1,col.n,{b:1,c:'FFFFFFFF',fill:HEAD});c+=spans[k]});ws.getRow(r).height=22;r++;
   const rowsData=D.v[u.id].filter((row,ri)=>u.rows||row.some(x=>String(x).trim()))||[];const list=rowsData.length?rowsData:[blankRow(u)];
   const memoT=(D.memo||{})[u.id];
   list.forEach((row,ri0)=>{const ri=u.rows?ri0:ri0;let c=1;const cells=[];if(labW){put(r,1,labW,u.rows[ri],{b:1,fill:LAB});cells.push([u.rows[ri],labW]);c=labW+1}
    u.cols.forEach((col,k)=>{let v=col.calc?col.calc(row):(row[k]??'');if(col.type==='date'&&v){const d=pdate(v);if(d)v=`${d.getFullYear()}.${d.getMonth()+1}.${d.getDate()}`}const isBad=col.opts&&BAD.includes(v);put(r,c,c+spans[k]-1,v,{h:col.w>=4?'left':'center',c:isBad?'FFC00000':undefined,b:isBad});cells.push([v,spans[k]]);c+=spans[k]});ws.getRow(r).height=height(cells);r++});if(memoT&&String(memoT).trim()){put(r,1,2,'기타 사항',{b:1,fill:LAB});put(r,3,N,memoT,{h:'left'});ws.getRow(r).height=Math.max(24,lines(memoT,(N-2)*8.6)*15+8);r++}}
  r++}
 // 서명
 put(r,1,N,'확인 서명',{s:12,b:1,c:'FFFFFFFF',fill:NAVY,h:'left'});ws.getRow(r).height=24;r++;
 put(r,1,2,'점검자',{b:1,fill:LAB});put(r,3,6,D.info.who||'');put(r,7,8,'현장 확인자',{b:1,fill:LAB});put(r,9,12,D.info.conf||'');ws.getRow(r).height=24;r++;
 put(r,1,6,'');put(r,7,12,'');ws.getRow(r).height=70;
 for(const[k,c0]of[['who',0],['conf',6]]){if(sigs[k]){const id=wb.addImage({base64:sigs[k],extension:'png'});ws.addImage(id,{tl:{col:c0+1.5,row:r-1+0.08},ext:{width:180,height:72}})}}
 r+=2;put(r,1,N,`작성: 뚝딱 오피스 · ${new Date().toLocaleString('ko-KR')}`,{s:8,c:'FF999999',nob:1,h:'right'});
 // 사진 시트
 if(photos.length){const ps=wb.addWorksheet('사진',{pageSetup:{paperSize:9,orientation:'portrait',fitToPage:true,fitToWidth:1,fitToHeight:0},views:[{showGridLines:false}]});ps.columns=[{width:46},{width:2},{width:46}];ps.mergeCells('A1:C1');const t=ps.getCell('A1');t.value=`${D.info.site||''} 현장 사진 (${D.info.date||''})`;t.font=F({s:14,b:1,c:'FFFFFFFF'});t.fill={type:'pattern',pattern:'solid',fgColor:{argb:NAVY}};t.alignment={vertical:'middle',horizontal:'center'};ps.getRow(1).height=30;
  let pr=3;for(let i=0;i<photos.length;i++){const p=photos[i];const im=await shrink(p.f);const col=i%2===0?0:2;const W=320,H=Math.round(W*im.h/im.w);const Hc=Math.min(H,260);const id=wb.addImage({base64:im.url,extension:'jpeg'});ps.addImage(id,{tl:{col:col+0.05,row:pr-1+0.05},ext:{width:Math.round(Hc*im.w/im.h),height:Hc}});ps.getRow(pr).height=Math.max(ps.getRow(pr).height||0,Hc*0.78);const cap=ps.getCell(pr+1,col+1);cap.value=`${i+1}. ${p.cap||''}`;cap.font=F({s:10});cap.alignment={horizontal:'center',vertical:'middle',wrapText:true};cap.border=BORDER;ps.getRow(pr+1).height=22;if(i%2===1)pr+=3}}
 const buf=await wb.xlsx.writeBuffer();return new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
async function send(share){const btn=share?$('#svSend'):$('#svSave');const old=btn.textContent;btn.disabled=true;btn.textContent='엑셀 만드는 중…';try{
 const blob=await buildXlsx();const name=`${(D.info.site||'현장').replace(/[\\/:*?"<>|]/g,'_')} 정기방문 점검표 ${String(D.info.date||ymd(today)).replace(/-/g,'.')}.xlsx`;
 // 기록 저장
 const bad=SUBS.reduce((s,u)=>s+(u.lines||D.na[u.id]?0:D.v[u.id].reduce((a,r)=>a+u.cols.filter((c,k)=>c.opts&&BAD.includes(r[k])).length,0)),0);
 const H=hist().filter(h=>!(h.site===D.info.site&&h.date===D.info.date));H.unshift({site:D.info.site||'',date:D.info.date||'',who:D.info.who||'',plan:(D.v.s11a||[]).filter(r=>r[0]).map(r=>[r[0],r[1],r[2]]),bad,at:Date.now()});LS.set('tt_sv_hist',H.slice(0,40));
 const sites=new Set(LS.get('tt_sv_sites',[]));if(D.info.site)sites.add(D.info.site);LS.set('tt_sv_sites',[...sites]);
 const subject=`[현장 점검] ${D.info.site||''} ${D.info.date||''} 정기방문 점검표`;const body=`${D.info.site||''} 현장 정기방문 점검 결과를 보내드립니다.\n\n· 방문일: ${D.info.date||''}\n· 점검자: ${D.info.who||''}\n· 현장 확인자: ${D.info.conf||''}\n· 미흡·미비 표시: ${bad}건\n· 조치 계획: ${(D.v.s11a||[]).filter(r=>r[0]).length}건\n\n자세한 내용은 첨부한 엑셀 파일을 확인해 주세요.`;
 if(share&&!IN_CLAUDE){const file=new File([blob],name,{type:blob.type});if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:subject,text:body});toast('보냈어요');return}catch(e){if(e&&e.name==='AbortError'){toast('보내기를 취소했어요');return}}}
  await save(name,blob);const mail=($('#svMail')?.value||'').trim();const hint=$('#svSendHint');if(hint)hint.innerHTML=`이 기기는 파일을 바로 공유할 수 없어서 엑셀을 내려받았어요. ${mail?`<a href="mailto:${encodeURIComponent(mail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}">메일 쓰기 창 열기</a> 후 내려받은 파일을 첨부해 주세요.`:'메일이나 카톡에 내려받은 파일을 첨부해 주세요.'}`;return}
 await save(name,blob)}catch(e){console.error(e);toast('엑셀을 만들지 못했어요. 인터넷 연결을 확인해 주세요')}finally{btn.disabled=false;btn.textContent=old}}
if(profOf(D.info.site))applyRows();{const p=profOf(D.info.site);const dl=$('#svStaffList');if(dl&&p)dl.innerHTML=(p.staff||[]).map(x=>`<option value="${esc(x.n)}">${esc(x.p||'')}</option>`).join('')}
render();

/* ---------- 메뉴 등록: '현장' 분류를 맨 앞(홈 다음)에 ---------- */
const ic='<path d="M9 3h6v3H9z"/><path d="M6 5h12v16H6z"/><path d="M9 11l2 2 4-4M9 17h6"/>';ICONS.visit=ic;
TOOLS.splice(1,0,{id:'visit',n:'현장 방문 점검',g:'현장',k:'현장 방문 점검 점검표 체크리스트 정기방문 순회 본사 담당자 지적사항 카톡 메일 보내기 아이이레',d:'현장 정기방문 점검표를 폰으로 작성하고 엑셀로 바로 보내요',ex:'현장 돌며 체크 → 사진·서명 → 카톡·메일로 엑셀 전송'});
const homeA=$('#nav a[data-id=home]');if(homeA){const g=document.createElement('div');g.className='grp';g.textContent='현장';const a=document.createElement('a');a.href='#visit';a.dataset.id='visit';a.innerHTML=`<svg viewBox="0 0 24 24">${ic}</svg>현장 방문 점검`;homeA.after(g,a)}
const all=$('#allTools');if(all){const h=document.createElement('h3');h.className='allg';h.textContent='현장 (아이이레서비스 현장 담당자용)';const box=document.createElement('div');box.className='allt';box.innerHTML=`<a href="#visit" style="border-color:var(--ink)"><svg viewBox="0 0 24 24">${ic}</svg><span><b>현장 방문 점검</b><small class="dd">현장 정기방문 점검표를 폰으로 작성하고 엑셀로 바로 보내요</small><small class="ee">예) 현장 돌며 체크 → 사진·서명 → 카톡·메일로 엑셀 전송</small></span></a>`;all.prepend(box);all.prepend(h)}
// 폰 하단 탭: 앱(Claude 밖)에선 AI 자리에 '점검'
const mq=$('.mnav [data-q=ai]');if(mq&&!IN_CLAUDE){mq.href='#visit';mq.dataset.q='visit';mq.innerHTML=`<svg viewBox="0 0 24 24">${ic}</svg>현장 점검`}
const fav=LS.get('tt_fav',[]);const sb=$('#t-visit .star');if(sb){const on=fav.includes('visit');sb.classList.toggle('on',on);sb.textContent=on?'★':'☆'}
T.svSetProf=(p,hq)=>{if(p)PROF=p;if(hq)HQ=hq;if(profOf(D.info.site))applyRows();const pp=profOf(D.info.site);const dl=$('#svStaffList');if(dl)dl.innerHTML=(pp&&pp.staff||[]).map(x=>`<option value="${esc(x.n)}">${esc(x.p||'')}</option>`).join('');render()};
T.svPick=n=>{pickSite(n)};
T.show();
}
