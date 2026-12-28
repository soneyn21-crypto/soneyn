# 냠냠디펜스 · 41차 인계
**출시 가능 여부 — 불가.** [6 기술 검증](QA6.md)과 [6-2 완성도 35/65](COMPLETENESS.md)가 모두 통과해야 가능으로 바꾼다. [결정지](DECIDE.md) · [상품 1221 실행 안내](shop1221/README.md) · [상품 근거](shop1221/ECONOMY.md).

## 적용 범위

- [공개 웹](https://soneyn21-crypto.github.io/nyamnyam/play/?v=mix41) 기준 eb3442ed9888cc71cc46d9de5ec70e2ab7ede79f. 직전 기능 변경 41ca561, 이전 기준은 git에서 41ca561^로 확인한다. 설치 앱이나 원스토어 배포를 뜻하지 않는다.
- 공개판에 카드 건너뛰기 결과 유지, 중복되지 않는 추천 편성, 무료 수령 표시·가방 정리, 첫 목표 설명 수정, 공격 및 피격 표시, 솔로 신수 연출, 보스 타이밍과 신규 BGM 6곡을 적용했다. 모의 상점은 이 폴더에서만 실행한다. 공개 계정·재화에 가져오지 않는다.
- [상점 전](before/915-free.jpg) / [후](after/915-free.jpg) · [가방 전](before/915-bag.jpg) / [후](after/915-bag.jpg) · [족보 전](before/rank74.jpg) / [후](after/rank74.jpg) · [소환 전](before/summon74.jpg) / [후](after/summon74.jpg) · [피해 전](before/dmg.jpg) / [후](after/dmg.jpg) · [100장 결과](after/915-skip100.jpg) · [8성](after/915-draw8.jpg) · [레이드](after/raidDone.jpg)
- [첫 10분 기록](raw/first.log), [스테이지](raw/stages.csv), [성장](raw/f2p.jsonl). 날짜는 설계서 기준일이며 임의 시드의 게임 시간과 다르다. 실계정 운영 지표는 없다.

## 로컬 재현

공개 저장소의 해당 커밋을 별도 폴더에 받아 루프백 서버로 연다. Python Playwright와 Chromium, Node 20 이상이 필요하다. 원본 raw 보존을 위해 사본에서 실행한다. 모의 상점은 shop1221 아래에서 python build.py 실행 시 index.html과 engine.js가 생성된다.

```bash
export B=/absolute/path/to/nyamnyam/play
export URL=http://127.0.0.1:8971/play/
python -m http.server 8971 --bind 127.0.0.1 --directory "$(dirname "$B")" &
mkdir -p rerun
python qa/first.py rerun qa/three
for seed in 0 1; do
  for start in 1 2 3; do python qa/bot.py "$start" 3 1200 "$seed"; done
done
python qa/grow.py
```

bot.py는 기존 행을 건너뛴다. 처음부터 실행하려면 빈 raw 디렉터리를 가진 사본을 사용한다. 비공개 nyam-ops 인계 폴더에는 생성 스크립트와 검토용 후보도 있다. 과거 변경 스크립트는 재배포용이 아니다. 공개 저장소의 현재 코드를 기준으로 수정한다. Dropbox 업로드는 중단한다.
