/* 뚝딱 오피스 — AI 명령창 · 서식 자판기 · 급여명세서 · 계산기 보강 · 제비뽑기 · 메모장 · 앱 모드 */
{
const T=window.TT;if(!T)throw new Error('core missing');
const {$,$$,esc,pad,ymd,pdate,today,won,safeName,baseName,extOf,toast,libOK,save,HANDLERS,readWB,aoa,toXlsx,preview,kind,korWon,bindDrop,TOOLS,ICONS}=T;
const K=T.docxKit;const main=document.querySelector('main');
const LS={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function sec(id,title,lead,html){const s=document.createElement('section');s.className='tool';s.id='t-'+id;s.hidden=true;s.innerHTML=`<h2>${title}</h2><p class="lead">${lead}</p>${html}`;main.appendChild(s);s.querySelectorAll('.drop').forEach(bindDrop);return s}
const big=items=>`<div class="big">${items.map((x,i)=>`<div class="${i===0?'hl':''}"><b>${x[0]}</b>${x[1]}</div>`).join('')}</div>`;
const IN_CLAUDE=/claude\.ai|claudeusercontent|anthropic/.test(location.hostname)||window.parent!==window;
const APP_URL='https://soneyn21-crypto.github.io/soneyn/office/',AI_URL='https://claude.ai/artifact/7STnsJg8sR22UUcbDmsZRA';

/* ======================= AI 명령창 (홈) ======================= */
const st=document.createElement('style');st.textContent=`
.cmd{margin-top:22px;border:2px solid var(--ink);border-radius:18px;padding:16px;background:var(--bg)}
.cmd textarea{min-height:76px;border:0;padding:6px 4px;font-size:17px;resize:vertical}.cmd textarea:focus-visible{outline:none}
.cmd .bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;border-top:1px solid var(--line);padding-top:10px}
.cmd .chipq{min-height:36px;padding:0 12px;border-radius:99px;border:1px solid var(--line);background:var(--panel);cursor:pointer;font-size:13.5px}
.cmd .att{font-size:13px;color:var(--mute);flex:1 1 160px}
.cmdOut{margin-top:14px;display:grid;gap:10px}
.bub{padding:14px 16px;border-radius:14px;background:var(--panel);white-space:pre-wrap;line-height:1.7}.bub.me{background:var(--ink);color:var(--bg);justify-self:end;max-width:85%}
.bub .files{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.bub .step{font-size:13px;color:var(--mute)}
@media(max-width:860px){.kbd b{display:none}.kbd span{display:inline!important}.tray svg.art{display:none}.tray{min-height:0;padding:22px}.tray h1{font-size:26px}.tray p{font-size:15px}.instb{padding:0 10px;font-size:14px}nav.side{display:none!important}.top{position:sticky;top:0;z-index:15;background:var(--bg)}main{padding-bottom:calc(90px + env(safe-area-inset-bottom))}.mnav{display:flex!important}}
.mnav{display:none;position:fixed;left:0;right:0;bottom:0;z-index:16;background:var(--bg);border-top:1px solid var(--line);padding:6px 6px calc(6px + env(safe-area-inset-bottom));justify-content:space-around}
.mnav a,.mnav button{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:11.5px;color:inherit;text-decoration:none;background:none;border:0;min-height:52px;justify-content:center;cursor:pointer}
.mnav svg{width:23px;height:23px;stroke:currentColor;fill:none;stroke-width:1.8}.mnav .on{color:var(--ink);font-weight:700}
.instb{min-height:44px;padding:0 14px;border-radius:10px;border:1.5px solid var(--ink);background:var(--yel);color:var(--yink);font-weight:800;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}
.pal ul{max-height:62vh}.pal .pg{font-size:12px;color:var(--mute);padding:10px 14px 2px}
.lotto{font:900 clamp(40px,8vw,84px)/1.1 Manrope,"Noto Sans KR";text-align:center;padding:30px 10px;border-radius:18px;background:var(--yel);color:var(--yink);min-height:150px;display:grid;place-items:center}
.notes{display:grid;grid-template-columns:240px minmax(0,1fr);gap:16px}.notes .nl{display:grid;gap:6px;align-content:start;max-height:70vh;overflow:auto}
.notes .nl button{text-align:left;padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:var(--bg);cursor:pointer;min-height:44px}.notes .nl button.on{border-color:var(--ink);background:var(--panel)}
.notes .nl small{display:block;color:var(--mute);font-size:12px}
@media(max-width:700px){.notes{grid-template-columns:1fr}.notes .nl{max-height:200px}}
`;document.head.appendChild(st);

const tray=$('#tray');const cmd=document.createElement('div');cmd.className='cmd';cmd.innerHTML=`
<label for="cmdIn" class="small" style="font-weight:700">무엇이든 시켜 보세요 <span class="mute" style="font-weight:400">— 파일을 넣고 적으면 그 파일로, 파일 없이 적으면 글·문서를 만들어 드려요</span></label>
<textarea id="cmdIn" placeholder="예) 이 엑셀에서 현장별 급여 합계 내서 표로 만들어 줘&#10;예) 이 영수증 사진들 날짜·금액 정리해서 엑셀로&#10;예) 다음 주 소방훈련 안내 공문 써 줘"></textarea>
<div class="bar"><span class="att" id="cmdAtt">첨부 없음</span><button class="chipq" type="button" id="cmdFile">＋ 파일</button><button class="chipq" type="button" id="cmdMic" hidden>🎙 말하기</button><button class="chipq" type="button" id="cmdNew">새 대화</button><button class="btn pri" type="button" id="cmdGo" style="min-height:44px">실행</button></div>
<div id="cmdEx" class="row" style="gap:6px;margin-top:10px"></div>`;
tray.after(cmd);const out=document.createElement('div');out.className='cmdOut';out.id='cmdOut';cmd.after(out);
const EX=['이 파일 내용 요약해 줘','엑셀에서 중복된 사람 찾아 줘','항목별 합계 표 만들어 줘','이 사진들로 사진대지 만들어 줘','연차 신청서 써 줘','거래처에 보낼 정중한 답장 메일 써 줘'];
$('#cmdEx').innerHTML=EX.map(e=>`<button class="chipq" type="button">${e}</button>`).join('');
$('#cmdEx').onclick=e=>{const b=e.target.closest('button');if(b){$('#cmdIn').value=b.textContent;$('#cmdIn').focus()}};
let cmdFiles=[];
function attInfo(){cmdFiles=T.getHomeFiles()||[];$('#cmdAtt').textContent=cmdFiles.length?`첨부 ${cmdFiles.length}개: ${cmdFiles.slice(0,3).map(f=>f.name).join(', ')}${cmdFiles.length>3?' 외':''}`:'첨부 없음'}
const _sugg=$('#sugg');new MutationObserver(attInfo).observe($('#sfiles'),{childList:true});
$('#cmdFile').onclick=()=>T.pickFiles(true,'',fs=>{if(fs.length)T.setHomeFiles(fs)});
$('#cmdNew').onclick=()=>{hist=[];out.innerHTML='';outputs.length=0;toast('새 대화를 시작했어요')};
$('#cmdIn').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();$('#cmdGo').click()}});
let hist=[];const outputs=[];
const bub=(cls,html)=>{const d=document.createElement('div');d.className='bub '+cls;d.innerHTML=html;out.appendChild(d);return d};

/* 파일 읽기 도우미 */
async function fileText(f,maxChars=40000){const k=kind(f),x=extOf(f.name);
 if(k==='excel'){const wb=await readWB(f);let s='';for(const sn of wb.SheetNames){const r=XLSX.utils.sheet_to_csv(wb.Sheets[sn],{blankrows:false});s+=`[시트: ${sn}]\n${r}\n`;if(s.length>maxChars)break}return s.slice(0,maxChars)}
 if(k==='pdf'){const L=window.pdfjsLib?window.pdfjsLib:null;await T.loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.min.js');await T.loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js');const doc=await pdfjsLib.getDocument({data:new Uint8Array(await f.arrayBuffer()),disableWorker:true,isEvalSupported:false}).promise;let s='';for(let i=1;i<=doc.numPages&&s.length<maxChars;i++){const tc=await(await doc.getPage(i)).getTextContent();s+=`[${i}쪽]\n`+tc.items.map(t=>t.str+(t.hasEOL?'\n':'')).join('')+'\n'}return s.slice(0,maxChars)||'(글자 없음: 스캔본일 수 있음)'}
 if(k==='docx'){const z=new PizZip(await f.arrayBuffer());const xml=z.file('word/document.xml')?.asText()||'';return xml.replace(/<w:p[ >][\s\S]*?<\/w:p>/g,m=>m.replace(/<[^>]+>/g,'')+'\n').replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').slice(0,maxChars)}
 if(['txt','csv','md','json','html','xml'].includes(x)||f.type.startsWith('text/'))return(await f.text()).slice(0,maxChars);
 return '(이 형식은 내용을 읽을 수 없어요)'}
async function shrinkImg(f,max=1600){try{const b=await createImageBitmap(f);const s=Math.min(1,max/Math.max(b.width,b.height));const c=document.createElement('canvas');c.width=b.width*s;c.height=b.height*s;c.getContext('2d').drawImage(b,0,0,c.width,c.height);return await new Promise(r=>c.toBlob(r,'image/jpeg',.85))}catch(e){return null}}
const OPEN={merge:'merge',split:'split',dedupe:'dedupe',clean:'clean',pivot:'pivot',convert:'convert',pdf:'pdf',pdfstamp:'pdfstamp',pdf2img:'pdf2img',photoboard:'photoboard',imgtool:'imgtool',rename:'rename',payslip:'payslip'};
function addOutput(name,blob,where){outputs.push({name,blob});const b=document.createElement('button');b.className='btn yel';b.type='button';b.textContent='⬇ '+name;b.onclick=()=>save(name,blob);where.querySelector('.files').appendChild(b)}
function fallbackRoute(q){const low=q.toLowerCase().replace(/[^\w가-힣\s]/g,' ');const toks=low.split(/\s+/).map(w=>w.replace(/(해줘|해 줘|줘|좀|을|를|이|가|은|는|으로|로|에서|에)$/,'')).filter(w=>w.length>1);return TOOLS.filter(t=>t.id!=='home').map(t=>{const txt=(t.n+' '+t.k).toLowerCase();let sc=0;toks.forEach(w=>{if(txt.includes(w))sc+=2});txt.split(/\s+/).forEach(w=>{if(w.length>1&&low.includes(w))sc+=1});return[t,sc]}).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,4).map(x=>x[0])}
$('#cmdGo').onclick=async()=>{const q=$('#cmdIn').value.trim();if(!q)return toast('무엇을 할지 적어 주세요');attInfo();const ai=T.getAI();bub('me',esc(q)+(cmdFiles.length?`<div class="small" style="opacity:.7;margin-top:6px">📎 ${esc(cmdFiles.map(f=>f.name).join(', '))}</div>`:''));$('#cmdIn').value='';
 if(!ai){const hits=fallbackRoute(q);const d=bub('',hits.length?`이 일에 맞는 도구를 찾았어요. 눌러서 바로 시작하세요.<div class="files">${hits.map(t=>`<a class="btn" href="#${t.id}" style="display:inline-flex;align-items:center;text-decoration:none">${t.n}</a>`).join('')}</div>`:'맞는 도구를 찾지 못했어요. 왼쪽(폰은 아래) "전체 도구"에서 골라 주세요.');if(!IN_CLAUDE)d.innerHTML+=`<p class="small mute" style="margin-top:10px">글로 시키는 AI 기능은 Claude에서 열었을 때 작동해요. <a href="${AI_URL}" target="_blank" rel="noopener">Claude에서 열기</a></p>`;if(cmdFiles.length&&hits[0]&&OPEN[hits[0].id]&&HANDLERS[hits[0].id]){/* 파일과 함께 도구로 */d.querySelectorAll('a').forEach((a,i)=>a.onclick=()=>{const h=HANDLERS[hits[i].id];if(h)setTimeout(()=>h(cmdFiles),50)})}return}
 const d=bub('','<span class="step">살펴보는 중…</span><div class="txt"></div><div class="files"></div>');const stepEl=d.querySelector('.step'),txt=d.querySelector('.txt');
 const fileList=cmdFiles.map((f,i)=>({번호:i,이름:f.name,종류:kind(f),크기KB:Math.round(f.size/1024)}));
 const imgs=[];if(T.aiImg()){for(const f of cmdFiles.filter(f=>kind(f)==='img').slice(0,6)){const b=await shrinkImg(f);if(b)imgs.push(b)}}
 const tools=[
  {name:'read_file',description:'첨부 파일의 내용을 텍스트로 읽는다. 엑셀은 시트별 CSV, PDF·워드는 글자. 사진은 이미 이미지로 첨부되어 있으니 읽지 말 것.',inputSchema:{type:'object',properties:{file:{type:'integer',description:'파일 번호'}},required:['file']},execute:async({file})=>{const f=cmdFiles[file];if(!f)throw new Error('없는 파일 번호');stepEl.textContent=`${f.name} 읽는 중…`;return await fileText(f)}},
  {name:'make_excel',description:'엑셀 파일(.xlsx)을 만들어 사용자에게 내려받기 버튼으로 준다. 숫자는 숫자 타입으로.',inputSchema:{type:'object',properties:{filename:{type:'string'},sheets:{type:'array',items:{type:'object',properties:{name:{type:'string'},rows:{type:'array',items:{type:'array',items:{}}}},required:['name','rows']}}},required:['filename','sheets']},execute:async({filename,sheets})=>{const n=safeName(filename.replace(/\.xlsx$/i,''))+'.xlsx';addOutput(n,toXlsx(sheets.map(s=>[s.name||'시트1',s.rows])),d);stepEl.textContent='엑셀 파일을 만들었어요';return '완료: '+n}},
  {name:'make_word',description:'워드 문서(.docx)를 만든다. 공문·보고서·안내문·회의록 등. blocks 순서대로 배치: {type:"title"|"heading"|"para"|"table", text?, rows?}. approval=true면 오른쪽 위에 담당/부서장/대표이사 결재란.',inputSchema:{type:'object',properties:{filename:{type:'string'},approval:{type:'boolean'},blocks:{type:'array',items:{type:'object',properties:{type:{type:'string'},text:{type:'string'},rows:{type:'array',items:{type:'array',items:{type:'string'}}}},required:['type']}}},required:['filename','blocks']},execute:async({filename,blocks,approval})=>{const n=safeName(filename.replace(/\.docx$/i,''))+'.docx';addOutput(n,await wordFromBlocks(blocks,approval),d);stepEl.textContent='워드 문서를 만들었어요';return '완료: '+n}},
  {name:'make_text',description:'텍스트·CSV·마크다운 파일을 만든다.',inputSchema:{type:'object',properties:{filename:{type:'string'},content:{type:'string'}},required:['filename','content']},execute:async({filename,content})=>{const n=safeName(filename);addOutput(n,new Blob([n.endsWith('.csv')?'﻿'+content:content]),d);return '완료: '+n}},
  {name:'open_tool',description:'사진대지·PDF 합치기·직인·이미지 변환·파일명 변경처럼 브라우저 도구가 더 잘하는 일은 해당 도구 화면을 첨부 파일과 함께 연다. tool 값: '+Object.keys(OPEN).join(', '),inputSchema:{type:'object',properties:{tool:{type:'string'},files:{type:'array',items:{type:'integer'}}},required:['tool']},execute:async({tool,files})=>{const t=OPEN[tool];if(!t)throw new Error('없는 도구');const fs=(files&&files.length?files.map(i=>cmdFiles[i]).filter(Boolean):cmdFiles);const a=document.createElement('a');a.className='btn';a.href='#'+t;a.style.cssText='display:inline-flex;align-items:center;text-decoration:none';a.textContent='→ '+(TOOLS.find(x=>x.id===t)?.n||t)+' 열기';a.onclick=()=>{if(fs.length&&HANDLERS[t])setTimeout(()=>HANDLERS[t](fs),60)};d.querySelector('.files').appendChild(a);return '도구 버튼을 보여 줌: '+t}}
 ];
 const sys=`당신은 한국 회사 사무직원을 돕는 'AI 비서'입니다. 사용자의 요청을 실제로 끝까지 처리하세요.
규칙:
- 첨부 파일이 있으면 먼저 read_file로 읽고 그 내용만 근거로 작업하세요. 숫자·이름·날짜를 지어내지 마세요. 계산은 꼼꼼히 하고 합계를 검산하세요.
- 결과물이 표면 make_excel, 문서면 make_word, 그 밖의 파일이면 make_text로 실제 파일을 만들어 주세요. 짧은 답·문장은 그냥 답변으로.
- 사진대지·PDF 합치기/직인/변환·이미지 줄이기·파일명 변경은 open_tool로 해당 도구를 열어 주세요.
- 결재란은 "담당 / 부서장 / 대표이사". 공문 말투는 정중한 개조식.
- 최종 답변은 마크다운 기호(**, #) 없이, 무엇을 했는지와 확인할 점을 3~6줄로 짧게.
첨부 파일 목록: ${JSON.stringify(fileList)}${imgs.length?`\n사진 ${imgs.length}장이 이미지로 함께 첨부되어 있습니다(첨부 목록의 img 순서대로).`:''}`;
 const msgs=[...hist.slice(-6),{role:'user',content:sys+'\n\n요청: '+q}];
 try{const r=await ai(msgs,{tools,images:imgs.length?imgs:undefined,modelTier:'complex',cache:false,onText:({text})=>{txt.textContent=text;stepEl.textContent=''}});txt.textContent=r.text;stepEl.textContent='';hist.push({role:'user',content:'요청: '+q+(cmdFiles.length?` (첨부: ${cmdFiles.map(f=>f.name).join(', ')})`:'')},{role:'assistant',content:r.text.slice(0,2000)})}
 catch(e){stepEl.textContent='';txt.textContent=T.aiErr(e)}
 d.scrollIntoView({behavior:'smooth',block:'nearest'})};
async function wordFromBlocks(blocks,approval){const{R,Pp,TBL,docx}=K;let b='';
 if(approval)b+=TBL([{c:['담당','부서장','대표이사'].map(t=>({t,shade:1,b:1}))},{h:900,c:['','','']}],[1300,1300,1300],{right:1})+Pp('',{after:120});
 for(const k of blocks){const t=String(k.text??'');if(k.type==='title')b+=Pp(R(t,{b:1,sz:40}),{jc:'center',after:280});else if(k.type==='heading')b+=Pp(R(t,{b:1,sz:26}),{before:200,after:100});else if(k.type==='table'&&Array.isArray(k.rows)&&k.rows.length){const w=Math.max(...k.rows.map(r=>r.length));const cw=Math.floor(9638/w);b+=TBL(k.rows.map((r,i)=>({c:[...r,...Array(w-r.length).fill('')].map(v=>({t:String(v??''),shade:i===0?1:0,b:i===0?1:0}))})),Array(w).fill(cw))+Pp('',{after:120})}else t.split('\n').forEach(l=>b+=Pp(R(l,{sz:22}),{after:80}))}
 return docx(b)}

/* 음성 입력 (명령창) */
(async()=>{const C=window.claude;if(!C||!C.use)return;try{const d=await C.use('dictation');if(!d)return;const b=$('#cmdMic');b.hidden=false;let on=false;d.onFinal(({text})=>{const i=$('#cmdIn');i.value=(i.value?i.value+' ':'')+text});d.onState(({state})=>{on=state==='listening';b.textContent=on?'■ 멈추기':'🎙 말하기'});b.onclick=()=>{if(on)d.stop().catch(()=>{});else d.start().catch(()=>{})}}catch(e){}})();

/* ======================= 서식 자판기 ======================= */
const F=(label,key,type='text',opts)=>({label,key,type,opts});
const FORMS=[
 {id:'leave',n:'휴가(연차) 신청서',title:'휴 가 신 청 서',fields:[F('소속','dept'),F('직위','pos'),F('성명','name'),F('휴가 종류','kind','select',['연차','오전 반차','오후 반차','병가','경조휴가','공가','기타']),F('시작일','from','date'),F('종료일','to','date'),F('일수','days'),F('비상 연락처','tel'),F('업무 대행자','sub')],secs:[['사유','reason','개인 사유']],close:'위와 같이 휴가를 신청하오니 허락하여 주시기 바랍니다.',sign:'신청인'},
 {id:'trip',n:'출장 신청서',title:'출 장 신 청 서',fields:[F('소속','dept'),F('성명','name'),F('출장지','place'),F('시작일','from','date'),F('종료일','to','date'),F('동행자','with'),F('교통편','car'),F('예상 경비','cost')],secs:[['출장 목적','purpose',''],['주요 일정','plan','']],close:'위와 같이 출장을 신청합니다.',sign:'신청인'},
 {id:'tripr',n:'출장 결과 보고서',title:'출 장 결 과 보 고 서',fields:[F('소속','dept'),F('성명','name'),F('출장지','place'),F('시작일','from','date'),F('종료일','to','date'),F('사용 경비','cost')],secs:[['출장 목적','purpose',''],['주요 내용','body',''],['결과 및 향후 조치','next','']],close:'위와 같이 출장 결과를 보고합니다.',sign:'보고자'},
 {id:'incident',n:'경위서',title:'경 위 서',fields:[F('소속','dept'),F('직위','pos'),F('성명','name'),F('발생 일시','when','datetime-local'),F('발생 장소','place')],secs:[['경위','body',''],['조치 사항','act',''],['재발 방지 대책','prevent','']],close:'위 내용은 사실과 다름없음을 확인합니다.',sign:'작성자'},
 {id:'apology',n:'시말서',title:'시 말 서',fields:[F('소속','dept'),F('직위','pos'),F('성명','name'),F('발생 일시','when','datetime-local')],secs:[['사건 내용','body',''],['반성 및 다짐','promise','']],close:'위와 같이 시말서를 제출합니다.',sign:'작성자'},
 {id:'resign',n:'사직서',title:'사 직 서',fields:[F('소속','dept'),F('직위','pos'),F('성명','name'),F('입사일','join','date'),F('퇴사 예정일','out','date')],secs:[['사직 사유','reason','개인 사정']],close:'위 본인은 상기 사유로 사직하고자 하오니 재가하여 주시기 바랍니다.',sign:'제출인',noApprovalDefault:false},
 {id:'handover',n:'업무 인수인계서',title:'업 무 인 수 인 계 서',fields:[F('인계자','from'),F('인수자','to'),F('인계일','date','date'),F('입회자','witness')],items:{cols:['업무','현황','비고'],money:false},secs:[['미결 사항','pending',''],['참고 자료','refs','']],close:'위와 같이 업무를 인수인계합니다.',sign:'인계자,인수자'},
 {id:'minutes',n:'회의록',title:'회 의 록',fields:[F('회의명','title'),F('일시','when','datetime-local'),F('장소','place'),F('참석자','who'),F('작성자','writer')],secs:[['안건','agenda',''],['논의 내용','body',''],['결정 사항','decide',''],['향후 일정·담당','next','']],sign:''},
 {id:'quote',n:'견적서',title:'견 적 서',supplier:true,fields:[F('수신(업체명)','to'),F('견적일','date','date'),F('유효기간','valid','text'),F('납기','due'),F('결제 조건','pay')],items:{cols:['품명','규격','수량','단가','금액','비고'],money:true},secs:[['특이 사항','note','']],close:'아래와 같이 견적합니다.',sign:''},
 {id:'statement',n:'거래명세서',title:'거 래 명 세 서',supplier:true,fields:[F('공급받는 자','to'),F('거래일','date','date')],items:{cols:['품명','규격','수량','단가','금액','비고'],money:true},secs:[],sign:'인수자'},
 {id:'proxy',n:'위임장',title:'위 임 장',fields:[F('위임인 성명','a'),F('위임인 생년월일','ab'),F('위임인 주소','aa'),F('수임인 성명','b'),F('수임인 생년월일','bb'),F('수임인 주소','ba'),F('위임인과의 관계','rel')],secs:[['위임 내용','body','']],close:'위 사람에게 위 내용에 관한 일체의 권한을 위임합니다.',sign:'위임인',noApprovalDefault:true},
 {id:'career',n:'경력증명서',title:'경 력 증 명 서',supplier:true,fields:[F('성명','name'),F('생년월일','birth'),F('주소','addr'),F('근무 기간(시작)','from','date'),F('근무 기간(종료)','to','date'),F('소속','dept'),F('직위','pos'),F('담당 업무','task'),F('용도','use')],secs:[],close:'위 사람은 위와 같이 당사에 근무하였음을 증명합니다.',sign:'company',noApprovalDefault:true},
 {id:'purchase',n:'물품 구매 요청서',title:'물 품 구 매 요 청 서',fields:[F('요청 부서·현장','dept'),F('요청자','name'),F('요청일','date','date'),F('필요일','need','date')],items:{cols:['품명','규격','수량','단가','금액','비고'],money:true},secs:[['요청 사유','reason','']],close:'위와 같이 물품 구매를 요청합니다.',sign:'요청자'},
 {id:'safety',n:'안전보건교육 일지',title:'안 전 보 건 교 육 일 지',fields:[F('교육 일시','when','datetime-local'),F('교육 장소','place'),F('교육 종류','kind','select',['정기교육','채용 시 교육','작업내용 변경 시 교육','특별교육','관리감독자 교육']),F('교육 시간','hours'),F('강사','teacher'),F('대상 인원','count')],secs:[['교육 내용','body','1. 작업장 안전수칙\n2. 보호구 착용 방법\n3. 사고 발생 시 비상연락·대피 요령']],items:{cols:['번호','소속','성명','서명'],money:false,rows:10},sign:'교육 담당자'}
];
const CO=LS.get('tt_coinfo',{name:'',biz:'',ceo:'',addr:'',tel:''});
sec('forms','서식 자판기','자주 쓰는 회사 서식 14종. 고르고 칸만 채우면 결재란 달린 워드 문서가 나옵니다. 회사 정보는 한 번 적어 두면 견적서·명세서·증명서에 자동으로 들어가요.',
`<div class="row" style="gap:6px" id="fmPick">${FORMS.map((f,i)=>`<button class="btn" type="button" data-f="${i}" style="min-height:40px;padding:0 14px;font-weight:500">${f.n}</button>`).join('')}</div>
<details style="margin-top:14px"><summary style="cursor:pointer;font-weight:700;min-height:44px;display:flex;align-items:center">회사(공급자) 정보</summary><div class="opts">${[['name','상호'],['biz','사업자등록번호'],['ceo','대표자'],['addr','주소'],['tel','전화']].map(c=>`<label class="f">${c[1]}<input data-co="${c[0]}" value="${esc(CO[c[0]])}" style="width:${c[0]==='addr'?'320':'180'}px"></label>`).join('')}</div></details>
<div id="fmBody" style="margin-top:14px"></div>`);
let fmCur=0,fmItems=[];
$$('[data-co]').forEach(i=>i.oninput=()=>{CO[i.dataset.co]=i.value;LS.set('tt_coinfo',CO)});
$('#fmPick').onclick=e=>{const b=e.target.closest('[data-f]');if(b){fmCur=+b.dataset.f;fmRender()}};
function fmRender(){const f=FORMS[fmCur];$$('#fmPick [data-f]').forEach(b=>b.classList.toggle('pri',+b.dataset.f===fmCur));const saved=LS.get('tt_fm_'+f.id,{});
 fmItems=saved._items||Array.from({length:f.items?.rows||3},(_,i)=>f.items?f.items.cols.map(c=>c==='번호'?String(i+1):c==='수량'?'1':''):[]);
 $('#fmBody').innerHTML=`<h3>${f.n}</h3><div class="opts">${f.fields.map(x=>x.type==='select'?`<label class="f">${x.label}<select data-k="${x.key}">${x.opts.map(o=>`<option ${saved[x.key]===o?'selected':''}>${o}</option>`).join('')}</select></label>`:`<label class="f">${x.label}<input type="${x.type}" data-k="${x.key}" value="${esc(saved[x.key]??(x.type==='date'&&/date|from/.test(x.key)?ymd(today):''))}" style="width:${x.type==='text'?'200px':'auto'}"></label>`).join('')}</div>
 ${f.items?`<div class="scroll" style="max-height:none;margin:8px 0"><table><thead><tr>${f.items.cols.map(c=>`<th>${c}</th>`).join('')}<th></th></tr></thead><tbody id="fmRows"></tbody></table></div><div class="row"><button class="btn" id="fmAdd" type="button">행 추가</button><b id="fmSum"></b></div>`:''}
 ${f.secs.map(s=>`<label class="f" style="margin-top:10px">${s[0]}<textarea data-k="${s[1]}" style="min-height:90px" placeholder="${esc(s[2]?'예) '+s[2]:'')}">${esc(saved[s[1]]??'')}</textarea></label>`).join('')}
 <div class="opts"><label class="chk"><input type="checkbox" id="fmAp" ${f.noApprovalDefault?'':'checked'}> 결재란 (담당/부서장/대표이사)</label><button class="btn yel" id="fmRun" type="button">워드로 저장</button><button class="btn" id="fmClr" type="button">칸 비우기</button></div>`;
 fmRows();$('#fmBody').oninput=e=>{const k=e.target.dataset.k;if(k){const s=LS.get('tt_fm_'+f.id,{});s[k]=e.target.value;LS.set('tt_fm_'+f.id,s)}};
 $('#fmAdd')&&($('#fmAdd').onclick=()=>{fmItems.push(f.items.cols.map(c=>c==='번호'?String(fmItems.length+1):c==='수량'?'1':''));fmRows()});
 $('#fmClr').onclick=()=>{LS.set('tt_fm_'+f.id,{});fmRender()};$('#fmRun').onclick=fmMake}
const ci=(f,n)=>f.items.cols.indexOf(n);const numv=v=>+String(v).replace(/[^\d.-]/g,'')||0;
function fmCalc(){const f=FORMS[fmCur];if(!f.items?.money)return 0;let t=0;fmItems.forEach(r=>{const a=numv(r[ci(f,'수량')])*numv(r[ci(f,'단가')]);if(r[ci(f,'단가')]!=='')r[ci(f,'금액')]=a?won(a):'';t+=numv(r[ci(f,'금액')])});return t}
function fmRows(){const f=FORMS[fmCur];if(!f.items)return;const t=fmCalc();$('#fmRows').innerHTML=fmItems.map((r,i)=>`<tr>${r.map((v,j)=>`<td><input data-r="${i}" data-c="${j}" value="${esc(v)}" ${['수량','단가','금액'].includes(f.items.cols[j])?'style="text-align:right"':''} ${f.items.cols[j]==='금액'?'readonly':''} aria-label="${f.items.cols[j]}"></td>`).join('')}<td><button class="ib" data-x="${i}" type="button" aria-label="삭제">✕</button></td></tr>`).join('');
 if(f.items.money)$('#fmSum').textContent=`공급가 ${won(t)}원 · 부가세 ${won(Math.floor(t*.1))}원 · 합계 ${won(t+Math.floor(t*.1))}원`;
 $('#fmRows').oninput=e=>{const x=e.target;if(x.dataset.r==null)return;fmItems[+x.dataset.r][+x.dataset.c]=x.value;const s=LS.get('tt_fm_'+f.id,{});s._items=fmItems;LS.set('tt_fm_'+f.id,s);if(f.items.money){const tt=fmCalc();const row=x.closest('tr');row.querySelectorAll('input')[ci(f,'금액')].value=fmItems[+x.dataset.r][ci(f,'금액')];$('#fmSum').textContent=`공급가 ${won(tt)}원 · 부가세 ${won(Math.floor(tt*.1))}원 · 합계 ${won(tt+Math.floor(tt*.1))}원`}};
 $('#fmRows').onclick=e=>{const b=e.target.closest('[data-x]');if(b){fmItems.splice(+b.dataset.x,1);fmRows()}}}
const fdate=v=>{if(!v)return'';const m=/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(v);if(!m)return v;return`${+m[1]}. ${+m[2]}. ${+m[3]}.`+(m[4]?` ${m[4]}:${m[5]}`:'')};
async function fmMake(){if(!libOK('JSZip'))return;const{R,Pp,TBL,docx}=K;const f=FORMS[fmCur];const v={};$$('#fmBody [data-k]').forEach(i=>v[i.dataset.k]=i.value);let b='';
 if($('#fmAp').checked)b+=TBL([{c:['담당','부서장','대표이사'].map(t=>({t,shade:1,b:1}))},{h:900,c:['','','']}],[1300,1300,1300],{right:1});
 b+=Pp(R(f.title,{b:1,sz:44}),{jc:'center',before:200,after:300});
 const pairs=f.fields.map(x=>[x.label,x.type.startsWith('date')?fdate(v[x.key]):v[x.key]||'']);
 // 기간 합치기
 const merged=[];for(let i=0;i<pairs.length;i++){const p=pairs[i],q=pairs[i+1];if(q&&/시작|from/.test(f.fields[i].key+p[0])&&/종료|to/.test(f.fields[i+1].key+q[0])&&f.fields[i].type==='date'){merged.push([p[0].replace(/\s*\(?시작\)?|시작일/,'')||'기간',`${p[1]} ~ ${q[1]}`]);i++}else merged.push(p)}
 if(merged[0]&&merged[0][0]==='')merged[0][0]='기간';merged.forEach(m=>{if(m[0]==='근무 기간'||m[0]==='')m[0]=m[0]||'기간'});
 const rows=[];for(let i=0;i<merged.length;i+=2){const a=merged[i],c=merged[i+1];rows.push({h:480,c:c?[{t:a[0],shade:1,b:1},{t:a[1],jc:'left'},{t:c[0],shade:1,b:1},{t:c[1],jc:'left'}]:[{t:a[0],shade:1,b:1},{t:a[1],jc:'left'},{t:'',shade:1},{t:''}]})}
 if(f.supplier&&f.id!=='career'){b+=TBL([{c:[{t:'공 급 자',shade:1,b:1},{t:`${CO.name}  (대표 ${CO.ceo})`,jc:'left'},{t:'사업자번호',shade:1,b:1},{t:CO.biz,jc:'left'}]},{c:[{t:'주    소',shade:1,b:1},{t:CO.addr,jc:'left'},{t:'전    화',shade:1,b:1},{t:CO.tel,jc:'left'}]}],[1500,3800,1500,2838])+Pp('',{after:100})}
 b+=TBL(rows,[1500,3319,1500,3319])+Pp('',{after:160});
 if(f.close&&f.items?.money&&f.id==='quote'){b+=Pp(R(f.close,{sz:23}),{after:120})}
 if(f.items){const cols=f.items.cols;const w=cols.map(c=>({번호:700,품명:2600,업무:3000,규격:1300,수량:800,단가:1300,금액:1500,비고:1300,현황:4000,소속:2500,성명:2500,서명:3000}[c]||1500));const sc=9638/w.reduce((a,b)=>a+b,0);const ww=w.map(x=>Math.floor(x*sc));
  const tr=[{c:cols.map(t=>({t,shade:1,b:1}))},...fmItems.filter(r=>r.some((x,j)=>x&&cols[j]!=='번호'&&cols[j]!=='수량')||f.items.rows).map(r=>({h:f.items.rows?520:0,c:r.map((x,j)=>({t:x,jc:['수량','단가','금액'].includes(cols[j])?'right':cols[j]==='번호'?'center':'left'}))}))];
  if(f.items.money){const t=fmCalc(),vat=Math.floor(t*.1);const span=cols.length-2;[['공급가액',t],['부 가 세',vat],['합    계',t+vat]].forEach(([k,n])=>tr.push({c:cols.map((_,j)=>j===0?{t:k,shade:1,b:1}:j===ci(f,'금액')?{t:won(n),jc:'right',b:1}:j===cols.length-1&&k.startsWith('합')?{t:'',jc:'left'}:'')}));b+=Pp(R(`합계금액: 일금 ${korWon(t+vat)}원정 (₩${won(t+vat)}, 부가세 포함)`,{b:1,sz:24}),{after:120})}
  b+=TBL(tr,ww)+Pp('',{after:160})}
 f.secs.forEach(s=>{const t=v[s[1]]||'';b+=Pp(R('■ '+s[0],{b:1,sz:24}),{before:120,after:80});t.split('\n').forEach(l=>b+=Pp(R(l||' ',{sz:22}),{ind:240,after:60}))});
 if(f.close&&f.id!=='quote')b+=Pp('',{after:200})+Pp(R(f.close,{sz:23}),{jc:'center',after:240});
 b+=Pp(R(fdate(ymd(today)),{sz:23}),{jc:'center',after:300});
 if(f.sign==='company')b+=Pp(R(`${CO.name||'회사명'}   대표이사  ${CO.ceo||''}   (인)`,{b:1,sz:28}),{jc:'center'});else if(f.sign)f.sign.split(',').forEach(sg=>{const nm=v.name||v[sg==='인계자'?'from':sg==='인수자'?'to':'writer']||(sg==='위임인'?v.a:'')||'';b+=Pp(R(`${sg} :  ${nm||'                '}   (서명 또는 인)`,{sz:23}),{jc:'right',after:120})});
 save(`${f.n.replace(/[()]/g,'')}_${(v.name||v.to||v.title||'').trim()?safeName(v.name||v.to||v.title)+'_':''}${ymd(today,'')}.docx`,await docx(b))}
fmRender();

/* ======================= 급여명세서 일괄 ======================= */
const sl={};
sec('payslip','급여명세서 일괄 만들기','급여대장 엑셀(한 줄에 한 사람)을 넣으면 사람마다 임금명세서를 만들어 한 파일로 묶어 드립니다. 지급 항목과 공제 항목만 골라 주세요.',
`<div class="drop" data-for="payslip" data-accept=".xlsx,.xls,.csv"><b>급여대장 엑셀 끌어다 놓기</b><span class="mute small" id="payslipNm">첫 행에 이름·기본급·식대·국민연금… 같은 제목이 있으면 됩니다</span></div>
<div class="opts"><label class="f">이름 열<select id="slN"></select></label><label class="f">귀속 연월<input type="month" id="slMo"></label><label class="f">지급일<input type="date" id="slDt"></label><label class="f">회사명<input id="slCo" style="width:200px"></label></div>
<div class="row" style="align-items:start;gap:24px"><div><div class="small" style="font-weight:700">지급 항목</div><div id="slPay"></div></div><div><div class="small" style="font-weight:700">공제 항목</div><div id="slDed"></div></div><div><div class="small" style="font-weight:700">인적 사항(선택)</div><div id="slInfo"></div></div></div>
<div class="row" style="margin-top:12px"><button class="btn yel" id="slRun" type="button">명세서 만들기</button></div><div id="slOut"></div>`);
$('#slMo').value=`${today.getFullYear()}-${pad(today.getMonth()+1)}`;$('#slDt').value=ymd(today);$('#slCo').value=CO.name||'';
HANDLERS.payslip=async fs=>{T.go('payslip');try{sl.f=fs[0];const wb=await readWB(fs[0]);Object.assign(sl,aoa(wb.Sheets[wb.SheetNames[0]]));$('#payslipNm').textContent=`${fs[0].name} · ${sl.rows.length}명`;const h=sl.h;
 const isNum=i=>sl.rows.slice(0,20).filter(r=>String(r[i]).replace(/[,\s원]/g,'')!==''&&isFinite(+String(r[i]).replace(/[,\s원]/g,''))).length>=Math.min(3,sl.rows.length);
 const DED=/연금|건강|요양|고용|소득세|지방|공제|가불|원천|상조|조합/;const SKIP=/합계|총액|실지급|차인|실수령|지급액계|공제액계/;const nameI=Math.max(0,h.findIndex(x=>/성명|이름/.test(x)));
 $('#slN').innerHTML=h.map((x,i)=>`<option value="${i}" ${i===nameI?'selected':''}>${esc(x)}</option>`).join('');
 const cb=(i,on,nm)=>`<label class="chk" style="min-height:34px"><input type="checkbox" name="${nm}" value="${i}" ${on?'checked':''}> ${esc(h[i])}</label>`;
 $('#slPay').innerHTML=h.map((x,i)=>isNum(i)&&!DED.test(x)&&!SKIP.test(x)&&i!==nameI?cb(i,true,'slp'):'').join('');$('#slDed').innerHTML=h.map((x,i)=>isNum(i)&&!SKIP.test(x)&&i!==nameI?cb(i,DED.test(x),'sld'):'').join('');$('#slInfo').innerHTML=h.map((x,i)=>!isNum(i)&&i!==nameI?cb(i,/부서|소속|직위|직급|현장|사번|입사/.test(x),'sli'):'').join('')}catch(e){toast('파일을 읽지 못했어요')}};
$('#slRun').onclick=async()=>{if(!sl.rows)return toast('급여대장을 넣어 주세요');if(!libOK('JSZip'))return;const{R,Pp,TBL,docx}=K;const P=$$('[name=slp]:checked').map(x=>+x.value),D=$$('[name=sld]:checked').filter(x=>!P.includes(+x.value)).map(x=>+x.value),I=$$('[name=sli]:checked').map(x=>+x.value),ni=+$('#slN').value;const n=v=>+String(v??'').replace(/[,\s원]/g,'')||0;
 const [yy,mm]=$('#slMo').value.split('-');const co=$('#slCo').value;let body='';let total=0;
 sl.rows.forEach((r,idx)=>{const pay=P.map(i=>[sl.h[i],n(r[i])]).filter(x=>x[1]),ded=D.map(i=>[sl.h[i],n(r[i])]).filter(x=>x[1]);const ps1=pay.reduce((s,x)=>s+x[1],0),ds=ded.reduce((s,x)=>s+x[1],0);total+=ps1-ds;const L=Math.max(pay.length,ded.length);
  body+=Pp(R(`${yy}년 ${+mm}월 임금명세서`,{b:1,sz:40}),{jc:'center',after:120})+Pp(R(`${co}   ·   지급일 ${fdate($('#slDt').value)}`,{sz:20}),{jc:'center',after:200});
  const info=[['성명',String(r[ni]??'')],...I.map(i=>[sl.h[i],String(r[i]??'')])];const ir=[];for(let i=0;i<info.length;i+=2)ir.push({c:[{t:info[i][0],shade:1,b:1},{t:info[i][1],jc:'left'},{t:info[i+1]?.[0]||'',shade:1,b:1},{t:info[i+1]?.[1]||'',jc:'left'}]});
  body+=TBL(ir,[1600,3219,1600,3219])+Pp('',{after:160});
  const tr=[{c:[{t:'지급 항목',shade:1,b:1},{t:'금액',shade:1,b:1},{t:'공제 항목',shade:1,b:1},{t:'금액',shade:1,b:1}]}];for(let i=0;i<L;i++)tr.push({c:[{t:pay[i]?.[0]||'',jc:'left'},{t:pay[i]?won(pay[i][1]):'',jc:'right'},{t:ded[i]?.[0]||'',jc:'left'},{t:ded[i]?won(ded[i][1]):'',jc:'right'}]});
  tr.push({c:[{t:'지급 합계',shade:1,b:1},{t:won(ps1),jc:'right',b:1},{t:'공제 합계',shade:1,b:1},{t:won(ds),jc:'right',b:1}]});tr.push({c:[{t:'실 지급액',shade:1,b:1},{t:won(ps1-ds)+'원',jc:'right',b:1,sz:24},{t:'',shade:1},{t:''}]});
  body+=TBL(tr,[2600,2219,2600,2219])+Pp('',{after:160})+Pp(R('※ 근로기준법 제48조에 따라 임금의 구성항목·계산방법·공제내역을 적은 임금명세서를 교부합니다. 계산방법은 회사 급여 규정에 따릅니다.',{sz:18}),{after:0});
  if(idx<sl.rows.length-1)body+='<w:p><w:r><w:br w:type="page"/></w:r></w:p>'});
 const blob=await docx(body);$('#slOut').innerHTML=big([[sl.rows.length,'명'],[won(total),'실지급 합계(원)']])+'<button class="btn yel" id="slSave" type="button">명세서 저장 (한 파일)</button>';$('#slSave').onclick=()=>save(`${yy}년 ${+mm}월 임금명세서_${sl.rows.length}명.docx`,blob)};

/* ======================= 계산기 보강 ======================= */
const cc=$('#t-calc .calcs');if(cc){cc.insertAdjacentHTML('beforeend',`
<div class="card"><h3>날짜 더하기·빼기</h3><div class="opts"><label class="f">기준일<input type="date" id="daB"></label><label class="f">더할 날<input type="number" id="daN" value="30" style="width:100px"></label><label class="f">단위<select id="daU"><option value="d">일</option><option value="bd">영업일(평일·공휴일 제외)</option><option value="m">개월</option><option value="y">년</option></select></label></div><div class="res hl" id="daRes">–</div><p class="mute small" id="daSub">계약 만료일, 처리 기한(접수 후 영업일 14일 등) 계산에 쓰세요. 음수를 넣으면 이전 날짜.</p></div>
<div class="card"><h3>만 나이 · 근속 기간</h3><div class="opts"><label class="f">생년월일 또는 입사일<input type="date" id="agB" value="1990-01-01"></label><label class="f">기준일<input type="date" id="agT"></label></div><div class="res" id="agRes">–</div><p class="mute small" id="agSub"></p></div>
<div class="card"><h3>단위 변환</h3><div class="opts"><label class="f">값<input type="number" id="unV" value="100" style="width:130px"></label><label class="f">종류<select id="unK"><option value="area">면적 (평 ↔ ㎡)</option><option value="len">길이 (m ↔ ft ↔ inch)</option><option value="wt">무게 (kg ↔ lb ↔ 근)</option><option value="temp">온도 (℃ ↔ ℉)</option><option value="pow">동력 (kW ↔ 마력)</option><option value="vol">부피 (L ↔ 갤런 ↔ ㎥)</option></select></label></div><table><tbody id="unT"></tbody></table></div>`);
 $('#daB').value=ymd(today);$('#agT').value=ymd(today);
 const calcDa=()=>{const b=pdate($('#daB').value),n=Math.trunc(+$('#daN').value||0),u=$('#daU').value;if(!b)return;let d=new Date(b);if(u==='d')d.setDate(d.getDate()+n);else if(u==='m'||u==='y'){const day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+(u==='m'?n:n*12));d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()))}else{let k=0;const s=n<0?-1:1;while(k<Math.abs(n)){d.setDate(d.getDate()+s);const w=d.getDay();if(w&&w!==6&&!T.HOL[ymd(d)])k++}}const W='일월화수목금토';$('#daRes').textContent=`${d.getFullYear()}. ${d.getMonth()+1}. ${d.getDate()}.(${W[d.getDay()]})`};
 ['#daB','#daN','#daU'].forEach(s=>$(s).addEventListener('input',calcDa));calcDa();
 const calcAg=()=>{const b=pdate($('#agB').value),t=pdate($('#agT').value);if(!b||!t||t<b){$('#agRes').textContent='–';return}let y=t.getFullYear()-b.getFullYear(),m=t.getMonth()-b.getMonth(),d=t.getDate()-b.getDate();if(d<0){m--;d+=new Date(t.getFullYear(),t.getMonth(),0).getDate()}if(m<0){y--;m+=12}$('#agRes').textContent=`만 ${y}세 · ${y}년 ${m}개월 ${d}일`;$('#agSub').textContent=`총 ${Math.round((t-b)/864e5).toLocaleString()}일 · 생년월일이면 만 나이, 입사일이면 근속 기간으로 보세요.`};
 ['#agB','#agT'].forEach(s=>$(s).addEventListener('input',calcAg));calcAg();
 const U={area:[['㎡',1],['평',1/3.305785],['ft²',10.76391]],len:[['m',1],['cm',100],['ft',3.28084],['inch',39.3701]],wt:[['kg',1],['lb',2.20462],['근(600g)',1/0.6]],pow:[['kW',1],['마력(PS)',1.35962],['HP',1.34102]],vol:[['L',1],['㎥',0.001],['갤런(US)',0.264172]]};
 const calcUn=()=>{const v=+$('#unV').value||0,k=$('#unK').value;const f=x=>Math.round(x*1000)/1000;let rows;if(k==='temp')rows=[[`${v} ℃`,`${f(v*9/5+32)} ℉`],[`${v} ℉`,`${f((v-32)*5/9)} ℃`]];else{const u=U[k];rows=u.map(([n,r])=>[`${v} ${n}`,u.filter(x=>x[0]!==n).map(([n2,r2])=>`${f(v/r*r2).toLocaleString('ko-KR')} ${n2}`).join(' · ')])}$('#unT').innerHTML=rows.map(r=>`<tr><td style="white-space:nowrap"><b>${esc(r[0])}</b></td><td>= ${esc(r[1])}</td></tr>`).join('')};
 ['#unV','#unK'].forEach(s=>$(s).addEventListener('input',calcUn));calcUn()}

/* ======================= 제비뽑기·당번 ======================= */
sec('lottery','제비뽑기 · 순서 · 조 나누기 · 당번표','이름만 적으면 공정하게 뽑아 드립니다. 청소 당번, 발표 순서, 회식 자리, 조 편성에 쓰세요.',
`<label class="f">이름 (한 줄에 한 명 또는 쉼표로)<textarea id="ltN" style="min-height:110px" placeholder="예)
김민수
이서연
박지훈"></textarea></label>
<div class="opts"><button class="btn pri" id="ltOne" type="button">한 명 뽑기</button><label class="f">뽑을 인원<input type="number" id="ltK" value="2" min="1" style="width:90px"></label><button class="btn" id="ltSome" type="button">여러 명 뽑기</button><button class="btn" id="ltOrd" type="button">순서 정하기</button><label class="f">조 개수<input type="number" id="ltG" value="2" min="2" style="width:90px"></label><button class="btn" id="ltGrp" type="button">조 나누기</button></div>
<div class="lotto" id="ltRes">누구일까요?</div><div id="ltList" style="margin-top:14px"></div>
<h3 style="margin-top:26px">한 달 당번표</h3><div class="opts"><label class="f">월<input type="month" id="ltM"></label><label class="chk"><input type="checkbox" id="ltW" checked> 평일만 (공휴일 제외)</label><label class="chk"><input type="checkbox" id="ltS" checked> 순서 섞기</label><button class="btn" id="ltDuty" type="button">당번표 만들기</button></div><div id="ltDutyOut"></div>`);
$('#ltM').value=`${today.getFullYear()}-${pad(today.getMonth()+1)}`;
const ltNames=()=>$('#ltN').value.split(/[\n,]/).map(s=>s.trim()).filter(Boolean);
const rnd=n=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%n};const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
let ltTimer=null;function roll(final,cb){const ns=ltNames();const el=$('#ltRes');let k=0;clearInterval(ltTimer);const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduce){el.textContent=final;cb&&cb();return}ltTimer=setInterval(()=>{el.textContent=ns[rnd(ns.length)];if(++k>18){clearInterval(ltTimer);el.textContent=final;cb&&cb()}},70)}
$('#ltOne').onclick=()=>{const ns=ltNames();if(ns.length<2)return toast('이름을 두 명 이상 적어 주세요');roll(ns[rnd(ns.length)]);$('#ltList').innerHTML=''};
$('#ltSome').onclick=()=>{const ns=ltNames(),k=Math.min(+$('#ltK').value||1,ns.length);const pick=shuffle(ns).slice(0,k);roll(pick.join(', '));$('#ltList').innerHTML=''};
$('#ltOrd').onclick=()=>{const ns=shuffle(ltNames());roll(ns[0]+' 먼저!',()=>{$('#ltList').innerHTML=`<ol style="font-size:18px;line-height:2">${ns.map(n=>`<li>${esc(n)}</li>`).join('')}</ol>`})};
$('#ltGrp').onclick=()=>{const ns=shuffle(ltNames()),g=Math.max(2,Math.min(+$('#ltG').value||2,ns.length));const G=Array.from({length:g},()=>[]);ns.forEach((n,i)=>G[i%g].push(n));roll(`${g}개 조 완성`,()=>{$('#ltList').innerHTML=`<div class="calcs">${G.map((x,i)=>`<div class="card"><h3>${i+1}조 (${x.length}명)</h3><p style="font-size:17px">${x.map(esc).join(', ')}</p></div>`).join('')}</div>`})};
$('#ltDuty').onclick=()=>{let ns=ltNames();if(!ns.length)return toast('이름을 적어 주세요');if($('#ltS').checked)ns=shuffle(ns);const[y,m]=$('#ltM').value.split('-').map(Number);const days=new Date(y,m,0).getDate();const W='일월화수목금토';const rows=[];let k=0;for(let d=1;d<=days;d++){const dt=new Date(y,m-1,d);if($('#ltW').checked&&(dt.getDay()===0||dt.getDay()===6||T.HOL[ymd(dt)]))continue;rows.push([`${m}/${d}`,W[dt.getDay()],ns[k++%ns.length]])}
 $('#ltDutyOut').innerHTML=`<div class="scroll"><table><thead><tr><th>날짜</th><th>요일</th><th>당번</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td><b>${esc(r[2])}</b></td></tr>`).join('')}</tbody></table></div><div class="row" style="margin-top:10px"><button class="btn yel" id="ltDS" type="button">엑셀로 저장</button></div>`;$('#ltDS').onclick=()=>save(`${y}년 ${m}월 당번표.xlsx`,toXlsx([[`${m}월 당번`,[['날짜','요일','당번'],...rows]]]))};

/* ======================= 메모장 ======================= */
sec('memo','메모장','적는 즉시 저장됩니다. 통화하면서 받아 적은 것, 자주 쓰는 계좌·주소·문구를 모아 두세요. (이 브라우저에 저장)',
`<div class="row" style="margin-bottom:10px"><button class="btn pri" id="mnNew" type="button">새 메모</button><input id="mnQ" placeholder="메모 검색" style="flex:1 1 200px"><button class="btn" id="mnCopy" type="button">복사</button><button class="btn" id="mnDl" type="button">파일로 저장</button><button class="btn" id="mnDel" type="button">삭제</button></div>
<div class="notes"><div class="nl" id="mnL"></div><div><input id="mnT" placeholder="제목" style="width:100%;font-weight:700;margin-bottom:8px"><textarea id="mnB" style="min-height:52vh" placeholder="여기에 적으세요"></textarea><p class="mute small" id="mnInfo"></p></div></div>`);
let notes=LS.get('tt_notes',[]);let cur=notes[0]?.id;
const nSave=()=>LS.set('tt_notes',notes);
function nList(){const q=$('#mnQ').value.trim().toLowerCase();const L=notes.filter(n=>!q||(n.t+' '+n.b).toLowerCase().includes(q)).sort((a,b)=>b.u-a.u);$('#mnL').innerHTML=L.map(n=>`<button type="button" data-id="${n.id}" class="${n.id===cur?'on':''}"><b>${esc(n.t||n.b.split('\n')[0].slice(0,24)||'(빈 메모)')}</b><small>${new Date(n.u).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})}</small></button>`).join('')||'<p class="mute small">메모가 없어요</p>'}
function nOpen(id){cur=id;const n=notes.find(x=>x.id===id);$('#mnT').value=n?n.t:'';$('#mnB').value=n?n.b:'';$('#mnInfo').textContent=n?`${n.b.length}자`:'';nList()}
function nNew(){const n={id:Date.now().toString(36)+rnd(999),t:'',b:'',u:Date.now()};notes.push(n);nSave();nOpen(n.id);$('#mnB').focus()}
$('#mnNew').onclick=nNew;$('#mnQ').oninput=nList;$('#mnL').onclick=e=>{const b=e.target.closest('[data-id]');if(b)nOpen(b.dataset.id)};
const nEdit=()=>{let n=notes.find(x=>x.id===cur);if(!n){nNew();n=notes.find(x=>x.id===cur)}n.t=$('#mnT').value;n.b=$('#mnB').value;n.u=Date.now();nSave();$('#mnInfo').textContent=`${n.b.length}자 · 저장됨`;nList()};
$('#mnT').oninput=nEdit;$('#mnB').oninput=nEdit;
$('#mnCopy').onclick=async()=>{try{await navigator.clipboard.writeText($('#mnB').value);toast('복사했어요')}catch(e){toast('복사하지 못했어요')}};
$('#mnDl').onclick=()=>save(safeName($('#mnT').value||'메모')+'.txt',$('#mnB').value||' ');
$('#mnDel').onclick=()=>{if(!cur)return;const b=$('#mnDel');if(!b.dataset.s){b.dataset.s=1;b.textContent='한 번 더 누르면 삭제';setTimeout(()=>{delete b.dataset.s;b.textContent='삭제'},3000);return}notes=notes.filter(x=>x.id!==cur);nSave();delete b.dataset.s;b.textContent='삭제';nOpen(notes[0]?.id)};
if(cur)nOpen(cur);else nList();

/* ======================= 앱 모드: 모바일 하단 탭 · 설치 ======================= */
const mnav=document.createElement('nav');mnav.className='mnav';mnav.setAttribute('aria-label','빠른 이동');
const QUICK=[['home','홈'],['ai','AI 비서'],['todo','기한'],['memo','메모']];
mnav.innerHTML=QUICK.map(([id,n])=>`<a href="#${id}" data-q="${id}"><svg viewBox="0 0 24 24">${ICONS[id]||''}</svg>${n}</a>`).join('')+`<button type="button" id="mnavAll"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>전체 도구</button>`;
document.body.appendChild(mnav);$("#mnavAll").onclick=()=>$("#openPal").click();
const markQ=()=>{const id=(location.hash||'#home').slice(1);$$('.mnav [data-q]').forEach(a=>a.classList.toggle('on',a.dataset.q===id))};addEventListener('hashchange',markQ);markQ();
/* 팔레트: 비었을 때 분류별 전체 목록 */
const palList=$('#palList'),palIn=$('#palIn');new MutationObserver(()=>{if(palIn.value.trim()||palList.querySelector('.pg'))return;palList.dataset.g=1;let g='';palList.querySelectorAll('li').forEach(li=>{const id=li.querySelector('button')?.dataset.id;const t=TOOLS.find(x=>x.id===id);if(t&&t.g!==g){g=t.g;const h=document.createElement('li');h.className='pg';h.textContent=g;li.before(h)}});delete palList.dataset.g}).observe(palList,{childList:true});
/* 설치 버튼 */
const topBar=$('.top');const ib=document.createElement(IN_CLAUDE?'a':'button');ib.className='instb';ib.id='instBtn';
if(IN_CLAUDE){ib.href=APP_URL;ib.target='_blank';ib.rel='noopener';ib.textContent='📲 앱으로 쓰기';topBar.insertBefore(ib,$('#openPal'))}
else{let deferred=null;const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;ib.type='button';ib.textContent='📲 앱 설치';ib.hidden=true;topBar.insertBefore(ib,$('#openPal'));
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;if(!standalone)ib.hidden=false});
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);if(ios&&!standalone){ib.hidden=false}
 ib.onclick=async()=>{if(deferred){deferred.prompt();await deferred.userChoice;deferred=null;ib.hidden=true}else if(ios)toast('Safari 아래 공유 버튼 → "홈 화면에 추가"를 누르세요');else toast('브라우저 메뉴에서 "앱 설치" 또는 "홈 화면에 추가"를 누르세요')};
 if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
 const aiOff=$('#aiOff');if(aiOff)aiOff.innerHTML=`AI 기능은 Claude에서 열었을 때 작동해요. <a href="${AI_URL}" target="_blank" rel="noopener">Claude에서 AI 비서 열기</a> · 다른 도구는 여기서 그대로 쓰실 수 있어요.`}
T.show();
}
