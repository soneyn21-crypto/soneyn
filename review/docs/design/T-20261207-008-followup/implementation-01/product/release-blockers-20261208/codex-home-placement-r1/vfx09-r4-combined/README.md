# T008 · 11/09 공통 표시 적용 후보 R01

## 범위 및 입력
사용자 2026-12-09 00:05 KST 직접 지시: release-blockers 197파일 → placement R1 → grip R2 → 강화 안전 R3을 정확히 고정한 시험 입력. 최신 총괄의 강화 복구 A/B 공통 후보는 R3과 별개이며 23:52 이후 R3 구매차단을 제외했다. 이 도구를 최신 A/B나 라이브에 자동 적용하지 말 것. 기존 11부 단일 전투 작성/12부 단일 게시 및 13 독립 QA 유지. 별도 09-VFX 채팅 후보이며 기존 gpt-asset2 ID 사칭·공용 TASKS/STATUS 덮어쓰기·본편 합입/게시 없음.

## 충돌 및 적용 순서
11부 기존 원문: design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/codex-home-hero-b/lifecycle/build.py (blob 0d566fddef7e21cd641ac26820d5acf31c7b113b). 11부의 R4는 deferRunVisual을 추가해 u57 후속 효과와 castPS의 frz 표적별 70ms 예약에 적용한다. 09부의 이전 동결 later() 후보(52a47063)는 같은 예약 표현식을 수정하므로 배제한다. 이전 u63 별도 지연 수정(eb8d894f)도 이번 범위 밖.
09부 일시정지 후보(86b81d09)는 drawFx0 내부 drawAnims(pdt) 호출만 정지 중 dt=0으로 변경하므로 R4 예약과 중복되지 않는다. 밀집 후보는 ring 함수와 skAura의 시전 원점 링 및 castPS 첫 주인공 스킬 링의 우선순위 인수만 수정한다. castPS는 11부와 같은 함수지만 정확히 다른 앵커를 건드린다. 따라서 R3 → 11 R4(중간 바이트 검증) → 09 atlas 정지 → 09 ring 우선순위 → 장부 갱신을 apply.py 한 번으로 실행. 11 R4를 따로 먼저 적용한 디렉터리에는 사용하지 않는다.

## 효과 예산 및 확인된 범위
기존 ring 배열의 정상 상한 25, lowfx 상한 5 그대로. 우선순위 2: castPS의 첫 주인공 기술 링; 1: skAura의 유닛 시전 원점 링; 0: 기존 미분류 링(모두 장식이라고 단정하지 않음). 포화 시 새 필수 링은 가장 낮은 우선순위의 가장 오래된 링을 대체한다. 낮은 우선순위 링은 높은 링을 제거하지 않으며 동일 우선순위에서는 최신 표시를 선택한다. lowfx의 일반 링 포화 시 기존과 같이 생략. 품질 전환 시 기존 25개가 잠시 남아 있으면 자연 만료시키고 신규 입장은 동시 수를 증가시키지 않는 1:1 대체만 수행. 다른 큐/입자/텍스처/피해/마나/저장/난수/원본은 변경하지 않는다. 우선순위 값은 신규 가역적 표시 정책 제안이며 사용자가 개별 링 중요도를 명시 결정한 것은 아니다.

## 도구 및 해시
```sh
python apply.py <정확한_R3_www> <새_후보_www> <release-blockers/delivery/expected-output.json>
```
release-blockers 기준 파일목록 canonical sorted JSON SHA256 0d7546ee9599a520a0e6f20e881601062666ce917231a0945afad3cffaadc5a2. 적용기는 R3 변경4파일의 해시로 이 목록을 보정해 전체 197파일 이름/해시를 검사하고, 새 디렉터리만 허용하며 원본 변경/초과 파일/심볼릭 링크/이중 적용을 거부한다. 출력은 기존 195파일 그대로, game.js와 beta-build-manifest.json만 교체한다. R3 home.js/adaptive-controls.js 및 강화 구매차단 시험 상태 유지.

| 파일 | R3 입력 SHA256 | 결합 출력 SHA256 |
|---|---|---|
| game.js | dbb59dfeb168778a9f7d9228f9d0782bc8e21f84627cf0c9a7b6975d2b44925d | a436674c6c1a9ae82513960b1dd3dc1b4cd1802ca862f247c4ecddc09b61f32f |
| beta-build-manifest.json | 8b4f9be07b4f424734154e9f63ae813e28ef5fafa51d16e9a410c3c9fb93242b | caf37d402984345043a834f0eff78bd7b2f94c1250f1e4126a8c5b66a63acf74 |

11 R4 중간 game.js: a429c715ab61e1c0652322db0a7bc3a9855684a4f5d5ae432b894949f38b9d67 (247809 B). 최종 game.js 247991 B, 최종 장부 30674 B. apply.py commit d83476200d2c25dd7bdb9d9d13beb2cc06418203.

## 실제 검증과 한계
원래 adaptive R2 game.js blob 7bab4630ddc9bfe183efa8fde8352d0159585b3d, placement/grip patch, release-blockers 원본 장부, R3 변경분 및 11 lifecycle 원문을 읽었다. JS isolate에서 원본 game SHA → R1 game/장부 SHA → R2 game/장부 SHA → R3 game/장부 SHA를 기존 공용 기록과 대조해 일치시켰다. 결합 결과 game/장부 SHA는 이 재구성의 실제 출력 바이트로 계산했고 JS 구문 검사(new Function) 통과. 197개 파일 전체의 바이트를 직접 보유하거나 Python apply.py를 실제 실행한 것은 아니다. 적용 시 검증 가드가 실패하면 무조건 중단한다.

실제 함수 발췌 동적 검사 12/12: 저/기본 각 포화 후 장식40회 추가에도 기존 0/2 중요 신호 → 후보 2/2, 동시 링 5→5/25→25; 기력30, 쿨타임60, 일반3.3초·보스1.15초 동결 상태 동일; 일반 링만 있을 때 기존 큐와 동일, 낮은 우선순위의 상위 제거 차단, 동일 등급 최신 링 보존 각 2품질; 25→lowfx 전환 시 25 유지(추가 수 없음); 빈 큐에서 양쪽 표시 정상. 기존 09 atlas 발췌 검사와 11의 R4 freeze 12/12 기록은 각각 기존 별도 범위이며 합산하지 않는다. 실제 R3 전투·브라우저·저사양 폰 GPU/프레임·밀집 가독성·독립 QA·받는 쪽 실행/수신 미확인.

## 수신/승인 경계
11 codex-home에게 동일 앵커 중복 방지/원문 확인과 최신 통합자 판단 요청, web-claude에게 정확 R3 시험 적용기와 출력 해시 전달. 기존 승인 캐릭터·판정·u59 잠금·u65 취소·추가 비용 금지 유지. 독립 QA는 같은 출력 해시로 정상/정지/재개/전장 교체/배속·저품질 전환·밀집·가로세로 및 HUD 가림 확인. 실제 기기에서 수치 증가 여부 및 가독성을 검사해야 한다. 이 후보를 최신 A/B 위에 직접 얹거나 베타 게시하지 않는다. 사용자의 R3 지정은 고정 시험 입력으로 처리했다. 별도 사용자 행동 없음.
