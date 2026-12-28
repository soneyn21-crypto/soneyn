# 오늘 지인 베타 — 실제 전달 경로 및 회수 감사

기준일: **2026-12-08 KST**. 확인한 최신 보고 커밋: `e757be8be9cc54251090b792fed29ad9343df965`. 아래는 **공개 아티팩트의 읽기 회수와 기존 Android 작업 경로의 증거**다. 게시, 앱 설치, 서명, 계정 인증, 게임 조작·저장 변경은 수행하지 않았다.

## 1. 지금 전달 가능한 경로

기존 링크에 웹 베타가 실제로 존재하고 HTTP로 읽을 수 있다. 오늘의 1차 배포 수단은 디렉터 결정에 따라 **같은 웹 링크**다. 네이티브 파일은 기존 Windows 작업 환경에서 최신 사이트 폴더를 받아 별도로 재빌드해야 한다.

| 대상 | 확인된 위치 / 버전 | 확인 수준 | 오늘의 의미 |
|---|---|---|---|
| 기존 웹 링크 | `https://claude.ai/artifact/LP4qGsSfBXVhg2wmC3L7vF` | HTTP 200 및 브라우저 페이지 관찰 | 실제 접근 가능한 웹 베타. 최종 친구용 입력·저장 검수는 root가 담당 |
| 최초 관찰 v5 | `1796709209-7a55`, `__frame_v=manifest.c2f6a59322b83ed9.json` | 해당 HTML 원문 보존 | 이전 HTML 비교 기준. 뒤의 자산 요청은 아래 v6로 리다이렉트됨 |
| 16:00 v6 | `1796712778-cf1e` | 보고 + 26개 JS·4개 팩 HTTP 실제 응답 | 가족 저장 없는 기기의 새 유저 기본 진입 및 B1 버튼 표시 수정 보고 |
| 16:10 최신 웹 | **`1796713173-76df`** | 현재 HTML HTTP 응답 + 최신 저장소 보고 일치 | 로더 글 배치, JS 병렬 선행 다운로드, 단일 진행률 변경 보고 |
| web-claude 작업 폴더 | `/home/claude/v5pk` | 저장소 경로 장부의 담당자 보고 | 이 환경에 마운트된 경로가 아님. 공식 전체 폴더 인계 필요 |
| 기존 Android 프로젝트 | **`C:\nyam-android`**, `scripts/build.cjs --source` | Android 담당자 문서 | 새 프로젝트 없이 이 기존 빌더를 재사용 |
| 기존 AAB | `845ed41` 기반, 12월 6일 | 담당자 보고, 실제 파일 미회수 | 최신 웹 버전이 아님 |
| 기존 APK | `s01h16b` 기반, 12월 7일 | 담당자 보고, 실제 파일 미회수 | 최신 웹 버전이 아님 |

공유 페이지에서는 링크를 아는 사람이 접근 가능한 설정이 관찰됐다. 제목의 “비공개” 표기만으로 접근 제한을 판단하면 안 된다. 회수에 인증 정보나 서명키는 사용하지 않았다.

## 2. 회수한 정본과 정확한 출처

`recovered-live/`에는 최초 HTML, 게임 스크립트 26개, `pk/index.json`, 4개 팩과 증거 파일이 있다. 최초 v5 URL로 요청한 게임 파일 30개는 HTTP 응답에서 **모두 `1796712778-cf1e`로 리다이렉트**되었다. 따라서 이 폴더 전체를 “v5 그대로”라고 부르면 안 된다. 요청 URL과 최종 응답 URL은 각 inventory에 기록했다.

팩 내용은 이미지·폰트 **621개**를 담고 있다. 네 팩 합계는 **56,916,666바이트**이며, 예전 595개/56,617,042바이트 보고와 구분한다. 팩을 다시 다운로드하거나 621개 개별 파일로 중복 추출하지 않았다.

| 파일 | 바이트 | SHA-256 |
|---|---:|---|
| `pk/index.json` | 30,580 | `f1b00ba379c1500cf2dade6456686f4770f6af60e6fd481441a71ba28dc01825` |
| `pk/p0.wasm` | 14,655,102 | `61230d8f0018b45f679ca26b1645efde1bf35841308832fb160c6640c35d3f9d` |
| `pk/p1.wasm` | 14,401,828 | `0457906077b08c845f546d891e175fc83968bcae33350d2a1ea20c25e568cef3` |
| `pk/p2.wasm` | 14,573,124 | `ec3d76b23b499b8dff7bdd6085ab91a222f58bbf3a4c32b7d55fd981b492c8dc` |
| `pk/p3.wasm` | 13,286,612 | `2ca99a816f913b4a041697319e6d32f3616b7d3b00fd18d43bb93413513e9675` |

위 다섯 파일과 `game.js`, `home.js`, `ftue.js`, `assetlink.js`, `data.js`는 저장소의 명시된 v6 해시와 **10개 모두 일치**한다. 나머지 21개 JS는 실제 HTTP 응답과 개별 SHA를 확보했지만 저장소의 HASHES.txt가 이들 모두를 열거하지는 않는다.

`recovered-v6/live-index.html`은 **실제 최신 응답 `1796713173-76df`**의 HTML이다. 원문은 122,374바이트, SHA-256 `71b67a904de3b3e65fb665198b92d4cf25070f5abe302fbbc0b0ad4517903dfa`다. `recovered-v6/index.html`은 원문에서 명시된 `<!-- frame-runtime -->…<!-- /frame-runtime -->` 플랫폼 주입 구간 하나만 제거한 파생 파일이다. 게임 코드를 고친 결과물이 아니다. 79,878바이트, SHA-256는 `d08094f5774bea11b9de93c845ca3f2faaccf3bc05c5709e9d9c7112dcf79f9b`다.

**아직 이 폴더를 담당자의 완성 185파일 원본과 동일하다고 인증하지 않는다.** 실시간 HTML이 외부 플랫폼 메타데이터를 포함할 수도 있고, 전체 원본 파일 장부가 아직 없다.

## 3. 공식 인계 때 바로 맞출 차이

최신 커밋에서도 `handoff/web-claude/T-20261207-008-beta-v6/HASHES.txt`의 blob은 `19d0eafafbe453c35f13bbf17a9213855899b7ef`로 16:00 상태와 같다. 그 안의 index 해시는 `d36d06b993b8d40a794fcd2b03ff2e88fbabf6f0d86faa2b4578cae976561d54`다. 16:10 보고는 pkboot/index 변경을 명시하므로 **현재 전체 폴더로 새 SHA 장부를 생성해 함께 인계**해야 한다. 현재 HTTP 파생 index와 이 해시가 다르다는 것만으로 플랫폼 변형과 빌드 차이 중 정확한 원인을 확정하지 않는다.

HTML이 직접 참조하는 `manifest.webmanifest`, `apple-touch-icon.png`는 HTTP 403으로 미회수했다. 이를 파일이 없다고 단정하거나 인증을 우회하지 않았다. AV/AOVR의 명시 경로와 실제 모션 URL 조립식을 토대로 추가 의존성 143개를 모두 회수했다. 실패 0개, 12,757,828바이트이며 실제 응답 버전은 전부 `1796713173-76df`다. 전체 기록은 `recovered-v6/extra-recovery-inventory.json`에 있다. 구버전이나 다른 비공개 경로를 추측해 탐색하지 않았다.

## 4. 즉시 필요한 인계

1. **web-claude:** 현재 게시본과 같은 사이트 폴더 전체(보고상 185파일/69MB), 최신 버전 식별자, 모든 파일의 SHA-256 장부를 기존 비공개 Dropbox `/NyamPrivateOps01/`로 전달한다. root가 요청·수신을 담당한다. 새 공개 공유 링크는 필요 없다.
2. **root:** 공식 폴더의 팩·주요 JS를 회수 해시와 대조하고, 확정된 index에 친구용 진입/R0 후보를 붙인다. 실제 기존 웹에서 첫 3회 무료 플레이, 정산, 성장, 재접속 저장을 확인한다. 현재 공유 링크가 존재한다는 사실은 이 QA 통과와 별개다.
3. **claude-code:** 같은 폴더를 기존 `C:\nyam-android` 빌더의 `--source` 입력으로 사용한다. 새 APK의 실제 파일 경로·SHA·내장 버전·실기기 결과를 돌려준다. 옛 AAB/APK는 이 파일로 대체됐다는 증거가 생길 때까지 최신으로 표시하지 않는다.

현재 실행 환경에는 Node/npm/Java 런타임은 있지만 javac, Gradle, adb, Android SDK 빌드 도구가 PATH에서 발견되지 않았고 일반적인 SDK 폴더와 Windows 프로젝트도 없다. 여기서 Android 빌드를 완료했다고 말할 근거가 없다. 새 SDK 설치나 새 프로젝트는 진행하지 않았다.

오늘의 직접 웹/APK 전달과 Google Play 프로덕션 접근 절차는 별개의 경로다. 이번 배포 입력 확인에 Play 프로덕션 시험 조건을 선행 관문으로 추가하지 않는다.

## 5. 근거와 원본 보존

기준 저장소 트리 `e0fba911fdfb6fa2b5e507a0bf61764aa4bed6a3`는 2,097개 항목, 잘림 없음으로 읽었으며 그 트리에 추적된 `.apk`, `.aab`, `build.cjs`, `www/index.html`은 없었다. 최신 보고는 `e757be8…`에서 별도로 읽었다. 최신 전체 트리를 다시 확인했다는 뜻은 아니다.

주요 문서: `PROTOCOL.md`, `DECISIONS.md`, `design/claude-code/android/ANDROID-FACTS-AND-FIRSTRUN-QA-20261208.md`, `design/web-claude/WHERE-THINGS-ARE-web-claude.md`, 14:54 newuser-mode 보고, 16:00/16:10 beta-v6 보고, 같은 handoff의 `HASHES.txt`.

브라우저 탭 **3**은 handoff 표시와 browser-complete를 마쳤고 root에 인계했다. 이후 회수는 HTTP 읽기로만 진행했다. 브라우저 로그인, 가족 프로필 선택, 보상 수령, 결제, 저장 변경, APK 설치는 하지 않았다.

## 6. 인계 ZIP 완료

- 파일: `recovered-runtime-1796713173-76df-candidate.zip`
- **175개 런타임 파일 + 회수 설명/장부 2개**, 런타임 원본 합계 **70,502,723바이트**, ZIP **69,727,645바이트**.
- ZIP SHA-256: `72620f73eba8c7aaf558c364292f1156eaf30861575fcd97e6ae67cb41188a78`.
- ZIP에는 실제 파생 `www/index.html` 하나와 필요한 회수 파일만 넣었다. 공유 페이지 HTML, 주입 코드가 포함된 원문 HTML, 중복 index는 넣지 않았다.
- ZIP의 모든 런타임 파일 175개를 장부 SHA와 대조해 일치했다. 중복 경로, 상위 경로 이동, 플랫폼 frame-runtime 주입은 없었다. 26개 JS 구문 및 621개 팩 자산 범위 검사도 통과했다. 게임 실행·입력·저장 QA를 수행했다는 뜻은 아니다.
- friends/R0 또는 게임/home 패치는 적용하지 않았다. root의 후속 검토 입력으로만 인계한다.
- 공식 185파일과의 **10개 차이**는 아직 해소되지 않았다. 공개 HTTP에서 앱 아이콘과 웹매니페스트를 받지 못한 사실을 ZIP README와 장부에 명시했다.
- 저장 총량은 약 141.4MB. 복제 비용을 root에게 사전 알렸고, 완료 시 디스크 여유는 약 19.18GB였다.

누락 2개와 같은 이름은 최신 고정 커밋 `e757be8…`의 `src/c14/fruit/apple-touch-icon.png`(Git blob `04cf006c857a7c10fa13fea9a5b0da85afd86ff8`)와 `src/c14/fruit/manifest.webmanifest`(Git blob `edbbe267fd4182b0349d853d6dddf47110c4c41b`)에 실제 존재한다. **경로만 읽기 매핑했고 ZIP에 대체 삽입하지 않았다.** 해당 manifest는 `icon-192.png`, `icon-512.png`, `icon-maskable.png`를 추가 참조한다. 이는 원본 manifest의 내용이며 이 세 파일을 현재 베타에 있다고 확인한 것은 아니다.
