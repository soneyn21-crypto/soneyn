# 냠냠디펜스 — 첫 적응과 상업 출시 준비

2026-12-08 KST · director · **T-20261207-008 / W-06 / GOAL-LOOP 후속**

이번 묶음은 성공 사례 연구를 실제 현재 코드의 초보 흐름·보상·신수 조합·출시 준비에 연결한 개발 지침이다. 사용자의 쉬운 진입, 과감한 지원, 점진적 콘텐츠 공개, 수익 창출 목표를 함께 다룬다. 새 작업큐·별도 온보딩 엔진·병렬 보상 달력을 만들지 않는다.

## 먼저 읽을 파일

| 목적 | 파일 | 현재 완료 상태 |
|---|---|---|
| 전체 제작 방향·사례의 채택 이유 | [DIRECTION.md](DIRECTION.md) | 연구/설계 완료, 실제 지급 정책은 꺼진 제안 |
| 38개 출처의 수치·시점·범위·한계 | [research-index.md](research-index.md), [evidence-ledger.csv](evidence-ledger.csv) | 공식/제공자 자료 대조, 접근·추정 한계 표시 |
| 현재 게임이 실제로 하는 일 | [current-ftue-audit.md](current-ftue-audit.md), [audit-facts.json](audit-facts.json) | 고정 소스 감사; 정상 무료 실측과 구분 |
| 단일 학습/보상 정책안 | [onboarding-spec.json](onboarding-spec.json) | 총량 A20/2, B40/10; 둘 다 off |
| 확률·천장에 따른 지원량 계산 | [reward-analysis.json](reward-analysis.json), [reward-analysis.cjs](reward-analysis.cjs) | 실제 확률·천장 고정 입력의 재현 계산 |
| 단계 측정과 실험 정의 | [measurement-contract.json](measurement-contract.json), [metrics-and-experiments.md](metrics-and-experiments.md) | 구현 계약; 실제 통계 송신/실험 활성화 아님 |
| Android·일반 계정 초안·출시 준비 담당 | [release-readiness.md](release-readiness.md) | 기존 준비물 대조·담당 배정; 스토어 업로드 아님 |
| 바로 적용할 확률 설명 정정 | [copy-fix/candidate/copy-fix.diff](copy-fix/candidate/copy-fix.diff) | 한 줄 후보, JS 구문/입력 버전 대조 완료 |
| 별도 검토 의견 | [design-review.md](design-review.md) | 두 번째·세 번째 판 재사용, 보상 원장, 실험 해석 보완 |

## 확정한 제작 기준과 아직 제안인 값

사용자가 정한 것은 누구나 쉽게 적응하고 충분히 재미를 경험하게 만들겠다는 방향이다. 신수·뽑기권 지원, 단계 공개, Google Play 수익 게임, 초안 이후 지인 테스트가 그 맥락이다. 영구 선택 신수1·누적40/10·정확한 학습 단계 배분·D1/D7 목표치는 이 묶음의 **총괄 시험안**이며 이미 지급/달성/배포됐다는 뜻이 아니다.

기존20/2와 카드 이벤트를 합산한 원장을 하나만 사용한다. 신수 소유와 실제 조합·기술 사용·다음 판 재사용을 각각 확인한다. 학습은 연속 출석을 놓쳤다고 초기화하지 않으며, 설명 스킵도 선물 포기가 아니다.

## 문구 수정 사용 방법

고급 뽑기 확률표는 이미 존재한다. 이번에 고친 부분은 다른 화면이 `영웅 이상만 나와요`라고 잘못 안내하던 한 문장이다. 현재 실제 최소 등급인 `비범 이상이 나와요`로 정정한 후보다.

원본 ftue SHA256: `84c6c4b9e26eb531562a6b9226f8d5a3a02bdc99649a3f1e5ea0268b9bb16270`  
후보 SHA256: `ccacd37f443b301920b1f883ffe5c555228c77372993db2a20c2982d013f1e38`

```bash
node copy-fix/build-copy-fix.cjs --input /path/to/current/ftue.js --data /path/to/current/data.js --out /path/to/review-output
node reward-analysis.cjs --data /path/to/current/data.js --home /path/to/current/home.js --out /path/to/reward-analysis.json
```

경로는 담당자의 실제 정본 경로로 바꾼다. 스크립트는 입력 해시가 달라지면 중단한다. 최신 ftue가 달라졌다면 낡은 전체 파일을 덮지 말고 현재 확률을 다시 대조해 한 문장만 이식한다. 보상·확률·천장·강화65조건·저장·game.js 변경은 없다. 이 문구 수정과 새로운 첫10회 보장 규칙을 같이 적용하지 않는다.

## 게시 상태를 구분한다

- 이전 v5 에셋 wrapper 수정본 `afff92de…`는 web-claude가5종 정상 발사 관측 후 같은 아티팩트 `1796703135-3718`에 게시했다고 보고했다.
- 이번 총괄 재방문에서도 iframe이 그 버전을 가리키고 홈까지 진입한 것을 확인했다. 가족 프로필 선택, 최고R3·기존 목표 완료 상태가 화면에 보였다. 새 버전 전체8종/정상 무료3판 검수 완료는 아니다. [확인 범위](live-version-check.json)를 별도 기록했다.
- 본 묶음의 문구 수정·신규 지원·학습7단계·통계·Android 출시가 그 베타에 반영됐다고 보고하지 않는다. 적용 후 같은 버전의 화면/저장/재접속 결과를 담당자의 한 회신에 묶는다.

기존 game.js 단일 작성자(codex-home), 베타 단일 게시자(web-claude), 독립 QA/Android 담당(claude-code)을 유지한다. 최신 승인 외형/모션·본체 리메이크/남은9종 궁극 제작 범위를 존중하며, 이번 초보 지원을 이유로 아트 동결·4K 폐기를 자동 결정하지 않는다. T005 인증 보류도 유지한다.

## 2026-12-08 15:03 KST 적용 상태 갱신

위 게시 상태는13:36 관찰의 역사 기록이다. web-claude1449가 문구 후보 ccacd37f를1796708944-0e2f에 적용했다고 보고했고,1454에1796709209-7a55 신규 유저 모드를 추가했다. 총괄은 더 최신 버전의 정상 신규 초기 자원·전투 준비·소환을 실제 UI로 확인했다. [후속 관찰/개발](../director-loop-20261208/README.md)과 [R0 저장 안내 불일치](../director-loop-20261208/newuser-resume-audit.md)를 따른다. 목표 문장 직접 노출, 첫3판, 신수 신규 지원, 통계, Android 완료로 확대하지 않는다.
