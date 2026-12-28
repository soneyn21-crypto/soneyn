# 조합형 베타 실제 브라우저 검수 시도 — 실행 환경 차단

## 17:23 후속 — 아래는 로컬 실행 시도 이력

아래의 로컬 Chromium 실행 차단은 그대로 기록한다. 이후 root는 실제 게시 v7 `1796716711-c713`을 Cloud Browser로 열어 세 정상 초반 전투의 종료·정산, 기력 재개, 성장 저장, R0 취소/이탈을 확인했다. 현재 사용자 동작의 인수 근거는 [V7-LIVE-ACCEPTANCE.md](../V7-LIVE-ACCEPTANCE.md)다. 실제 폰 검수는 남아 있다.

이 폴더의178실행파일 검토 ZIP은 제작 이력이다. 미확정10파일은 이후 모두 확보했으며 Android 인계는 [공식189파일 입력](../v7-official-recovery/RECOVERY-README.md)과 그 DELIVERY.json을 따른다. 아래 기록을 현재 웹 베타 미게시나 전체 입력 미확보 상태로 읽지 않는다.

## 당시 시도 결과

**최종 조립 폴더는 준비됐지만 실제 Chromium 화면·플레이 검수는 실행되지 않았다.**

## 바로 넘길 입력

- 최종 www: `/workspace/scratch/0b998c409f11/beta_dev/today_beta_20261208/headless-review/www`
- 갱신한 manifest: `www/beta-build-manifest.json`
- manifest SHA-256: `6adf92dfa9ee115d361aeab0da65d6c2018334ee3e7c4d8425f0701a34a7e099`
- 최종 game SHA-256: `de685eaa2b09771b0b662612d8de734c8327d96fbe035ed8305ce4b0cfdee6ba`
- 시험 저장 이름: `fbqa`

## 정확히 수행한 조립

1. `main 12913ee3`에서 전달된 공식 통합 ZIP 854,170바이트의 SHA-256 `627200656bcc43b91659e7c9f7df71ce75048450afbc046fe9de7a5354a98dc4`를 대조했다.
2. 기존 회수 런타임 ZIP SHA-256 `72620f73eba8c7aaf558c364292f1156eaf30861575fcd97e6ae67cb41188a78`을 별도 `base-runtime/`에 추출했다.
3. 공식 `integration/build_today_beta.py`와 `payload-manifest.json`을 수정하지 않고 실행해 새 `www/`를 만들었다. 새 메뉴 그림 15장, 두 모듈, 추가 팩 하나를 포함한다. 기존 팩 4개를 그대로 유지한다. 이것은 실제 브라우저에서 메뉴 이미지가 보였다는 뜻은 아니다.
4. 공식 builder 출력 game 해시가 `7b833a76a979a5c3c3743c396f526d04c17b78e5764ed91d197e42d98330b235`임을 확인한 뒤, 전달된 run-missions 후보 `de685eaa…`만 적용했다. 실제 차이는 `applied-run-missions.patch`에 남겼다.
5. `beta-build-manifest.json`의 game 해시·크기를 갱신하고 post_builder_patch 항목에 전후 해시와 patch 해시를 기록했다. builder 직후 manifest는 `official-builder-manifest.json`에 따로 보존했다.

원복구 ZIP·공식 입력·기존 후보 폴더를 덮어쓰지 않았다. 공식 185파일 전체를 확보한 것으로 바꾸어 표시하지 않았다. 원래 회수 입력 175파일과 공식 보고의 10파일 차이는 그대로다.

## 실제 실행 실패

Playwright 모듈은 존재한다. `/usr/bin/chromium`도 존재하지만 **브라우저 실행 파일 자체가 아니라 런처 스크립트**다. 이 런처가 가리키는 `/usr/lib/chromium/chromium`은 없고, 그 디렉터리 심볼릭 링크의 대상 `/opt/codex/browsers/chromium`도 없다.

실제 실행 메시지:

```text
/usr/bin/chromium: 153: exec: /usr/lib/chromium/chromium: not found
Chromium launcher exit code: 127
Node driver exit code: 1
```

이 실패는 게임 코드 오류가 아니다. 브라우저 문맥이 만들어지기 전에 멈췄으며 게임 페이지로 이동하지 못했다. 따라서 게임 콘솔 오류, 게임 네트워크 로딩, 메뉴 디코드, 첫 화면, 소환·보급, R1, 기력·미션·같은 판 재접속은 모두 **미실행**이다. 스크린샷도 없다. 테스트 통과 수나 총수에 이를 넣지 않는다.

추가 바이너리 탐색은 중단했다. 이 검수 담당은 설치·공개 미리보기·원격 게시를 하지 않았다. 저장 주입·치트·시간 가속·fixture 재실행도 하지 않았다.

이후 root가 공식 Playwright CLI `install chromium --only-shell`를 한 번 실행했다고 전달했다(exec session 96785). 공식 CDN `https://cdn.playwright.dev/builds/cft/151.0.7922.34/linux64/chrome-headless-shell-linux64.zip`에서 HTTP 403, “Site Unavailable / Unable to access this site”가 반환되어 CLI 자동 재시도가 시작됐고, root가 Ctrl+C로 중단했다(exit 130). **설치는 성공하지 않았다.** 이 내용은 root의 실제 실행 결과 전달이며 이 검수 담당이 설치를 반복하거나 별도로 재확인하지 않았다. 다른 다운로드 경로·프록시·패키지 미러로 우회하지 않는다.

따라서 최종 제약은 기존 Chromium 본체 부재(exit 127)와 공식 설치 경로 차단(HTTP 403, 중단 exit 130)이다. 실제 브라우저 검수는 계속 미완료이며 로컬 실행 성공으로 바꾸어 표시하지 않는다.

## 남겨 둔 실행 도구와 근거

- `browser-review.cjs`: localhost 정적 서버와 실제 Playwright Chromium 제어 도구. 375×812 새 문맥, 정상 UI 클릭·탭, 읽기 관찰, 콘솔/네트워크 기록, 스크린샷만 사용하도록 작성했다. 이 환경에서는 브라우저 시작에서 중단됐다.
- `browser-attempt-result.json`: 조립 해시, 실행 실패, 각 미실행 항목.
- `browser-events.jsonl`: Chromium 실제 시작 실패 원문.
- `assembly-evidence.json`: 공식 builder 입력/출력 해시와 mission 후보 반영 증거.
- `www/beta-build-manifest.json`: 후속 비공개 미리보기에서 고정해야 할 최종 입력.

후속 실제 브라우저 환경에서는 이 www 그대로 첫 화면→메뉴 아이콘→기본 소환→보급→R1→정상 저장/재접속을 확인해야 한다. 이 문서는 그 결과를 선행해서 주장하지 않는다.
