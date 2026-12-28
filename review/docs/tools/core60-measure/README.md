# CORE60 B/C 측정기 R01 — T-20261207-008

07:35 DECISIONS.md의 개발방식 전환에 따라 web-claude가 core60 및 game.js 구현·통합·게시 담당. 11은 본체 추가 수정 없이 비교 측정기만 제공. 이전 core60-r01/core60-final-r01 적용 후보는 이번 웹 Claude 모듈에 합입하거나 중복 적용하지 않는다.

## 빠른 실행
Python 3.10+ 및 Playwright (기존 설치 재사용). 미설치 환경에서는 무료 의존성 설치: `python -m pip install playwright`, `python -m playwright install chromium`. 외부 유료 실행 서비스·계정·API 불필요.

게시본/내부 베타 URL (접근 가능한 경우):
```sh
python tools/core60-measure/measure.py --url "https://claude.ai/artifact/LP4qGsSfBXVhg2wmC3L7vF" --out results/core60-v21
```
실제 완전한 비분할 www 복사본:
```sh
python tools/core60-measure/measure.py --root /path/to/complete-www --out results/core60-local-R01
```
src/live는 v20 README 기준 51개 원본/200파일 장부이고 이미지·팩 등 149개는 일부 미제공. 필요한 pk/p*.wasm 및 장부 파일이 없으면 로컬 서버 실행 전 중단. 기존 게시자 소유 완전 www 사용, 또는 정상 접근 가능한 게시본 URL 사용. 새 Chromium context를 매판 생성·폐기하고 실제 사용자 브라우저 저장/로그인 세션을 연결하지 않는다. 인증 요구 또는 로딩 실패 시 중단, 우회 없음. 로컬 서버는 loopback만.

## 웹 Claude 연결 옵션
기본 B: 유효 전투 시각 0, 2.5, 5...초 소환 버튼 시도. C: 같은 소환 일정 + 5초부터 동일ID 유효 합성 후보 탐색, 20초부터 수동 직업기술 준비 상태 확인 및 버튼 클릭. 실제 성공 차감/소환/합성 소비·쿨 리셋 확인. C의 소비 자격이 달라지면 실제 성공 소환 수·순서가 달라질 수 있으므로 같은 시도 일정과 결과 차이를 구분한다. 기존 mergeAt(from,to,'drag') 직접 호출; g>=2의 1별→2별 승급은 기존 pointerup 전용이므로 우회하지 않고 제외. mergePairs 조회 중 카드 자동해금 가능성이 있는 이전 구현은 호출하지 않음. 별도 이동 정책·카드 효과 평가가 아니라 요청된 소환/직접합성/수동기술 비교.

기본 시작 #fw_go/#h_go/#s1, 소환 #nyac_summon, 수동 기술 #nyac_skill. 현재 core60 모듈에서 버튼 ID/쿨다운 접점이 다르면 아래 옵션으로 연결한다. 실제 기존 castSkill(i,sc,noAwk)는 유닛 스킬 함수이므로 영웅용으로 호출하지 않음. 기본 쿨다운은 G.hs3[1]이며 web-claude 모듈이 별도 값을 사용하면 --skill-ready-js 및 --skill-cd-js 지정. 입력만으로 피해 귀속을 확정하지 않으며, 다른 기력기술 소모는 수동기술 성공에 합산하지 않는다.
- `--start-selector "#new_first"` (필요시 여러 번), `--summon-selector "#..." --skill-selector "#..."`
- `--skill-ready-js "..." --skill-cd-js "..."` (실제 모듈의 읽기 전용 표현식)
- `--active-js "..."` : 실제 모듈 활성 확인 표현식 권장. 기본 초기 코인48 가드만으로 활성 모드가 확정되지는 않음. 수치 조정 시 --expected-coins 변경.
- `--card-selector "#..."` : 양군 동일 카드 버튼 선택, 기본은 미선택. 비교에 카드 효과를 혼입하지 않도록 기본값 유지. 모달로 전투가 멈추는 구현은 공통 카드 선택 옵션 지정.
- `--api-summon` : 소환 버튼 미노출 시 의도적으로 summon() 호출을 허용. 일반 비교 기본은 실제 버튼.
- `--seeds 941,2173,3881 --seconds 90 --every 2.5` (기본), `--headed`, `--executable /path/to/chromium`. 판마다 벽시계 상한125초; 조기 종료·정지/로딩 stall 기록. 60초 체험 종료를 연장하지 않음.

## 산출물과 해석
results.csv = 6행 요약, summary.md = B/C 및 공통 관측시간 비교, results.json = 개별 적 생성·처치·경로 관측, 적수 시계열, 행동 전후, 60초 별도 집계, 오류/요청실패, 로드 응답 SHA(실제 네트워크에서 확인 가능한 파일만), 모드 marker, 초기 RNG/보유 비교.
- 위험도: 활성 wave에서 살아 있는 적 수×유효 전투시간, 가중 위험도는 보스20/일반1 별도. 준비 제외. 같은 horizon에서 B/C 비교.
- 누출: 기존 game.js 적 경로가 순환하므로 고유 적의 p>=PL 최초 통과를 경로 누출 proxy로 표시. 실제 G.leaks가 존재할 경우 별도 nativeLeaks; 없으면 null. p>=180 경고선 관측도 별도. 실제 패배/생명 손실과 동일하지 않음.
- R2 해소 시간: R2 생성 첫 시각부터 마지막 관측 처치까지. 모든 R2 코호트 처치와 R3 진입 확인 필요; 미해소/관측 누락이면 null. R2 마지막 생성 이후 시간이 아닌 전체 위협 해소 구간.
- 적 수명은 정확 생성/kill hook 양쪽이 잡힌 관측 사망의 P10/50/90. 표본수와 미처치/미관측 검열 분리. 적 수명·위험도 값이 0 또는 null이면 품질 게이트가 통과한 것이 아님. 후속 모듈이 함수 참조를 캡처해 hook이 관측 못 하면 신뢰도 감소.
- 최초 실제 종료, 60초 관측 여부, defeatObserved, R2/빈전장/직접행동 비교. 60초 체험이 끝나면 90초 생존 주장 금지. endRun 우회 종료는 명시 outcome 확인 전 unclassified. 90초 비교에서 한 판이 먼저 종료되면 공통시간 위험도를 사용하되 90초 동일 생존으로 주장하지 않음.
- 같은 seed ≠ 같은 RNG 소비/적 stream/소환 결과. 비교표 sameInitial/sameEnemySequence/sameSummonChanges/sameOrLessSpend 확인. 난수나 재화를 강제로 맞추지 않음. 순서 차이 있을 경우 정책 전체의 탐색 결과이지 다른 조건이 통제된 인과결론 아님. 성공 소환 18/직접 행동15/선택3/적 수명2~4/빈전장25% 및 무입력·저입력 별도 안전 기준은 기획/13 QA와 연결. 이번 도구는 B/C 비교만이므로 무입력/저입력 및 사람의 재미 자체 검증 아님.
- 기본값/정상 계정/본편 수정 없음. Playwright 실행 환경에 대한 보고용 도구, 출고 판정 아님.

## 실제 제작 검증
Python 3 구문 컴파일, Node JS 구문 검사, 위험 적분/공통 horizon/R2/검열/종료 fixture 5/5. Chromium은 현 세션 file 및 loopback 접속에서 ERR_BLOCKED_BY_ADMINISTRATOR 발생. 실제 게임 6판 및 합성/기술 UI 연결 미실행; 웹 Claude 새 core60.js가 아직 고정 원문으로 확인되지 않아 모듈 접점 실검수 필요. 수신 환경 실행 결과로 오류와 실제 수치 보고. 재구성/가짜 게임 측정 숫자 없음.
measure.py SHA256 a9a025ff937a07f73949309181de0e0bc6e6c1cb927c5118b5d9f26424a298d6
probe.js SHA256 b515c4e45c0884411875d9c64e7a65a84e5d1cc40f51102760c38becd4413456
T005/추가 과금/게시/본편 변경 없음.
