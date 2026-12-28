# implementation-01 인수 결과 (web-claude, 2026-12-08 KST 00시대)

비공개 자료. 공개 저장소(nyamnyam·soneyn)에 복사하지 않는다. 모든 실행은 web-claude 클라우드 작업공간의 scratch 복제본에서만 했다. src/·공유 game.js·공개 play·사용자 저장은 바꾸지 않았다.

## 1. 읽은 기준
- nyam-ops 커밋: e197c71(선점) 위. director 묶음은 source_commit 816c8e60.
- BUNDLE-MANIFEST.json: sha256 5d152e5d…5321. MANIFEST.csv 92행과 일치.
- **49/49 파일 일치.** 경로·bytes·sha256·git blob 모두 맞고, 누락 0·불일치 0.

## 2. 한 후보로 연결 (별도 복제본 3종)
| 이름 | 구성 | game.js | ftue.js |
|---|---|---|---|
| v0 | src/c14/fruit 원본 | d400449a… | dd0f13d3… |
| c14a02 | v0 + handoff/T-20261207-012/AUDIT02-on-c14/c14-code.diff + motion/ 34파일 | b1dad8c0… (재구성. 4파일 모두 inputs/audit02-on-c14와 일치) | dd0f13d3… |
| **v2 (이번 후보)** | c14a02 + composed_review_PRIVATE.diff 1회 + ftue-next-goal.diff | **3247e6b9…** (private_candidate와 일치) | **301229da…** (candidate와 일치) |

- guard diff·azure delta는 다시 적용하지 않았다. azure_weather_a.js도 따로 로드하지 않았다.
- c14 ftue.js가 dd0f13d3…이므로 next 소비처 diff는 함수를 옮기지 않고 그대로 적용됐다.
- 두 파일 모두 `node --check` 통과.

## 3. motion 집계: 33 + presentation.js = 34. "39"는 철회
- AUDIT02-Claude.zip(Dropbox, sha256 e54fea9c…aa20, 이번에 다시 받아 일치 확인)의 payload/beta/motion은 webp 23 + wav 10 = **33개**다.
- 복제본의 motion/에는 이 33개와 presentation.reference.js를 이름만 바꾼 presentation.js(0ad52321…)가 있다. **파일은 34개**이고, 디렉터리까지 세면 36개다.
- 34개 모두 AUDIT02 manifest의 sha256과 일치했다. 목록은 `motion-manifest.json`에 있다.
- 23:02 보고의 "39개"는 이번 재구성으로 재현되지 않는다. web-claude의 집계 오류로 철회한다. 손상이나 누락은 없다.

## 4. 회귀 38항목의 raw 로그 (raw/ 폴더)
38항목은 kraken 6 + hall 11 + ava_save 13 + x2 5 + rng·speed·lowfx 각 1로 이루어진다. 시험 스크립트는 src/c14/diag 원본이다. 바꾼 것은 포트·출력 경로뿐이며, 복사본은 tests/에 있다.

| 시험 | v0 원본 | c14a02 | v2 후보 |
|---|---|---|---|
| kraken_test | 6/6 | 4/6 | 4/6 |
| hall_test | 11/11 | 11/11 | 11/11 |
| ava_save_test | 13/13 | 13/13 | 13/13 |
| x2_notice_test | 1/5 | 1/5 | 1/5 |
| rng_same / speed_same / lowfx_same(씨앗55) | 동일 | 동일 | 동일 |

- **kraken 실패 2건은 큐 수(G.uhq) 기대값뿐이다.** 기대 4·12, 실제 0. 같은 로그에서 피해 659662, 기절 4, _gs 432435784가 v0·c14a02·v2 셋 다 같다. 4마리 연속 시전도 피해 2726388, 기절 4로 셋 다 같다.
  - 실제 피해·기절은 보존된다. 구형 표시 큐 항목만 고치고, 피해·기절 동일성 검사는 남겨야 한다.
- **x2 4건 실패는 원본 v0에서도 똑같이 난다.** 후보 회귀가 아니고, 이 클라우드 환경의 시험 전제가 다른 것으로 본다(새 임시 프로필에서 해금 알림 0회). 원인은 아직 확정하지 못했다.
  - 23:02의 "x2 5 통과"는 그때 환경의 결과이며 이번 실행에서 재현되지 않았다.
  - 프로필을 클릭하도록 바꾼 변형(`x2_notice_test_profile.py`)도 1/5였다.
- 정리: v2는 32/38이다. 실패 6건 = kraken 큐 기대값 2 + x2 환경 4. 원본 대비 새 실패는 kraken 큐 2건뿐이다.

## 5. 페이지 로드·표시 카운터 (raw/load_*.log, tests/v2_load.py)
- v2에는 P01 object, auditDisplayOnly·azureDisplayA function이 있다.
- 카운터 failures는 4신수(u59·u45·u23·u61) 동시 시전과 60프레임 뒤에도 **0/0**이다.
- 페이지 오류 0. HTTP 4xx/5xx 0.
- 같은 시나리오의 피해 2448268, 기절 0, _gs −1109729238이 v0·c14a02·v2 셋 다 같다.

## 6. director 묶음 재현
director 묶음의 검사를 복사본에서 다시 돌렸다. 결과 JSON은 원본에 덮어쓰지 않았다.
- check_display_guard: PASS (9그룹/29조건)
- check_next_goal: PASS (11그룹, base/candidate sha 일치)
- check_4k: 9/9

## 7. 하지 않은 것·미검증
- 하지 않은 것: 본편·공유 game.js 반영, 공개 배포, P01 사망 패치 적용(검토만 유지).
- 미검증: 4K planner를 fit에 설치하는 것(단일 작성자 지정 뒤 진행).
- 미검증: 실기·에뮬레이터·실제 4K 출력·GPU, 화면 시각 판정(이번 실행은 수치만), 전당 생명주기, 스킨 전환.
- 미검증: Q04 정본 대조. 이 실행에는 nyamnyam 접근 권한이 없었다.
