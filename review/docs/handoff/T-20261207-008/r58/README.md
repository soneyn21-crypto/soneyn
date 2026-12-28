# R58 · s35 · 첫 두 전투의 후반 적 누적

- 일반 솔로 처치 수급에서만 1-1과 1-2의 3~5웨이브 일반 적 체력을 각각 종전의 65%, 90%로 조정했다. 보스와 초반 2웨이브, AI, 고정 수급, 실험 덱, 튜토리얼, 이후 스테이지는 종전 수치다. 난수·저장 형식·유료 권리·보상식은 유지했다.
- 1-1에서 첫 방어형 적 출현 전 8초 중 조리나 합성 등을 할 수 없는 여유 시간에 대응 역할과 출전 여부를 안내한다. 기존 힌트를 끄면 같이 꺼진다.
- main 8c162c9 및 gh-pages 27bc69f의 play/index.html과 play/stages.js. 배포판 전용 극장 헤더는 유지했다. 복구 시 각 브랜치에서 해당 커밋을 revert하고 동일 검증 후 배포한다. 비교 기준은 9f5a5a9 및 d77b9c1.

## 실제 엔진으로 비교한 결과

R47 시드 300개, 영웅과 지정 덱 없이 1.6초마다 한 번 판단하는 자동 플레이에서 1-1 교환 미사용 시 보스가 남은 시간 초과가 207→44판, 기타 시간 초과가 58→5판이었다. 4웨이브 말 적 중앙값 11→1. 식재료 덱 300판은 집계가 일치했다. [이전](qa/waves58.json) · [조정](qa/current58.json)

[1-1 후보](qa/orchard58.json) 100 / 85 / 75 / 65 / 55%에서 다음 재료 비용을 남기며 교환할 때 85 / 154 / 216 / 270 / 289승. 목표 하단에 도달하는 65%를 선택했다. [1-2 후보](qa/follow58.json)는 로키로 100 / 95 / 90%에서 157 / 181 / 199승. 후속 1-3과 1-4는 각각 134 / 163승으로 추가 검토 대상이다.

[별도 시드 300개 짝비교 및 지급](qa/econ58.json) · 같은 조건에서 이전 체력 모듈과 새 모듈을 비교했다. 괄호는 조정 후 Wilson 95% 구간이다.

| 조건 | 승리 전→후 | 조정 후 승률 | 판당 토큰 전→후 |
|---|---|---|---|
| 1-1 영웅 없음, 교환 없음 | 41→236 | 78.7% (73.7~82.9) | 5.96→10.51 |
| 1-1 영웅 없음, 교환 | 91→272 | 90.7% (86.8~93.5) | 7.12→11.35 |
| 1-1 로키, 교환 | 97→275 | 91.7% (88.0~94.3) | 7.26→11.42 |
| 1-2 로키, 교환 | 167→211 | 70.3% (64.9~75.2) | 8.90→9.92 |

조커 첫 후보와 추천 조리, 합성 이득 등을 쓰는 자동 정책이다. 초보자의 실제 승률이나 만족도 측정은 남았다. 매 판 결과로 matchReward를 2회 요청해 첫 지급만 확인했다. 장기 계정의 시간당 재화량·영웅 성장은 별도 측정이 필요하다. 1-2에서 47판은 패→승, [3판은 승→패](qa/reversals.json)였다. 세 판 모두 교환이 1회 줄었고 시간 종료 때 보스와 방어형, 방어형만, 보스만 각각 남았다. 원인 단정이나 시드별 보정은 하지 않았다.

## 재현 및 공개 확인

게임 저장소에서 Pages를 127.0.0.1:8872로 서빙하고 아래 순서로 실행한다. 과거 체력 모듈을 읽으려면 gh-pages 이력이 필요하다.

```bash
d=../nyam-ops/handoff/T-20261207-008
python tools/wave_pressure.py "$d" /tmp/old.json --previous
python tools/wave_pressure.py "$d" /tmp/current.json
python tools/orchard_study.py "$d" /tmp/hp.json
python tools/orchard_followup.py "$d" /tmp/next.json
python tools/orchard_holdout.py http://127.0.0.1:8872/play/ /tmp/local.json
python "$d/r58/qa/reversals.py" /tmp/local.json /tmp/reversals.json
python tools/verify_play.py
python tools/verify_play.py --root ../nyam-pages
bash "$d/r58/check_public.sh" ../nyam-pages "$(mktemp -d)"
python tools/orchard_holdout.py https://soneyn21-crypto.github.io/nyamnyam/play/ /tmp/live.json
cmp /tmp/local.json /tmp/live.json
```

- 두 트리 verify_play.py 종료값 0. 비교 기준과 두 후보 실험 재실행 결과 일치. 공개 주소에서 s34 체력 모듈을 주입한 대조군 1,200판과 그대로 실행한 s35 1,200판의 결과 JSON이 로컬과 일치했다. SHA-256은 abb4254694756aa48847e21c519d9b6510ed419a28ee39a0ac2a21a38d11c751.
- [빌드 및 35개 파일](qa/assets.json), [생성 1,620건](qa/test_orchard.log), [568px 안내](qa/orchard-568.png), [배속 피해](qa/test_damage_targets.log), [4개 크기 각 38화면](qa/screens58.log), [업데이트 감지](qa/update.log). Chromium 에뮬레이션이며 실기기 발열·배터리·제스처는 미검증이다.
- 최초 병렬 검사에서 Chromium 프로세스와 스레드 생성 실패가 발생했다. 동시 검사를 두 개로 제한하고 각 배치 테스트에 150초 제한을 추가해 동일 배포본을 재검사했다.
- [공개 검사 41건 통과](qa/public.log). 다음은 1-3 방어형 누적과 보상 증가가 장기 재화 수급에 미치는 영향, 실제 처음 플레이하는 사람의 교환 이해도 검증이다.
