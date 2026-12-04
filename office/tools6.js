/* 뚝딱 오피스 — 시세 조사기에서 가져온 것: 2027 요율 · 인건비 원가·견적 계산 · 근무 패턴 보강 */
{
const T=window.TT;if(!T)throw new Error('core missing');
const {$,$$,esc,ymd,today,won,toast,save,toXlsx,bindDrop,TOOLS,ICONS}=T;
const main=document.querySelector('main');
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const IN_CLAUDE=window.parent!==window;
const WAGE_URL=IN_CLAUDE?'https://claude.ai/artifact/NS31KHppzcJ4Z8qyU92Fhp':'https://soneyn21-crypto.github.io/soneyn/wage/';
const MW={2026:10320,2027:10700};
const RATES={2026:{np:4.75,hi:3.595,ltc:13.14,ei:0.9,eis:0.25,ia:1.47},2027:{np:5.0,hi:3.595,ltc:13.90,ei:0.9,eis:0.25,ia:1.47}};

/* ---------- 1) 급여 계산기: 연도 선택(2026/2027) ---------- */
const pyM=$('#pyM');if(pyM){const card=pyM.closest('.card');const opts=card.querySelector('.opts');opts.insertAdjacentHTML('afterbegin','<label class="f">기준 연도<select id="pyY"><option value="2026">2026년</option><option value="2027">2027년</option></select></label>');
 const tb=$('#pyT');const r10=v=>Math.floor(v/10)*10;
 const calc=()=>{const R=RATES[$('#pyY').value];const M=+pyM.value||0,N=+$('#pyN').value||0,B=Math.max(0,M-N);const np=B*R.np/100,hi=B*R.hi/100,ltc=hi*R.ltc/100,ei=B*R.ei/100,eiC=B*(R.ei+(+$('#pyE').value))/100,ia=B*(+$('#pyI').value||0)/100;
  const rows=[['국민연금',np,np],['건강보험',hi,hi],['장기요양',ltc,ltc],['고용보험',ei,eiC],['산재보험',0,ia]];const tw=rows.reduce((s,r)=>s+r10(r[1]),0),tc=rows.reduce((s,r)=>s+r10(r[2]),0);
  tb.innerHTML=rows.map(r=>`<tr><td>${r[0]}</td><td class="num">${won(r10(r[1]))}</td><td class="num">${won(r10(r[2]))}</td></tr>`).join('')+`<tr><td><b>합계</b></td><td class="num"><b>${won(tw)}</b></td><td class="num"><b>${won(tc)}</b></td></tr>`;
  $('#pyNote').textContent=`${$('#pyY').value}년 요율 · 국민연금 ${R.np}%, 건강보험 ${R.hi}%, 장기요양 건강보험료의 ${R.ltc}%, 고용보험 ${R.ei}% · 보험료 기준 보수 ${won(B)}원 · 4대보험 뺀 금액 ${won(M-tw)}원(소득세 별도) · 회사 총 인건비 ${won(M+tc)}원/월`};
 ['#pyY','#pyM','#pyN','#pyE','#pyI'].forEach(s=>$(s).addEventListener('input',calc));calc();
 const lead=$('#t-pay .lead');if(lead)lead.textContent='월급에서 빠지는 4대보험, 수당, 퇴직금을 계산해요. 2026·2027년 요율을 고를 수 있어요(2027년은 국민연금 사업주·근로자 각 5.0%, 장기요양 건강보험료의 13.90%). 상·하한액과 소득세는 반영하지 않은 단순 계산이니 최종 금액은 급여 담당과 확인하세요.'}

/* ---------- 2) 근무표 패턴 보강 ---------- */
const shP=$('#shP');if(shP){const custom=shP.querySelector('option[value=custom]');[['주당비','3조 (주간·당직·비번)'],['주주야비','4일 주기 (주주야비)']].forEach(([v,n])=>{const o=document.createElement('option');o.value=v;o.textContent=n;shP.insertBefore(o,custom)})}

/* ---------- 3) 인건비 원가·견적 계산 ---------- */
const PAT={day:'주5일 일근 (8시간)',part:'단시간 (주5일)',gyeok:'24시간 격일 (감시·단속 승인)',dangbi:'24시간 당/비',jy:'주주야야비비',jdb:'주당비',jyb:'주야비',jjyb:'주주야비'};
const PRESET=[['관리소장','day'],['전기 시설기사','day'],['기계·일반 시설기사','day'],['교대 시설기사','jdb'],['냉동기사','day'],['소방안전관리자','day'],['안전관리자','day'],['경비원','gyeok'],['주차관리원','day'],['안내·컨시어지','day'],['미화원','day'],['미화원(단시간)','part']];
function legal(t,yr,o={}){const H=MW[yr];const P=[];
 if(t==='day')P.push(['기본급','월 209시간(주 40시간+주휴)',209*H]);
 else if(t==='part'){const d=o.h??4,w=d*5,mh=w*4.345*(w>=15?1.2:1);P.push(['기본급',`주 ${w}시간 × 4.345주${w>=15?' × 주휴 1.2':''}`,mh*H])}
 else if(t==='jdb'||t==='jyb'||t==='jjyb'){const cyc=t==='jjyb'?4:3,c=365/12/cyc,dh=8,nn=t==='jdb'?5:7,second=t==='jdb'?16:12,dc=t==='jjyb'?2:1,work=c*(dc*dh+second);P.push(['기본급','월 209시간',209*H]);P.push(['연장(1.5배)',`월 실근로 ${work.toFixed(1)}시간 중 173.8시간 초과분`,Math.max(0,work-173.8)*1.5*H]);P.push(['야간 가산','22~06시 × 0.5',c*nn*.5*H])}
 else if(t==='jy'){const c=365/12/6,work=c*2*(8+12);P.push(['기본급','월 209시간',209*H]);P.push(['연장(1.5배)',`월 실근로 ${work.toFixed(1)}시간 중 초과분`,Math.max(0,work-173.8)*1.5*H]);P.push(['야간 가산','22~06시 × 0.5',c*2*7*.5*H])}
 else{const rest=t==='gyeok'?10:6,night=4,work=(24-rest)*15.21,nh=night*15.21;if(t==='gyeok'){P.push(['실근로 임금',`(24−휴게 ${rest})시간 × 월 15.21회`,work*H]);P.push(['야간 가산','야간 4시간 × 0.5',nh*.5*H])}else{P.push(['기본급','월 209시간',209*H]);P.push(['연장(1.5배)',`(${work.toFixed(1)}−173.8)시간 × 1.5`,Math.max(0,work-173.8)*1.5*H]);P.push(['야간 가산','야간 4시간 × 0.5',nh*.5*H])}}
 return{parts:P,total:Math.ceil(P.reduce((a,b)=>a+b[2],0)/1000)*1000}}
const sec=document.createElement('section');sec.className='tool';sec.id='t-cost';sec.hidden=true;
sec.innerHTML=`<h2>인건비 원가·견적 계산 </h2><p class="lead">용역 견적·입찰가를 낼 때 씁니다. 직종과 인원, 근무형태를 고르면 최저임금 기준 법정 최소 급여(야간·연장 가산 포함)가 자동으로 들어가고, 연차수당·4대보험·퇴직충당·일반관리비·이윤·부가세를 더해 월·연 계약금액을 계산해요. 실제 주는 급여를 알면 1인 월급여 칸에 직접 넣으세요.</p>
<div class="opts"><label class="f">기준 연도<select id="coY"><option value="2027">2027년</option><option value="2026">2026년</option></select></label><label class="f">직종 추가<select id="coAddSel">${PRESET.map((p,i)=>`<option value="${i}">${p[0]}</option>`).join('')}<option value="x">직접 입력</option></select></label><button class="btn" id="coAdd" type="button">+ 인원 추가</button><button class="btn" id="coPostBtn" type="button">24시간 포스트로 인원 계산</button></div>
<div class="card" id="coPost" hidden style="margin-bottom:14px"><b>24시간 자리(포스트)가 몇 개인가요?</b><div class="opts"><label class="f">직종<select id="coPR">${PRESET.map((p,i)=>`<option value="${i}">${p[0]}</option>`).join('')}</select></label><label class="f">포스트 수<input type="number" id="coPC" value="1" min="1" style="width:100px"></label><label class="f">근무형태<select id="coPP"><option value="2|gyeok">격일·당/비 (포스트당 2명)</option><option value="3|jdb">주당비·주야비·주주야야비비 (포스트당 3명)</option><option value="4|jjyb">주주야비 (포스트당 4명)</option><option value="4.2|day">4조 3교대 (포스트당 4.2명)</option></select></label><button class="btn pri" id="coPAdd" type="button">원가표에 추가</button></div><p class="small mute" id="coPOut"></p></div>
<div class="scroll" style="max-height:none"><table><thead><tr><th>직종</th><th>근무형태</th><th class="num">인원</th><th class="num">1인 월급여</th><th class="num">월 노무비 소계</th><th></th></tr></thead><tbody id="coT"></tbody></table></div>
<div class="big" id="coBig" style="margin-top:14px"></div>
<div class="msg" id="coYoy"></div>
<details style="margin:10px 0"><summary style="cursor:pointer;font-weight:700;min-height:44px;display:flex;align-items:center">요율·간접비 설정 (연도에 맞춰 자동, 직접 수정 가능)</summary><div class="opts" id="coRates"></div><p class="small mute">산재보험은 평균요율이 기본값이에요. 사업장 실제 요율로 바꾸면 정확해져요. 2027년 고용·산재보험은 발표 전이라 2026년 값을 썼어요.</p></details>
<div class="row"><button class="btn yel" id="coXls" type="button">엑셀로 저장</button><button class="btn" id="coCopy" type="button">결과 글로 복사</button><a class="btn" id="coWage" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;text-decoration:none">📍 주변 인건비 시세 보기 (시세 조사기)</a></div>
<details style="margin-top:14px"><summary style="cursor:pointer;font-weight:700;min-height:44px;display:flex;align-items:center">법정 최소 급여는 어떻게 계산하나요?</summary><div id="coHow" class="small" style="line-height:1.8"></div></details>`;
main.appendChild(sec);$('#coWage').href=WAGE_URL;
const st=LS.get('tt_cost',null)||{yr:'2027',rows:[{n:'관리소장',t:'day',q:1,w:null},{n:'전기 시설기사',t:'day',q:1,w:null},{n:'경비원',t:'gyeok',q:2,w:null},{n:'미화원',t:'day',q:2,w:null}],ind:{an:4.78,ret:8.33,exp:0,ga:5,pr:10,vat:10},rates:null};
$('#coY').value=st.yr;
const rates=()=>st.rates&&st.rates._y===st.yr?st.rates:(st.rates={...RATES[st.yr],_y:st.yr});
const unit=r=>r.w!=null&&r.w!==''?+r.w:legal(r.t,st.yr).total;
function calc(yr=st.yr,R=rates()){const I=st.ind;const ins=(R.np+R.hi+R.hi*R.ltc/100+R.ei+R.eis+R.ia)/100;let L=0,heads=0;const lines=st.rows.map(r=>{const W=r.w!=null&&r.w!==''?+r.w:legal(r.t,yr).total;const an=W*I.an/100,pay=W+an,sum=(pay+pay*ins+pay*I.ret/100)*(+r.q||0);L+=sum;heads+=+r.q||0;return{...r,W,an,ins:pay*ins,ret:pay*I.ret/100,sum}});const E=I.exp*heads,G=(L+E)*I.ga/100,P=(L+E+G)*I.pr/100,sup=L+E+G+P,V=sup*I.vat/100;return{lines,L,E,G,P,sup,V,tot:sup+V,heads}}
function render(){LS.set('tt_cost',st);const c=calc();
 $('#coT').innerHTML=c.lines.map((l,i)=>`<tr><td><input data-i="${i}" data-k="n" value="${esc(l.n)}" aria-label="직종" style="min-width:120px"></td><td><select data-i="${i}" data-k="t" aria-label="근무형태">${Object.entries(PAT).map(([k,v])=>`<option value="${k}" ${k===l.t?'selected':''}>${v}</option>`).join('')}</select></td><td class="num"><input data-i="${i}" data-k="q" type="number" min="0" value="${l.q}" style="width:70px;text-align:right" aria-label="인원"></td><td class="num"><input data-i="${i}" data-k="w" type="number" step="1000" value="${l.w!=null&&l.w!==''?l.w:''}" placeholder="${won(legal(l.t,st.yr).total)}" style="width:130px;text-align:right" aria-label="1인 월급여"><br><span class="small mute">${l.w!=null&&l.w!==''?'직접 입력':'법정 최소 자동'}</span></td><td class="num"><b>${won(l.sum)}</b></td><td><button class="ib" data-x="${i}" type="button" aria-label="삭제">✕</button></td></tr>`).join('')||'<tr><td colspan="6" class="mute">위에서 직종을 골라 "+ 인원 추가"를 누르세요.</td></tr>';
 $('#coBig').innerHTML=`<div class="hl"><b>${won(c.tot)}</b>월 계약금액 (부가세 포함)</div><div><b>${won(c.tot*12)}</b>연간 (부가세 포함)</div><div><b>${won(c.L)}</b>노무비 계</div><div><b>${won(c.G+c.P)}</b>일반관리비+이윤</div><div><b>${c.heads}명</b>총 인원</div>`;
 const o=st.yr==='2027'?'2026':'2027';const R2={...RATES[o],ia:rates().ia,eis:rates().eis,ei:rates().ei};const c2=calc(o,R2);const d=st.yr==='2027'?c.tot-c2.tot:c2.tot-c.tot,base=st.yr==='2027'?c2.tot:c.tot;
 $('#coYoy').innerHTML=`<b>2026 → 2027년 인상 영향</b> · 같은 인원 기준 월 ${d>=0?'+':''}${won(d)}원, 연 ${d>=0?'+':''}${won(d*12)}원 (${base?(d/base*100).toFixed(1):0}%) <span class="small mute">· 최저임금 3.7%, 국민연금 사업주 4.75→5.0%, 장기요양 13.14→13.90% 반영 (직접 입력한 급여는 그대로)</span>`;
 const R=rates(),I=st.ind;const f=[['np','국민연금 사업주(%)',R],['hi','건강보험 사업주(%)',R],['ltc','장기요양(건강보험료 대비 %)',R],['ei','고용보험(%)',R],['eis','고용안정·직능(%)',R],['ia','산재보험(%)',R],['an','연차수당(급여 대비 %)',I],['ret','퇴직충당(%)',I],['exp','1인당 월 경비(원)',I],['ga','일반관리비(%)',I],['pr','이윤(%)',I],['vat','부가세(%)',I]];
 if(!$('#coRates').dataset.y||$('#coRates').dataset.y!==st.yr){$('#coRates').dataset.y=st.yr;$('#coRates').innerHTML=f.map(([k,l,o])=>`<label class="f">${l}<input type="number" step="0.01" data-r="${k}" value="${o[k]}" style="width:120px"></label>`).join('')}
 $('#coHow').innerHTML=`<p>${st.yr}년 최저임금 시급 ${won(MW[st.yr])}원으로 근무형태별 실근로시간을 계산해요.</p>`+Object.entries(PAT).map(([k,v])=>{const L=legal(k,st.yr);return`<p><b>${v}</b>: 월 ${won(L.total)}원 — ${L.parts.map(p=>`${p[0]} ${won(p[2])}원 (${p[1]})`).join(' + ')}</p>`}).join('')+'<p class="mute">격일 근무(감시·단속)는 고용노동부 승인을 받은 경우의 계산이에요. 퇴직금 대신 퇴직충당 8.33%(1/12), 연차수당은 15일 기준 약 4.78%로 잡았어요.</p>'}
$('#coT').addEventListener('change',e=>{const t=e.target;if(t.dataset.k==null)return;const r=st.rows[+t.dataset.i];const k=t.dataset.k;r[k]=k==='q'?Math.max(0,+t.value||0):k==='w'?(t.value===''?null:+t.value):t.value;render()});
$('#coT').addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(b){st.rows.splice(+b.dataset.x,1);render()}});
$('#coRates').addEventListener('change',e=>{const k=e.target.dataset.r;if(!k)return;const v=+e.target.value||0;if(k in st.ind)st.ind[k]=v;else rates()[k]=v;render()});
$('#coY').onchange=()=>{st.yr=$('#coY').value;render()};
$('#coAdd').onclick=()=>{const v=$('#coAddSel').value;if(v==='x')st.rows.push({n:'',t:'day',q:1,w:null});else{const p=PRESET[+v];st.rows.push({n:p[0],t:p[1],q:1,w:null})}render()};
$('#coPostBtn').onclick=()=>{$('#coPost').hidden=!$('#coPost').hidden};
const postOut=()=>{const[m]=$('#coPP').value.split('|');const n=Math.ceil((+$('#coPC').value||1)*+m*10)/10;$('#coPOut').textContent=`필요 인원 ${n}명 (포스트 ${+$('#coPC').value||1}개 × ${m}명)${String(n).includes('.')?' — 소수점은 대근·휴무 대체 인력 비율이에요':''}`};$('#coPC').oninput=postOut;$('#coPP').onchange=postOut;postOut();
$('#coPAdd').onclick=()=>{const[m,t]=$('#coPP').value.split('|');const p=PRESET[+$('#coPR').value];st.rows.push({n:p[0],t,q:Math.ceil((+$('#coPC').value||1)*+m),w:null});render();toast('원가표에 추가했어요')};
const txt=()=>{const c=calc();return[`[인건비 원가 · ${st.yr}년 기준]`,...c.lines.map((l,i)=>`${i+1}. [${l.n||'직종'}] ${PAT[l.t]} · ${l.q}명 · 1인 월 ${won(l.W)}원 · 월 소계 ${won(l.sum)}원`),`노무비 계 ${won(c.L)}원 / 경비 ${won(c.E)}원 / 일반관리비 ${won(c.G)}원 / 이윤 ${won(c.P)}원`,`월 합계 ${won(c.tot)}원 (부가세 포함) / 연 ${won(c.tot*12)}원`].join('\n')};
$('#coCopy').onclick=async()=>{try{await navigator.clipboard.writeText(txt());toast('복사했어요')}catch(e){toast('복사하지 못했어요')}};
$('#coXls').onclick=()=>{const c=calc();const rows=[['직종','근무형태','인원','1인 월급여','연차수당','4대보험','퇴직충당','월 노무비 소계'],...c.lines.map(l=>[l.n,PAT[l.t],+l.q,Math.round(l.W),Math.round(l.an),Math.round(l.ins),Math.round(l.ret),Math.round(l.sum)]),[],['노무비 계','','','','','','',Math.round(c.L)],['경비','','','','','','',Math.round(c.E)],['일반관리비','','','','','','',Math.round(c.G)],['이윤','','','','','','',Math.round(c.P)],['공급가액','','','','','','',Math.round(c.sup)],['부가세','','','','','','',Math.round(c.V)],['월 합계','','','','','','',Math.round(c.tot)],['연간 합계','','','','','','',Math.round(c.tot*12)]];save(`인건비원가_${st.yr}_${ymd(today,'')}.xlsx`,toXlsx([['원가',rows]]))};
render();

/* ---------- 큰 숫자 줄바꿈 방지 ---------- */
{const s2=document.createElement('style');s2.textContent='.big b{white-space:nowrap;font-size:clamp(20px,2.6vw,34px)}#coBig div:first-child{grid-column:1/-1}#coBig div:first-child b{font-size:clamp(28px,4vw,40px)}@media(max-width:600px){.big b{font-size:clamp(17px,5.4vw,24px)}#coBig div:first-child b{font-size:30px}}';document.head.appendChild(s2)}
/* ---------- 4) 메뉴·홈 등록 ---------- */
TOOLS.splice(TOOLS.findIndex(t=>t.id==='payslip'),0,{id:'cost',n:'인건비 원가·견적',g:'인사·급여',k:'원가 견적 입찰 투찰 인건비 용역 노무비 일반관리비 이윤 포스트 인원 산출 시세',d:'용역 견적·입찰가를 인원·근무형태로 계산해요',ex:'경비 2명(격일)+미화 2명 → 월 계약금액·연간 금액'});
ICONS.cost='<path d="M4 20V8l8-5 8 5v12z"/><path d="M9 20v-6h6v6M8 10h8"/>';
const payA=$('#nav a[data-id=payslip]');if(payA){const a=document.createElement('a');a.href='#cost';a.dataset.id='cost';a.innerHTML=`<svg viewBox="0 0 24 24">${ICONS.cost}</svg>인건비 원가·견적`;payA.before(a)}
// 홈 목록에 카드 추가
const allPay=[...$$('#allTools .allt a')].find(a=>a.getAttribute('href')==='#payslip');if(allPay){const a=document.createElement('a');a.href='#cost';a.innerHTML=`<svg viewBox="0 0 24 24">${ICONS.cost}</svg><span><b>인건비 원가·견적</b><small class="dd">용역 견적·입찰가를 인원·근무형태로 계산해요</small><small class="ee">예) 경비 2명(격일)+미화 2명 → 월 계약금액·연간 금액</small></span>`;allPay.before(a)}
// 💡 상자 + 사용법
const lead=sec.querySelector('.lead');const why=document.createElement('div');why.className='why-box';why.innerHTML='<span style="font-size:22px;line-height:1">💡</span><div><b>용역 견적·입찰가를 인원·근무형태로 계산해요</b><span>예) 경비 2명(격일)+미화 2명 → 월 계약금액·연간 금액</span></div>';lead.before(why);
const g=document.createElement('div');g.className='guide';g.innerHTML=['직종을 고르고 "+ 인원 추가" (24시간 자리는 "포스트로 인원 계산")','근무형태·인원을 맞춰요 — 급여를 알면 1인 월급여에 직접 입력','월·연 계약금액 확인 → 엑셀로 저장'].map((t,i)=>`<div class="gs"><b>${i+1}</b><span>${t}</span></div>`).join('');lead.after(g);
// 즐겨찾기 별
const h2=sec.querySelector('h2');const sb=document.createElement('button');sb.type='button';sb.className='star';sb.dataset.star='cost';sb.textContent='☆';sb.setAttribute('aria-label','즐겨찾기');h2.appendChild(sb);
// 설정 화면: 함께 쓰는 앱
const set=$('#t-settings .calcs');if(set)set.insertAdjacentHTML('beforeend',`<div class="card"><h3>함께 쓰면 좋은 앱</h3><p><b>시설 인건비 시세 조사기</b> — 건물명·주소를 넣으면 주변 시설·미화·경비·소장 인건비 시세를 보여 줘요. 원가 계산 전에 시세를 확인할 때 쓰세요.</p><a class="btn" href="${WAGE_URL}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;text-decoration:none">시세 조사기 열기</a></div>`);
T.show();
}
