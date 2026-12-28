# 02 전투·콘텐츠기획 세계관/보스 회람 R01 — T-20261207-008 (#19·16·17·24)
2026-12-09 23:16 KST. 개별 전문 의견/격리 검증, 대표 확정·공용 합의표 수정·실게임 적용 아님. 21:22 역할복귀에 따라 web-claude 단일 컨트롤타워. PROTOCOL의 02 공식 ID/공용 장부 작성권 미확인으로 기존 research/<부서>-world-R01.md 격리 문서만 신규 등록. private/push 확인, 공용 파일/원본/코드/경제/저장/승인 스킬 미변경.
## 1. P0 신규 반례 — 10맵 일반 보스 풀이 비어 진행 중단
정확 공개 동기 읽기전용 v65 25bc920caf7dcc0159e7d68bfeac1714ff70d518, app/game.js blob 357da766d835f6453ecd55e4321222c1c30d806d, app/data.js blob 97660a814086a6bb8d05225a3fa63acafef674cf. 비공개 src/live는 v36; 정확 c45S 및 실제 게시 런타임 동일성 미확인. 공개 동기 코드와 Arena 원문만 내부에서 비교, 외부 전송 없음.
data.js L363–369: 중복 방지 USEDB 및 해금 범위 필터로 9맵에서 bdrag/rbird/cfairy를 사용한 뒤 10맵의 pool이 []. game.js L647–648: 빈 배열 길이로 나머지 연산 NaN, b undefined, b.img TypeError. L641 선행 이미지 조회는 try/catch로 삼키지만 본 시작은 그렇지 않음. 실제 startRound 원문을 고정 대역 환경에서 실행하여 910/920/930/940/950/960/970/980/990 모두 동일 오류, saveRun 도달0 확인. 1010도 동일. 1000/1100 moon/stun 정상(현재 mapOf 9 고정; 1000 이후 실제 플레이 허용 여부는 별도). 첫 1000R 일반전 보스 진입 100개 중 9개 실패, 91개 정상. 실기에서 910R 도달했다고 주장하지 않음. 02 이전 의견/13 23:11 core60 및 23:10 총괄 세계관·v64 회람의 별도 문제이며 private 경로/키워드 검색에서 동일 보스풀 보고 미발견(색인 누락 가능).
|경계|원본|안전 대역 후보|
|---|---|---|
|899,901,909,911,999,1001|일반 wave, saveRun1|동일|
|910|TypeError, saveRun0|bdrag/shell, saveRun1|
|990|TypeError, saveRun0|cfairy/dash, saveRun1|
|1000/1100|moon/stun, saveRun1|동일|
|1010|TypeError, saveRun0|rbird/dive, saveRun1|
100개 보스 진입 재검사: 후보 100/100 함수 완료, 기존 정상91/91의 img/sk/대역HP/saveRun 값 동일. 후보는 공용 소스 변경 아니라 안전성 증명: 해당 맵 중간풀이 없을 때 가장 가까운 기존 비어 있지 않은 맵의 풀을 사용. 최종 보스/기존 맵1~9 및 보상/저장 호출 경로 보호. 10맵 중간보스 최종 원형·재사용 미술 승인 아님. 세 보스는 기존 pool 실물이고 새 ID/그림 생성 불필요. 데이터 소유자 11/codex-home이 기존 승인 보스의 아트/행동 적합성 확인 후 임시 복구 또는 10맵 적합 기존 pool 제시, 프리로드 L641과 spawn L647의 동일 resolver 사용 검토. 프리로드 자체는 이 실험에서 이미지 대역이며 실제 HTTP/decode 검증 아님. 빈 전맵 pool 같은 가상 실패는 명확한 오류/복구 가능한 중단 경로 설계, 임의 보상/라운드 건너뛰기 금지. 일일/탑/재개 동일판 QA 별도. web-claude 조율, 13 독립 QA. 게시 요청 아님.
### 재현 (실제 V8 Function, exact source 줄 범위; source 파일을 별도로 읽어 인수)
```js
const sl=(s,a,b)=>s.split("\n").slice(a-1,b).join("\n");
const src=sl(d,235,333)+"\n"+sl(d,362,369)+"\n"+sl(g,292,292)+"\n"+sl(g,294,294)+"\n"+sl(g,633,633)+"\n"+sl(g,608,623);
const init=`let G;const M={best:0,seenBoss:{},lowfx:true,dmgNum:'off'};let seq=[];const GR=()=>seq.shift()??.99,VR=()=>.99,ppos=()=>[0,0],monVfx=()=>{},txt=()=>{},SFX={crit(){},hit(){},wave(){},boss(){}},MVFX_CFG={hitGap:.1},kill=()=>{},performance={now:()=>0};const calcBuffs=()=>{},milestone=()=>{},IM={},rcvOnce=()=>false,jarRoundEnd=()=>{},banner=()=>{},bgm=()=>{},hpBase=()=>100,vib=()=>{},qadd=()=>{},saveRun=()=>{G.saved++},DM=()=>1,gfxLv=()=>2;`;
const old=sl(g,636,652);
const candidate=old.replace("else{const pl=MAPS[mi].pool;b=pl[(Math.floor(r/10)-1)%pl.length]}","else{const own=MAPS[mi].pool,pl=own.length?own:MAPS.slice(0,mi).reverse().find(m=>m.pool.length)?.pool;if(!pl?.length)throw Error('no existing mid boss pool');b=pl[(Math.floor(r/10)-1)%pl.length]}");
const test=`const testRound=(r)=>{G={r:r-1,mode:'normal',startR:1,bench:true,mons:[],mid:0,B:{},saved:0};try{startRound();return {r,img:G.boss?.img??null,sk:G.boss?.boss?.sk??null,hp:G.boss?.hp??null,saved:G.saved}}catch(e){return {r,error:String(e),saved:G.saved}}};return {rows:Array.from({length:100},(_,i)=>testRound((i+1)*10)),boundary:[899,901,909,910,911,990,999,1000,1001,1010,1100].map(testRound)};`;
const b=Function(init+src+old+test)(),c=Function(init+src+candidate+test)();
console.log(b.rows.filter(x=>x.error),c.rows.filter(x=>x.error),b.rows.filter((x,i)=>JSON.stringify(x)===JSON.stringify(c.rows[i])).length,b.boundary,c.boundary);
```
HP 대역 hpBase=100, 저장 호출 카운트만 검증; 실제 난이도/지급/저장/브라우저/폰 아님.
## 2. 23:10 세계관 통합 R01에 대한 명시 의견
**기존 100R 맵 순서·원본 ID·침식/고유 식감 방향 조건부 찬성. Arena v4의 60개 유닛 일괄 교체, 새 보스명/권능/경제/합성 확정은 반대.** 타 의견 선열람 교차검토로 완전 맹검 아님. 입력 decisions/20261209-world-consensus-R01.md blob 36907c99c0737c30536fc9ce3b584987d6ea4ba7, research/arena/arena-boss100-unit60-v4-20261209.md blob 8b7c33df93a35ea0311d40add42e25bec51b6984. v4의 71 일반+9 간부+10 권역+10 최종 슬롯 산식은 유효한 후보이며 60행/10역할 각6도 원문 표 파싱 확인. 그러나 실제 현재 보스 pool 27개+최종10이며 10맵 중간풀이 위 결함. 첫 1000R 의도 슬롯 90 중간+10 최종, 기존과 동일하지 않은 간부/권역 변경은 후속. 화산섬/늪/사막/설산 현행 순서 보존.
- 기존 MT 실행후 78종, fly22/armor17/regen9/healer6/shell3/dig3(복수 속성). 신규 60종 강제 추가 대신 기존 행동/ID와 시각 비교. pickType 실제 함수(634) 15개 R×200 지정 난수 입력 실행. R1/3/7/10/11/13/22 적격종 1/2/4/5/6/7/11, R100=28, R101=28, R200=38, R930=78. 최근/전체 분기·난수 소비 유지. 현행 R3 떼, R7 빠른 적(속도65 이상이라는 시험 분류), R11 장갑, R13 비행, R18 잠복, R22 회복 해금. 무조건 맵마다 6형 고정/첫판 동시 해금은 반대. 3seed→20seed 실제 체험과 일반 유닛 접근성 검증부터.
- 실제 hurt L608–623 (HP1000/총 기본피해100, crit0/버프0, ar0, 공격 역할 대역): 일반100, armor30%70, 관통100, 방깎 ar1=125, 비행 일반60, aa100. 흡수막40은 100×1과10×10 모두 HP60 손실/막0; 무적+막40은 HP0 손실/막40 유지. 9경계 전후 동일. 즉 **현행 %방어·흡수막에서 강타/속사의 상성은 타수만으로 다르지 않음**, 타수막은 별도 후보. 비행은 무조건 면역 아님. 회복은 monTick L661–663의 독 차단(p sn) 경로를 먼저 활용, 광역만 유일한 카운터라는 Arena 안 반대. 이 수치는 공격 역할 대역이며 실제 유닛 DPS/전체 난이도/사람 평가 아님.
- u62 기존 g7 sky/aoe, gSlow .1, honeyrain(피해·4초 둔화, data.js67/game772); u63 g8 magic/aoe, gDmg .1, dragonking(전체 피해·친구 충전, data.js68/game770). v4의 응룡 경제 리롤/황룡 페이즈 스킵·맵 변환은 승인 기술/경제와 충돌하여 미채택. 캐릭터7 임의 등급/일괄 동일 유닛 2장=등급 상승/새 소환칸 및 +1골드 비용/상점 리롤/바삭 피해 등 핵심 변경 OFF. u65 공급 취소 유지.
- 조커는 기존 D02의 별도 실험 후보. 복제 공격의 원본 대상 규칙·유효 명중·단발·재귀0·경제/저장/신수 궁극 복제0, 상성 약점 없는 덱 확정 금지. 일반 유닛으로도 2종 이상 대응 가능, 5/8/현행 deck 비교, 동일 총 코인·동일 적 stream·유효 피해/킬/실패 원인·중복 정산0. 덱 내 랜덤 소환/영웅 조작 분리는 기존 미승인 arm. 전원 합의/대표 g4+와 세계관·경제 확인 전 실제 제작/게시 없음.
## 3. 인계 및 제한
기존 23:10 회람(#19/16/17/24) 답변으로 web-claude에 단일 연결, director는 설계 참조. 새 TASK/공용표/선점/코드/장부 수정 없음. 02의 공식 ID 미등록 차단은 이전 회차에서 보고했으므로 반복 요구하지 않음. 정상/경계/실패의 실제 입력을 재검증했으나 실기·저장 영속성·실제 소스 적용·수신 ACK·전원 합의는 미확인. T005/추가비용/Play/본편/공개 변경0.
