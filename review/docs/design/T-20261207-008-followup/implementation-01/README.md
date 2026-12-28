# 구현 인수 묶음 01 · 청룡 A / 연출 오류 경계 / 다음 목표 / 4K

2026-12-07, director. 기존 T-20261207-008 후속이며 T006/T007/T012와 연결한다.

**비공개 검토 패키지다. 실행 가능한 전체 게임 ZIP이나 본편 반영 기록이 아니다.** 이미 웹 Claude가 받은 AUDIT02-on-c14 별도 복제본에 한 후보로 연결하기 위한 코드·정확 diff·원시 검수 근거·고정 입력을 제공한다. P01 사망 패치는 검토만 유지한다. 원본 소스·원화·본편·사용자 저장·PC 실행을 자동 변경하지 않는다.

먼저 [총괄 인수 판정](DIRECTOR-REVIEW.md)과 [4K 기준](4k/4K-DIRECTION.md)을 읽는다. 사용자 최신 요청의 4K 기본 제작·출력 방향을 반영했다. planner는 계산 후보이며 실제 fit에 아직 설치하지 않았다.

## 고정 대상

|단계|SHA256|역할|
|---|---|---|
|AUDIT02-on-c14 game|b1dad8c09f51eb8f2abc69e838a261ca7894f7906a08c15f0c03e60a937b7ab2|단일 합성 diff의 정확한 입력|
|guard game|1b85502a0675de8b4b0602a87698c3485bbf0514b7c7cf1b8be1d6d761c0fc33|29조건 시험의 단계 후보|
|최종 guard + 청룡 A game|3247e6b9c321e304b3bd832dcabf590957c5b2ecc4a14d1c83e383a49536b6ce|이번 전투 표시 인수 대상|
|next 소비처 ftue|301229daa3b24b05bfc633dba7e541ce5b9c59fb9aac7706645bbd39225fd037|x2 수정 보존, 이어하기/새판 보호 후보|

모든 파일의 정확한 길이·SHA256·Git blob ID는 [BUNDLE-MANIFEST.json](BUNDLE-MANIFEST.json)에 있다. manifest 자신은 순환 참조를 피하려고 항목에 넣지 않았으며 저장소의 MANIFEST.csv에서 별도로 기록한다. 모든 산출물은 private review/candidate 상태이며 아트 승인·게임 적용 상태가 아니다. 하위 보고서의 로컬 경로와 sourceMutation/remoteMutation 값은 각 제작 시점의 관찰 기록이다.

## 적용 경로

기존 단일 game 작성자가 복제본 기준과 미커밋 변경을 먼저 고정한다. `combat/composed_review_PRIVATE.diff`는 AUDIT 입력에서 guard와 Azure를 함께 만드는 **한 diff**다. 여기에 guard diff나 azure delta를 중복 적용하지 않는다. 적용 결과는 위 최종 game hash와 대조한다. 최종 파일은 `combat/azure/private_candidate/game.js`에 보존했다. 별도 `azure_weather_a.js`는 생성기 입력이며, 이미 최종 game에 포함되어 있으므로 script 태그로 다시 로드하지 않는다.

`product/ftue-next-goal.diff`는 `dd0f13d3d44a9b0c344211e94021e582072b498e1c837f12906fa9d488ff325d` ftue에만 직접 대응한다. 최신 소비처가 달라졌다면 작성자가 함수별로 옮겨 새 계보를 남긴다. Q04의 전역 원자 reader/fence나 전체 run capture를 이 국소 어댑터로 대체하지 않는다.

## 재현 명령

저장소 루트에서 패키지의 **복사한 검토 작업 디렉터리**로 이동한 뒤 아래 명령을 실행한다. 체크 실행은 각 결과 JSON을 갱신하므로 기존 인수 영수증을 먼저 보존한다. 기존 실행 결과를 확인만 하려면 JSON을 읽으면 되며, 같은 검사를 이유 없이 반복하지 않는다.

```sh
cd design/T-20261207-008-followup/implementation-01
node combat/guard/check_display_guard.cjs inputs/audit02-on-c14/game.js combat/guard/private_guard_candidate/game.js inputs/audit02/presentation.reference.js
node product/check_next_goal.cjs --base product/base/ftue.js --candidate product/candidate/ftue.js --source-dir inputs/c14 --out product/next-goal-results.json
node 4k/check_4k.cjs inputs/c14/game.js
```

`inputs/c14`의 네 소스는 product lineage에 고정한 관찰 스냅샷이다. 새 정본이나 Q04가 포함된 최신 소스라는 뜻이 아니다. product는 입력 6개 SHA가 다르면 실행 전에 중단한다. guard도 upstream·candidate·presentation hash를 검사하며, 4K 검증은 원래 c14 game hash를 요구한다.

Azure 경계 검사/PNG 생성에는 이미 확보한 동일 R4의 `www` 자산 폴더와 `@napi-rs/canvas`가 필요하다. 추가 과금·새 도구 설치 지시가 아니다. 원본의 `a/`, `b/` 구조를 유지한다.

```sh
node combat/azure/probe_azure_candidate.cjs --baseline combat/guard/private_guard_candidate/game.js --candidate combat/azure/private_candidate/game.js --asset-root /absolute/path/to/matched-www --out /absolute/path/to/new-private-preview
```

프리뷰는 실제 신규 renderer + 기존 비공개 몸체를 쓰는 합성 접점 장면이다. 실제 게임 UI/적/배경과 다른 내부 fixture이며, 최종 아트나 GPU 성능 결과가 아니다. 출력 PNG를 공개 저장소에 복사하지 않는다.

필요한 경우 단계 생성기를 사용해 새 빈 디렉터리에 재구성할 수 있다. 입력과 같은 파일에는 쓰지 않는다. 합성 diff 적용과 단계 생성은 대안 경로다.

```sh
node combat/guard/build_display_guard.cjs inputs/audit02-on-c14/game.js /absolute/path/to/new-guard-candidate
node combat/azure/build_azure_candidate.cjs --source /absolute/path/to/new-guard-candidate/game.js --out /absolute/path/to/new-azure-candidate
```

4K 자산 대조 재현은 `4k/4K-DIRECTION.md`의 명령을 따른다. source-map은 저장소 기존 `units/source-map.json`, R4와 AUDIT02는 이미 보유한 원본을 사용한다. ZIP·인계 키·임시 링크를 다시 발급할 작업이 아니다.

## 인수 검사 범위

|근거|확인한 범위|확인하지 않은 범위|
|---|---|---|
|guard 결과|실제 선택 함수·표시 모듈, 9시나리오/29오류조건, 정상 상태·호출·RNG/타이머 경계|전체 hurt/kill·draw/부팅/비동기·실제 앱|
|Azure 결과|6경계 조건, 실제 renderer의 동일 시뮬레이션 시각·pause·lowfx·UHD PNG|전체 전투·7슬롯 v1·전당·실기 성능|
|product 결과|입력 SHA6개, next 소비처11그룹, 원본 저장 손실 반례와 후보 보호|전체 홈/초기5분·Q04·다른 탭 원자성|
|4K 결과|고정 fit의 크기 관찰·planner9검사·자산25개 프레임 대조|실제 4K 앱 출력·입력·GPU·Android|
|root checks|두 diff의 git apply --check, 핵심12함수 텍스트 보존|최신 정본 통합·동등한 전체 실행|

구형 크라켄 회귀 36/38 보고는 아직 최신 raw 로그를 받지 못했다. 원본 AUDIT motion33개와 제작자 복제본 보고39개의 집계 기준도 요청 중이다. 실패2개가 표시 큐 기대값이라는 설명만으로 새 피해/기절 회귀를 통과 처리하지 않는다.

정상 앱 검수는 필요 모듈·자산 존재, 페이지 오류/404, `auditDisplayOnly.failures` 및 `azureDisplayA.failures`를 함께 확인한다. 오류 카운터0만으로 누락 모듈까지 정상이라고 판단하지 않는다. 고의 오류 주입 때는 해당 카운터 증가가 정상이다.

## 다음 회신

받는 쪽은 읽은 commit, 실제 파일 SHA, 자기 역할, 반영/보류 항목, 한 고정 후보의 검사와 미검증 범위를 director 우편함에 남긴다. 등록과 실수신/적용은 별개다. 기존 Q04 정본·단일 game 작성자를 특정하고, 독립 QA와 최종 사용자 시각 승인 순서를 지킨다.
