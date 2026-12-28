# R36 · N14·22 첫 교환을 늦추면 나아지는가

공개 s14 fe8d1a7 유지. 게임 main c04d23d. tools/r34_timeout.py에 플레이 기록·특정 교환 생략·첫 조리 후 교환 실험을 추가하고 tools/trace_exchange.py, tools/trade_holdout.py, tools/test_trace_exchange.py를 작성했다. 회귀 검사 8건 통과.

[선별 재현](replay.json)에서 R35 일반 교환으로 승리가 패배로 바뀐 시드는 20261346, 20261347, 20261373, 20261498이다. 두 덱 모두 4개 시드가 같았다. 기존 기록과 각 필드 일치 확인 후 교환 9회씩을 한 번씩 생략하고 이후 행동은 기존 규칙대로 다시 계산했다. 1.7초의 첫 교환을 생략하고 바로 조리한 경우 모두 승리했다. 첫 교환 시 3코인을 쓰며 첫 조리가 최소 1.6초 늦어진다. 세 시드는 교환 직후에도 추천 요리가 같았다. 비용·시간·손패 효과를 각각 분리한 실험은 아니다. 20261346의 38.5초 교환에서 eggRice와 sushi가 사라졌다.

[별도 검증](holdout.json)에서 선호 덱과 영웅 없이 시드 30350001~30350500 각 2판씩 실험했다. 일반 교환 허용 129/500, 첫 조리까지 교환 보류 87/500. 보류 시 10패가 승리로, 52승이 패배로 바뀌었다. 첫 조리 평균 시간은 3.287초에서 1.7초로 단축됐다. 첫 교환 제한은 채택하지 않는다. 사람의 승률과 튜토리얼 효과는 미측정이다.

다음은 기존 chooseMaterial 교환 선택창에서 확정 전 잃는 요리와 새 요리를 볼 수 있는지 확인하고, 누락된 경우 선택한 칸에서만 간결하게 표시한다. 보유량이나 무료 교환권을 임의 변경하지 않는다. 신규 아트 원본 대기와 독립 진행 가능.

게임 저장소 루트에서 실행한다.

```sh
python tools/trace_exchange.py ../nyam-ops/handoff/T-20261207-008/r35/choices.json /tmp/replay.json
python tools/trade_holdout.py /tmp/holdout.json
python -m unittest tools.test_trace_exchange tools.test_first_choices tools.r34_test_timeout
```
