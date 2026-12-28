# 냠냠디펜스 — 세 수정 후보를 합친 단일 검토 묶음

기준 웹 응답: `1796713173-76df`. 로컬 검토용이며 게시본 버전을 새로 만들지 않았다.

## 포함한 변경

- index.html: 최신 v6 로더 원문을 정확히 1회 대조한 뒤 친구 진입 후보로 교체. 명시적 FRIENDS_TEST=true. SC JSON 원문 31항목과 로딩 순서 보존.
- home.js: R0/실패/임시 저장을 저장 성공으로 표시하지 않는 기존 pausePanel 후보.
- game.js: 기존 v2 판 저장에 기력 en을 보존하는 후보.
- 그 외 172개 파일은 회수 입력 SHA와 동일하다. 에셋, 팩, save/sec_save/ftue는 그대로다.

## 명확한 한계

**공식 185파일 완성본이 아니고, 정본 game.js 승인을 뜻하지 않으며, 실제 폰 검수 결과도 아니다.**
이 ZIP의 www/에는 회수한 175파일만 있다. 공식 보고 185개와 10개 차이를 그대로 유지했다.
명시된 미회수 경로는 manifest.webmanifest와 apple-touch-icon.png(HTTP 403)이다. 정확한 누락 10개 전체 목록은 원래 없으므로 나머지 이름을 만들지 않았다.
동명 Git 원본이 있다는 이유로 누락 파일을 대체 삽입하지 않았다. 플랫폼 주입 코드와 중복 원문 index는 포함하지 않았다.
원본 회수 ZIP과 세 후보 원본은 수정하지 않았다. 게임 실행, 브라우저 조작, APK 빌드, 서명, 원격 변경은 하지 않았다.

## 검증 범위

입력 ZIP·세 후보·source-contract SHA를 고정하고, 175개 입력 파일 SHA를 검증했다.
base_v6_boot의 __SC__를 실제 index의 JSON 원문으로 확장한 문자열이 정확히 1회 일치해야만 교체한다. FRIENDS_TEST 표식도 false 1개를 true 1개로만 바꾼다.
새 index의 SC JSON과 부트 밖 모든 바이트를 다시 비교했고, 새 내장 로더/home/game은 Node --check로 파싱했다. 소스를 실행해 SC를 추출하지 않았다.
기존 기능 근거는 별도 friends-entry 25/25 및 home+game 통합 36/36 보고다. 이번 조립 검증을 실제 웹/폰 검수로 확대 해석하지 않는다.

## 재현

원래 작업 폴더 배치를 유지한 상태에서:

```sh
python beta_dev/today_beta_20261208/assembled-candidate/apply-candidate.py
python beta_dev/today_beta_20261208/assembled-candidate/apply-candidate.py --verify-only
```

입력 SHA, 로더 원문, 표식, 기존 출력 중 하나라도 다르면 즉시 중단한다. 외부 입력을 수정하지 않는다.
게시 담당자는 공식 전체 폴더/최신 해시와 대조한 뒤 실제 기기 검수 및 기존 단일 게시 경로를 진행한다.

## 변경 파일 SHA-256

| 파일 | 후보 SHA-256 |
|---|---|
| game.js | `7b833a76a979a5c3c3743c396f526d04c17b78e5764ed91d197e42d98330b235` |
| home.js | `2e217ac9a4b35d1c3fc8d6defa31fe6e856d701b16728a9496ca11f988f868cb` |
| index.html | `7e3de63aa16488684547bcdf7cd87186f0725ed5c76cab4762d18012f7fb93ec` |
