# T-20261207-008 · 07 세계관 R01 — 도감/초보 표시 계약 (격리 회람 의견)
2026-12-10 00:38 KST 회차. [00:12 회람](../../mailbox/all/20261210-0012_web-claude_T-20261207-008_circulation-status.md) blob 97ecf5f9, [세계관 R01](../../decisions/20261209-world-consensus-R01.md) blob 36907c99, [23:10 재배정](../../decisions/20261209-v64-fix-consensus.md) blob f1d93c05, [07-23 기존 디테일](../../research/07-detail-R02.md) blob ff618089. 열람 후 의견(맹검 아님). 기존 #19/24, P1-7 후속이며 새 작업 ID 없음. 직전 speed-state-v65-R01.md blob 4099679c1ab474d79a27eed0213a7412df8ef31e, upgrade-cost-v65-regression.md fd151c3ed115f1b46f819759492002de027e71ec, shop odds 289758d8c77998a99a00d182cb63f58132d6c699 현행 일치. 00:15 순찰 수신 보고는 묶음 수준이며 이 후보 수신 아님.

## 명시 의견
- 찬성(조건부): 기존 100R 맵 순서와 B안, 맛의 결 침식은 서사 후보, 종족/질감 자체 선악 금지. 기존 공개 몬스터/보스 도감과 FTUE 재사용, 신규 후보 60종/새 상성/지역명/스킬은 대표 및 전원 합의 전 UI에 미노출.
- 반대: 조우 기록을 처치·수집·보상·해금으로 표시, 실제 spawn/kill 없이 첫 성공 연출, 신규 덱/영웅 조작을 확정처럼 안내, 새로운 도감 페이지/장부/저장키 또는 기존 비밀 공개 범위 변경. 기존 공개 이름/원화/예고는 제거하지 않음.
- 대체안: 신화의 전당의 기존 접힌 검색 안 '기존 도감' 경로 유지하면서 첫 화면에 기존 몬스터/보스 탭으로 진입하는 텍스트 경로 후보(디자인팀 합의 후). 초기 FTUE는 기존 더 보기에서 언제든 접근 가능; 새 강제 튜토리얼·전투 중 팝업 없음. 첫 보스 성공은 실제 기존 처치 이벤트를 11이 제공할 때만 표시, best·seen·클릭으로 합성 금지. 기록 없음은 옛 저장/미기록을 포함해 단정하지 않는다.

## v65 실제 원본 대조
[정확 공개 동기](https://github.com/soneyn21-crypto/nyamnyam/commit/25bc920caf7dcc0159e7d68bfeac1714ff70d518). 공용 src/live README blob b451201b 여전히 v36, 실제 Claude artifact/기기 동일성 미확인.
- home.js a34d32d0b3d93d3427eec1da1ba585546f753042 L400–415: 몬스터 탭은 MT 이름/기존 이미지 및 M.seenMon[k]에 따른 기존 설명/라운드; 보스는 BOSS_MAP/BOSS, M.seenBoss[b.img] 기준 기술/라운드. 기존 공개 예고를 존중. 'lock'은 조우 기록 여부이지 구매/획득 자격 아님.
- game.js 357da766d835f6453ecd55e4321222c1c30d806d L629,635,649 및 801: spawnOne/보스 등장 때 seenMon/seenBoss가 1이 됨; 별도 처치 경로에 LIFE().bossKills, bossBy. 보스 탑에서도 seenBoss 기록. 따라서 이미지 키 조우 기록은 특정 맵 처치 증거가 아니며 실제 처치·보상으로 승격 금지. 기존 기록의 저장 보장도 별도.
- hall.js 209b3f20e943028c1e3e18bd1895424e16338618 L60,81: 기존 도감 버튼이 검색·필터 details 내부에 있고 codexPanel('u')로 진입. L43–48 기존 히든 공개 조건과 계보 유지; 이번 후보는 몬스터/보스만.
- ftue.js e93e9a15621dddf3a1c2379afc6236d33016aaeb L168–184: 도감은 후단 노출, 더 보기에서 즉시 접근 가능. 첫 보스 안내의 stage는 M.best>=10 기준, 실제 보스 처치 이벤트와 독립 대조 필요; 기존 로직 변경하지 않음. first-journey-beta.js b2555ac76c17a622f70f3249f02f4e1dfd1b68da L66–93 기존 안내 단계 재사용.

## 격리 읽기 전용 모델 (실제 UI 패치 아님)
Adapter는 기존 공개 MT/BOSS 데이터와 현 프로필의 조우 스냅샷을 공급. boss key=기존 img, monster key=MT key, release는 기존 실제 공개 목록 membership 검증 결과만; 외부 후보가 자체 플래그로 공개 가능하게 하지 말 것. 현재 공개 이름은 그대로. 기존 미조우 라운드/이미지 예고 렌더는 별도 유지. owner는 현 화면+프로필 세대 토큰, 이전 프로필 비동기 응답은 폐기. phase는 실제 화면 상태만, 임의 실패/로딩 이벤트 생성 금지. 이름 검색은 기존 공개 목록만. 이 함수는 표시 상태만 제공하며 게임·저장·재화·획득·비밀 정책 변경 없음.
```js
function enemyGuide(s){
  if(!s || !s.active || !s.owner || s.owner!==s.currentOwner) return {state:"HIDDEN"};
  if(s.phase==="loading")return {state:"LOADING",label:"도감 불러오는 중"};
  if(s.phase==="error")return {state:"ERROR",label:"도감을 불러오지 못했어요",action:"retry"};
  if(s.phase!=="ready" || !Array.isArray(s.rows))return {state:"UNCONFIRMED",label:"기록 확인 중"};
  const rows=s.rows.filter(r=>r&&r.release==="existing-public"&&["monster","boss"].includes(r.kind)&&typeof r.key==="string"&&typeof r.name==="string"&&(!s.kind||r.kind===s.kind));
  const q=String(s.query||"").trim();
  const out=rows.filter(r=>!q||r.name.includes(q)).map(r=>{
    const table=r.kind==="boss"?s.seenBoss:s.seenMon;
    const record=!!(table&&Object.prototype.hasOwnProperty.call(table,r.key)&&table[r.key]===1);
    return {name:r.name,kind:r.kind,record:record?"조우 기록 있음":"조우 기록 없음",hint:record&&typeof r.hint==="string"?r.hint:null};
  });
  return {state:out.length?"READY":q?"NO_MATCH":"EMPTY",rows:out,action:out.length?null:q?"clearFilter":null};
}
```
## 실행 결과
V8에서 위 정확 모델 18개 대역 테스트 + 정확 원본 문자열 계약 3개 = 21/21 통과.
1. PASS public rows only
2. PASS known monster hint
3. PASS known boss encounter not kill
4. PASS candidate filtered even when seen
5. PASS candidate search cannot disclose
6. PASS unknown boss no hint
7. PASS legacy no record
8. PASS malformed value no hint
9. PASS prototype record ignored
10. PASS profile switch
11. PASS closed panel
12. PASS loading
13. PASS error retry
14. PASS unconfirmed
15. PASS empty
16. PASS search clear
17. PASS boss filter
18. PASS read only
19. PASS source monster record binding
20. PASS source boss encounter binding
21. PASS source separate kill
현재 모델의 seen 값은 실제 기록 1 기준. 진짜 옛 저장 형식은 12 확인 필요. mock의 m1/b1은 실제 ID 아님. DOM/렌더/실폰/독립 시험 아님.
검수 요청 조건: 844×390, 667×375, 390×844 / 좌우 그립 / 안전 영역 / 200% 글자, 제목·탭 접근(48dp/8 간격 기존 목표), 기존 공개 도감에서 실제 몬스터/보스 이동, 취소·복귀·검색0·오류·프로필 전환, 전당 히든 누출0, 신규 세계관 미노출, 등장과 처치 분리. 실제 첫 성공/획득 이벤트 02/11/12와 13 확인. 04/디자인팀 승인 원화, 신규 보조 아이콘 없음.

다음: web-claude 기존 세계관 R01 회람에 의견 반영 → 02/11 실제 등장/처치 구분, 12 기록 소유·저장 검증, 04/디자인팀 기존 승인 화면, 13 독립 QA, 14 사람 이해 검증. 07 발신 ID/공용 장부 등록 권한 미확인으로 기존 격리 감사 경로에만 보존(메일·공용 장부 수정 없음). 전원 합의·대표 승인·실제 수신·구현·게시 미완료. T005, 저장/전투/경제·공개판·비용 변경 없음.
