# Imperial 21 검수

새 브라우저 컨텍스트의 게스트 상태로 재현했다. 전투 편성, 스테이지, 잔액 등은 시나리오별로 주입했다. 실계정 동기화나 휴대폰 실측 결과로 해석하지 않는다.

|검사|결과|evidence 자료|
|---|---|---|
|공개 경로 파일|변경 88건 및 대조 검사 포함 95건 일치|checked21.log, published-files|
|로컬 공개판 전투|001~100 각 1·3·6성 300건|final100.jsonl|
|공개 주소 전투|001·032·052·094·096·098 각 3단계 18건|online.jsonl|
|테스트 주소|094·096·098 체험과 전투|smoke21.log|
|6-1 드래그|1560×720, 740×360 터치 및 전투 중 이동, 기록된 중심 오차 0 CSS px|liveproof.log, pubonlineedge.jpg|
|사거리|2×2 13,824건에서 기존 각 칸 도달 범위 손실 없음, 확대 2,080건. 기존 1칸 43,008건|proof.log, square.log|
|교환|96개 패, 교환 17,004건 비교|priority.log, trade*.jpg|
|일반·팩 뽑기|반복, 마지막 페이지, 잔액 부족 확인. 자동 보충을 격리된 브라우저에서만 끔|liverepeat.log, liveui.log|
|승급 및 예·아니요|레이아웃과 조작|livehero.jpg, pubreset1560.jpg, pubui.log|

## 저사양 모의 비교

Chromium CPU 2배 감속, 절전 모드, 5-29, 3배속, 아군 8개, 적 약 120개로 3회씩 측정했다. frames.txt의 originalPair와 paced를 비교한다. releasePair는 중간안이다. paced는 최종 프레임 예산을 주입한 측정용 빌드다. 이후 사거리 표기 보정까지 포함한 배포본의 실기기 수치는 없다.

- 적 111 이상 구간의 전장 갱신 빈도 평균 26.7 → 43.3 FPS. 프레임 간격 95백분위 평균 55.3 → 38.5ms. 100ms 초과 간격 합 12 → 3건.
- 초반 최장 간격은 293.8 → 306.9ms로 여전히 길다. 첫 진입의 리소스 디코딩과 메인 스레드 작업을 실제 기기에서 분리 측정할 것. 프레임당 시뮬레이션 처리량을 더 제한할 때는 전투 결과, 모션, 타격 시점도 함께 비교한다.

## 재현

게임 저장소 루트에서 python -m http.server 8821 --bind 127.0.0.1 을 실행한다. Python Playwright와 /usr/bin/chromium이 있는 환경에서 이 인계 폴더의 qa 디렉터리로 이동한다. 출력 파일이 생기므로 별도 복사본에서 실행한다.

```sh
python -u pubon.py replay
python proof.py pub
python repeat.py pub
python trade.py pub
python trade_priority21.py http://127.0.0.1:8821/play/
for n in 1 2 3; do python pubbench.py review$n; done
python report.py review
```

evidence에서 python ../qa/report.py originalPair releasePair paced 로 보존한 측정치를 다시 집계할 수 있다. 온라인용 스크립트는 당시 주소를 가리킨다. 재현에는 먼저 위 로컬 절차를 사용한다.
