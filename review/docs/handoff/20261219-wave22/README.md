# 냠냠디펜스 Wave 22 개발 인계

[공개판](https://soneyn21-crypto.github.io/nyamnyam/play/?v=wave22) · [테스트 전투](https://soneyn21-crypto.github.io/nyamnyam/test/?trial=1&unit=094&v=wave22) · [검수와 한계](QA.md)

게임 저장소 soneyn21-crypto/nyamnyam의 main과 gh-pages는 3599b89ef3ac4af2da64912c3111bbffbebe7b75로 배포했다. 이전 버전은 5ab21483676a44684c4839b05bcc824bcf1f6364다. 루트, beta, 앱, 매니페스트, 설치, 서비스 워커는 유지했다. 브랜치를 강제로 덮어쓰지 않는다. 되돌릴 때는 후속 변경을 먼저 확인하고 main에서 해당 커밋을 revert한 뒤 검사하고 main과 main:gh-pages 순으로 올린다. 서버 스키마 변경 없음.

## 변경 위치

- play와 test의 index.html, turn.js, battlefx.js에서 저사양 대규모 웨이브가 시작될 때 전투 표시와 적 배치를 분리했다. 처리할 시간이 남은 상태에서 한 프레임의 계산이 길어지면 다음 프레임으로 넘긴다. 100ms 시뮬레이션 틱과 이펙트 원화, 피격 반응은 유지한다. stages.js에서 보통 솔로 5지역 후반 일반 적의 체력만 조절했다.
- studio.css에서 작은 세로 화면 덱 슬롯을 한 열로 바꾸고 미션 버튼 너비와 글꼴을 조정했다.
- play의 NYAM_LIVE_ECONOMY는 기존 nyamnyam.play 저장 키를 유지한다. 무제한 자동 지급과 가짜 구매 및 광고는 끄고 기존 잔고와 무료 3배속을 남겼다. test는 체험 재화를 유지한다. 실제 결제와 광고는 미연동이다. 기존 체험 재화도 보존하므로 실결제 도입 전 별도 경제 정책이 필요하다.
- play/league에서 지갑·인벤토리·상점·일일 보상 등을 동기화하고 저장 중 요청은 최신 상태로 연이어 처리한다. 첫 동기화는 가장 최근에 플레이한 로그인 기기에서 먼저 하는 편이 안전하다. 기기 간 동시 수정은 충돌로 처리한다. 레이드 새로고침이 대기 시간을 늘리지 않게 했고 응답 유실 후 복구와 철수 처리를 보완했다.
- Dropbox 공간 부족 오류가 확인됐다. 기존 압축 파일은 보존한다. 공간 확보 후 승인된 시간 단위 자동화에서 각 저장소의 마지막 성공분을 기준으로 변경분을 내보낸다. 이전 미백업 운영 자료도 누적해야 한다.

## 재현

게임 커밋을 별도 작업 폴더에 checkout하고 이 폴더의 qa 파일들을 게임 루트의 임시 작업 사본에 복사한다. Chromium, Python Playwright, Node가 필요하다. python -m http.server 8822 --bind 127.0.0.1 로 실행한다. qa와 evidence는 공개 저장소에 커밋하지 않는다.

```sh
python pubon.py rerun
python proof.py pub
python repeat.py pub
python mobile22.py local
python packs22.py
python bal22.py run
python natural22.py pub
python profile22.py
node cloud22.cjs
python raidcheck.py
python hud22.py http://127.0.0.1:8822/play/
python result22.py http://127.0.0.1:8822/play/
for n in 1 2 3; do python pubbench.py run$n; done
python report.py run
```

raidcheck.py는 로컬 전용으로 네트워크를 가로챈다. server-rollback.sql은 확인 기록이다. 운영 환경에 상시 적용할 마이그레이션이 아니다. online.py, livebench.py, liveproof.py, liverepeat.py, drag22.py는 공개 주소를 사용한다. 성능 측정은 다른 브라우저 검사가 종료된 상태에서 진행한다.
