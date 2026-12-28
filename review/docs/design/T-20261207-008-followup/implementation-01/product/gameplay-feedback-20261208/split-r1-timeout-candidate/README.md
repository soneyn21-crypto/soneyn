# T008 선행팩 요청·본문 제한시간 국소 후보

## 완료한 실물과 역할

**총괄 산하 지원 실행에서 R1의 무한 미완료 pack 요청을 유한 실패로 전환하는 작은 후보를 만들었다.** 기존 게시자는 web-claude이며 이 폴더는 게시 정본이나 별도 게시 경로가 아니다. 원격 쓰기·게시·게임 정본 변경은 없다. 기존 `mailbox/web-claude/20261209-0013_director_T-20261207-008_visible-release-integration.md` 인계에 추가할 자료다.

현재 R1의 실제 get을 입력으로 삼았다. 변경은 요청 시작부터 응답 본문과 최종 arrayBuffer 확인까지 **각 시도60초** 제한, AbortController 취소, 상위 Promise의 독립된 유한 종료, finally의 타이머 정리, 늦게 도착한 응답·진행률의 무효화뿐이다. HTTP/크기 검사, 각 get의3회 시도와1.5/3초 간격, 뒤 팩의10/30초 재시도 라운드, failed/다시 받기 정책, pack 바이트와 UI는 유지한다.

## 담당 중복 확인

작업 직전 최신 main `bef1926754f4195109d37ef48c5074e9012466b3`의 STATUS/TASKS, 기존0013 지시, web-claude0020 R1 인계와 실제 도구를 확인했다. R1은 제작완료·독립 검수 대기로 기록돼 있고 도구 blob `d13430c166eb7c3fd5c8497b5f3d1b95a4251b9a`는 이전과 같았다. timeout 변경이나 해당 수정의 진행 기록은 없었다. 다른 세션의 기록되지 않은 활동까지 조회했다고 주장하지 않는다. 새 원작성자 변경이 도착하면 이 후보를 먼저 대조하고 중복 반영하지 않는다.

## 실제 소스와 보호 범위

| 항목 | SHA256 |
| --- | --- |
| 입력 R1 index | `c04622554a686704fccaeea8400f807c0e520330ed81b6d60883f14ae6fb2aa0` |
| 입력 split 도구 | `9c4130e84887c8bcfa6307a0dd521e43c16c35e996826acfd8474f3214a8a64e` |
| 출력 timeout index | `edc394fbd05eb27c152d0f252682edbf91980ca020e0f6a22376c3517827e8d4` |
| 출력 split 도구 후보 | `792c07c65a2f83a39cb74d38540752b1752fe7da663d8b4c750dc2ebcb409518` |

`apply-timeout.py`는 고정 spec·before/after payload·입력 두 파일의 해시를 확인하고 새 폴더에만 출력한다. index는 get 한 함수 밖의 모든 바이트가 같다. 도구 후보는 기존 R1 여섯 앵커를 보존하고 같은 get의 일곱 번째 정확 앵커를 더한다. 따라서 기존 split에 `--patch-r1`하는 경로와 새로 split한 뒤 공통 r1()을 호출하는 경로가 같은 변경을 사용한다. 이미 R1이 적용된 입력을 다시 `--patch-r1`하는 기존 거부 동작도 유지된다.

원래 R1의 여섯 변경을 역대조해 원본 split index `a214988e…`를 정확 복원했다. 그 index에 새 도구의 실제 r1() 함수를 적용하면 출력 `edc394fb…`와 바이트까지 같았다. 이 검사는 전체 팩을 다시 분할하거나 실제 게시201파일을 재조립한 검사가 아니다.

## 제한값60초의 근거와 의미

원작성자 `split/pk-index.json`의 실제 팩 크기는14,655,102 /14,401,828 /14,573,124 /13,286,612 /661,899 /5,461,004바이트다. 가장 큰 팩은14,655,102바이트, 첫 선행팩은5,461,004바이트다. 8Mbps를 초당1,000,000바이트로 단순 환산하면 가장 큰 팩의 순수 전송량은약14.66초다. **한 시도60초는 이 값의약4.09배 여유를 두는 후보값**이다. HTTP/호스트/CPU/실제 통신 품질을 보증하는 계산이 아니다.

원작성자의 `20261208-2340…first-pack-split-published.md`는 로컬 Chromium의 CDP 제한8Mbps·지연250ms에서 첫 플레이11.7초, 전체 팩82.3초를 보고한다. 이를 단일 최대 팩의 실측으로 바꾸어 쓰지 않는다. 이번 후보에서는 정상 통신 처리량을 재측정하지 않았다.

기존12초·45초 안내는 go()가 호출된 뒤 시작되는 별도 타이머다. **첫 선행팩 수신이 멈춘 동안 이 안내가 이미 동작한다고 가정하지 않는다.** 그 UI와 타이밍은 바꾸지 않았다.60초는 각 요청 시도 한도이며 전체 시작/완료 시간이 아니다. 기존 재시도 정책을 유지하므로 한 팩이 매번 완전히 멈추는 fixture에서3회 get 종료까지184.5초, 한 뒤 팩의 세 라운드 최종 failed까지593.5초였다. 첫 뒤 팩 뒤의 정상 팩은184.5초 뒤 진행했다. 모두 가상 시계 값이고 실제 사용자 대기시간 측정이 아니다. 이 긴 최악 대기의 UX 단축은 별도 정책 조정 대상이다.

## 좁은 실행 결과

`verify-timeout.cjs`는 입력/출력 index의 실제 get·put·bg·note를 추출해 Node VM·가상 시계에서 실행한다. fetch 대역은 취소 신호를 **의도적으로 무시**한다. 실제 함수의 무한 미완료 원본과 후보를 함께 대조했다.

| 경계 | 결과 |
| --- | --- |
| fetch가 영원히 미완료 | 원본 미완료, 후보60초 뒤1회 거부·abort 신호·타이머0 |
| fallback arrayBuffer가 영원히 미완료 | 같은 결과 |
| stream reader.read가 영원히 미완료 | 같은 결과 |
| timeout 후 늦은 fetch/본문/chunk 완료 | 성공으로 뒤집히지 않음, 추가 진행률0, 중복 종료0 |
| 정상 arrayBuffer 및 stream | 정확1회 성공, timeout 타이머 정리, 불필요한 abort 없음 |
| 즉시503 | 기존3회 요청과 총4.5초 재시도 간격 보존 |
| 첫 pack 형태의3회 미완료 |184.5가상초 뒤 유한 거부 |
| R1 뒤 팩 미완료 → 다음 팩 → 수동 복구 | failed까지 유한 종료, 다른2팩 도착, 실패팩만 재시도, 중복 재시도 거부, done |

별도 policy_factcheck 담당자가 소스·guard·실행 표현을 읽고 중대한 차단 문제를 찾지 않았다. 이 검토자는 재실행하거나 코드를 고치지 않았다. 브라우저 타이머 지연, 실제 abort의 자원 해제, 메모리 회수는 미검수다.

결과 JSON은8개 검사 묶음이며 처리하지 않은 Promise 거부는0이었다. request/body 타이머는 모든 완료 경로에서 정리됐다. 크기/HTTP 검사는 같은 원문을 유지한다. DOM은 상태 안내 확인에 필요한 최소 대역이며 브라우저의 렌더·네트워크·실폰을 확인한 것이 아니다.

## 범위 밖의 남은 경계와 게시 인계

- `get` 밖의 `fetch('pk/index.json')` 자체에는 아직 앱 제한시간이 없다. SC 스크립트 로딩도 이 함수 밖이다. **이번 후보를 모든 초기 로딩 정지 해결로 완료 처리하지 않는다.**
- 팩 자체의 시간 초과는 기존 오류/failed 처리로 연결한다. 새로운 경제·저장·게임 규칙·복호화·팩 자산 변경은 없다.
- 후보 index는 과거 R1의 정확 입력에 대한 재현물이다. 현 v13 또는 그 이후 게시 index 위에 통째로 덮지 않는다. 원작성자가 최신 index·CSS·SC·선행팩 장부를 보존한 조립 경로에서 동일 get diff 또는 도구 후보를 대조해 통합한다. 입력이 달라 guard가 거부되면 guard를 풀지 않는다.
- 기존0013 경로로 전달 후 원작성자의 같은 후보 HTTP/body stall·느린 정상 전송 브라우저 검수가 필요하다. 여기서 실제 이동통신·폰·공개 게시가 합격했다고 보고하지 않는다.

## 재현

```bash
python apply-timeout.py \
  --index /absolute/path/to/split-r1/index.html \
  --tool /absolute/path/to/original/tools/split_first_pack.py \
  --out /absolute/path/to/new-candidate
```

```bash
node verify-timeout.cjs /absolute/path/to/split-r1/index.html /absolute/path/to/new-candidate/index.html
```

로컬 실행 증거는 `execution.json`, 소스/도구 접점 대조는 `verification.json`이다. 후보 출력은 이 폴더의 `candidate/`에 있다. `source/`는 임시 대조 사본이며 재납품할 필요가 없다. 원문 함수 before/after와 strict 적용 도구가 실제 변경의 재현 가능한 전달물이다. 사용자에게 새 승인이나 파일 전달을 요구하지 않는다.

납품은 루트의9파일(README, SOURCE-RECEIPT, apply-timeout, get.before, get.after, expected, verify-timeout, execution, verification)이다. `source/`와 재현 출력 `candidate/`는 중복 납품하지 않아도 된다.
