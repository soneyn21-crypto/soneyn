# 게시 v11 원본을 보존하는 표시 CSS 연결

## 완료 결과

게시 보고와 실제 `HASHES-v11-source-200.txt`를 고정 커밋 `2c863f865d4e2cf6acfc773d55e8e4d1db44131e`에서 읽었다. 원작성자의 `v10-hero-auto/README.md`와 `apply_hero.py`도 읽고 원문 그대로 적용했다. 복원한 v11 소스는 **게시 장부의200개 경로·SHA256과 전부 일치**한다. game뿐 아니라 manifest `b60b00b3…`까지 정확히 재현했다.

`delivery/build-v11-display.py`는 그 정확한 소스200파일만 받아 최종 CSS47622를 추가한다. 정상 실행으로 **출력 소스201파일, 기존198파일 보존, SC44개 보존**을 확인했다. 변경은 index의 stylesheet 링크1줄, 새 CSS1개, 출력 manifest뿐이다. v11의 모든 JS·자동/수동 영웅 조작·현재 배치·저장/선행팩 관련 원문을 그대로 보존한다.

기존 `ui-release-redesign/apply_candidate.py`나 그 입력 guard를 수정하지 않았다. 이 도구는 별도의 정확 입력 명세를 가진 표시 전용 후보다. 원격 쓰기·공개 게시·실제 브라우저/폰 검수는 수행하지 않았다.

## v11과 앞선 영웅/UI 후보는 서로 다른 계열

게시 v11은 `v10-hero-auto`의 **자동 이동 기본 + 더 보기에서 수동 선택** 계열이다. 이전 `codex-home-hero-ui-bridge`의 B2/첫 직업 선택 후보를 게시한 결과가 아니다.

| 항목 | 게시 v11 소스200 | 앞선 hero/UI201 후보 |
| --- | --- | --- |
| game | `e76130df…` 자동/수동 전환 | `a71e0a6a…` owner hero-B |
| controls | `819a15f7…`, 더 보기 영웅 전환 추가 | `2d590f85…`, B2 조작·기력 표기 |
| combat | `832b54c8…` | `a41934e1…` |
| layout | `4ffc1a56…` 기존 적응형R2 | `b7ce06f4…` B2 주손 배치 |
| index / SC | `c2208e77…` /44개, B 설정 없음 | `3416ae00…` /45개 |
| 첫 직업 선택 | 기존 ftue `ccacd37f…`, `pilotJob` 없음 | ftue `1dfcfa9a…`, 선택 있음 |
| 직접 드래그 합성 집계 보정 | `mergeDragged` 없음 | 포함 |
| 표시 CSS47622 | 아직 없음 → 이번 도구로 추가 | 포함 |

따라서 **B2 주손 배치·첫 직업 선택·드래그 합성 집계가 v11에 적용됐다고 보고하면 안 된다.** 앞선 hero/UI201 전체를 v11 위에 덮어쓰면 게시된 영웅 자동/수동 조작도 바뀐다. 이번 전달물은 현재 v11 동작을 유지하는 표시 변경에만 집중한다. 전체 경로·해시 차이는 `verification.json`에 있다.

## 정확 v11 복원 근거

실제 수행한 순서는 다음과 같다.

1. 기존 `gameplay-feedback-20261208/delivery`의 repair197 실물을 `expected-repair.json`과 전체 대조했다. game은32bb7, manifest는b7f044였다.
2. 원작성자의 `v10-bridge/upstream-ui-r2/apply_candidate.py`를 수정 없이 이197의 index에 실행했다. 원본197을 새 디렉터리에 일반 복사하고, 생성된 UI overlay5파일을 적용해200입력을 만들었다. repair manifest는 원문 그대로 유지했다.
3. 이번에 읽은 `source/owner-auto/apply_hero.py --base INPUT200 --out NEW200`을 원문 그대로 실행했다. 도구가 `restored-director` 입력을 확인했다.
4. 출력200전체를 게시 `HASHES-v11-source-200.txt`와 대조해 차이0을 확인했다. 원작성자 tool의 V200 고정 목록도 기존 정확 v10 소스와 일치함을 대조했다.

복원 입력과 결과는 `work/` 아래에만 있으며 납품에서 제외한다. 원문 도구·README와 게시 보고·해시 장부는 `source/` 및 `SOURCE-RECEIPT.json`으로 추적할 수 있다. 구매차단 R3, 다른 lifecycle, 선행팩 실패 복구, 첫 합성·경제 실험을 이 복원에 섞지 않았다.

## 재사용 명령

```bash
python delivery/build-v11-display.py \
  --base /absolute/path/exact-v11-source200 \
  --out /absolute/path/new-v11-display-source201
```

입력은 **선행팩 분할 전 v11 소스200**이다. source 디렉터리 전체를 고정 명세로 대조하므로 이전 v10, 앞선 B2/hero/UI201, 선행팩 분할 뒤 게시 runtime201은 이 입력으로 받지 않는다. 기존 출력·symlink·입력/전달 폴더 내부 출력도 거부한다. source 변경 없이 새 출력만 만든다.

출력 index에서 추가 stylesheet 링크1줄을 제거하면 v11 입력 index와 바이트까지 같고, 그 안의 SC44·인라인 로더도 같다. CSS는 기존 `ui-polish.css` 다음에 들어간다. manifest는 실제 동반 파일200개를 정확히 기록한다.

검수한 출력은 `/workspace/scratch/0913dbec75df/work/gameplay-feedback-20261208/v11-display-bridge/work/display-source201`이다.

## 게시 경계: 소스201과 현재 게시 runtime201을 혼동하지 않기

게시 보고의 버전은 `1796743052-ea11`이며, 게시자는 선행팩을 유지한 runtime201을 올렸다고 기록했다. **그 runtime201과 이번 표시 변경 후 source201은 파일 수가 같아도 다른 산출물이다.** 이번 도구는 선행팩 전 소스200 장부를 기준으로 한다.

기존 `web-claude` 게시 담당이 현재 live의 base_version을 다시 확인하고, 표시 변경을 기존 선행팩 조립 경로로 반영하거나 동일한 CSS 링크 추가를 해당 게시 index에 정확히 이식해야 한다. 이번 소스 index를 게시 runtime의 선행팩 index 위에 그대로 덮어쓰면 안 된다. `pk/p5`·팩 장부·로더 보존과 최종 게시 파일 수·해시는 그 조립 뒤 다시 대조한다. 별도 세션이 진행 중인 선행팩 실패 복구 index도 해당 작성자와 함께 충돌을 확인한다.

## 검수 범위

이번 작업은 원문을 통한 정확 소스 복원, 표시 도구 정상 실행1회, 별도 파일/hash/index/SC/manifest 대조다. 별도 검토자가 builder·계약·명세·검수 표현을 읽고 차단할 중대한 문제를 찾지 않았다. 검토자는 실행이나 코드를 수정하지 않았다.

게시 담당은 기존 v11에서3개 viewport의 브라우저 동작과 자동/수동 전환을 확인했다고 보고했다. 이 기존 보고를 **새 CSS 결합본의 실제 렌더 검수**로 옮겨 쓰지 않는다. 새 CSS의 글자·가격 줄바꿈·정렬·가로 전체 로딩·오류/재시도 안내·실폰·양손 입력은 해당 최종 게시 후보에서 확인해야 한다. 브라우저 도구의 로컬 파일 제한을 우회하거나 새 호스팅을 만들지 않았다.

## 납품과 고정 해시

납품은 루트 README·SOURCE-RECEIPT·verification, `delivery/`의5파일, `source/`의4파일, 총12파일이다. `work/`, 전체 www, 외부 중간 SHA장부, Python 캐시는 제외한다.

| 항목 | SHA256 |
| --- | --- |
| 새 표시 도구 | `b02d5e788f43353e35314d747eff3b6bfef58418ec09f1fc6bd773235aacc436` |
| 그대로 보존한 v11 game | `e76130dfc79a80a5a11dc1186eab2fb3eba8a437fa488e58f9e755e0d74920d7` |
| 그대로 적용한 최종 CSS | `47622fe7265bd87aa0feb379638ea6fa3a4065368cc6439e4a6092b81794ab3b` |
| 출력 manifest | `bcf8ba57ce42b7b6646af853767b0a5a5b2ef2826468a9c7ca81346489a30d7e` |

다음 담당은 동일 링크의 기존 `web-claude` 조립·게시 담당이다. 사용자에게 재전달이나 새 승인을 요구하지 않았다.
