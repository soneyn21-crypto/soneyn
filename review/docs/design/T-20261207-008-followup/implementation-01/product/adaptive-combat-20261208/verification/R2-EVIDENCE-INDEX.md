# R2 게시용 산출물 선정과 근거 구분

이 메모는 파일 읽기·해시·payload 구성 결과다. 게임 코드, 기존 문서·결과, 공유 루트 파일을 수정하지 않았고 테스트 재실행·원격 쓰기를 하지 않았다.

## Payload

`artifacts.json`은 artifact 객체의 **JSON 배열**이다. `path`는 비공개 저장소 경로이며 `local_path`는 업로드할 실제 절대 경로다. text의 `content`는 원본 bytes를 UTF-8로 decode한 값으로 CRLF를 포함해 다시 encode했을 때 바이트가 같음을 확인했다. binary에는 content/base64를 넣지 않았다. SHA-256, Git blob SHA-1, size는 실제 bytes에서 계산했다.

- 코드·문서·검증 입력/결과: 107개 text.
- 이미지: 요청한 5개 PNG만, 총 287,461 bytes.
- 전체: 112개 artifact, 원본 1,972,901 bytes.
- JSON payload: 1,779,068 bytes.

`candidate`, `next-candidate`, `reconstructed*`, publish 폴더, 로그·캐시·중복 중간 결과는 제외했다. `HomeFX` 방향별 전체 PNG 8개와 범례의 가로 PNG도 제외했다.

개별 수정의 재현 도구가 직접 읽는 pause/skill/dom/legend의 단일 overlay는 **해시가 고정된 부분 수정 검수 입력**으로 남겼다. 이는 최신 게임을 대체하는 통합본이 아니다. 전체 앱의 인수 기준은 `delivery` 명세와 최종196파일이며 여러 overlay를 순서 없이 덮어쓰면 안 된다.

R1 전체 소스 실행 기록은 중복 루트 JSON을 제외하고 `next-verification/whole-run/history-r1/`의 README·JSON·당시 도구·HISTORY 장부 한 벌만 포함했다. 따라서 `final-r2/README.md`의 `../history-r1/` 링크는 유지된다. 그 기록에 나오는 R1 PNG들은 이번 payload에 포함하지 않는다. 같은 폴더의 역사적 hash 기록으로만 남으며, 최신 캔버스 이미지는 `final-r2` 두 장이다.

## 최종 R2와 일치하는 직접 근거

| 근거 | 현재 기록 |
|---|---|
| `delivery/expected-output.json`, `delivery/verification.json` | 최종196파일과 동일한 배포 사본 명세 |
| `next-verification/whole-run/final-r2/whole-run-result.json` | 최종 game ed37fe51 / adapter b42b19f9 / UI a3b206f7 / 안내 b6f2d28b / presentation25178cf1을 실행한13/13 |
| `verification/core-semantics-result.json`, `next-verification/core-current-result.json` | 최종 game ed37fe51 / adapter b42b19f9,32/32 |
| `presentation/verification.json`, `next-verification/presentation-final-result.json` | 최종 presentation25178cf1 / assetlink da7bb3e3,26/26 |
| `presentation/actual-api-result.json`, `next-verification/api-final-result.json` | 최종 adapter b42b19f9 / presentation25178cf1,28/28 |
| `next-verification/homefx-aspect/validation.json` | 원본1817b4ef → 최종25178cf1, 실제 adapter b42b19f9,9/9 |

## 같은 이름 때문에 혼동하기 쉬운 이전·부분 기록

1. **`ui/integration-result.json`은 R1 7/7이다.** game e5eec / 안내92de / UI21cc다. 이를 최종 R2 파일의 실행 증거로 인용하면 안 된다.
2. **`next-verification/integration-current-result.json`이 더 최근의7/7이지만, 범례 최종 합입 이전 game a58edd4c를 사용했다.** 안내 b6f2d28b·UI a3b206f7는 최종과 일치한다. 이 결과는 그 파일에 나열된 실제 함수·전체 안내/UI 모듈의 부분 연결 증거다. 최종 game ed37fe51 전체 소스 실행 근거는 위 `final-r2`13/13이다. 이 차이를 감추거나 결과 해시를 새 해시로 바꾸지 않았다.
3. **`ui/result.json`, `ui/integrated-controls-result.json`은 이전 R1에서 남은25/25이며 소스 전체 해시 필드가 없다.** 이 파일만으로 최신 tuple 검수라고 단정하지 않는다. `next-verification/dom-refresh/controls-result.json`은 DOM 수정 시점의25/25 부분 검사이며 역시 전체 소스 해시 필드가 없다.
4. **`verification/core-semantics-review.md`에는 R1 검토 기록이 남아 있다.** 최신32개 결과는 위 JSON 두 경로다. 문서의 과거31개와 합쳐 검수 숫자를 부풀리지 않는다.
5. **`ui/README.md`, `presentation/README.md`에도 R1 설명이 일부 남아 있다.** 최신 인수 상태와 한계는 프로젝트 루트 R2 README와 `whole-run/final-r2/README.md`를 우선한다.
6. **pause22/22, skill10/10, legend6/6은 각각 기록된 이전 입력 → 부분 overlay의 전후 검사다.** pause overlay d5f9b631, skill game072fd6d6, DOM 전장2e002ca0 같은 중간 해시를 최종 game/adapter 해시로 쓰지 않는다. 범례의 after adapter b42b19f9는 최종과 같아도 그 검사의 game 입력은 e5eec이며 범례 함수만 추출해 실행한 범위다.
7. **부분 수정 적용·재현 도구의 기본 경로가 `candidate/www` 또는 `runtime`인 경우 현재 R2 입력으로 바로 실행하면 해시 guard가 중단할 수 있다.** 해당 manifest에 적힌 R1/중간 입력을 별도 검수 사본에 복원한 뒤 쓰는 역사적 재현 도구다. 최신 게임을 다시 만들 때는 `delivery/build-candidate.py`와 그 exact input/output 명세를 사용한다.

이미 존재하는 canonical R1 결과는 역사 기록으로 보존했다. 이 메모 작성 중 결과를 덮어쓰거나 재실행하지 않았다. 전체 검증 범위는 제한 DOM·native Canvas/가상 시계·메모리 저장이며, 브라우저/폰/실저장 내구성·게시·사용자 시각 승인으로 확대하지 않는다.

## 업로드 시 주의

shared STATUS/TASKS/MANIFEST/checklist/DECISIONS/mailbox는 payload에 포함하지 않았으며 총괄이 최신 원격 기준에서 별도로 갱신한다. R1 로컬 staging과 바이트가 같은16개 항목은 summary에 별도로 적었으므로, 원격 tree와 대조해 동일 blob이면 새 blob 생성 없이 재사용할 수 있다.

이 notes와 선정 도구는 publish-r2 내부 자료라 artifacts 배열에 자동 포함하지 않았다. 총괄이 최종 인계에서 이 메모를 공유하려면 별도 원격 경로를 지정해 추가할 수 있다.
