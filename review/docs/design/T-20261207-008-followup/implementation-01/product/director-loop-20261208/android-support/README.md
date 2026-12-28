# Android 포장 지원 후보 — 기존 mkapp 경로·motion 누락 수정

2026-12-08 KST · 기존 T-20261207-008 Android/정상무료 초안 후속 · 정본/원격 미적용

**기존 `mkapp.py`에서 재현한 두 포장 문제를 고친 단일 파일 후보다.** 다른 경로에 있는 `/tmp/mkbeta.py`에 의존하던 실행을 같은 폴더 helper로 바꾸고, 현재 전투 코드가 사용하는 `motion/`을 앱 묶음에도 복사한다. 새 게임·앱 엔진을 만들거나 game/home/ftue를 수정하지 않았다.

## 결과

| 항목 | 확인 결과 |
|---|---|
| 조사 기준 | `nyam-ops@fa9094916858fec003521d22a4d542b471155101` |
| 원본 `mkapp.py` Git blob | `bd0796af75ccb8f6631cb4f9da4cfe7c3efd3f8e` |
| 그대로 호출하는 `mkbeta.py` Git blob | `7c34f935f4e5076117e866f5b22867929b3bf1ee` |
| 후보 `mkapp.py` SHA256 | `fd366dc00124f8e5c5020bd7c8f866f1314d179ad681c11bfcd7b82d43f6354e` |
| 실제 변경 대상 | `src/c14/diag/tools/mkapp.py` 한 파일 |
| 검증 | **13/13 통과** — 실제 원본 mkbeta를 실행한 파일 포장 회귀 검사 |
| 남은 상태 | 최신 게임 전체 묶음/브라우저/Android/AAB/서명/실기 미검증. 이 후보로 정상무료 신수 지급을 켜지 않음 |

## 확인한 결함과 수정

### 1. 저장소에서 정상 실행해도 임시 경로 helper만 찾던 문제

원본은 같은 폴더의 `mkbeta.py`를 사용하지 않고 `python3 /tmp/mkbeta.py`를 실행한다. 최신 경로 장부는 도구가 같은 폴더에 놓인 계약을 명시하지만, 원본을 저장소 경로에서 실행하면 helper가 옆에 있어도 `/tmp/mkbeta.py`가 없다는 오류로 실패한다.

후보는 `__file__`을 기준으로 실제 도구 폴더의 `mkbeta.py`를 찾고 `sys.executable`로 실행한다. 실행 작업 디렉터리나 `python3` 별칭에 의존하지 않는다. helper가 없으면 기존 출력이나 임시 조립 폴더를 만들기 전에 구체적인 오류로 중단한다. 기존 명령행 인자와 `kind=test` 기본값은 그대로다.

### 2. 현재 source motion이 앱 묶음에서 빠지거나 옛 공개본이 남던 문제

기존 `mkbeta.py`는 22개 JS와 일부 에셋 경로를 복사하지만 `motion/`은 복사하지 않는다. 비공개 베타의 `tools/mkprivate.sh`는 이 때문에 별도로 source motion을 복사한다. 경로 장부도 AUDIT02 motion34개와 game/hall이 한 묶음이라고 명시한다. 현재 로컬 game 기준 `b1dad8c…`에는 실제 `motion/<이름>.webp` 참조가 있다.

helper 위치만 고친 중간본을 실행해 보면 새 source motion 파일이 빠지고, 공개 자산 checkout에 같은 이름의 옛 파일이 있으면 그것이 남는다. 최종 후보는 `src/motion/`이 있으면 중첩 상대경로와 바이트를 유지해 앱 루트의 `motion/`에 복사한다. 같은 경로는 현재 source 입력으로 덮고, 기존 다른 공개 파일은 지우지 않는다. 기존 FILES/BUILD_INFO 작성이 그 뒤에 실행되어 복사된 motion도 기존 장부에 들어간다.

이 작업은 **이미 선택된 런타임 motion 입력을 운반**하는 변경이다. 미승인 원화·모션을 자동으로 선택하거나 34개가 모두 준비됐다고 인증하지 않는다. source motion 폴더 자체가 없다면 이 후보는 그것을 생성하지 않으며, 최신 전체 입력 준비 여부는 담당자가 별도로 확인해야 한다.

## 제공 파일과 재현

- [변경 패치](mkapp-portable-motion.patch): 정본에 적용할 때의 변경점은 한 파일뿐이다.
- [후보 mkapp.py](candidate/src/c14/diag/tools/mkapp.py), [동일 폴더 helper](candidate/src/c14/diag/tools/mkbeta.py): helper는 원본 바이트와 동일하며 편의를 위해 함께 보존했다.
- [build-candidate.py](build-candidate.py): 원본 두 파일의 Git blob을 확인한 뒤 같은 후보/패치를 재생성한다. 입력 계약이 달라졌으면 중단한다.
- [verify-packaging.py](verify-packaging.py), [verification.json](verification.json): 실패 재현과 회귀 결과.
- [source-manifest.json](source-manifest.json): 경로 장부·메일·도구 원본 6파일의 commit/blob. `source/` 실물은 각각 remote Git blob과 바이트 일치를 확인했다.
- [candidate-manifest.json](candidate-manifest.json), [handoff.json](handoff.json): 후보 상태와 담당자에게 필요한 입력.

이 묶음 폴더에서 실행한다.

```bash
python build-candidate.py
python verify-packaging.py
```

회귀 검사는 Python 표준 라이브러리와 기존 Git을 사용하며 SDK나 추가 패키지를 설치하지 않는다. 원본의 `/tmp` 의존을 안전하게 재현하기 위해 전역 `/tmp/mkbeta.py`가 없는 환경에서 실행한다. 해당 파일이 있으면 다른 작업의 helper를 실행·삭제하지 않고 검사 자체를 중단한다. fixture와 임시 조립은 이 묶음 아래에 생성·정리하며 공개 저장소나 실제 사용자 저장은 쓰지 않는다.

## 13개 검사의 의미

원본 스크립트와 실제 원본 mkbeta에 **명시적인 fixture 게임 파일/자산**을 입력했다. fixture의 그림·소리는 포장 바이트 확인용이며 실제 에셋 또는 플레이 가능한 게임이 아니다.

1. 원본은 옆에 helper가 있어도 `/tmp/mkbeta.py` 의존으로 실패한다.
2. helper만 수정한 진단용 중간본은 source motion을 누락하고 옛 같은 이름의 파일을 유지한다.
3. 최종 후보는 공백이 있는 도구/소스/출력 경로와 무관한 cwd에서 실제 mkbeta를 실행한다.
4. 기존 `SAVE_NS=t`·평면 HTML·배지 제거 계약을 보존한다.
5. 기존 `BUILD_CFG family→test` 전환 외에 fixture data를 변경하지 않는다.
6. mkbeta가 요구하는22개 JS 중 data 설정 변경분을 제외한 입력 바이트를 보존한다.
7. 중첩 motion을 포함하고 같은 경로의 옛 파일만 현재 source로 교체한다.
8. 공개 기본 자산 바이트와 sw/옛 beta/에이전트 문서 제외 규칙을 보존한다.
9. motion과 JS가 기존 FILES.json에 실제 출력 해시로 기록된다.
10. BUILD_INFO의 test/저장 범위·fixture Git head가 기록된다.
11. PATH에 python3가 없어도 현재 Python 실행기로 helper를 호출한다.
12. helper가 없을 때 기존 출력과 임시 폴더를 손대지 않는다.
13. source/public fixture 입력은 실행 전후 바이트가 같다.

이는 포장 결함의 회귀 증거다. 기존 app_test는 이번에 실행하지 않았고, Android 설치·AAB 서명·실제 전투·무료 첫3판 통과로 환산하지 않는다. 로컬 검사 환경의 결과이며 Windows/Android 실기 검증을 했다는 주장도 아니다.

## claude-code / web-claude에게 넘길 다음 입력과 작업

**claude-code가 Android 포장 담당, web-claude가 현재 코드/에셋 조립본과 단일 게시창구 담당이다.** 이 후보는 web-claude가 진행 중인 비가족 조립을 대체하거나 별도 전체 게임으로 분기하지 않는다.

1. 현재 실제 `mkapp.py`가 위 blob인지 대조한다. 달라졌다면 통째로 덮지 말고 두 수정만 현재 도구에 이식한다. `mkbeta.py`는 같은 폴더에 둔다.
2. **최신 assembled fruit 입력**의 index.html와 기존22개 JS, 추가 로더/assetlink 의존을 확보한다. 단순 c14 원본만으로 최신 베타와 동일하다고 간주하지 않는다. game/hall과 motion 세트는 같은 리비전이어야 한다.
3. **AUDIT02 motion34개**를 원래 `motion/` 상대경로로 준비한다. 이번 수정은 그 입력을 앱 출력으로 옮기지만 개수·승인·현재 참조의 완전성을 대신 인증하지 않는다.
4. 기존 **nyamnyam Git checkout의 a/·b/·s/·av.js**를 입력으로 사용한다. `mkapp`은 `git ls-files` 계약을 사용한다. 공개 파일/폴더 이름을 옮기거나 바꾸지 않는다.
5. 최신 베타의 **assetlink.js(afff92de…), a/mapcorner_*.webp 4개, LowerTier a/lt_* 및 a/eqf_g0~8.webp** 등 추가 의존을 기존 조립자가 같은 www 입력/출력에 연결했는지 확인한다. 이번 작은 패치는 `mkprivate.sh`의 모든 추가 JS/a 파일 처리까지 mkapp에 자동 이식하지 않는다. 추가 에셋 인벤토리 없이 전체 v5 포장 완료라고 보고하지 않는다.
6. 같은 조립본에서 기존 app_test와 native 포장·실기·정상무료 검수를 이어간다. 결과를 버전·화면·저장/재실행과 한 번의 회신으로 묶는다.

최신1449 메일은 **ftue ccacd37f가 베타1796708944-0e2f에 적용됐다는 담당 보고**이고, 비가족 조립·정책/스토어 초안은 다음 회신 예정이라고 한다. 이 후보는 그 진행을 존중하며 ftue나 신규 보상을 다시 수정하지 않는다.

후속 인수: 14:54의 d8234ff4 보고에서 같은 베타1796709209-7a55에 ‘새 유저로 보기’가 추가됐고, 총괄은 가족 이름 없는 초기20/2/15 홈과 실제 전투 준비/소환 진입을 확인했다. 정상무료 첫3판·신수 지원·Android 완료를 뜻하지 않는다. R0 복귀 문제와 관찰 범위는 상위 폴더의 live-newuser-check.json/newuser-resume-audit.md를 따른다. 패치 기준 원본과 후보 해시는 변하지 않았다.

## 원본 근거

- `design/web-claude/WHERE-THINGS-ARE-web-claude.md`, blob `50685ec5911c0e5a7c5dc4ea270b692ea04106ed`: 고정 경로·motion/game/hall 계약.
- `mailbox/director/20261208-1449-web-claude-path-ledger-and-copyfix.md`, blob `ec120fa0f2701c3963413e8f94a6666b776785ca`: 문구 적용 및 비가족 조립 후속 보고.
- `tools/mkprivate.sh`, blob `800bb69c7c470eefc9a7d0907f7c8b767600f257`: motion·추가 JS/a 보충이 이미 존재하는 비공개 조립 경로.
- `src/c14/diag/app_test.py`, blob `b8186c22029537238d1b02e95dc4eb0e04ece66f`: 기존 앱 대역 검사. 이번 테스트와 구분한다.

원격 쓰기·정본 적용·공개 배포·SDK 설치·과금·실기 실행은 수행하지 않았다. 다음 인계는 기존 T008 Android/조립 담당 경로를 사용한다.

## 후속 Android 사실 인수

claude-code의 `design/claude-code/android/ANDROID-FACTS-AND-FIRSTRUN-QA-20261208.md`는 사용자 PC에 기존 Capacitor 프로젝트·이전 입력의 서명 AAB와 `build.cjs --source` 경로가 있다고 보고했다. 이번 감사에서 보지 못한 native 산출물을 ‘없음’으로 바꾸어 표현하지 않는다. 최신 비가족 조립 입력을 그 기존 경로에 연결하는 것이 실제 다음 작업이다. 이 mkapp 후보는 그 도구를 계속 사용하는 부분에 적용하는 지원 패치이며, 동작하는 native 경로를 다시 만들거나 반드시 mkapp으로 변경하라는 지시가 아니다. 최신 AAB·설치·실기 통과는 여전히 별도 결과다.
