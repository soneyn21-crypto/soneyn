# T-20261207-008 / 12 플랫폼·서비스 / v10 저장 안전 R02

작성 2026-12-09 00:11 KST. 사용자 직접 지시의 기존 T008 하위 후보. **미게시, 브라우저·독립 QA 전 적용 금지.** 기존 정본 작성자/배포자 web-claude, 전투 파일 소유자 codex-home, 독립 검수 13(claude-code) 유지. R01 가져오기 동기 실패 보호를 재설계·확장했다. 사용자 요청 범위에서 임시 저널과 브라우저 배타 잠금을 도입한 격리 후보이며 기존 저장 데이터 형식·키 접두사·유닛 ID·재화·경제·구매 정책은 변경하지 않는다.

## 입력 고정과 산출물
- 원본: handoff/web-claude/T-20261207-008-beta-v10/HASHES-v10-source-200.txt (blob b5f60d676e18381c53f7d0117cddfb5c2501f49e, SHA256 19ea2dcc593391fd86f546977bee765f7f0fce4dd2a720e268b767a536f13ff5, 200행). web 전용 p5 선행팩 201파일 제외. 최신 타 후보/정본과 섞지 않는다.
- save.js 정확 입력: today-beta-20261208/run-energy/exactsource/save.js (blob bfbdcbe074ca574e511be415723fc564eed8ccc8). game.js 정확 입력: adaptive-combat-20261208/delivery/overlay/game.js. index.html은 release-blockers 197 input에 ui-repair candidate-r2-compat/apply_candidate.py의 정확한 두 UI overlay 교체를 수행해 재현. 각 3파일 실제 바이트 SHA256이 200 장부와 일치했다. 전체 200 실물은 이 세션에 없으므로 197개 나머지는 대조하지 않았다.
- 기존 키 fdfbqa2_meta_나 / fdfbqa2_run_나 / fdfbqa2_lock_나, SAVE_VER=1, 기존 JSON 및 NYAM1 코드 유지. 기존 __pre/__bk1/__broken 등의 의미 유지. 새 보조 suffix __r02txn(중단 복구 저널), __r02previous(직전 가져오기 이전의 정확한 raw meta/header/run 한 세대). 동일 메타 키 뒤에만 추가. Web Locks 이름 nyam-save:fdfbqa2, 동일 origin/저장 파티션/동일 후보끼리 배타. 기존 lease 확인 유지.
- 런타임 변경 3개만: save.js 19,906B SHA256 4c03753efaf7b4ce2b420e19be6183e967e86da7696373969ddd373cc3d06b6f; game.js 247,239B 9a30597b4a89b4cf697fea18e273bd58f0d6b721ae3ba23dd19dc4fc4dcf9322; index.html 94,421B 27c628e7afbae0d77d429a718721fd56d3f4503ce995e335b192d15e1d522734. patch.cjs SHA256 e070eaf7413f6598c99b84eb4fb1b5d10e481f6db0ad80bcb27bcaeb19bbe5f8. 이전 R01을 덮어쓰지 않음.
- save.js: 동기 실패·부분 쓰기/삭제/무음 실패에 대한 검증·복원, 준비/커밋 저널과 다음 로드 복원, 손상 원본 저장 확인 후 자동 복구, 실패 시 잠금/수동 복구 경로 보존. 가져오기 전 raw pair 보조 보존. checkImport가 불량 진행판을 조용히 지우지 않고 오류 반환. 정상 저장의 기존 키·포맷 유지; 확인값도 읽어 검증, 공간 부족 때 __broken 자동 삭제 금지.
- game.js: 기존 store 쓰기/삭제의 소유권 검사, 부팅 복사와 손상 안내·복구 연결, 벤치 복원 소유권 검사. 전투·수치·연출 변경 없음. index.html: SC 로드 전에 Web Lock 획득, 지원 불가/메모리 저장 대체/다른 창 활성 상태에서 안전한 재시작 안내와 함께 부팅 차단. WebView/브라우저 지원 여부는 실제 검수 필수.
- 정상적인 확인된 가져오기는 기존 의도대로 활성 기록 교체 가능. 직전 raw pair 보조 보관은 UI 복원 기능 자체를 추가하지 않으며, 담당자가 필요한 경우 원본을 확인 후 복구하도록 하는 기술 안전망. 이전 버전 클라이언트가 저널을 모르는 상태로 동시 실행되거나 R02에서 즉시 다운그레이드하면 복구 보장 없음.

## 재현과 검사
results.json: v10 원본 전체 save.js에서 기존 반례 4/4 재현(중간 저장 종료로 meta/run 혼합, 손상 원본 보관 실패에도 덮어쓰기, 소유권 상실 통지 전 오래된 창 쓰기, run 삭제 실패를 성공으로 보고). R02 59/59: 두 가지 가져오기(replace/clear)의 모든 기록 단계 후 중단 스냅샷 18개, 동기 장애, rollback 실패 후 다음 부팅, 손상 원본 보존·수동복구, 진행판 손상, stale writer, 저널 손상/외부 변경, 정상 저장 및 24/30칸 호환, Web Locks 호출 계약 대역. 전체 실제 save.js를 실행하는 V8 Function 격리 호스트, 가짜 Storage/타이머/탭 잠금 API. 물리 브라우저 프로세스 kill, 디스크 flush, 동시 실행 OS 스케줄, 실제 Web Locks/iframe 허용 여부를 측정한 것이 아니다. save.js/game.js/index inline JS 구문 3/3 (V8 Function 생성). guard-unit-results.json은 synthetic inventory 5/5. 200 실제 디렉터리 CLI 전체 실행은 못 했다.

## 적용 도구 (owner 전용)
Node.js 내장 모듈만. 정확 입력 www는 읽기 전용으로 두고 별도의 존재하지 않는 출력 경로(부모는 존재해야 함)를 지정:
```
node apply.cjs /verified/v10-www /work/r02-overlay /repo/handoff/web-claude/T-20261207-008-beta-v10/HASHES-v10-source-200.txt
```
장부 자체 SHA, 200개 파일 경로 및 SHA 전부, p5/추가/누락/변조/심볼릭 링크, 기존 출력, 소스와 경로 겹침을 거부한다. 정확한 3파일 변경/출력 해시/구문/회귀를 검사한 뒤 오버레이만 작성한다. 실행 중 다른 편집 금지. 최종 receipt 성공 출력 전에는 부분 출력 폴더도 채택하지 않는다. 나머지 197파일은 복제하지 않는다. 통합은 별도 작업 사본에만. 최종 build manifest와 전체 새 SHA 장부는 실제 통합자가 재생성하며 웹 선행팩 분할은 그 다음 단계에만 수행한다. 코드 롤백 전에는 **저널이 없는지** 확인하고 필요 시 현재 후보에서 복구한 후 원본을 별도 보관한다. 저널 미해결 상태로 이전 코드로 되돌리지 않는다.

## 필수 실제 브라우저 검수 (web-claude → 13)
1. 원본 200 실물 입력과 도구 성공 receipt 확인. 3 출력 hash, 나머지 197 동일. 최신 UI/팩/전투 후보와 새 해시 충돌 시 무조건 정지하고 owner rebase. 게시본의 저장 origin/iframe partition 및 fbqa namespace 동일 확인.
2. 격리 테스트 프로필에서 정상 원본 저장(재화/카드/소유/강화/영수증/판 라운드 및 배치)을 export·비교. import/clear 준비→부분 쓰기→커밋 직후 각 장애 주입, 페이지 close/브라우저 강제 종료→새 부팅. prepared는 원본 pair 바이트, committed는 확정 pair 바이트. 미복구 journal은 자동 쓰기 중지. 실제 사용자 데이터로 시험 금지.
3. 손상 meta, 유효/없음/실패 backup, 손상 run, 저장 금지/용량 부족, recovery 도중 재종료. 원본 raw 보존, 불량 import 미적용, 정상 저장/정산/재접속 회귀.
4. 동일 origin의 탭 2개를 동시에 열고 active tab 전환·백그라운드·복귀·페이지 숨김/종료·재시작. 정확히 하나만 부팅/쓰기 허용, 새 소유자 확인 전 덮어쓰기 없음. 구버전 탭은 모두 닫은 뒤 업데이트 검수; 혼합 버전 또는 다른 origin/파티션/기기간 잠금은 보장하지 않음. navigator.locks 미지원·권한 거부·WebView에서의 부팅 차단/안내 UX 반드시 확인. 해당 환경에선 기능이 정상 작동하지 않으면 게시하지 말고 범위를 재논의.
5. 저장용량이 부족한 환경에서 journal+직전 pair 추가 비용을 실제 측정. 이 버전은 실패 시 안전 쪽으로 차단하는 정책으로, 여유 공간 없으면 복구/가져오기 기능 사용 불편이 발생 가능. localStorage의 OS 전원 장애 내구성·브라우저 데이터 전체 삭제·서버 복구는 보장하지 않음.
6. 개발자 자체시험과 13 독립 검수, web-claude 게시 전 브라우저 통과 후 같은 기존 링크에 적용. 사용자 지시 외 추가 계정/비용/정본 병합/게시 없음.

등록=실제 수신 ACK 아님. 기존 작업 큐 및 파일 소유권 유지. 이 회차의 사용자 직접 요청에 한해서 platform12 표기로 기존 두 우편함 전달.
