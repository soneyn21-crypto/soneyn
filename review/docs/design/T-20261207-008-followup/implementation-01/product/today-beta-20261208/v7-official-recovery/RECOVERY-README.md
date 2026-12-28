# 냠냠디펜스 v7 — 공식 파일 장부와 일치하는 회수 입력

**게시 버전 `1796716711-c713`의 공식 장부 189개 파일과 www/의 189개 파일 SHA-256가 모두 일치한다.** 실행 파일 188개와 공식 `beta-build-manifest.json` 1개다. 누락·불일치·장부 밖 파일은 없다.

이 ZIP은 파일을 회수·재사용해 이 작업에서 새로 만든 인계용 아카이브다. 게시 담당자가 생성한 원래 ZIP 자체를 받은 것은 아니다. 파일 바이트 일치와 실제 폰 검수·Android 빌드 완료·게임 품질 승인은 별개다.

## 17:23 총괄 후속

root가 기존 private Dropbox `/NyamPrivateOps01/NyamNyam_v7_1796716711-c713_Verified_Input.zip` 업로드를 완료했다. 파일은71,367,859바이트, SHA256 `1df274793dd7248bb692c5561bafe6b0f7d20642c77ebb178da83dd087bf1b0f`, file_id `id:BRlhtdXx19oAAAAAAAAARQ`이며 결과는 `DELIVERY.json`에 있다. 게시 버전의 실제 웹 플레이 검수는 [V7-LIVE-ACCEPTANCE.md](../V7-LIVE-ACCEPTANCE.md)에 기록했다. Android 빌드·실제 폰 검수는 남아 있다.

아래는 회수 담당의 당시 작업 범위다. ZIP 안에 들어 있는 README는 아카이브를 만든 시점의 원문이며, 이 후속 문구를 넣기 위해 검증한 ZIP이나189개 실행 입력을 다시 바꾸지 않았다. 새 인계 경로가 이전178실행파일 ms1 검토 묶음을 대체한다.

## 기준과 출처

- 고정 저장소 커밋: `7b0259872d8f419d61fe8bef713f122a50a16e98`
- 공식 장부: `handoff/web-claude/T-20261207-008-beta-v7/HASHES-v7-1796716711-c713.txt`
- 장부 SHA-256: `55c5bf287aafd2e44bc8b4e8095c01845403bd7494437174d2aeb0996399684b`
- 공식 manifest SHA-256: `3696ebd3e08c32c8206dddd16bcb3646fbe0617c99e1712887305fd7fb9d4372`
- 기존 headless-review/www에서 공식 장부와 다시 대조한 실행 파일 178개를 재사용했다. 큰 팩은 다시 다운로드하지 않았다.
- 추가 10개는 실제 v7 아티팩트 프레임의 명시 경로에서만 GET으로 회수했다. 실제 응답 URL은 전부 `1796716711-c713`였다. 다른 버전·비공개 경로·대체 호스트를 탐색하지 않았다.

## 이번에 해소한 정확한 10개 차이

- `a/f.woff2`
- `a/home_bg.webp`
- `a/ui_btn_orange.webp`
- `a/us_u51.webp`
- `giant/index.html`
- `motion/audio/drop.wav`
- `motion/audio/fire.wav`
- `motion/audio/sea.wav`
- `motion/audio/stone.wav`
- `motion/spiral.webp`

이번 HTTP 응답 합계는 1,008,799바이트였다. `giant/index.html`은 플랫폼이 삽입한 명시적 `<!-- frame-runtime -->…<!-- /frame-runtime -->` 구간 하나만 제거한 뒤, 그 결과가 공식 장부의 정확한 SHA와 일치하는 것을 확인했다. 다른 파일에는 변환을 가하지 않았다. 원응답과 변환 기록은 회수 증거에 별도로 보존했다.

이전 요청에서 403이었던 `manifest.webmanifest`, `apple-touch-icon.png`는 **이번 공식 v7 장부에 없는 파일**이다. 10개 차이에 포함하지 않았고, 새로 만들어 넣거나 다른 Git 파일로 대체하지 않았다.

## 공식 manifest의 알려진 메타데이터 불일치

공식 manifest는 원문 그대로 포함했다. 따라서 이 파일 자체는 공식 HASHES와 일치하지만, 내부 `changed/game.js`의 값은 이전 기력 후보의 해시를 가리킨다.

| 대상 | SHA-256 | 바이트 |
|---|---|---:|
| 공식 manifest 내부의 오래된 game 값 | `7b833a76a979a5c3c3743c396f526d04c17b78e5764ed91d197e42d98330b235` | 246,455 |
| 실제 www/game.js 및 공식 HASHES의 game 값 | `de685eaa2b09771b0b662612d8de734c8327d96fbe035ed8305ce4b0cfdee6ba` | 246,977 |

실제 game은 미션 저장 후보 `de685…`이며 공식 장부와 일치한다. 원문 manifest를 임의로 고치면 현재 공식189 장부와의 바이트 일치가 깨지므로, 정정 사실은 `manifest-discrepancy.json`에만 기록했다. 공식 담당자가 메타데이터를 정정할 때는 manifest와 그 장부 행을 함께 새로 발행해야 한다.

## 인계 사용 범위

ZIP을 풀면 `www/`를 기존 Android 빌더의 소스 폴더로 전달할 수 있다. 기존 프로젝트 `C:\nyam-android`의 실제 담당 빌드·서명·실기기 검수는 별도로 진행한다. 이 작업에서 APK/AAB를 만들거나 서명키에 접근하지 않았다.

이 작업은 로컬 회수·해시 대조·아카이브 생성까지만 수행했다. 원격 저장소 변경, Dropbox 업로드, 새 공개 사이트, 추가 브라우저 설치, 게임 조작·저장 변경을 하지 않았다. 실제 게시본 화면 검수는 root가 별도로 진행 중이며 이 자료는 그 결과를 선행해 주장하지 않는다.

## ZIP 구성

- `www/`: 공식189 장부와 일치하는 파일만 포함.
- 루트 `HASHES-v7-1796716711-c713.txt`: 고정 커밋의 원문.
- 루트 `RECOVERY-README.md`, `recovery-result.json`, `manifest-discrepancy.json`, `git-source-evidence.json`: 회수 경위와 byte-level 대조 근거. www 밖의 인계 자료다.
