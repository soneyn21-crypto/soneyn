/* 뚝딱 오피스 — 확장 도구 */
{
const T=window.TT;if(!T)throw new Error('core missing');
const {$,$$,esc,pad,ymd,pdate,today,won,safeName,baseName,extOf,toast,libOK,save,HANDLERS,readWB,aoa,toXlsx,preview,sheetOpts,kind,weekOf,HOL,korWon,bindDrop,loadScript}=T;
const main=document.querySelector('main');
const PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.min.js',PDFJSW='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js',QRJS='https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';
async function pdfjs(){if(window.pdfjsLib&&window.pdfjsWorker)return window.pdfjsLib;await loadScript(PDFJS);await loadScript(PDFJSW);window.pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJSW;return window.pdfjsLib}
async function openPdf(buf){const L=await pdfjs();return L.getDocument({data:new Uint8Array(buf.slice(0)),disableWorker:true,isEvalSupported:false}).promise}
function sec(id,title,lead,html){const s=document.createElement('section');s.className='tool';s.id='t-'+id;s.hidden=true;s.innerHTML=`<h2>${title}</h2><p class="lead">${lead}</p>${html}`;main.appendChild(s);s.querySelectorAll('.drop').forEach(bindDrop);return s}
const drop=(k,t,sub,o='')=>`<div class="drop" data-for="${k}" ${o}><b>${t}</b><span class="mute small" id="${k}Nm">${sub}</span></div>`;
const big=items=>`<div class="big">${items.map((x,i)=>`<div class="${i===0?'hl':''}"><b>${x[0]}</b>${x[1]}</div>`).join('')}</div>`;
const err=m=>`<div class="msg err">${esc(m)}</div>`;
const fontReady=()=>document.fonts&&document.fonts.load?Promise.all(['700 30px "Noto Sans KR"','400 20px "Noto Sans KR"','900 30px "Noto Sans KR"'].map(f=>document.fonts.load(f))).catch(()=>{}):Promise.resolve();
const canvasBlob=(c,type='image/jpeg',q=.9)=>new Promise(r=>c.toBlob(b=>r(b),type,q));
async function loadImg(f){return await createImageBitmap(f)}
const colOpts=h=>h.map(x=>`<option>${esc(x)}</option>`).join('');
const cbList=(h,name,checked=false)=>h.map((x,i)=>`<label class="chk" style="min-height:36px"><input type="checkbox" name="${name}" value="${i}" ${checked?'checked':''}> ${esc(x)}</label>`).join('');
async function oneSheet(f,stateObj,selSheet,after){try{stateObj.f=f;stateObj.wb=await readWB(f);$(selSheet).innerHTML=sheetOpts(stateObj.wb);after&&after()}catch(e){toast('파일을 읽지 못했어요')}}
const getSheet=(st,sel,head=1)=>aoa(st.wb.Sheets[$(sel).value||st.wb.SheetNames[0]],head);

/* ================= 중복 찾기 ================= */
const dd={};
sec('dedupe','중복 행 찾기·지우기','기준으로 삼을 열을 고르면(예: 이름+연락처) 똑같은 행을 찾아 표시하거나 지워 드립니다.',
`${drop('dedupe','엑셀·CSV 파일 끌어다 놓기','아직 없음')}
<div class="opts"><label class="f">시트<select id="ddS"></select></label><label class="f">처리 방법<select id="ddM"><option value="mark">중복 표시 열만 추가</option><option value="first">첫 번째만 남기고 지우기</option><option value="only">중복된 행만 모아 보기</option></select></label><label class="chk"><input type="checkbox" id="ddSp" checked> 띄어쓰기·대소문자 무시</label></div>
<div class="mute small">기준 열</div><div class="row" id="ddC" style="gap:4px 16px"></div>
<div class="row" style="margin-top:12px"><button class="btn pri" id="ddRun" type="button">실행</button></div><div id="ddOut"></div>`);
HANDLERS.dedupe=fs=>{$('#dedupeNm').textContent=fs[0].name;oneSheet(fs[0],dd,'#ddS',ddCols)};
function ddCols(){const{h}=getSheet(dd,'#ddS');$('#ddC').innerHTML=cbList(h,'ddc',true)}
$('#ddS').onchange=ddCols;
$('#ddRun').onclick=()=>{if(!dd.wb)return toast('파일을 넣어 주세요');const{h,rows}=getSheet(dd,'#ddS');const cols=$$('[name=ddc]:checked').map(x=>+x.value);if(!cols.length)return toast('기준 열을 하나 이상 골라 주세요');const norm=$('#ddSp').checked?v=>String(v).replace(/\s+/g,'').toLowerCase():v=>String(v);
 const cnt=new Map(),first=new Map();rows.forEach((r,i)=>{const k=cols.map(c=>norm(r[c]??'')).join('\u0001');cnt.set(k,(cnt.get(k)||0)+1);if(!first.has(k))first.set(k,i)});
 const key=r=>cols.map(c=>norm(r[c]??'')).join('\u0001');const m=$('#ddM').value;let H=h,out;
 if(m==='mark'){H=[...h,'중복 여부','같은 행 수'];out=rows.map((r,i)=>{const k=key(r),n=cnt.get(k);return[...r,n>1?(first.get(k)===i?'중복(원본)':'중복'):'',n>1?n:'']})}
 else if(m==='first')out=rows.filter((r,i)=>first.get(key(r))===i);else out=rows.filter(r=>cnt.get(key(r))>1).sort((a,b)=>key(a).localeCompare(key(b)));
 const dupRows=rows.filter(r=>cnt.get(key(r))>1).length,groups=[...cnt.values()].filter(n=>n>1).length;
 $('#ddOut').innerHTML=big([[dupRows,'중복에 걸린 행'],[groups,'중복 묶음'],[out.length,'결과 행']])+`<div class="row" style="margin-bottom:12px"><button class="btn yel" id="ddSave" type="button">엑셀로 저장</button></div>`+preview(H,out);
 $('#ddSave').onclick=()=>save(`${safeName(baseName(dd.f.name))}_중복정리.xlsx`,toXlsx([['결과',[H,...out]]]))};

/* ================= 데이터 정리 ================= */
const cl={};
const CLR=[['trim','앞뒤 공백·겹친 띄어쓰기 정리',true],['phone','전화번호 → 010-1234-5678',true],['date','날짜 → 2026-01-05',true],['biz','사업자번호 10자리 → 123-45-67890',false],['money','"12,000원" 같은 금액 → 숫자',false],['emptyRow','빈 행 지우기',true],['emptyCol','빈 열 지우기',false],['full','전각 문자(ＡＢＣ１２３) → 반각',false]];
sec('clean','데이터 형식 한 번에 정리','사람마다 다르게 적은 전화번호·날짜·공백을 한 형식으로 맞춥니다. 바뀐 칸 수를 보여 드리고, 원본 파일은 그대로 둡니다.',
`${drop('clean','엑셀·CSV 파일 끌어다 놓기','아직 없음')}
<div class="opts"><label class="f">시트<select id="clS"></select></label><label class="f">적용할 열<select id="clCol"><option value="">모든 열</option></select></label></div>
<div class="row" style="gap:4px 18px">${CLR.map(r=>`<label class="chk"><input type="checkbox" id="cl_${r[0]}" ${r[2]?'checked':''}> ${r[1]}</label>`).join('')}</div>
<div class="row" style="margin-top:12px"><button class="btn pri" id="clRun" type="button">정리하기</button></div><div id="clOut"></div>`);
HANDLERS.clean=fs=>{$('#cleanNm').textContent=fs[0].name;oneSheet(fs[0],cl,'#clS',clCols)};
function clCols(){const{h}=getSheet(cl,'#clS');$('#clCol').innerHTML='<option value="">모든 열</option>'+colOpts(h)}
$('#clS').onchange=clCols;
function fixPhone(v){const d=v.replace(/[^\d]/g,'');if(!/^0\d{8,10}$/.test(d)||v.replace(/[\d\s\-().]/g,'').length)return v;if(d.startsWith('02'))return d.length===9?`02-${d.slice(2,5)}-${d.slice(5)}`:`02-${d.slice(2,6)}-${d.slice(6)}`;if(d.length===11)return`${d.slice(0,3)}-${d.slice(3,7)}-${d.slice(7)}`;if(d.length===10)return`${d.slice(0,3)}-${d.slice(3,6)}-${d.slice(6)}`;return v}
function fixDate(v){const s=v.trim();let m;let y,mo,d;
 if((m=/^(\d{4})[.\-/년\s]+(\d{1,2})[.\-/월\s]+(\d{1,2})[.일\s]*$/.exec(s)))[y,mo,d]=[+m[1],+m[2],+m[3]];
 else if((m=/^(\d{2})[.\-/](\d{1,2})[.\-/](\d{1,2})\.?$/.exec(s)))[y,mo,d]=[2000+ +m[1],+m[2],+m[3]];
 else if((m=/^(20\d{2})(\d{2})(\d{2})$/.exec(s)))[y,mo,d]=[+m[1],+m[2],+m[3]];else return v;
 if(mo<1||mo>12||d<1||d>31)return v;return`${y}-${pad(mo)}-${pad(d)}`}
$('#clRun').onclick=()=>{if(!cl.wb)return toast('파일을 넣어 주세요');let{h,rows}=getSheet(cl,'#clS');const on=k=>$('#cl_'+k).checked;const ci=$('#clCol').value?h.indexOf($('#clCol').value):-1;let n=0;
 rows=rows.map(r=>h.map((_,i)=>{let v=String(r[i]??'');if(ci>=0&&i!==ci)return v;const o=v;
  if(on('full'))v=v.replace(/[！-～]/g,c=>String.fromCharCode(c.charCodeAt(0)-0xFEE0)).replace(/　/g,' ');
  if(on('trim'))v=v.replace(/[\s ]+/g,' ').trim();
  if(on('phone'))v=fixPhone(v);if(on('date'))v=fixDate(v);
  if(on('biz')){const d=v.replace(/[^\d]/g,'');if(d.length===10&&/^[\d\s-]+$/.test(v))v=`${d.slice(0,3)}-${d.slice(3,5)}-${d.slice(5)}`}
  if(on('money')&&/^[₩\s]*-?[\d,]+(\.\d+)?\s*원?$/.test(v)&&/[,원₩]/.test(v))v=v.replace(/[₩,원\s]/g,'');
  if(v!==o)n++;return v}));
 let H=h;if(on('emptyRow'))rows=rows.filter(r=>r.some(v=>String(v).trim()));
 if(on('emptyCol')){const keep=H.map((_,i)=>rows.some(r=>String(r[i]).trim()));H=H.filter((_,i)=>keep[i]);rows=rows.map(r=>r.filter((_,i)=>keep[i]))}
 const out=rows.map(r=>r.map((v,i)=>on('money')&&/^-?\d+(\.\d+)?$/.test(v)&&v.length<16&&!/^0\d/.test(v)?+v:v));
 $('#clOut').innerHTML=big([[n,'고친 칸'],[out.length,'행'],[H.length,'열']])+`<div class="row" style="margin-bottom:12px"><button class="btn yel" id="clSave" type="button">엑셀로 저장</button></div>`+preview(H,out);
 $('#clSave').onclick=()=>save(`${safeName(baseName(cl.f.name))}_정리.xlsx`,toXlsx([['정리',[H,...out]]]))};

/* ================= 짝 맞춰 붙이기 ================= */
const lk={A:{},B:{}};
sec('lookup','두 엑셀, 짝 맞춰 열 붙이기','VLOOKUP을 몰라도 됩니다. 기준 열(사번·품번·이름 등)이 같은 행을 찾아 두 번째 파일의 열을 첫 번째 파일 옆에 붙여 드려요.',
`<div class="row" style="align-items:stretch">${drop('lkA','① 기준이 되는 파일','아직 없음','style="flex:1 1 240px"')}${drop('lkB','② 값을 가져올 파일','아직 없음','style="flex:1 1 240px"')}</div>
<div class="opts"><label class="f">① 시트<select id="lkSA"></select></label><label class="f">① 기준 열<select id="lkKA"></select></label><label class="f">② 시트<select id="lkSB"></select></label><label class="f">② 기준 열<select id="lkKB"></select></label><label class="chk"><input type="checkbox" id="lkSp" checked> 띄어쓰기 무시</label></div>
<div class="mute small">가져올 열</div><div class="row" id="lkC" style="gap:4px 16px"></div>
<div class="row" style="margin-top:12px"><button class="btn pri" id="lkRun" type="button">붙이기</button></div><div id="lkOut"></div>`);
const lkFill=s=>{const st=lk[s];if(!st.wb)return;const{h}=getSheet(st,'#lkS'+s);$('#lkK'+s).innerHTML=colOpts(h);if(s==='B'){$('#lkC').innerHTML=cbList(h,'lkc',true)}const ha=lk.A.wb&&getSheet(lk.A,'#lkSA').h,hb=lk.B.wb&&getSheet(lk.B,'#lkSB').h;if(ha&&hb){const common=ha.find(x=>hb.includes(x));if(common){$('#lkKA').value=common;$('#lkKB').value=common;$$('[name=lkc]').forEach(c=>{if(hb[+c.value]===common)c.checked=false})}}};
HANDLERS.lkA=fs=>{$('#lkANm').textContent=fs[0].name;oneSheet(fs[0],lk.A,'#lkSA',()=>lkFill('A'))};
HANDLERS.lkB=fs=>{$('#lkBNm').textContent=fs[0].name;oneSheet(fs[0],lk.B,'#lkSB',()=>lkFill('B'))};
$('#lkSA').onchange=()=>lkFill('A');$('#lkSB').onchange=()=>lkFill('B');
$('#lkRun').onclick=()=>{if(!lk.A.wb||!lk.B.wb)return toast('두 파일을 모두 넣어 주세요');const a=getSheet(lk.A,'#lkSA'),b=getSheet(lk.B,'#lkSB');const ka=a.h.indexOf($('#lkKA').value),kb=b.h.indexOf($('#lkKB').value);const cols=$$('[name=lkc]:checked').map(x=>+x.value);if(!cols.length)return toast('가져올 열을 골라 주세요');
 const n=$('#lkSp').checked?v=>String(v).replace(/\s+/g,''):v=>String(v).trim();const map=new Map();b.rows.forEach(r=>{const k=n(r[kb]??'');if(k&&!map.has(k))map.set(k,r)});
 let hit=0;const miss=[];const H=[...a.h,...cols.map(c=>b.h[c]+(a.h.includes(b.h[c])?' (가져옴)':''))];
 const out=a.rows.map(r=>{const m=map.get(n(r[ka]??''));if(m)hit++;else miss.push(r[ka]);return[...a.h.map((_,i)=>r[i]??''),...cols.map(c=>m?m[c]??'':'')]});
 $('#lkOut').innerHTML=big([[hit,'짝을 찾은 행'],[miss.length,'못 찾은 행'],[cols.length,'붙인 열']])+(miss.length?`<p class="small" style="color:var(--red)">못 찾은 기준값: ${miss.slice(0,15).map(esc).join(', ')}${miss.length>15?' 외':''}</p>`:'')+`<div class="row" style="margin-bottom:12px"><button class="btn yel" id="lkSave" type="button">엑셀로 저장</button></div>`+preview(H,out);
 $('#lkSave').onclick=()=>save(`${safeName(baseName(lk.A.f.name))}_붙임.xlsx`,toXlsx([['결과',[H,...out]]]))};

/* ================= 집계 ================= */
const pv={};
sec('pivot','항목별 집계표','피벗테이블 없이, 고른 열 기준으로 합계·건수·평균을 냅니다. 두 번째 기준을 고르면 가로·세로 교차표가 돼요.',
`${drop('pivot','엑셀·CSV 파일 끌어다 놓기','아직 없음')}
<div class="opts"><label class="f">시트<select id="pvS"></select></label><label class="f">묶을 기준(세로)<select id="pvR"></select></label><label class="f">두 번째 기준(가로)<select id="pvC"><option value="">없음</option></select></label><label class="f">계산할 열<select id="pvV"></select></label><label class="f">계산<select id="pvF"><option value="sum">합계</option><option value="count">건수</option><option value="avg">평균</option><option value="max">최대</option><option value="min">최소</option></select></label><button class="btn pri" id="pvRun" type="button">집계</button></div><div id="pvOut"></div>`);
HANDLERS.pivot=fs=>{$('#pivotNm').textContent=fs[0].name;oneSheet(fs[0],pv,'#pvS',pvCols)};
function pvCols(){const{h,rows}=getSheet(pv,'#pvS');$('#pvR').innerHTML=colOpts(h);$('#pvC').innerHTML='<option value="">없음</option>'+colOpts(h);$('#pvV').innerHTML=colOpts(h);const numCol=h.findIndex((_,i)=>rows.slice(0,30).filter(r=>num(r[i])!==null).length>Math.min(10,rows.length/2));if(numCol>=0)$('#pvV').value=h[numCol]}
$('#pvS').onchange=pvCols;
const num=v=>{const s=String(v??'').replace(/[,원₩\s]/g,'');return s!==''&&isFinite(+s)?+s:null};
$('#pvRun').onclick=()=>{if(!pv.wb)return toast('파일을 넣어 주세요');const{h,rows}=getSheet(pv,'#pvS');const ri=h.indexOf($('#pvR').value),ci=$('#pvC').value?h.indexOf($('#pvC').value):-1,vi=h.indexOf($('#pvV').value),fn=$('#pvF').value;
 const agg=arr=>{const ns=arr.map(num).filter(x=>x!==null);if(fn==='count')return arr.length;if(!ns.length)return 0;if(fn==='sum')return ns.reduce((a,b)=>a+b,0);if(fn==='avg')return Math.round(ns.reduce((a,b)=>a+b,0)/ns.length*100)/100;return fn==='max'?Math.max(...ns):Math.min(...ns)};
 const rk=[],ck=[],cell=new Map();rows.forEach(r=>{const a=String(r[ri]??'').trim()||'(빈칸)',b=ci>=0?String(r[ci]??'').trim()||'(빈칸)':'값';if(!rk.includes(a))rk.push(a);if(!ck.includes(b))ck.push(b);const k=a+'\u0001'+b;if(!cell.has(k))cell.set(k,[]);cell.get(k).push(r[vi])});
 rk.sort((x,y)=>x.localeCompare(y,'ko'));if(ci>=0)ck.sort((x,y)=>x.localeCompare(y,'ko'));
 const H=[h[ri],...(ci>=0?ck:[{sum:'합계',count:'건수',avg:'평균',max:'최대',min:'최소'}[fn]+' ('+h[vi]+')']),...(ci>=0&&fn!=='avg'?['합계']:[])];
 const data=rk.map(a=>{const vals=ck.map(b=>{const c=cell.get(a+'\u0001'+b);return c?agg(c):0});return[a,...vals,...(ci>=0&&fn!=='avg'?[rows.filter(r=>(String(r[ri]??'').trim()||'(빈칸)')===a).length&&agg(rows.filter(r=>(String(r[ri]??'').trim()||'(빈칸)')===a).map(r=>r[vi]))]:[])]});
 if(fn==='sum'||fn==='count')data.push(['합계',...H.slice(1).map((_,j)=>data.reduce((s,r)=>s+(+r[j+1]||0),0))]);
 $('#pvOut').innerHTML=big([[rk.length,'묶음'],[rows.length,'원본 행']])+`<div class="row" style="margin-bottom:12px"><button class="btn yel" id="pvSave" type="button">엑셀로 저장</button></div><div class="scroll"><table><thead><tr>${H.map((x,i)=>`<th class="${i?'num':''}">${esc(x)}</th>`).join('')}</tr></thead><tbody>${data.map(r=>`<tr>${r.map((v,i)=>`<td class="${i?'num':''}">${i?esc(typeof v==='number'?v.toLocaleString('ko-KR'):v):`<b>${esc(v)}</b>`}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 $('#pvSave').onclick=()=>save(`${safeName(baseName(pv.f.name))}_집계.xlsx`,toXlsx([['집계',[H,...data]]]))};

/* ================= 형식 변환 ================= */
let cvFiles=[];
sec('convert','형식 변환','엑셀 ↔ CSV, 시트별로 파일 나누기, 웹·한글·메일에서 복사한 표를 엑셀로 바꾸기.',
`${drop('convert','엑셀·CSV 파일 끌어다 놓기','여러 개 가능','data-multi')}
<div class="lst" id="cvList"></div>
<div class="opts"><button class="btn pri" id="cvX" type="button">모두 엑셀(.xlsx)로</button><button class="btn" id="cvC" type="button">CSV로 (엑셀에서 한글 안 깨지게)</button><button class="btn" id="cvS" type="button">시트마다 따로 파일로</button></div>
<h3 style="margin-top:28px">복사한 표 → 엑셀</h3><p class="mute small">웹페이지·한글·메일의 표를 복사해 붙여 넣으세요. 탭이나 쉼표로 칸을 나눕니다.</p>
<textarea id="cvT" placeholder="여기에 붙여 넣기 (Ctrl+V)"></textarea><div class="row" style="margin-top:10px"><button class="btn pri" id="cvTRun" type="button">엑셀로 저장</button><span class="mute small" id="cvTInfo"></span></div>`);
HANDLERS.convert=fs=>{cvFiles=cvFiles.concat(fs.filter(f=>kind(f)==='excel'));$('#cvList').innerHTML=cvFiles.map((f,i)=>`<div class="it"><span class="nm">${i+1}. ${esc(f.name)}</span></div>`).join('')};
async function zipOrOne(list,zipName){if(list.length===1)return save(list[0][0],list[0][1]);if(!libOK('JSZip'))return;const z=new JSZip();for(const[n,b]of list)z.file(n,b);save(zipName,await z.generateAsync({type:'blob'}))}
$('#cvX').onclick=async()=>{if(!cvFiles.length)return toast('파일을 넣어 주세요');const L=[];for(const f of cvFiles){const wb=await readWB(f);L.push([baseName(f.name)+'.xlsx',new Blob([XLSX.write(wb,{bookType:'xlsx',type:'array'})])])}zipOrOne(L,'엑셀변환.zip')};
$('#cvC').onclick=async()=>{if(!cvFiles.length)return toast('파일을 넣어 주세요');const L=[];for(const f of cvFiles){const wb=await readWB(f);wb.SheetNames.forEach(sn=>{L.push([`${baseName(f.name)}${wb.SheetNames.length>1?'_'+sn:''}.csv`,new Blob(['﻿'+XLSX.utils.sheet_to_csv(wb.Sheets[sn])],{type:'text/csv'})])})}zipOrOne(L,'CSV변환.zip')};
$('#cvS').onclick=async()=>{if(!cvFiles.length)return toast('파일을 넣어 주세요');const L=[];for(const f of cvFiles){const wb=await readWB(f);wb.SheetNames.forEach(sn=>{const n=XLSX.utils.book_new();XLSX.utils.book_append_sheet(n,wb.Sheets[sn],sn.slice(0,31));L.push([safeName(`${baseName(f.name)}_${sn}`)+'.xlsx',new Blob([XLSX.write(n,{bookType:'xlsx',type:'array'})])])})}zipOrOne(L,'시트별.zip')};
const parseT=t=>{const lines=t.replace(/\r/g,'').split('\n').filter(l=>l.trim());const sep=lines.some(l=>l.includes('\t'))?'\t':',';return lines.map(l=>l.split(sep).map(x=>x.trim()))};
$('#cvT').oninput=()=>{const r=parseT($('#cvT').value);$('#cvTInfo').textContent=r.length?`${r.length}행 × ${Math.max(...r.map(x=>x.length))}열로 읽었어요`:''};
$('#cvTRun').onclick=()=>{const r=parseT($('#cvT').value);if(!r.length)return toast('표를 붙여 넣어 주세요');save(`붙여넣은표_${ymd(today,'')}.xlsx`,toXlsx([['표',r.map(x=>x.map(v=>/^-?[\d,]+(\.\d+)?$/.test(v)&&!/^0\d/.test(v)?+v.replace(/,/g,''):v))]]))};

/* ================= 도장·서명 만들기 ================= */
const STAMP={blob:null,url:''};T.STAMP=STAMP;
sec('stampmaker','도장·서명 만들기','종이에 찍은 도장 사진의 흰 배경을 지워 투명한 직인 이미지로 만들거나, 손가락·마우스로 서명을 그립니다. 만든 이미지는 PDF 직인 찍기에 바로 쓸 수 있어요.',
`<div class="calcs"><div class="card"><h3>도장 사진 → 투명 직인</h3>${drop('stampimg','도장 찍힌 종이 사진 넣기','흰 종이에 또렷하게 찍어 촬영하면 가장 깨끗해요')}
<div class="opts"><label class="f">배경 지우는 강도 <input type="range" id="smTh" min="40" max="230" value="170" style="min-height:auto"></label><label class="chk"><input type="checkbox" id="smRed" checked> 인주색(빨강)으로 맞추기</label></div>
<div id="smPrev" class="checker" style="min-height:200px;display:grid;place-items:center;border-radius:12px"></div>
<div class="row" style="margin-top:10px"><button class="btn yel" id="smSave" type="button">PNG 저장</button><button class="btn" id="smUse" type="button">PDF 직인에 쓰기</button></div></div>
<div class="card"><h3>서명 그리기</h3><canvas id="sig" width="900" height="360" style="width:100%;aspect-ratio:5/2;border:1.5px dashed var(--line);border-radius:12px;background:#fff;touch-action:none"></canvas>
<div class="opts"><label class="f">펜 굵기<input type="range" id="sigW" min="2" max="14" value="6" style="min-height:auto"></label><label class="f">색<select id="sigC"><option value="#101418">검정</option><option value="#1f3fbf">파랑</option><option value="#c62828">빨강</option></select></label></div>
<div class="row"><button class="btn" id="sigClr" type="button">지우기</button><button class="btn yel" id="sigSave" type="button">PNG 저장</button><button class="btn" id="sigUse" type="button">PDF 직인에 쓰기</button></div></div></div>`);
let smBmp=null;
HANDLERS.stampimg=async fs=>{T.go('stampmaker');try{smBmp=await loadImg(fs[0]);$('#stampimgNm').textContent=fs[0].name;smDraw()}catch(e){toast('사진을 열지 못했어요')}};
async function smDraw(){if(!smBmp)return;const sc=Math.min(1,1000/Math.max(smBmp.width,smBmp.height));const w=Math.round(smBmp.width*sc),h=Math.round(smBmp.height*sc);const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(smBmp,0,0,w,h);const id=x.getImageData(0,0,w,h),d=id.data;const th=+$('#smTh').value,red=$('#smRed').checked;let minX=w,minY=h,maxX=0,maxY=0;
 for(let i=0;i<d.length;i+=4){const r=d[i],g=d[i+1],b=d[i+2];const lum=.299*r+.587*g+.114*b;const redness=r-(g+b)/2;const ink=red?(redness>25&&lum<th+40):lum<th;if(!ink){d[i+3]=0;continue}const a=Math.min(255,Math.max(60,red?redness*3:(th-lum)*3));d[i+3]=a;if(red){d[i]=200;d[i+1]=30;d[i+2]=40}const p=i/4,px=p%w,py=(p/w)|0;if(px<minX)minX=px;if(px>maxX)maxX=px;if(py<minY)minY=py;if(py>maxY)maxY=py}
 x.putImageData(id,0,0);if(maxX<=minX){$('#smPrev').innerHTML='<span class="mute">도장을 찾지 못했어요. 강도를 조절하거나 인주색 옵션을 꺼 보세요.</span>';STAMP.blob=null;return}
 const pd=6,cw=maxX-minX+pd*2,ch=maxY-minY+pd*2;const o=document.createElement('canvas');o.width=cw;o.height=ch;o.getContext('2d').drawImage(c,minX-pd,minY-pd,cw,ch,0,0,cw,ch);STAMP.blob=await canvasBlob(o,'image/png');if(STAMP.url)URL.revokeObjectURL(STAMP.url);STAMP.url=URL.createObjectURL(STAMP.blob);$('#smPrev').innerHTML=`<img src="${STAMP.url}" alt="투명 직인 미리보기" style="max-width:100%;max-height:260px">`}
$('#smTh').oninput=smDraw;$('#smRed').onchange=smDraw;
$('#smSave').onclick=()=>STAMP.blob?save('직인_투명.png',STAMP.blob):toast('먼저 도장 사진을 넣어 주세요');
$('#smUse').onclick=()=>{if(!STAMP.blob)return toast('먼저 도장 사진을 넣어 주세요');T.go('pdfstamp');setStampImg(STAMP.blob)};
const sig=$('#sig'),sx=sig.getContext('2d');let drawing=false,dirty=false;sx.lineCap='round';sx.lineJoin='round';
const sp=e=>{const r=sig.getBoundingClientRect();return[(e.clientX-r.left)*sig.width/r.width,(e.clientY-r.top)*sig.height/r.height]};
sig.onpointerdown=e=>{drawing=true;dirty=true;sig.setPointerCapture(e.pointerId);const[x,y]=sp(e);sx.beginPath();sx.moveTo(x,y);sx.lineWidth=+$('#sigW').value;sx.strokeStyle=$('#sigC').value};
sig.onpointermove=e=>{if(!drawing)return;const[x,y]=sp(e);sx.lineTo(x,y);sx.stroke()};sig.onpointerup=sig.onpointercancel=()=>drawing=false;
$('#sigClr').onclick=()=>{sx.clearRect(0,0,sig.width,sig.height);dirty=false};
async function sigBlob(){if(!dirty)return null;const id=sx.getImageData(0,0,sig.width,sig.height).data;let a=sig.width,b=sig.height,c=0,d=0;for(let i=3;i<id.length;i+=4)if(id[i]){const p=(i-3)/4,x=p%sig.width,y=(p/sig.width)|0;if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>d)d=y}const o=document.createElement('canvas');o.width=c-a+16;o.height=d-b+16;o.getContext('2d').drawImage(sig,a-8,b-8,o.width,o.height,0,0,o.width,o.height);return canvasBlob(o,'image/png')}
$('#sigSave').onclick=async()=>{const b=await sigBlob();b?save('서명.png',b):toast('먼저 서명을 그려 주세요')};
$('#sigUse').onclick=async()=>{const b=await sigBlob();if(!b)return toast('먼저 서명을 그려 주세요');T.go('pdfstamp');setStampImg(b)};

/* ================= PDF 직인·쪽번호·워터마크 ================= */
const ps={f:null,buf:null,doc:null,n:0,page:1,pos:{x:.82,y:.86},img:null,imgUrl:''};
sec('pdfstamp','PDF에 직인·쪽번호·워터마크','미리보기에서 도장 찍을 곳을 누르면 그 자리에 찍힙니다. 쪽번호와 "대외비·사본" 같은 워터마크도 한 번에 넣어요.',
`${drop('pdfstamp','PDF 끌어다 놓기','아직 없음','data-accept=".pdf"')}
<div class="row" style="align-items:start;gap:22px;margin-top:16px">
<div style="flex:1 1 380px"><div class="row" style="margin-bottom:8px"><button class="ib" id="psPrev" type="button" aria-label="이전 쪽">◀</button><span id="psPg" class="mute">–</span><button class="ib" id="psNext" type="button" aria-label="다음 쪽">▶</button></div>
<div id="psView" style="position:relative;border:1px solid var(--line);border-radius:8px;overflow:hidden;background:var(--panel);min-height:260px;cursor:crosshair"><canvas id="psCv" style="display:block;width:100%"></canvas><img id="psMark" alt="" style="position:absolute;pointer-events:none;display:none;opacity:.9"></div><p class="mute small">미리보기를 누르면 직인 위치가 옮겨집니다.</p></div>
<div style="flex:1 1 300px">
<h3>직인·서명</h3><div class="row" style="margin:8px 0"><button class="btn" id="psImg" type="button">이미지 고르기</button><a class="btn" href="#stampmaker" style="display:inline-flex;align-items:center;text-decoration:none">도장 만들기</a></div>
<label class="f">크기 (mm)<input type="range" id="psSize" min="10" max="80" value="25" style="min-height:auto"></label>
<label class="f">찍을 쪽<select id="psWhich"><option value="last">마지막 쪽</option><option value="first">첫 쪽</option><option value="cur">보고 있는 쪽</option><option value="all">모든 쪽</option></select></label>
<h3 style="margin-top:18px">쪽번호</h3><label class="f">형식<select id="psNum"><option value="">넣지 않음</option><option value="dash">- 1 -</option><option value="slash">1 / 10</option><option value="plain">1</option></select></label>
<label class="f">위치<select id="psNumPos"><option value="bc">아래 가운데</option><option value="br">아래 오른쪽</option><option value="tr">위 오른쪽</option></select></label>
<h3 style="margin-top:18px">워터마크</h3><label class="f">문구<input id="psWm" placeholder="예) 대외비, 사본, 제출용"></label><label class="f">진하기<input type="range" id="psWmA" min="5" max="40" value="14" style="min-height:auto"></label>
<div class="row" style="margin-top:16px"><button class="btn yel" id="psRun" type="button">적용해서 PDF 저장</button></div></div></div><div id="psOut"></div>`);
async function setStampImg(blob){if(!/image\/(png|jpeg)/.test(blob.type||'')){try{const bm=await loadImg(blob);const c=document.createElement('canvas');c.width=bm.width;c.height=bm.height;c.getContext('2d').drawImage(bm,0,0);blob=await canvasBlob(c,'image/png')}catch(e){return toast('이미지를 열지 못했어요')}}ps.img=blob;if(ps.imgUrl)URL.revokeObjectURL(ps.imgUrl);ps.imgUrl=URL.createObjectURL(blob);$('#psMark').src=ps.imgUrl;placeMark();toast('직인 이미지를 준비했어요')}
HANDLERS.pdfstamp=async fs=>{T.go('pdfstamp');const f=fs[0];if(kind(f)!=='pdf')return toast('PDF를 넣어 주세요');try{ps.f=f;ps.buf=await f.arrayBuffer();ps.doc=await openPdf(ps.buf);ps.n=ps.doc.numPages;ps.page=ps.n;$('#pdfstampNm').textContent=`${f.name} · ${ps.n}쪽`;renderPs()}catch(e){console.error(e);toast('PDF를 열지 못했어요 (암호가 걸렸는지 확인)')}};
let psRT=0;async function renderPs(){if(!ps.doc)return;const my=++psRT;const pg=await ps.doc.getPage(ps.page);const vp0=pg.getViewport({scale:1});const w=Math.min(900,$('#psView').clientWidth*2||800);const vp=pg.getViewport({scale:w/vp0.width});const c=$('#psCv');c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;if(my!==psRT)return;ps.pw=vp0.width;ps.ph=vp0.height;$('#psPg').textContent=`${ps.page} / ${ps.n}쪽`;placeMark()}
function placeMark(){const m=$('#psMark');if(!ps.img||!ps.pw){m.style.display='none';return}const mm=+$('#psSize').value;const wPt=mm/25.4*72;const view=$('#psCv').clientWidth||1;const scale=view/ps.pw;m.style.width=(wPt*scale)+'px';m.style.left=(ps.pos.x*view-wPt*scale/2)+'px';m.style.top=(ps.pos.y*$('#psCv').clientHeight)+'px';m.style.transform='translateY(-50%)';const which=$('#psWhich').value;m.style.display=(which==='all'||(which==='last'&&ps.page===ps.n)||(which==='first'&&ps.page===1)||which==='cur')?'block':'none'}
$('#psView').onclick=e=>{const r=$('#psCv').getBoundingClientRect();ps.pos={x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height};placeMark()};
$('#psPrev').onclick=()=>{if(ps.page>1){ps.page--;renderPs()}};$('#psNext').onclick=()=>{if(ps.page<ps.n){ps.page++;renderPs()}};
$('#psSize').oninput=placeMark;$('#psWhich').onchange=placeMark;addEventListener('resize',placeMark);
$('#psImg').onclick=()=>T.pickFiles(false,'image/*',fs=>fs[0]&&setStampImg(fs[0]));
async function wmPng(text,alpha){await fontReady();const c=document.createElement('canvas');const fs=160;const x=c.getContext('2d');x.font=`900 ${fs}px "Noto Sans KR",sans-serif`;const w=Math.ceil(x.measureText(text).width)+40;c.width=w;c.height=fs*1.5;const y=c.getContext('2d');y.font=`900 ${fs}px "Noto Sans KR",sans-serif`;y.fillStyle=`rgba(120,120,120,${alpha})`;y.textBaseline='middle';y.fillText(text,20,c.height/2);return canvasBlob(c,'image/png')}
$('#psRun').onclick=async()=>{if(!ps.buf)return toast('PDF를 넣어 주세요');if(!libOK('PDFLib'))return;const{PDFDocument,StandardFonts,rgb,degrees}=PDFLib;$('#psOut').innerHTML='<div class="msg">적용하는 중…</div>';try{
 const doc=await PDFDocument.load(ps.buf.slice(0),{ignoreEncryption:true});const pages=doc.getPages(),N=pages.length;const font=await doc.embedFont(StandardFonts.Helvetica);
 let stamp=null;if(ps.img){const b=new Uint8Array(await ps.img.arrayBuffer());stamp=ps.img.type==='image/jpeg'?await doc.embedJpg(b):await doc.embedPng(b)}
 const wmText=$('#psWm').value.trim();let wm=null;if(wmText)wm=await doc.embedPng(new Uint8Array(await(await wmPng(wmText,+$('#psWmA').value/100)).arrayBuffer()));
 const which=$('#psWhich').value,fmt=$('#psNum').value,pos=$('#psNumPos').value;let stamped=0;
 pages.forEach((p,i)=>{const{width:W,height:H}=p.getSize();
  if(wm){const ww=Math.min(W,H)*.8,hh=ww*wm.height/wm.width;p.drawImage(wm,{x:W/2-ww/2*Math.cos(Math.PI/6)+hh/2*Math.sin(Math.PI/6),y:H/2-ww/2*Math.sin(Math.PI/6)-hh/2*Math.cos(Math.PI/6),width:ww,height:hh,rotate:degrees(30)})}
  if(stamp&&(which==='all'||(which==='last'&&i===N-1)||(which==='first'&&i===0)||(which==='cur'&&i===ps.page-1))){const w=+$('#psSize').value/25.4*72,h=w*stamp.height/stamp.width;p.drawImage(stamp,{x:ps.pos.x*W-w/2,y:H-ps.pos.y*H-h/2,width:w,height:h});stamped++}
  if(fmt){const t=fmt==='dash'?`- ${i+1} -`:fmt==='slash'?`${i+1} / ${N}`:String(i+1);const sz=10,tw=font.widthOfTextAtSize(t,sz);const x=pos==='bc'?W/2-tw/2:W-36-tw,y=pos==='tr'?H-28:22;p.drawText(t,{x,y,size:sz,font,color:rgb(.25,.25,.25)})}});
 const bytes=await doc.save();$('#psOut').innerHTML=big([[N,'쪽'],[stamped,'직인 찍은 쪽']])+'<button class="btn yel" id="psSave" type="button">PDF 저장</button>';$('#psSave').onclick=()=>save(`${safeName(baseName(ps.f.name))}_날인.pdf`,new Blob([bytes]))}catch(e){console.error(e);$('#psOut').innerHTML=err('처리하지 못했어요. 암호가 걸린 PDF인지 확인해 주세요.')}};

/* ================= PDF → 이미지·글자 ================= */
const p2={};
sec('pdf2img','PDF → 이미지 · 글자 뽑기','PDF 쪽마다 JPG 그림으로 바꾸거나(카톡·보고서 첨부용), 안에 든 글자를 뽑아 복사할 수 있게 합니다. 스캔본처럼 글자가 그림인 PDF는 글자 뽑기가 안 되니, AI 비서의 "표 사진 → 엑셀"을 써 주세요.',
`${drop('pdf2img','PDF 끌어다 놓기','아직 없음','data-accept=".pdf"')}
<div class="opts"><label class="f">화질<select id="p2Q"><option value="1.5">보통 (가벼움)</option><option value="2" selected>선명</option><option value="3">아주 선명</option></select></label><label class="f">쪽 (비우면 전부)<input id="p2R" placeholder="1-3,5" style="width:140px"></label><button class="btn pri" id="p2Img" type="button">JPG로 바꾸기</button><button class="btn" id="p2Txt" type="button">글자 뽑기</button></div>
<div id="p2Out"></div>`);
HANDLERS.pdf2img=async fs=>{T.go('pdf2img');try{p2.f=fs[0];p2.doc=await openPdf(await fs[0].arrayBuffer());$('#pdf2imgNm').textContent=`${fs[0].name} · ${p2.doc.numPages}쪽`}catch(e){toast('PDF를 열지 못했어요')}};
const rng=(s,n)=>{s=String(s).replace(/\s/g,'');if(!s)return[...Array(n).keys()].map(i=>i+1);const o=[];s.split(',').forEach(p=>{const m=/^(\d+)(?:-(\d+))?$/.exec(p);if(!m)return;let a=+m[1],b=m[2]?+m[2]:a;for(let i=Math.min(a,b);i<=Math.max(a,b);i++)if(i>=1&&i<=n)o.push(i)});return o};
$('#p2Img').onclick=async()=>{if(!p2.doc)return toast('PDF를 넣어 주세요');if(!libOK('JSZip'))return;const list=rng($('#p2R').value,p2.doc.numPages);const sc=+$('#p2Q').value;const z=new JSZip();const thumbs=[];let k=0;for(const i of list){$('#p2Out').innerHTML=`<div class="msg">변환 중… ${++k} / ${list.length}</div>`;const pg=await p2.doc.getPage(i);const vp=pg.getViewport({scale:sc});const c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);await pg.render({canvasContext:x,viewport:vp}).promise;const b=await canvasBlob(c,'image/jpeg',.9);z.file(`${safeName(baseName(p2.f.name))}_${pad(i,3)}.jpg`,b);if(thumbs.length<8)thumbs.push(URL.createObjectURL(b))}
 const blob=list.length===1?null:await z.generateAsync({type:'blob'});$('#p2Out').innerHTML=big([[list.length,'장 완성']])+`<button class="btn yel" id="p2Save" type="button">${list.length===1?'JPG 저장':'묶음(zip)으로 저장'}</button><div class="row" style="margin-top:14px">${thumbs.map(u=>`<img src="${u}" alt="" style="height:140px;border:1px solid var(--line);border-radius:6px">`).join('')}</div>`;
 $('#p2Save').onclick=async()=>{if(blob)save(`${safeName(baseName(p2.f.name))}_이미지.zip`,blob);else{const f=Object.values(z.files)[0];save(f.name,await f.async('blob'))}}};
$('#p2Txt').onclick=async()=>{if(!p2.doc)return toast('PDF를 넣어 주세요');const list=rng($('#p2R').value,p2.doc.numPages);let out='';for(const i of list){const pg=await p2.doc.getPage(i);const tc=await pg.getTextContent();let line='',lastY=null;const L=[];tc.items.forEach(it=>{const y=Math.round(it.transform[5]);if(lastY!==null&&Math.abs(y-lastY)>3){L.push(line);line=''}line+=(line&&!line.endsWith(' ')&&it.str&&!/^\s/.test(it.str)&&Math.abs(y-(lastY??y))<=3?'':'')+it.str;lastY=y});L.push(line);out+=(list.length>1?`\n━━ ${i}쪽 ━━\n`:'')+L.join('\n').replace(/\n{3,}/g,'\n\n')}
 out=out.trim();$('#p2Out').innerHTML=(out?'':`<div class="msg">글자를 찾지 못했어요. 스캔본일 가능성이 높아요.</div>`)+`<textarea id="p2T" style="min-height:300px">${esc(out)}</textarea><div class="row" style="margin-top:10px"><button class="btn" id="p2Copy" type="button">복사</button><button class="btn" id="p2Ai" type="button">AI 체크리스트로 보내기</button><button class="btn" id="p2Dl" type="button">텍스트 파일 저장</button></div>`;
 $('#p2Copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#p2T').value);toast('복사했어요')}catch(e){toast('복사하지 못했어요')}};$('#p2Dl').onclick=()=>save(baseName(p2.f.name)+'.txt',$('#p2T').value);$('#p2Ai').onclick=()=>{$('#dcIn').value=$('#p2T').value;T.go('ai');T.aiTab('doc')}};

/* ================= 사진대지 ================= */
let pb=[];
sec('photoboard','사진대지 만들기','현장·작업 사진을 넣고 설명만 적으면 A4 사진대지 PDF가 됩니다. 작업 전·후 비교 양식도 있어요.',
`${drop('photoboard','사진 끌어다 놓기','여러 장 한꺼번에 · 순서는 아래에서 바꿀 수 있어요','data-multi data-accept="image/*"')}
<div class="opts"><label class="f" style="flex:1 1 240px">제목<input id="pbT" placeholder="현장 사진대지"></label><label class="f">현장명<input id="pbS" placeholder="예) 안성 코스모스로지스" style="width:220px"></label><label class="f">일자<input type="date" id="pbD"></label><label class="f">배치<select id="pbL"><option value="2">한 쪽에 2장 (크게)</option><option value="4" selected>한 쪽에 4장</option><option value="6">한 쪽에 6장</option><option value="ba">작업 전·후 비교 (3쌍)</option></select></label></div>
<div class="lst" id="pbList"></div><div class="row"><button class="btn yel" id="pbRun" type="button">사진대지 PDF 만들기</button></div><div id="pbOut"></div>`);
$('#pbD').value=ymd(today);
HANDLERS.photoboard=fs=>{T.go('photoboard');fs.filter(f=>kind(f)==='img').forEach(f=>pb.push({f,cap:baseName(f.name),url:URL.createObjectURL(f)}));renderPb()};
function renderPb(){const ba=$('#pbL').value==='ba';$('#pbList').innerHTML=pb.map((p,i)=>`<div class="it"><img src="${p.url}" alt="" style="width:64px;height:48px;object-fit:cover;border-radius:6px"><span class="small mute" style="width:70px">${ba?(i%2?'작업 후':'작업 전'):(i+1)+'번'}</span><input data-c="${i}" value="${esc(p.cap)}" style="flex:1 1 220px;width:auto" aria-label="사진 설명"><button class="ib" data-u="${i}" type="button" aria-label="위로">▲</button><button class="ib" data-d="${i}" type="button" aria-label="아래로">▼</button><button class="ib" data-x="${i}" type="button" aria-label="빼기">✕</button></div>`).join('')}
$('#pbL').onchange=renderPb;
$('#pbList').oninput=e=>{if(e.target.dataset.c!=null)pb[+e.target.dataset.c].cap=e.target.value};
$('#pbList').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.x!=null)pb.splice(+d.x,1);else if(d.u!=null&&+d.u>0)[pb[+d.u-1],pb[+d.u]]=[pb[+d.u],pb[+d.u-1]];else if(d.d!=null&&+d.d<pb.length-1)[pb[+d.d+1],pb[+d.d]]=[pb[+d.d],pb[+d.d+1]];renderPb()};
function wrapText(x,t,maxW){const words=String(t).split('');let line='',lines=[];for(const ch of words){if(x.measureText(line+ch).width>maxW&&line){lines.push(line);line=ch}else line+=ch}if(line)lines.push(line);return lines.slice(0,2)}
$('#pbRun').onclick=async()=>{if(!pb.length)return toast('사진을 넣어 주세요');if(!libOK('PDFLib'))return;await fontReady();$('#pbOut').innerHTML='<div class="msg">만드는 중…</div>';
 const L=$('#pbL').value,ba=L==='ba';const per=ba?6:+L;const cols=L==='2'?1:2,rowsN=ba?3:per/cols;const W=1240,H=1754,M=70;const doc=await PDFLib.PDFDocument.create();const pages=Math.ceil(pb.length/per);
 const d=pdate($('#pbD').value);const dTxt=d?`${d.getFullYear()}. ${d.getMonth()+1}. ${d.getDate()}.`:'';
 for(let pi=0;pi<pages;pi++){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle='#101418';
  x.font='700 46px "Noto Sans KR",sans-serif';x.textAlign='center';x.fillText($('#pbT').value||'현장 사진대지',W/2,M+40);
  const ty=M+80;x.lineWidth=2;x.strokeStyle='#101418';x.strokeRect(M,ty,W-2*M,56);x.beginPath();x.moveTo(W/2,ty);x.lineTo(W/2,ty+56);[M+150,W/2+150].forEach(px=>{x.moveTo(px,ty);x.lineTo(px,ty+56)});x.stroke();
  x.fillStyle='#f2f4f6';x.fillRect(M+1,ty+1,148,54);x.fillRect(W/2+1,ty+1,148,54);x.fillStyle='#101418';x.font='700 24px "Noto Sans KR",sans-serif';x.fillText('현 장 명',M+75,ty+37);x.fillText('일    자',W/2+75,ty+37);x.font='400 24px "Noto Sans KR",sans-serif';x.textAlign='left';x.fillText($('#pbS').value||'',M+170,ty+37);x.fillText(dTxt,W/2+170,ty+37);
  const top=ty+80,bottom=H-M-30,gw=(W-2*M),gh=bottom-top;const cw=gw/cols,chh=gh/rowsN;const capH=L==='6'?64:74;
  for(let k=0;k<per;k++){const idx=pi*per+k;const p=pb[idx];const cx=M+(k%cols)*cw,cy=top+Math.floor(k/cols)*chh;x.strokeStyle='#101418';x.lineWidth=2;x.strokeRect(cx,cy,cw,chh);
   const ih=chh-capH;x.beginPath();x.moveTo(cx,cy+ih);x.lineTo(cx+cw,cy+ih);x.stroke();if(!p)continue;
   try{const bm=await loadImg(p.f);const s=Math.min((cw-20)/bm.width,(ih-20)/bm.height);const w=bm.width*s,h=bm.height*s;x.drawImage(bm,cx+(cw-w)/2,cy+(ih-h)/2,w,h)}catch(e){}
   x.fillStyle='#101418';x.textAlign='center';const lab=ba?(idx%2?'[작업 후] ':'[작업 전] '):'';x.font=`400 ${L==='6'?21:23}px "Noto Sans KR",sans-serif`;const lines=wrapText(x,lab+p.cap,cw-30);lines.forEach((ln,li)=>x.fillText(ln,cx+cw/2,cy+ih+capH/2+8+(li-(lines.length-1)/2)*28))}
  x.textAlign='center';x.font='400 20px "Noto Sans KR",sans-serif';x.fillStyle='#5b6672';x.fillText(`- ${pi+1} -`,W/2,H-M+20);
  const jb=await canvasBlob(c,'image/jpeg',.88);const img=await doc.embedJpg(new Uint8Array(await jb.arrayBuffer()));const pg=doc.addPage([595.28,841.89]);pg.drawImage(img,{x:0,y:0,width:595.28,height:841.89});if(pi===0){$('#pbOut').innerHTML=`<div class="msg">만드는 중… ${pi+1} / ${pages}쪽</div><img src="${URL.createObjectURL(jb)}" alt="첫 쪽 미리보기" style="max-width:340px;width:100%;border:1px solid var(--line);margin-top:10px">`}}
 const bytes=await doc.save();const prev=$('#pbOut img')?.src;$('#pbOut').innerHTML=big([[pages,'쪽'],[pb.length,'장']])+'<button class="btn yel" id="pbSave" type="button">PDF 저장</button>'+(prev?`<div><img src="${prev}" alt="첫 쪽 미리보기" style="max-width:340px;width:100%;border:1px solid var(--line);margin-top:14px"></div>`:'');
 $('#pbSave').onclick=()=>save(`${safeName(($('#pbS').value?$('#pbS').value+' ':'')+($('#pbT').value||'사진대지'))}_${ymd(today,'')}.pdf`,new Blob([bytes]))};

/* ================= 이미지 줄이기 ================= */
let im=[];
sec('imgtool','이미지 용량 줄이기·변환','메일 첨부 용량 초과, 업로드 크기 제한 해결용. 여러 장을 한 번에 줄이고 형식도 바꿉니다.',
`${drop('imgtool','사진 끌어다 놓기','여러 장 가능','data-multi data-accept="image/*"')}
<div class="opts"><label class="f">긴 쪽 최대(px)<select id="imW"><option value="800">800 (아주 가볍게)</option><option value="1280">1280</option><option value="1920" selected>1920 (보통)</option><option value="2560">2560</option><option value="0">원래 크기</option></select></label><label class="f">형식<select id="imF"><option value="image/jpeg">JPG</option><option value="image/png">PNG</option><option value="image/webp">WEBP</option></select></label><label class="chk"><input type="checkbox" id="imScan"> 문서 스캔처럼 흑백 선명하게</label><label class="f">화질 <input type="range" id="imQ" min="40" max="95" value="80" style="min-height:auto"></label><button class="btn pri" id="imRun" type="button">변환</button></div>
<div id="imList" class="small mute"></div><div id="imOut"></div>`);
HANDLERS.imgtool=fs=>{T.go('imgtool');im=im.concat(fs.filter(f=>kind(f)==='img'));$('#imList').textContent=`${im.length}장 · 합계 ${(im.reduce((s,f)=>s+f.size,0)/1048576).toFixed(1)}MB`};
$('#imRun').onclick=async()=>{if(!im.length)return toast('사진을 넣어 주세요');if(!libOK('JSZip'))return;const mx=+$('#imW').value,fmt=$('#imF').value,q=+$('#imQ').value/100,ext={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'}[fmt];const z=new JSZip();let before=0,after=0,k=0;const one=[];
 for(const f of im){$('#imOut').innerHTML=`<div class="msg">변환 중… ${++k} / ${im.length}</div>`;try{const b=await loadImg(f);const s=mx?Math.min(1,mx/Math.max(b.width,b.height)):1;const c=document.createElement('canvas');c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);const x=c.getContext('2d');if(fmt==='image/jpeg'){x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height)}x.drawImage(b,0,0,c.width,c.height);if($('#imScan').checked){const id=x.getImageData(0,0,c.width,c.height),d=id.data;for(let i=0;i<d.length;i+=4){let l=.299*d[i]+.587*d[i+1]+.114*d[i+2];l=l>170?255:l<90?l*.6:(l-90)*(255/80);d[i]=d[i+1]=d[i+2]=Math.max(0,Math.min(255,l))}x.putImageData(id,0,0)}const o=await canvasBlob(c,fmt,q);before+=f.size;after+=o.size;const n=baseName(f.name)+'.'+ext;z.file(n,o);one.push([n,o])}catch(e){}}
 $('#imOut').innerHTML=big([[(after/1048576).toFixed(1)+'MB','변환 후'],[(before/1048576).toFixed(1)+'MB','변환 전'],[before?Math.round((1-after/before)*100)+'%':'-','줄어든 비율']])+'<button class="btn yel" id="imSave" type="button">저장</button>';
 $('#imSave').onclick=async()=>one.length===1?save(one[0][0],one[0][1]):save(`이미지변환_${ymd(today,'')}.zip`,await z.generateAsync({type:'blob'}))};

/* ================= 공문·품의서·지출결의서 ================= */
sec('formdoc','공문·품의서·지출결의서','칸만 채우면 결재란(담당·부서장·대표이사)이 달린 워드 문서가 나옵니다. 지출결의서는 금액 합계와 한글 금액을 자동으로 넣어요.',
`<div class="opts"><label class="f">문서 종류<select id="fdK"><option value="gm">공문 (기안문)</option><option value="pm">품의서</option><option value="jc">지출결의서</option></select></label><label class="f">회사명<input id="fdCo" value="" placeholder="회사명" style="width:200px"></label><label class="f">결재란<input id="fdAp" value="담당, 부서장, 대표이사" style="width:220px"></label></div>
<div class="opts"><label class="f">문서번호<input id="fdNo" placeholder="예) 시설-2026-012" style="width:180px"></label><label class="f">시행일·작성일<input type="date" id="fdDt"></label><label class="f">작성자(기안자)<input id="fdBy" style="width:150px"></label><label class="f fd-gm">수신<input id="fdTo" placeholder="예) ○○건물 관리단 대표" style="width:220px"></label><label class="f fd-gm">참조<input id="fdCc" style="width:160px"></label></div>
<label class="f">제목<input id="fdTi" placeholder="예) 소방시설 보수공사 시행 알림"></label>
<label class="f" style="margin-top:10px">본문 <span class="mute small">— 줄마다 1. 가. 처럼 번호를 적으면 그대로 들여 씁니다</span><textarea id="fdBd" placeholder="1. 귀 사의 무궁한 발전을 기원합니다.&#10;2. 아래와 같이 소방시설 보수공사를 시행하고자 하오니 협조 부탁드립니다.&#10;  가. 일시: 2026. 12. 10.(목) 09:00 ~ 17:00&#10;  나. 장소: 지하 1층 기계실"></textarea></label>
<div id="fdItems" class="fd-jc" style="margin-top:12px"><div class="mute small">지출 내역</div><div class="scroll" style="max-height:none"><table><thead><tr><th>적요(품목)</th><th class="num">수량</th><th class="num">단가</th><th class="num">금액</th><th>비고</th><th></th></tr></thead><tbody id="fdRows"></tbody></table></div><div class="row" style="margin-top:8px"><button class="btn" id="fdAdd" type="button">행 추가</button><b id="fdSum"></b></div></div>
<label class="f" style="margin-top:10px">붙임 <span class="mute small">(줄마다 하나)</span><textarea id="fdAt" style="min-height:70px" placeholder="견적서 1부.&#10;공사 일정표 1부."></textarea></label>
<div class="row" style="margin-top:14px"><button class="btn yel" id="fdRun" type="button">워드로 저장</button></div>`);
$('#fdDt').value=ymd(today);try{const v=localStorage.getItem('tt_co');if(v)$('#fdCo').value=v;const a=localStorage.getItem('tt_by');if(a)$('#fdBy').value=a}catch(e){}
$('#fdCo').oninput=()=>{try{localStorage.setItem('tt_co',$('#fdCo').value)}catch(e){}};$('#fdBy').oninput=()=>{try{localStorage.setItem('tt_by',$('#fdBy').value)}catch(e){}};
let fdR=[{t:'',q:'1',p:'',m:''}];
function fdRender(){$('#fdRows').innerHTML=fdR.map((r,i)=>`<tr><td><input data-i="${i}" data-k="t" value="${esc(r.t)}" aria-label="적요"></td><td><input data-i="${i}" data-k="q" value="${esc(r.q)}" style="text-align:right;width:70px" aria-label="수량"></td><td><input data-i="${i}" data-k="p" value="${esc(r.p)}" style="text-align:right" aria-label="단가"></td><td class="num">${won((+r.q||0)*(+String(r.p).replace(/,/g,'')||0))}</td><td><input data-i="${i}" data-k="m" value="${esc(r.m)}" aria-label="비고"></td><td><button class="ib" data-x="${i}" type="button" aria-label="삭제">✕</button></td></tr>`).join('');fdSum()}
const fdTotal=()=>fdR.reduce((s,r)=>s+(+r.q||0)*(+String(r.p).replace(/,/g,'')||0),0);
function fdSum(){const t=fdTotal();$('#fdSum').textContent=`합계 ${won(t)}원 · 일금 ${korWon(t)}원정`}
$('#fdRows').oninput=e=>{const t=e.target;if(t.dataset.k){fdR[+t.dataset.i][t.dataset.k]=t.value;const tr=t.closest('tr');const r=fdR[+t.dataset.i];tr.children[3].textContent=won((+r.q||0)*(+String(r.p).replace(/,/g,'')||0));fdSum()}};
$('#fdRows').onclick=e=>{const b=e.target.closest('[data-x]');if(b){fdR.splice(+b.dataset.x,1);if(!fdR.length)fdR.push({t:'',q:'1',p:'',m:''});fdRender()}};
$('#fdAdd').onclick=()=>{fdR.push({t:'',q:'1',p:'',m:''});fdRender()};
function fdMode(){const k=$('#fdK').value;$$('.fd-gm').forEach(e=>e.hidden=k!=='gm');$$('.fd-jc').forEach(e=>e.hidden=k!=='jc')}
$('#fdK').onchange=fdMode;fdRender();fdMode();
const X=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const FONT='<w:rFonts w:ascii="맑은 고딕" w:hAnsi="맑은 고딕" w:eastAsia="맑은 고딕"/>';
const R=(t,o={})=>`<w:r><w:rPr>${FONT}${o.b?'<w:b/>':''}<w:sz w:val="${o.sz||22}"/></w:rPr><w:t xml:space="preserve">${X(t)}</w:t></w:r>`;
const Pp=(runs,o={})=>`<w:p><w:pPr>${o.jc?`<w:jc w:val="${o.jc}"/>`:''}<w:spacing w:before="${o.before||0}" w:after="${o.after??80}" w:line="${o.line||300}" w:lineRule="auto"/>${o.ind?`<w:ind w:left="${o.ind}" w:hanging="${o.hang||0}"/>`:''}</w:pPr>${runs}</w:p>`;
const B='<w:tcBorders><w:top w:val="single" w:sz="6"/><w:left w:val="single" w:sz="6"/><w:bottom w:val="single" w:sz="6"/><w:right w:val="single" w:sz="6"/></w:tcBorders>';
const TC=(t,w,o={})=>`<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/>${B}${o.shade?'<w:shd w:val="clear" w:color="auto" w:fill="F2F4F6"/>':''}<w:vAlign w:val="center"/></w:tcPr>${Pp(R(t,{b:o.b,sz:o.sz||20}),{jc:o.jc||'center',after:0})}</w:tc>`;
const TBL=(rows,widths,o={})=>`<w:tbl><w:tblPr><w:tblW w:w="${widths.reduce((a,b)=>a+b,0)}" w:type="dxa"/>${o.right?'<w:jc w:val="right"/>':'<w:jc w:val="center"/>'}<w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>${widths.map(w=>`<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid>${rows.map(r=>`<w:tr><w:trPr>${r.h?`<w:trHeight w:val="${r.h}" w:hRule="atLeast"/>`:''}</w:trPr>${r.c.map((c,i)=>TC(c.t??c,widths[i],c)).join('')}</w:tr>`).join('')}</w:tbl>`;
async function docx(body){const z=new JSZip();z.file('[Content_Types].xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>');z.file('_rels/.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');z.file('word/document.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>`);return z.generateAsync({type:'blob'})}
$('#fdRun').onclick=async()=>{if(!libOK('JSZip'))return;const k=$('#fdK').value,name={gm:'공 문',pm:'품 의 서',jc:'지 출 결 의 서'}[k];const ap=$('#fdAp').value.split(/[,\/]/).map(s=>s.trim()).filter(Boolean);const d=pdate($('#fdDt').value);const dT=d?`${d.getFullYear()}. ${d.getMonth()+1}. ${d.getDate()}.`:'';
 let b='';const apTbl=ap.length?TBL([{c:ap.map(a=>({t:a,shade:1,b:1}))},{h:900,c:ap.map(()=>'')}],ap.map(()=>1300),{right:1}):'';
 if(k==='gm'){b+=Pp(R($('#fdCo').value||'',{b:1,sz:36}),{jc:'center',after:120})+apTbl+Pp('',{after:120});
  b+=TBL([['수    신',$('#fdTo').value],['참    조',$('#fdCc').value],['문서번호',$('#fdNo').value],['시 행 일',dT],['제    목',$('#fdTi').value]].filter(r=>r[1]||r[0]==='제    목').map(r=>({c:[{t:r[0],shade:1,b:1},{t:r[1],jc:'left'}]})),[1900,7738])}
 else{b+=Pp(R(name,{b:1,sz:40}),{jc:'center',after:200})+apTbl+Pp('',{after:120});
  b+=TBL([{c:[{t:'문서번호',shade:1,b:1},{t:$('#fdNo').value,jc:'left'},{t:k==='jc'?'작 성 일':'기 안 일',shade:1,b:1},{t:dT,jc:'left'}]},{c:[{t:'소    속',shade:1,b:1},{t:$('#fdCo').value,jc:'left'},{t:'작 성 자',shade:1,b:1},{t:$('#fdBy').value,jc:'left'}]},{c:[{t:'제    목',shade:1,b:1},{t:$('#fdTi').value,jc:'left'},{t:k==='jc'?'금    액':'',shade:k==='jc'?1:0,b:1},{t:k==='jc'?`${won(fdTotal())}원`:'',jc:'left'}]}],[1500,3800,1500,2838])}
 b+=Pp('',{after:200});
 $('#fdBd').value.split('\n').forEach(l=>{const m=/^(\s*)(\d+\.|[가-하]\.|\d+\)|[가-하]\)|-|·)\s*(.*)$/.exec(l);if(!l.trim()){b+=Pp('',{after:60});return}if(m){const lvl=m[1].length>=2||/^[가-하]/.test(m[2])?(/\)/.test(m[2])?3:2):(/\)/.test(m[2])?3:1);const ind=lvl*360;b+=Pp(R(m[2]+' '+m[3],{sz:22}),{ind:ind+360,hang:360,after:80})}else b+=Pp(R(l,{sz:22}),{after:80})});
 if(k==='jc'){const rows=fdR.filter(r=>r.t||r.p);b+=Pp('',{after:120})+TBL([{c:['적요','수량','단가','금액','비고'].map(t=>({t,shade:1,b:1}))},...rows.map(r=>({c:[{t:r.t,jc:'left'},{t:r.q,jc:'right'},{t:won(+String(r.p).replace(/,/g,'')||0),jc:'right'},{t:won((+r.q||0)*(+String(r.p).replace(/,/g,'')||0)),jc:'right'},{t:r.m,jc:'left'}]})),{c:[{t:'합    계',shade:1,b:1},'','',{t:won(fdTotal()),jc:'right',b:1},{t:`일금 ${korWon(fdTotal())}원정`,sz:16}]}],[3300,900,1700,1900,1838])}
 const at=$('#fdAt').value.split('\n').map(s=>s.trim()).filter(Boolean);if(at.length){b+=Pp('',{after:120});at.forEach((a,i)=>b+=Pp(R((i===0?'붙임  ':'      ')+(at.length>1?`${i+1}. `:'')+a+(i===at.length-1?'  끝.':'')),{after:40}))}else if(k==='gm')b+=Pp(R('끝.'),{jc:'right'});
 if(k==='gm')b+=Pp('',{after:600})+Pp(R(($('#fdCo').value||'')+' 대표이사',{b:1,sz:32}),{jc:'center'});
 save(`${safeName(($('#fdTi').value||name.replace(/\s/g,'')).slice(0,40))}_${ymd(today,'')}.docx`,await docx(b))};

T.docxKit={R,Pp,TBL,TC,docx,X};
/* ================= 텍스트 도구 ================= */
sec('text','글자수·텍스트 도구','글자수·바이트를 세고, 줄 정리·번호 붙이기·중복 줄 지우기·개인정보 가리기까지 버튼 한 번에.',
`<textarea id="txIn" style="min-height:260px" placeholder="여기에 글을 붙여 넣으세요"></textarea>
<div class="big" id="txSt"></div>
<div class="row" style="gap:8px">${[['trim','줄 앞뒤 공백 정리'],['blank','빈 줄 지우기'],['uniq','중복 줄 지우기'],['sort','가나다 정렬'],['num','줄 번호 붙이기'],['unnum','번호 떼기'],['join','한 줄로 합치기'],['comma','줄 ↔ 쉼표 목록'],['mask','개인정보 가리기'],['thou','숫자 천 단위 쉼표'],['upper','영문 대문자'],['lower','영문 소문자']].map(b=>`<button class="btn" type="button" data-tx="${b[0]}" style="min-height:40px;padding:0 14px;font-weight:500">${b[1]}</button>`).join('')}</div>
<div class="opts"><label class="f">찾을 말<input id="txF" style="width:180px"></label><label class="f">바꿀 말<input id="txR" style="width:180px"></label><button class="btn" id="txRep" type="button">모두 바꾸기</button><button class="btn" id="txUndo" type="button">되돌리기</button><button class="btn pri" id="txCopy" type="button">복사</button></div>
<p class="mute small">개인정보 가리기: 주민등록번호 뒷자리, 휴대전화 가운데 자리, 이메일 아이디 일부, 계좌번호 같은 긴 숫자를 * 로 바꿉니다.</p>`);
const tx=$('#txIn');let txHist=[];
function txStat(){const t=tx.value;const bytes=new TextEncoder().encode(t).length;let euc=0;for(const ch of t)euc+=ch.charCodeAt(0)>127?2:1;$('#txSt').innerHTML=[[t.length.toLocaleString(),'글자 (공백 포함)'],[t.replace(/\s/g,'').length.toLocaleString(),'글자 (공백 제외)'],[t?t.split('\n').length:0,'줄'],[euc.toLocaleString(),'바이트 (한글 2)'],[bytes.toLocaleString(),'바이트 (UTF-8)']].map((x,i)=>`<div class="${i===0?'hl':''}"><b>${x[0]}</b>${x[1]}</div>`).join('')}
tx.oninput=txStat;txStat();
const setTx=v=>{txHist.push(tx.value);if(txHist.length>30)txHist.shift();tx.value=v;txStat()};
const TXF={trim:t=>t.split('\n').map(l=>l.trim()).join('\n'),blank:t=>t.split('\n').filter(l=>l.trim()).join('\n'),uniq:t=>[...new Set(t.split('\n'))].join('\n'),sort:t=>t.split('\n').sort((a,b)=>a.localeCompare(b,'ko')).join('\n'),num:t=>t.split('\n').filter(l=>l.trim()).map((l,i)=>`${i+1}. ${l.replace(/^\s*\d+[.)]\s*/,'')}`).join('\n'),unnum:t=>t.split('\n').map(l=>l.replace(/^\s*(\d+[.)]|[-·•▪☐☑]|[가-하][.)])\s*/,'')).join('\n'),join:t=>t.split('\n').map(l=>l.trim()).filter(Boolean).join(' '),comma:t=>t.includes('\n')?t.split('\n').map(l=>l.trim()).filter(Boolean).join(', '):t.split(/\s*,\s*/).join('\n'),
 mask:t=>t.replace(/(\d{6})[-\s]?([1-4])\d{6}/g,'$1-$2******').replace(/(01[016789])[-.\s]?(\d{3,4})[-.\s]?(\d{4})/g,(m,a,b,c)=>`${a}-${'*'.repeat(b.length)}-${c}`).replace(/([A-Za-z0-9._%+-]{2})[A-Za-z0-9._%+-]*@/g,'$1***@').replace(/\b(\d{3,6})[-]?(\d{2,6})[-]?(\d{2,6})(?:[-]?(\d{1,6}))?\b/g,(m,...g)=>/^\d{3}-\d{2}-\d{5}$/.test(m)||m.replace(/\D/g,'').length<10?m:m.replace(/\d(?=[\d-]{4,})/g,'*')),
 thou:t=>t.replace(/\d{4,}/g,m=>/^0/.test(m)?m:Number(m).toLocaleString('ko-KR')),upper:t=>t.toUpperCase(),lower:t=>t.toLowerCase()};
$$('[data-tx]').forEach(b=>b.onclick=()=>setTx(TXF[b.dataset.tx](tx.value)));
$('#txRep').onclick=()=>{const f=$('#txF').value;if(!f)return toast('찾을 말을 적어 주세요');const n=tx.value.split(f).length-1;setTx(tx.value.split(f).join($('#txR').value));toast(`${n}곳을 바꿨어요`)};
$('#txUndo').onclick=()=>{if(txHist.length){tx.value=txHist.pop();txStat()}};
$('#txCopy').onclick=async()=>{try{await navigator.clipboard.writeText(tx.value);toast('복사했어요')}catch(e){toast('복사하지 못했어요')}};

/* ================= QR ================= */
sec('qr','QR코드 만들기','홈페이지·와이파이·연락처·안내문 링크를 QR로. 게시판·명함·안내문에 바로 붙일 수 있는 PNG로 저장합니다.',
`<div class="row" style="align-items:start;gap:26px"><div style="flex:1 1 320px">
<label class="f">종류<select id="qrK"><option value="url">웹 주소·글</option><option value="wifi">와이파이</option><option value="tel">전화 걸기</option><option value="card">연락처(명함)</option></select></label>
<div id="qrF" style="display:grid;gap:10px;margin-top:10px"></div>
<label class="f" style="margin-top:10px">아래에 적을 글 (선택)<input id="qrCap" placeholder="예) 홈페이지 바로가기"></label>
<div class="row" style="margin-top:14px"><button class="btn yel" id="qrSave" type="button">PNG 저장</button></div></div>
<div style="flex:0 1 340px;text-align:center"><canvas id="qrCv" width="600" height="680" style="width:100%;max-width:320px;border:1px solid var(--line);border-radius:12px;background:#fff"></canvas></div></div>`);
const QRF={url:[['qU','주소나 글','']],wifi:[['qS','와이파이 이름',''],['qP','비밀번호','']],tel:[['qT','전화번호','']],card:[['qN','이름',''],['qO','회사',''],['qT2','전화',''],['qE','이메일','']]};
function qrForm(){const k=$('#qrK').value;$('#qrF').innerHTML=QRF[k].map(f=>`<label class="f">${f[1]}<input id="${f[0]}" placeholder="${{qU:'예) https://www.회사홈페이지.com',qS:'예) Office_WiFi',qT:'예) 02-1234-5678',qN:'예) 홍길동'}[f[0]]||''}"></label>`).join('');$('#qrF').oninput=drawQr;drawQr()}
function qrText(){const v=id=>($('#'+id)?.value||'').trim();const k=$('#qrK').value;const e=s=>s.replace(/([\\;,:"])/g,'\\$1');if(k==='url')return v('qU');if(k==='wifi')return v('qS')?`WIFI:T:WPA;S:${e(v('qS'))};P:${e(v('qP'))};;`:'';if(k==='tel')return v('qT')?`tel:${v('qT').replace(/[^\d+]/g,'')}`:'';return v('qN')?`MECARD:N:${e(v('qN'))};ORG:${e(v('qO'))};TEL:${v('qT2').replace(/[^\d+]/g,'')};EMAIL:${e(v('qE'))};;`:''}
async function drawQr(){const c=$('#qrCv'),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);const t=qrText();if(!t||t==='https://'){x.fillStyle='#9aa6b2';x.font='400 26px "Noto Sans KR"';x.textAlign='center';x.fillText('내용을 입력하면 QR이 나타나요',300,320);return}
 try{await loadScript(QRJS)}catch(e){toast('QR 도구를 불러오지 못했어요');return}const bytes=new TextEncoder().encode(t);let bin='';bytes.forEach(b=>bin+=String.fromCharCode(b));const q=qrcode(0,'M');q.addData(bin,'Byte');q.make();const n=q.getModuleCount(),size=520,cell=size/n,off=40;x.fillStyle='#101418';for(let r=0;r<n;r++)for(let cc=0;cc<n;cc++)if(q.isDark(r,cc))x.fillRect(off+cc*cell,off+r*cell,Math.ceil(cell),Math.ceil(cell));
 const cap=$('#qrCap').value.trim();if(cap){await fontReady();x.font='700 34px "Noto Sans KR",sans-serif';x.textAlign='center';x.fillText(cap,300,off+size+60)}}
$('#qrK').onchange=qrForm;$('#qrCap').oninput=drawQr;qrForm();
$('#qrSave').onclick=async()=>{if(!qrText())return toast('내용을 입력해 주세요');const c=$('#qrCv');let out=c;if(!$('#qrCap').value.trim()){out=document.createElement('canvas');out.width=600;out.height=600;out.getContext('2d').drawImage(c,0,0,600,600,0,0,600,600)}save('QR코드.png',await canvasBlob(out,'image/png'))};

/* ================= 급여·4대보험·퇴직금 ================= */
const MW={2026:10320,2027:10700};
sec('pay','급여·4대보험·수당·퇴직금','2026년 요율(국민연금 4.75%, 건강보험 3.595%, 장기요양 건강보험료의 13.14%, 고용보험 0.9%) 기준 단순 계산입니다. 상·하한액과 소득세는 반영하지 않으니 최종 금액은 급여 담당과 확인하세요.',
`<div class="calcs">
<div class="card"><h3>월급 → 4대보험 공제·회사 부담</h3><div class="opts"><label class="f">월 급여(세전)<input type="number" id="pyM" value="2600000" step="10000" style="width:160px"></label><label class="f">비과세(식대 등)<input type="number" id="pyN" value="200000" step="10000" style="width:140px"></label></div>
<div class="opts"><label class="f">회사 규모(고용안정)<select id="pyE"><option value="0.25">150인 미만</option><option value="0.45">150인 이상 우선지원</option><option value="0.65">150~1000인</option><option value="0.85">1000인 이상</option></select></label><label class="f">산재 요율(%)<input type="number" id="pyI" value="1.47" step="0.01" style="width:100px"></label></div>
<table><thead><tr><th>항목</th><th class="num">근로자</th><th class="num">회사</th></tr></thead><tbody id="pyT"></tbody></table><p class="mute small" id="pyNote"></p></div>
<div class="card"><h3>최저임금 확인 · 시급 환산</h3><div class="opts"><label class="f">기준 연도<select id="mwY"><option>2026</option><option>2027</option></select></label><label class="f">주 소정근로시간<input type="number" id="mwH" value="40" style="width:100px"></label><label class="f">월 기본급(산입임금)<input type="number" id="mwP" value="2156880" step="10000" style="width:160px"></label></div><div class="res" id="mwRes">–</div><p class="mute small" id="mwSub"></p></div>
<div class="card"><h3>연장·야간·휴일 수당</h3><div class="opts"><label class="f">통상시급<input type="number" id="otW" value="10320" style="width:130px"></label><label class="f">연장(시간)<input type="number" id="otA" value="0" style="width:90px"></label><label class="f">야간 22~06시(시간)<input type="number" id="otN" value="0" style="width:90px"></label><label class="f">휴일 8시간 이내<input type="number" id="otH" value="0" style="width:90px"></label><label class="f">휴일 8시간 초과<input type="number" id="otH2" value="0" style="width:90px"></label></div><div class="res hl" id="otRes">–</div><p class="mute small">연장 1.5배, 야간 가산 0.5배, 휴일 8시간 이내 1.5배·초과 2배 (5인 이상 사업장 기준). 주휴수당은 주 15시간 이상 근무 시 (주 시간 ÷ 40 × 8) × 시급.</p><div class="opts"><label class="f">주휴수당: 주 근로시간<input type="number" id="jhH" value="40" style="width:90px"></label></div><b id="jhRes"></b></div>
<div class="card"><h3>퇴직금</h3><div class="opts"><label class="f">입사일<input type="date" id="rtS"></label><label class="f">퇴사일(마지막 근무 다음날)<input type="date" id="rtE"></label></div><div class="opts"><label class="f">퇴직 전 3개월 임금 총액<input type="number" id="rtW" value="7800000" step="10000" style="width:170px"></label><label class="f">연간 상여금<input type="number" id="rtB" value="0" style="width:140px"></label><label class="f">연차수당(연간)<input type="number" id="rtL" value="0" style="width:130px"></label></div><div class="res hl" id="rtRes">–</div><p class="mute small" id="rtSub"></p></div>
</div>`);
function calcPay(){const M=+$('#pyM').value||0,N=+$('#pyN').value||0,B=Math.max(0,M-N);const np=B*.0475,hi=B*.03595,ltc=hi*.1314,ei=B*.009,eiC=B*(.009+(+$('#pyE').value)/100),ia=B*(+$('#pyI').value||0)/100;const r10=v=>Math.floor(v/10)*10;
 const rows=[['국민연금',np,np],['건강보험',hi,hi],['장기요양',ltc,ltc],['고용보험',ei,eiC],['산재보험',0,ia]];const tw=rows.reduce((s,r)=>s+r10(r[1]),0),tc=rows.reduce((s,r)=>s+r10(r[2]),0);
 $('#pyT').innerHTML=rows.map(r=>`<tr><td>${r[0]}</td><td class="num">${won(r10(r[1]))}</td><td class="num">${won(r10(r[2]))}</td></tr>`).join('')+`<tr><td><b>합계</b></td><td class="num"><b>${won(tw)}</b></td><td class="num"><b>${won(tc)}</b></td></tr>`;
 $('#pyNote').textContent=`보험료 기준 보수 ${won(B)}원 · 4대보험 뺀 금액 ${won(M-tw)}원(소득세 별도) · 회사 총 인건비 ${won(M+tc)}원/월`}
['#pyM','#pyN','#pyE','#pyI'].forEach(s=>$(s).addEventListener('input',calcPay));calcPay();
function calcMw(){const y=+$('#mwY').value,h=+$('#mwH').value||40,p=+$('#mwP').value||0;const mh=Math.round((h+Math.min(h,40)/40*8)*365/7/12);const hr=p/mh;const ok=hr>=MW[y];$('#mwRes').innerHTML=`시급 ${won(hr)}원 <span class="small" style="color:${ok?'var(--grn)':'var(--red)'}">${ok?'충족':'미달'}</span>`;$('#mwSub').textContent=`월 기준시간 ${mh}시간(주휴 포함) · ${y}년 최저시급 ${won(MW[y])}원 → 월 최소 ${won(MW[y]*mh)}원${ok?'':` · ${won(MW[y]*mh-p)}원 부족`}`}
['#mwY','#mwH','#mwP'].forEach(s=>$(s).addEventListener('input',calcMw));calcMw();
function calcOt(){const w=+$('#otW').value||0;const v=w*(1.5*(+$('#otA').value||0)+.5*(+$('#otN').value||0)+1.5*(+$('#otH').value||0)+2*(+$('#otH2').value||0));$('#otRes').textContent=`수당 ${won(v)}원`;const h=+$('#jhH').value||0;$('#jhRes').textContent=h>=15?`주휴수당 ${won(Math.min(h,40)/40*8*w)}원/주`:'주 15시간 미만은 주휴수당 대상이 아니에요'}
['#otW','#otA','#otN','#otH','#otH2','#jhH'].forEach(s=>$(s).addEventListener('input',calcOt));calcOt();
$('#rtS').value=ymd(new Date(today.getFullYear()-3,today.getMonth(),1));$('#rtE').value=ymd(today);
function calcRt(){const s=pdate($('#rtS').value),e=pdate($('#rtE').value);if(!s||!e||e<=s){$('#rtRes').textContent='–';return}const days=Math.round((e-s)/864e5);const p3=new Date(e.getFullYear(),e.getMonth()-3,e.getDate());const d3=Math.round((e-p3)/864e5);const wage=(+$('#rtW').value||0)+(+$('#rtB').value||0)*3/12+(+$('#rtL').value||0)*3/12;const daily=wage/d3;const sev=daily*30*days/365;
 if(days<365){$('#rtRes').textContent='퇴직금 대상 아님';$('#rtSub').textContent=`재직 ${days}일 — 1년(365일) 이상 근무해야 받을 수 있어요.`;return}$('#rtRes').textContent=`약 ${won(sev)}원`;$('#rtSub').textContent=`재직 ${days.toLocaleString()}일 · 1일 평균임금 ${won(daily)}원 (3개월 ${d3}일 기준) · 평균임금 × 30일 × 재직일수 ÷ 365. 통상임금이 더 크면 통상임금으로 계산해요.`}
['#rtS','#rtE','#rtW','#rtB','#rtL'].forEach(s=>$(s).addEventListener('input',calcRt));calcRt();

/* ================= 교대 근무표 ================= */
const PRE=[['주주야야비비','3조 2교대 (주주야야비비)'],['당비','2조 격일 (당직·비번)'],['주야비','3조 (주야비)'],['주주야야비비비비','4조 2교대'],['당비비','3조 격일 (당비비)'],['일','일근 (평일 근무)']];
sec('shift','교대 근무표 만들기','근무 패턴과 이름만 넣으면 한 달 근무표가 나옵니다. 사람마다 시작 위치를 엇갈리게 자동 배치하고, 날마다 주간·야간 인원이 맞는지 아래에 세어 드려요.',
`<div class="opts"><label class="f">월<input type="month" id="shM"></label><label class="f">패턴<select id="shP">${PRE.map(p=>`<option value="${p[0]}">${p[1]}</option>`).join('')}<option value="custom">직접 입력</option></select></label><label class="f" id="shCW" hidden>패턴 글자<input id="shC" placeholder="예) 주주야야휴휴" style="width:180px"></label><label class="f">패턴 기준일<input type="date" id="shB"></label><label class="chk"><input type="checkbox" id="shHol" checked> 일근은 주말·공휴일 휴무</label></div>
<label class="f">근무자 (한 줄에 한 명, 이름 뒤에 숫자를 붙이면 시작 위치)<textarea id="shN" style="min-height:110px" placeholder="예)
홍길동
김철수
이영희"></textarea></label>
<div class="row" style="margin-top:10px"><button class="btn yel" id="shSave" type="button">엑셀로 저장</button></div>
<div class="scroll" id="shOut" style="margin-top:14px;max-height:none"></div>`);
$('#shM').value=`${today.getFullYear()}-${pad(today.getMonth()+1)}`;$('#shB').value=`${today.getFullYear()}-${pad(today.getMonth()+1)}-01`;
try{const v=localStorage.getItem('tt_shN');if(v)$('#shN').value=v}catch(e){}
let shData=null;
const SHC={주:'#fff4c2',야:'#dfe7ff',당:'#ffe0d6',비:'',휴:'#eef1f4',일:'#e7f6ee'};
function calcSh(){try{localStorage.setItem('tt_shN',$('#shN').value)}catch(e){}$('#shCW').hidden=$('#shP').value!=='custom';const pat=[...($('#shP').value==='custom'?$('#shC').value.replace(/\s/g,''):$('#shP').value)];if(!pat.length){$('#shOut').innerHTML='';return}
 const [yy,mm]=$('#shM').value.split('-').map(Number);if(!yy)return;const days=new Date(yy,mm,0).getDate();const base=pdate($('#shB').value)||new Date(yy,mm-1,1);
 const ppl=$('#shN').value.split('\n').map(s=>s.trim()).filter(Boolean).map((s,i,arr)=>{const m=/^(.*?)\s+(\d+)$/.exec(s);return{n:m?m[1]:s,o:m?(+m[2]-1):Math.round(i*pat.length/arr.length)}});
 const dayStr=['일','월','화','수','목','금','토'];const dates=[...Array(days)].map((_,i)=>new Date(yy,mm-1,i+1));
 const grid=ppl.map(p=>dates.map(d=>{if(pat.join('')==='일'){const w=d.getDay();return(w===0||w===6||($('#shHol').checked&&HOL[ymd(d)]))?'휴':'일'}const diff=Math.round((d-base)/864e5);return pat[(((diff+p.o)%pat.length)+pat.length)%pat.length]}));
 const kinds=[...new Set(pat.concat(pat.join('')==='일'?['휴']:[]))];
 shData={yy,mm,dates,ppl,grid,kinds,dayStr};
 const head=`<tr><th>이름</th>${dates.map(d=>`<th style="text-align:center;padding:6px 4px;${d.getDay()===0||HOL[ymd(d)]?'color:var(--red)':d.getDay()===6?'color:#1f5fbf':''}">${d.getDate()}<br><span class="small">${dayStr[d.getDay()]}</span></th>`).join('')}${kinds.map(k=>`<th class="num">${k}</th>`).join('')}</tr>`;
 const body=ppl.map((p,i)=>`<tr><td style="white-space:nowrap"><b>${esc(p.n)}</b></td>${grid[i].map(v=>`<td style="text-align:center;padding:6px 4px;background:${SHC[v]?`light-dark(${SHC[v]},#2a3038)`:'transparent'}">${esc(v)}</td>`).join('')}${kinds.map(k=>`<td class="num">${grid[i].filter(v=>v===k).length}</td>`).join('')}</tr>`).join('');
 const cnt=kinds.filter(k=>!['비','휴'].includes(k)).map(k=>`<tr><td class="mute small">${k} 인원</td>${dates.map((_,j)=>{const n=grid.filter(r=>r[j]===k).length;return`<td style="text-align:center;padding:4px" class="small ${n?'':'mute'}">${n}</td>`}).join('')}${kinds.map(()=>'<td></td>').join('')}</tr>`).join('');
 $('#shOut').innerHTML=`<table>${head}${body}${cnt}</table>`}
['#shM','#shP','#shC','#shB','#shN','#shHol'].forEach(s=>$(s).addEventListener('input',calcSh));calcSh();
$('#shSave').onclick=()=>{if(!shData)return;const{yy,mm,dates,ppl,grid,kinds,dayStr}=shData;const data=[[`${yy}년 ${mm}월 근무표`],['이름',...dates.map(d=>d.getDate()),...kinds],['',...dates.map(d=>dayStr[d.getDay()]),...kinds.map(()=>'')],...ppl.map((p,i)=>[p.n,...grid[i],...kinds.map(k=>grid[i].filter(v=>v===k).length)])];
 const wb=XLSX.utils.book_new();const ws=XLSX.utils.aoa_to_sheet(data);ws['!cols']=[{wch:10},...dates.map(()=>({wch:4})),...kinds.map(()=>({wch:5}))];ws['!merges']=[{s:{r:0,c:0},e:{r:0,c:dates.length+kinds.length}}];XLSX.utils.book_append_sheet(wb,ws,`${mm}월`);save(`${yy}년 ${mm}월 근무표.xlsx`,new Blob([XLSX.write(wb,{bookType:'xlsx',type:'array'})]))};

/* ================= 기한 관리판 ================= */
sec('todo','기한 관리판','계약 만료·자격증 갱신·법정점검·제출 마감을 적어 두면 급한 순서로 빨간불을 켜 줍니다. "매월·매년 반복"을 켜 두면 완료할 때 다음 기한이 자동으로 생겨요.',
`<div class="opts"><label class="f" style="flex:1 1 260px">할 일<input id="tdT" placeholder="예) 12/20 소방 종합점검 결과 제출"></label><label class="f">기한<input type="date" id="tdD"></label><label class="f">분류<input id="tdC" list="tdCL" placeholder="예) 코스모스" style="width:150px"><datalist id="tdCL"></datalist></label><label class="f">반복<select id="tdR"><option value="">없음</option><option value="w">매주</option><option value="m">매월</option><option value="q">분기</option><option value="h">반기</option><option value="y">매년</option></select></label><button class="btn pri" id="tdAdd" type="button">추가</button></div>
<div class="big" id="tdBig"></div>
<div class="row" style="margin-bottom:10px"><label class="f">분류 보기<select id="tdF"><option value="">전체</option></select></label><label class="chk"><input type="checkbox" id="tdDone"> 완료한 것도 보기</label><button class="btn" id="tdEx" type="button">법정점검 예시 넣기</button><button class="btn" id="tdXls" type="button">엑셀로 저장</button><button class="btn" id="tdBk" type="button">백업 저장</button><button class="btn" id="tdRs" type="button">백업 불러오기</button></div>
<div id="tdList" class="lst"></div><p class="mute small">이 목록은 지금 쓰는 브라우저에 저장돼요. 다른 PC에서도 쓰려면 백업 파일을 옮겨 불러오세요.</p>`);
let td=[];try{td=JSON.parse(localStorage.getItem('tt_td')||'[]')}catch(e){td=[]}
const tdSave=()=>{try{localStorage.setItem('tt_td',JSON.stringify(td))}catch(e){}};
$('#tdD').value=ymd(new Date(today.getFullYear(),today.getMonth(),today.getDate()+7));
const t0=()=>new Date(today.getFullYear(),today.getMonth(),today.getDate());
const dleft=d=>{const x=pdate(d);return x?Math.round((x-t0())/864e5):null};
function nextDate(d,r){const x=pdate(d);if(!x)return d;if(r==='w')x.setDate(x.getDate()+7);else{const add={m:1,q:3,h:6,y:12}[r];const day=x.getDate();x.setDate(1);x.setMonth(x.getMonth()+add);x.setDate(Math.min(day,new Date(x.getFullYear(),x.getMonth()+1,0).getDate()))}return ymd(x)}
$('#tdT').addEventListener('input',()=>{const m=/^\s*(\d{1,2})[./](\d{1,2})\s/.exec($('#tdT').value);if(m){let y=today.getFullYear();const c=new Date(y,+m[1]-1,+m[2]);if(c<t0())y++;$('#tdD').value=`${y}-${pad(+m[1])}-${pad(+m[2])}`}});
function tdRender(){const f=$('#tdF').value,sd=$('#tdDone').checked;const cats=[...new Set(td.map(x=>x.c).filter(Boolean))];$('#tdCL').innerHTML=cats.map(c=>`<option value="${esc(c)}">`).join('');const cur=$('#tdF').value;$('#tdF').innerHTML='<option value="">전체</option>'+cats.map(c=>`<option ${c===cur?'selected':''}>${esc(c)}</option>`).join('');
 const open=td.filter(x=>!x.done);const over=open.filter(x=>dleft(x.d)<0).length,soon=open.filter(x=>{const l=dleft(x.d);return l>=0&&l<=7}).length;
 $('#tdBig').innerHTML=`<div class="${over?'':'hl'}" style="${over?'background:var(--red);color:#fff':''}"><b>${over}</b>기한 지남</div><div class="hl"><b>${soon}</b>7일 안</div><div><b>${open.length}</b>남은 일</div>`;
 const list=td.map((x,i)=>({...x,i})).filter(x=>(sd||!x.done)&&(!f||x.c===f)).sort((a,b)=>(a.done-b.done)||String(a.d).localeCompare(String(b.d)));
 $('#tdList').innerHTML=list.map(x=>{const l=dleft(x.d);const col=x.done?'var(--mute)':l<0?'var(--red)':l<=3?'#e65100':l<=7?'#b28704':'var(--mute)';const lab=x.done?'완료':l===null?'':l<0?`D+${-l}`:l===0?'D-DAY':`D-${l}`;
  return`<div class="it" style="${x.done?'opacity:.55':''}"><input type="checkbox" data-k="${x.i}" ${x.done?'checked':''} aria-label="완료" style="width:22px;height:22px;min-height:auto"><b style="width:66px;color:${col};font-family:Manrope">${lab}</b><span class="nm">${x.done?'<s>':''}${esc(x.t)}${x.done?'</s>':''}<br><span class="small mute">${esc(x.d||'')}${x.c?' · '+esc(x.c):''}${x.r?' · 반복 '+{w:'매주',m:'매월',q:'분기',h:'반기',y:'매년'}[x.r]:''}</span></span><button class="ib" data-x="${x.i}" type="button" aria-label="삭제">✕</button></div>`}).join('')||'<div class="msg">할 일이 없어요. 위에서 추가하거나 예시를 넣어 보세요.</div>'}
$('#tdAdd').onclick=()=>{const t=$('#tdT').value.trim().replace(/^\s*\d{1,2}[./]\d{1,2}\s+/,'');if(!t)return toast('할 일을 적어 주세요');td.push({t,d:$('#tdD').value,c:$('#tdC').value.trim(),r:$('#tdR').value,done:false});tdSave();$('#tdT').value='';tdRender()};
$('#tdT').addEventListener('keydown',e=>{if(e.key==='Enter')$('#tdAdd').click()});
$('#tdList').onchange=e=>{const k=e.target.dataset.k;if(k==null)return;const x=td[+k];x.done=e.target.checked;if(x.done&&x.r){td.push({...x,d:nextDate(x.d,x.r),done:false});toast('다음 기한을 만들었어요')}tdSave();tdRender()};
$('#tdList').onclick=e=>{const b=e.target.closest('[data-x]');if(b){td.splice(+b.dataset.x,1);tdSave();tdRender()}};
$('#tdF').onchange=tdRender;$('#tdDone').onchange=tdRender;
$('#tdEx').onclick=()=>{const y=today.getFullYear(),m=today.getMonth();const D=(mo,d)=>ymd(new Date(y,mo,d));const ex=[['소방시설 작동점검·종합점검 일정 확인','y'],['승강기 자체점검 이력 확인 (매월)','m'],['저수조 청소·수질검사 (반기)','h'],['정화조 청소·내부 청소 일정 확인','y'],['전기안전관리자 선임 현황·자격 확인','y'],['소방안전관리자 실무교육 기한 확인','y'],['영업배상책임보험 만기 확인','y'],['위탁관리 계약 만료 확인','y']];
 ex.forEach((e,i)=>td.push({t:e[0],d:D(m+(e[1]==='m'?1:1+i),i%2?15:1),c:'법정점검 예시',r:e[1],done:false}));tdSave();tdRender();toast('예시를 넣었어요. 날짜는 현장에 맞게 고쳐 주세요.')};
$('#tdXls').onclick=()=>{if(!td.length)return toast('저장할 할 일이 없어요');const s=[...td].sort((a,b)=>String(a.d).localeCompare(String(b.d)));save(`기한관리_${ymd(today,'')}.xlsx`,toXlsx([['기한',[['기한','남은 날','할 일','분류','반복','상태'],...s.map(x=>[x.d,x.done?'':dleft(x.d),x.t,x.c,{w:'매주',m:'매월',q:'분기',h:'반기',y:'매년'}[x.r]||'',x.done?'완료':'진행'])]]]))};
$('#tdBk').onclick=()=>save(`기한관리_백업_${ymd(today,'')}.json`,JSON.stringify(td,null,1));
$('#tdRs').onclick=()=>T.pickFiles(false,'.json',async fs=>{try{const a=JSON.parse(await fs[0].text());if(!Array.isArray(a))throw 0;td=a.filter(x=>x&&x.t).map(x=>({t:String(x.t),d:String(x.d||''),c:String(x.c||''),r:String(x.r||''),done:!!x.done}));tdSave();tdRender();toast(`${td.length}개를 불러왔어요`)}catch(e){toast('백업 파일이 아니에요')}});
tdRender();

/* ================= AI 확장: 표 사진 → 엑셀, PDF 불러오기 ================= */
const tabs=$('#t-ai .aiTabs');if(tabs){const b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-selected','false');b.dataset.ai='tbl';b.textContent='표 사진 → 엑셀';b.onclick=()=>T.aiTab('tbl');tabs.appendChild(b);
 const pane=document.createElement('div');pane.dataset.pane='tbl';pane.hidden=true;pane.innerHTML=`${drop('tblimg','표가 찍힌 사진·스캔본 넣기','종이 서류, 화이트보드, 캡처 화면 모두 가능')}<div id="tbOut" style="margin-top:14px"></div>`;$('#aiOn').appendChild(pane);pane.querySelectorAll('.drop').forEach(bindDrop);
 const dcRow=$('#dcRun').parentElement;const pb2=document.createElement('button');pb2.className='btn';pb2.type='button';pb2.textContent='PDF에서 불러오기';dcRow.appendChild(pb2);
 pb2.onclick=()=>T.pickFiles(false,'.pdf',async fs=>{try{const doc=await openPdf(await fs[0].arrayBuffer());let out='';for(let i=1;i<=Math.min(doc.numPages,40);i++){const tc=await(await doc.getPage(i)).getTextContent();out+=tc.items.map(t=>t.str+(t.hasEOL?'\n':'')).join('')+'\n'}$('#dcIn').value=out.trim();toast(out.trim()?`${doc.numPages}쪽에서 글자를 불러왔어요`:'글자가 없는 스캔본이에요')}catch(e){toast('PDF를 읽지 못했어요')}})}
let tb=null;
HANDLERS.tblimg=async fs=>{const ai=T.getAI();if(!ai||!T.aiImg())return toast('이 화면에서는 AI 사진 읽기를 쓸 수 없어요');const f=fs[0];$('#tbOut').innerHTML='<div class="msg">표를 읽는 중… 20초쯤 걸려요.</div>';
 try{const bm=await loadImg(f);const s=Math.min(1,2000/Math.max(bm.width,bm.height));const c=document.createElement('canvas');c.width=bm.width*s;c.height=bm.height*s;c.getContext('2d').drawImage(bm,0,0,c.width,c.height);const blob=await canvasBlob(c,'image/jpeg',.88);
  const r=await T.askJSON('이 사진 속 표를 그대로 옮겨 적으세요. JSON 하나로만 답하세요: {"title":"표 제목, 없으면 빈 문자열","rows":[["첫 행(머리글) 칸들"],["다음 행 칸들"]]}. 보이는 글자만, 칸 순서 그대로. 합쳐진 칸은 첫 칸에만 쓰고 나머지는 빈 문자열. 읽을 수 없는 글자는 "?"로.',{images:[blob],modelTier:'complex'});
  tb={title:String(r.title||''),rows:(r.rows||[]).map(x=>(Array.isArray(x)?x:[x]).map(v=>String(v??'')))};const w=Math.max(...tb.rows.map(x=>x.length));tb.rows=tb.rows.map(x=>x.concat(Array(w-x.length).fill('')));
  $('#tbOut').innerHTML=big([[tb.rows.length,'행'],[w,'열']])+`<p class="mute small">칸을 눌러 바로 고칠 수 있어요. "?"로 표시된 칸은 꼭 확인해 주세요.</p><div class="scroll"><table><tbody>${tb.rows.map((x,i)=>`<tr>${x.map((v,j)=>`<td><input data-r="${i}" data-c="${j}" value="${esc(v)}" style="${v.includes('?')?'background:var(--chg)':''}" aria-label="칸"></td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="row" style="margin-top:10px"><button class="btn yel" id="tbSave" type="button">엑셀로 저장</button></div>`;
  $('#tbOut').oninput=e=>{const t=e.target;if(t.dataset.r!=null)tb.rows[+t.dataset.r][+t.dataset.c]=t.value};
  $('#tbSave').onclick=()=>save(`${safeName(tb.title||'표')}_${ymd(today,'')}.xlsx`,toXlsx([['표',tb.rows.map(x=>x.map(v=>/^-?[\d,]+(\.\d+)?$/.test(v)&&!/^0\d/.test(v)?+v.replace(/,/g,''):v))]]))}catch(e){$('#tbOut').innerHTML=err(T.aiErr(e))}};

/* 스타일 보충 */
const st=document.createElement('style');st.textContent='.checker{background:repeating-conic-gradient(#e9ecef 0 25%,#fff 0 50%) 0 0/20px 20px}.card .lst{margin:8px 0}';document.head.appendChild(st);
T.show();
}
