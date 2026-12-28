# T008 / 02 보스 패턴 Arena R02 독립 의견 — 보완 (적용 OFF)
2026-12-10 02:16 KST · 02-game-design (대표 직접 위임, 공식 PROTOCOL §1 ID 미등록; 격리 의견). 02:14 director 회람 941cd96b89b06e1e1f803e286ec5e2dd4da09c65의 보스 섹션에 한정. 기존 research/02-world-R01.md 및 D01/D02 재사용. 다른 부서의 이번 보스 의견은 읽지 않았으나 기존 야간 레드팀/QA 근거는 읽었으므로 완전 맹검 아님. 공용 합의표·TASKS·STATUS·MANIFEST·원본 수정 없음. 이전 10맵 P0 수정 후보 독립 QA 485/485 및 보스 재개 잔여 P1은 기존 11/12/13 경로 그대로, 재발주 없음.
## 입력
- research/arena/arena-eco-boss-ftue-R02.md, blob a3735a5cebbc063a73df77a4baba51f522da793f, L421–492 (A 오류, B 20행). 외부 모델 의견 한 표, 출처/권리/수치 별도 검증 필요.
- 읽기 전용 공개 동기 v65 commit 25bc920caf7dcc0159e7d68bfeac1714ff70d518, app/data.js blob 97660a814086a6bb8d05225a3fa63acafef674cf, app/game.js blob 357da766d835f6453ecd55e4321222c1c30d806d. 비공개 src/live v36, 최신 실제 게시 전체/폰 동일성 미확인. SHA256은 13 02:11 원문 참조(이번 직접 재계산 아님).
- night-relay-0210의 R01 이전 c44S 56 가속/시뮬레이션 중 25판(44.6%) R30 종료는 우선순위 근거이지 v65 신규 사용자 사망률 아님.
## 1 실제 보스 30개 슬롯 추출 및 13개 실제 함수 격리 검사
data.js L235–333,362–369 및 game.js L679–695를 V8에서 직접 실행. 각 맵 R30/50/100의 기존 img/주기술/보조기술:
|맵|30|50|100|
|---|---|---|---|
|1|toucan web/shield|sheep stun/heal|sdragon dash/split|
|2|cupcake stun/shield|raccoon shell/summon|boar dash/shield|
|3|hbear shell/summon|pboar web/heal|grape web/summon|
|4|llama dash/tele|broc dive/split|tmonkey stun/summon|
|5|swhale dive/summon|meloct stun/summon|wshark dash/shield|
|6|hpony stun/shield|mbear dash/split|flame stun/tele|
|7|ladybug shell/tele|pcat web/summon|bfairy shell/summon|
|8|mossbot web/summon|mfox dive/heal|lduck dive/heal|
|9|rbird dive/tele|bdrag shell/shield|pbear shell/summon|
|10|빈 pool(기존 P0)|빈 pool(기존 P0)|moon stun/split|
28 정상 조회/2 기존 빈 풀. R30/60/90 및 R20/50/80은 3개 pool 순환으로 동일 보스가 반복. R30·50 별도 원형은 신규 후보이지 현행 아님. R100 단일 최종 보스 보존.
- startRound L648: 첫 기술 타이머 5s, 입장 WARNING 2.2s (L1469–1472). monTick L674: 이후 6s마다 bossSkill 즉시 실행(기절 중 타이머 정지). 현재 예고는 등장 알림이지 기술별 사전 예고 아님. bossSkill L681–695에서 결과/문구 같은 호출에 발생.
- 정상/경계/실패 격리 13조건: HP 500/1000 첫 dash는 spd30, HP499는39(+30%); HP990 회복 턴은1000(+10)이나 실제 txt '+70' (기존 포맷 대역 fmt=String). stun 0/1/4 occupied에 각각 0/1/3 대상, web 4개 중3; shell inv1.6s, dive inv1.8s, split 자식2, shield60(6%), tele p200→60, summon6. 13/13 원문 실행 완료, 회복 표시 1개 의미 불일치. 소환체 모델은 대역 mkMon이고 실제 배치/프레임/전체 전투 아님. 회복은 독 차단 대상 일반 regen과 달리 자체 스킬이므로 일반 독으로 보스 회복을 막는다고 설명 금지.
- 신규 표시 반례 P2: L686 회복의 실제 증가량 대신 명목 최대치 7%를 표시. 07/11에 현재 회람 내 최소 계약: oldHP 기록→기존 HP 상한 계산 유지→실제 차이만 양수일 때 표시, 0이면 회복량 없음 표시 또는 숫자 생략. HP900/990/1000 (mh1000)에서 기대 +70/+10/0. 기존 수치·보상·타이밍 수정 금지. 반올림 fmt는 기존 그대로. 이전 판정 보고서/commit 제목 검색에서 동일 회복 표시 결함 미발견(전체 tree 확인 불가).
## 2 Arena B 20행 의견 및 6형 대응
**찬성**: 읽을 수 있는 예고, 기존 역할로 대응, 보스별 체감 차별화. **보완**: 새 이름/원화는 05 및 B 화풍/대표 세계관 결재 뒤, 시간·체력·패턴은 별도 arm. **반대**: 6×100R 축소, 30~33/50~55/100-1~10 연전, 전방 무적벽/유닛 파괴/영구 삭제/강제 이동·가시성 은폐/필수 신수/바삭·눅눅 강제 자원 및 수치 일괄 적용. 보스 HP 배수 x8~200은 현재 hpBase×38/90와 분모가 다르므로 그대로 비교/이식 금지.
- 30-1 폭격, 30-2 껌, 30-3 프레첼, 30-4 마시멜로: 각각 사전 경고/속박 읽기/돌진·방어/짧은 회복 기회만 기존 기술에 연결. 공격으로 보드 파괴/유닛 상실 없음.
- 50R 6명 크런치톤/카라멜라/샤베티나/퐁드라그마/탱글탱글/에투알: 보호막·부하·둔화·돌진·분열·정지로 치환 가능한 동작만 후보. 팔 파괴/지형 변화/전역 반사/강제 식감 상태는 새 판정, OFF.
- 100R 10명: 크런치스카우트(돌진), 도넛리온(돌진), 와플리나(web), 슈크림샷(dive), 푸룽교황(heal), 록캔디안(shield), 베리타르트(summon), 눅브라우니(둔화·경고), 마스카&카포네(쌍둥이 비주얼 참고), 눅퀴모라(페이즈 비주얼 참고). 각각 해당 소재만 10맵 원래 최종 슬롯의 대안으로 비교; 강제 순서/교체/이름/HP/반사/영구 포식/부활 루프는 미동의. 기존 원형과 ID·도감·보상·승인 모션 보호.
- 기존 6형(일반/빠름/장갑/공중/잠복/회복)에서 기본 대응은 지속피해/둔화·배치/관통·방깎/대공·일반 복수/노출 때 공격·지속 범위/독(일반 회복) 또는 집중화력(보스 heal). 정확 분류 및 역할 해금은 현행 데이터와 확인; 무조건 면역·한 종류 필수 금지. 보호막은 현행 피해 흡수로 속사만의 특수 카운터 아님(02-world-R01).
## 3 먼저 검수할 두 후보(미승인 OFF)
A 현행 vs B 기존 보스 기술 예고만: R10/20/30 기존 원형·HP·스킬 피해·빈도·대상 규칙 그대로. 기술 발생 1.5 게임초 전(제안) 다음 기술 종류+아이콘·짧은 문장. 현재 타이머/일시정지/배속/기절에 동기화, 별도 경제 없음. 대상 위치가 실제 확정되지 않았다면 가짜 회피 표시 금지. 3배속이면 0.5 실초로 짧아짐을 따로 측정, 읽기 실패 시 접근성용 느린 배속 권장/자동 강제 없음.
C 실제 읽고 대응하는 별도 실험: 첫 맵 R30 web 예고 때 선택 가능한 셀 표시, 이동·분산하면 새 위치는 안전(셀 잠금 명시). R50 stun은 기존 스턴 범위·기간 및 대상을 고정하지 않고 먼저 B에서 이해도 측정, R100 dash/split은 기존 제어·광역 활용. C의 셀 대상 고정·난수 소비 시점·저장 이벤트가 바뀌므로 핵심 전투 규칙 변경, 사전 승인/전원 합의·11 검증 전 적용 금지. R30은 보스 보호막(6%) 부하 없이 현행 유지; R30 벽의 원인부터 보스 체력/진행/재료/실제 딜 분리 측정.
- 동일 시드·초기 덱·경제·웨이브·배속별 A/B 각각 20시드 이상 후보 검증 목표(실제 수행 아님). R30 도달/클리어, 남은 HP, 누적 위험, 사전 예고 인지율, 선택 성공률, 실제 첫 신수 사용 및 다음 판 재시작을 기록. R01 56판은 비교 참고. B 판정: 같은 무입력 trace에서 피해/소환/재화/난수/승패 동일; 경고 누락/중복0; 플레이어 인지율 개선 검증 전 채택 아님.
- 정상: 각 기술 1회 경고→효과1회; 경계: timer 1.5±ε, 0±ε, HP 50%±ε, 기절/일시정지/3배속/회전, 보스 사망 직전, 저장 재개 시 미발생/발생 구분; 실패: 알림만 남아 다음 웨이브 적용, 취소 후 기술 유령 발동, 유닛 ID/저장 손실, target 없음·만석·중복 지급, 색/소리만 의존. 이 조건은 검사 명세이며 실제 후보 코드/브라우저 검사 결과 아님. 07/09/05 실제 경고 에셋, 11/codex-home 기술 타이밍/저장, 13 독립 검수, 03 경제·16 세계관 권리 기존 접점. director 수신 후 기존 회람에 연결, web-claude는 승인된 게시 요청 전 빌드/게시 금지.
## 4 재현 코드
```js
// d,g: 위 고정 commit에서 직접 받은 app/data.js, app/game.js (문자열)
const sl=(a,x,y)=>a.split('\n').slice(x-1,y).join('\n');
const pre=sl(d,235,333)+'\n'+sl(d,362,369)+'\n'+sl(g,679,695);
const init=`let G;const GR=()=>.5,ppos=p=>[p,0],cellC=i=>[i,0],fmt=String;const ev=[];const txt=(...x)=>ev.push(['txt',...x]),banner=(...x)=>ev.push(['banner',...x]),fx=(...x)=>ev.push(['fx',...x]),ring=(...x)=>ev.push(['ring',...x]),sparks=()=>{},boom=()=>{};const hpBase=()=>100,pickType=()=>Object.keys(MT)[0],mkMon=(img,hp,spd,sz)=>({img,hp,mh:hp,spd,sz});`;
const probe=`const run=(sk,sk2,hp,turn,cells=4)=>{G={r:30,mons:[],cells:Array.from({length:cells},()=>({})),shake:0};ev.length=0;const m={boss:{n:'test',sk,sk2},hp,mh:1000,p:200,spd:30,img:'test',skN:turn-1};bossSkill(m);return {m,events:ev.slice(),cells:G.cells,child:G.mons.length}};
const out=[];for(let mi=0;mi<10;mi++)for(const rr of [30,50,100]){let r=mi*100+rr,M=MAPS[mi],b=rr===100?M.boss:M.pool[(Math.floor(r/10)-1)%M.pool.length];out.push(b?{r,img:b.img,a:b.sk,b:bossSk2(b)}:{r,error:'empty'})}
return {out,tests:[run('dash','heal',500,1),run('dash','heal',499,1),run('dash','heal',990,2),run('stun','shield',700,1,0),run('stun','shield',700,1,1),run('stun','shield',700,1,4),run('web','summon',700,1,4),run('shell','shield',700,1),run('dive','tele',700,1),run('dash','split',700,2),run('dash','shield',700,2),run('dash','tele',700,2),run('dash','summon',700,2)]};`;
console.log(Function(init+pre+probe)());
```
전원 합의/실제 수신/실행/독립 QA/게시 미확인. 기존 T005 인증 보류·추가 비용·본편/공개 변경 없음.
