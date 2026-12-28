# T008 출시 후보 독립 실행 검수

2026-12-08 KST. 구현 수정 없이 회수한 R2와 모달·진입 후보를 검수했다. 공유 저장소·게임 소스·원본·계정·재화는 변경하지 않았다.

## 현재 인수할 최종 결과

**`final-candidate/www` 197파일의 최종17시나리오를 마지막 변경 뒤1회 실행해17/17 PASS**를 확인했다. 원래 R2 game.js와 index에 최종 모달 CSS 보정 및 재생성 장부가 들어간 입력이다. 소스 오류0, 접근 자산 누락0. `results/final-candidate/whole-run-result.json`과 Canvas2장이 현재 실행 결과다. 아래의 초기 모달 결과는 이전 해시 기록으로 보존한다.

`results/final-candidate/manifest-check.json`에서는 장부196내용파일의 bytes·SHA256, 장부 자체를 더한197실물 집합, index와 같은43개SC순서, 미게시/브라우저미검수/폰미검수 상태를4/4 확인했다.

- 최종 `modal-entry-beta.js`: `31c8163942fb63fe2892004832aab3c514ef765f3f5fee49de98f6ae6d22fcbc`, 4394바이트.
- 최종 `beta-build-manifest.json`: `b7721a3ac7e8bd01221861328ce827db9d4e9b70e23c9b7ec9f3e953e404d198`, 30705바이트.
- `index.html`과 `game.js`는 아래 해시 그대로다.

최종 재현은 기존 후보용 도구의 입력만 `work/release-20261208/final-candidate/www`, 출력은 `work/release-20261208/independent-qa/results/final-candidate`로 지정한다. CSS 기하·실폰·디스크 검수의 미확인 경계는 그대로다.

## v9에서 R2로 복원하는 전달 도구 검수

`reconcile/reconcile-v9-r2.py`를 전체 읽고 새 격리 fixture에서 최종 11/11 경계 검사를 통과했다. 기존 출력 보존, 이미 R2인 입력 거부, v9 한 파일 수정 거부, 입력 하위 출력 거부, 교체 파일 1개 변조 거부, 양쪽 manifest pin 변경 거부, 원본 전후 바이트 보존과 추가된 delivery/도구 하위 출력 거부다. reconcile 거부는 exit 2와 원인 JSON, 최종 후보 builder의 자기 delivery 하위 출력 거부는 exit 1과 원인 문구를 확인했다. 출력이 새로 생성되지 않았고 기존 출력의 sentinel도 그대로였다.

최종 reconcile SHA-256은 `23f544a19e5bdf98d68560815b5412e970227d7991523897a5be0b0d4175b974`, 최종 후보 builder는 `96652bd763f1b4cf27545ab5474aca67ea09719bcb0dc4a241874681344a6719`다. 부모의 최종 release-blockers/reconcile 사본도 원래 작업 폴더와 바이트가 일치함을 확인했다. 이 전달 도구 보강은 197개 게임 파일을 바꾸지 않아 전체 게임 17개 시나리오를 불필요하게 재실행하지 않았다.

새 fixture에서만 변조했고 게임 입력·원본 delivery·도구의 전체 전후 inventory 해시를 대조했다. 불변fixture 파일은 읽기용 hardlink, 수정 대상 game.js와 overlay는 별도복사본을 사용했다. 임시fixture는 검사후 제거했다. `results/reconcile-guards.json`과 `test-reconcile-guards.py`가 결과·재현 도구다. 이것은 정상 복원196/196의 별도 근거와 결합하며 사용자 실행/배포 완료를 뜻하지 않는다.

## 실제 결과

| 입력과 검사 | 결과 | 증명하는 범위 |
|---|---:|---|
| 공식 R2 196파일, 기존 전체 소스 검수 도구 | 13/13 PASS | 정상 새 test/fbqa 프로필, 초기 재화, 실제 DOM 버튼 소환·조합 패널·적 대상 기술, 같은 판 회전, 실제 저장 함수, 새 VM 이어하기, 자연 패배·정산1회·홈 |
| 게시 v9에 대응하는 R1 196파일, 새 자연 탄 일시정지 반례 | FAIL 재현 | 실제 게임 루프에서 생긴 탄을 실제 일시정지 버튼으로 멈춰도 2가상초 동안 탄 소멸·피해 진행 |
| 공식 R2, 같은 자연 탄 경계 | 3/3 PASS | 일시정지 중 탄·대상HP·코인·라운드 불변, 실제 계속하기 뒤 진행 재개, 소스 오류·자산 참조 누락 없음 |
| R2 위 모달·둘째판 진입 후보 197파일 | 17/17 PASS | 기존13 흐름과 43개 SC 연결, 후보 설치, 둘째판 정상 메뉴의 legacy 일일전 제거·기존 맵 버튼 보존, 명시적 일일전 메뉴 보존, 정상 둘째판 adaptive 전투 진입 |

13개와17개는 같은 기존 시나리오가 겹친다. 더해서 독립30개 검수나 완성률로 표시하지 않는다.

R1 반례는 재화·적·유닛·탄·피해 주입 없이 발생했다. 새 판 시작 후 3.4833가상초에 자연 발생한 탄을 포착해 `nyac_pause`를 누르고120프레임을 진행했다. 적HP가23.184에서18.802224로 감소하고 탄이 사라졌다. R2는 같은 정지 경계에서 전투 상태가 유지됐다. 이는 기존 R1의 실결함과 R2 보정 효과의 실행 증거다.

전체 R2 실행에서 자연 패배는 재개 후272가상초·19라운드에 발생했다. 이 값은 무작위 한 번의 실행이며 재미·난이도·잔존 기준이 아니다. 실제 신수 조합 성공은 시험하지 않았다.

## 범위와 미검증

전체 게임 모듈과 실제 함수는 실행했다. 환경은 제한 DOM, native Canvas, 가상 타이머와 격리 메모리 저장이다. **브라우저 CSS 기하·터치 hit-testing·포커스·디스크 저장 내구성·오디오·실폰 성능·HTTP 초기 로딩·Android 설치/업데이트 검수는 아니다.** PNG에는 Canvas만 있고 DOM HUD·모달은 없다. Canvas 우측/하단의 빈 영역을 실제 UI 누락으로 읽지 않는다.

`/usr/bin/chromium` 런처는 있었지만 실제 launch는 exit127, `/usr/lib/chromium/chromium: not found`로 실패했다. 설치된 Playwright의 Chromium/Firefox/WebKit 바이너리도 없었다. 네트워크 다운로드·설치·제한 우회를 시도하지 않았다. 실제 브라우저 검수는 BLOCKED이며 `results/browser-availability.json`에 구분했다.

따라서 이번에 **모달 크기 수정의 실제 화면 통과를 선언하지 않는다.** 17/17은 모달 모듈의 전체 소스 연결 및 정상/명시적 일일전 진입 경계의 실행 결과다.

## 정확한 입력

R1은 `b290ba6d212897c8ed574da3a189bcea596aecc4`의 delivery/expected-output.json과 로컬 base-v9/www를196/196 대조했다. R2는 공식 빌더 복원본이며 부모 복원 담당의196/196 입력 검증을 받았고 결과 JSON에 실행한 주요 파일 해시를 다시 남겼다.

| 파일 | 실제 검수한 SHA-256 |
|---|---|
| R1 game.js | e5eecb845cc721134ed56986411c84b80f549802974bdca53a55f376d26a7a48 |
| R2 game.js | ed37fe516b1ac6741893a1f61782cee408808f550f25da4c915e7313f153b266 |
| 모달 후보 index.html | 60c7c8fc4a80252ca125dbee490f4648b950e85434b0d6b2151abc1013476bfa |
| modal-entry-beta.js | 1a1fc4ad029dd19ab293233ca05a678c44b06da11040035deecbff37df9336e0 |

기존 verify-whole-run.cjs는 SHA a248e7250c66c25f35e85287d12e23871148f917afdeb7d27bd2d71b05a40158 그대로다. 후보용 별도 verify-whole-run-modal.cjs만 SC41→43과4개 새 연결/진입 검사를 추가했다. 기존 검수 기대와 게임 함수는 바꾸지 않았다. `results/qa-tool-hashes.json`에 도구별 해시를 기록했다.

## 재현 명령

작업 루트 `/workspace/scratch/0913dbec75df`에서, 설치된 Node와 @napi-rs/canvas를 사용한다. 출력 폴더만 쓴다.

```bash
node work/release-20261208/independent-qa/source/next-verification/whole-run/verify-whole-run.cjs work/release-20261208/base-r2/www work/release-20261208/independent-qa/results/base-r2
```

```bash
node work/release-20261208/independent-qa/verify-natural-pause.cjs work/release-20261208/base-v9/www work/release-20261208/independent-qa/results/base-v9/natural-pause.json
```

위 R1 명령은 결함 검출로 exit1이 정상 기대다.

```bash
node work/release-20261208/independent-qa/verify-natural-pause.cjs work/release-20261208/base-r2/www work/release-20261208/independent-qa/results/base-r2/natural-pause.json
```

```bash
node work/release-20261208/independent-qa/source/next-verification/whole-run/verify-whole-run-modal.cjs work/release-20261208/modal-candidate/www work/release-20261208/independent-qa/results/modal-candidate
```

## 기존 게시 담당·독립 실기 QA의 다음 관문

같은197파일 후보 해시를 받아 가로812×375/폰 가로, 세로375×812, 큰 글씨와 노치 화면에서 아래만 먼저 확인한다. 실제 저장·기기를 확보하지 못한 항목은 미검수로 남긴다.

1. 새 프로필 환영창의 모험 시작/방법/닫기가 화면 안에서 보이고 눌리는지, 조합·더보기 창의 아래 버튼까지 내부 스크롤로 접근 가능한지 확인한다. 바깥 보드가 같이 눌리면 실패다.
2. 정상 초기 재화로 첫판 소환·조합창 열기·적 대상 기술→가로/세로 왕복→같은 판 유지. 조합창 열기는 실제 조합 성공과 구분한다.
3. 실제 홈으로(저장됨) 후 새 페이지/앱 재실행에서 같은 판 ID·라운드·유닛·코인·기력을 복원한다. 저장함수 성공만으로 디스크 내구성 통과라 하지 않는다.
4. 자연 패배→정산1회→홈→둘째판 출발에서 일일전이 끼어들지 않고 일반 적응형 전투로 진입한다. 명시적 legacy 일일전은 이번 일반 베타 검수 범위에 합치지 않는다.
5. 최신 소스 반영·게시 입력 해시와 실제 링크 버전을 함께 남긴다. Android는 기존 담당이 같은 소스로 다시 포장·상용 게이트·실기 확인하며 패키지 변경/Play 등록은 별도 기존 승인 경계를 유지한다.

이번 작업에는 추가 비용·사용자 계정 변경이 없다. 상대 수신·기존 링크 게시·실폰 통과는 아직 별도 단계다.
