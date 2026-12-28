# R60 · 카드 강화 화면의 여분 교환

R34 N32 후속. 뽑기 → 강화 → 카드 교환에서 사용할 카드와 받을 카드를 직접 선택한다. 같은 카드의 최대 강화(Lv.5) 여분 5장을 같은 등급의 보유 카드 1장으로 교환한다. 기본 선택은 받는 카드 미지정이며 결제 버튼은 비활성이다. 마일리지 20개로는 미보유 카드도 선택할 수 있다. 어떤 경로든 원본 포함 최대 강화까지 필요한 장수가 이미 모인 대상은 제외한다.

- 원본과 덱 유지, 다른 등급 이전·여분으로 신규 해금·재화 환급·자동 교환 없음. 1회당 총량 4장 감소. 새로 받은 한 장으로는 바로 여분을 만들 수 없다. 보유 목록과 개수는 기존 저장 키를 사용한다. 같은 화면에서 이전 선택을 재사용하거나 연속 클릭해도 두 번째 차감은 차단한다.
- [180일 모형](qa/spare60.json) · R59의 1-1 전투 시드 300개, 하루 30분, 1/2배속, 기본·엄마 바구니, 조건별 16계정. 매일 종료 시 가능한 교환을 모두 사용하고 다음 강화까지 가까운 대상을 우선하는 모형이다. 5·10·20장 조건과 미사용을 비교해 뽑기 횟수, 토큰 획득·소비, 영웅 XP, 등급별 수집 수, 승리 수가 조건별로 같음을 검증했다. 잔여량과 교환에 사용된 장수 합이 최고 강화 뒤 뽑은 장수와 일치한다.
- 2배속 엄마 바구니 180일 누적 평균 강화 횟수는 미사용 179.25회, 5장 185회, 10장 182.06회, 20장 180.63회다. 5장 기준 평균 잔여량은 1,072→758.06장이다. 기본 바구니 1배속은 1,710.81→1,554.81장이고 평균 강화는 양쪽 모두 193.69회다. 같은 등급의 수요가 사라지면 소진되지 않는다. 영구 성장 수치가 다시 승률에 주는 영향이나 사람의 실제 행동은 이 비교에 반영되지 않았다.
- main ce5340c, gh-pages 5ad7a13. play/index.html, tools/test_spares.py, tools/spare_study.py, tools/verify_play.py. 이전 기준 d42ff4b / a14169f. 양쪽 커밋 revert 후 재검증 가능. 기존 교환 결과는 기존 카드 수량에 반영되므로 코드 롤백으로 회수되지 않는다.

## 검증 및 재개

- [s37 배포 파일](qa/assets.json) · main과 Pages의 verify_play.py 모두 성공. [공개판 검사 42건](qa/check60.log), [화면 152건](qa/screens60.log), [업데이트](qa/update.log) 통과. [게스트 터치 및 저장 복원](qa/test_spares.log)은 별도 Chromium 세션에 테스트용 보유량을 주입해 시험했다. [568px](qa/spare-568.png) · [844px](qa/spare-844.png). 실제 기기 및 사람의 만족도 검증은 남았다.
- main 04042cf tools/orchard_growth.py. [1,800판](qa/growth60.json) · 이전 단계별 1승, 로키 및 기본 바구니, 300개 시드. 미적용/영웅만/영웅과 카드 적용 시 1-4 177/178/179승, 1-5 159/159/160승. 한 전략의 결과라서 적 수치와 보상은 유지했다. 다음은 1-4/5 교환·합성 전략과 방어형 누적 비교, 같은 등급이 모두 최대 강화된 뒤의 여분 가치 연구, 기존 납품 FX ID 대조다.
- 게임 저장소에서 Pages 트리를 127.0.0.1:8872에 서빙한 뒤 다음 명령을 하나씩 실행한다.

```bash
python tools/qa_reap.py python tools/spare_study.py /tmp/spare.json
python tools/qa_reap.py python tools/orchard_growth.py /tmp/growth.json
python tools/qa_reap.py python tools/verify_play.py
python tools/qa_reap.py python tools/verify_play.py --root ../nyam-pages
python tools/qa_reap.py bash ../nyam-ops/handoff/T-20261207-008/r60/check_public.sh ../nyam-pages "$(mktemp -d)"
```
