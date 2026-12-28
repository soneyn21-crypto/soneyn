# web-claude 쪽 파일 위치 장부 (2026-12-08 14:50)

총괄의 통합 검색 장부에 붙일 수 있게 web-claude가 실제로 쓰는 경로만 적었다. **아무것도 옮기거나 이름을 바꾸지 않았다.** 표의 "고정"은 내 조립 도구가 그 경로를 그대로 읽으므로 이름을 바꾸면 베타 조립이 깨지는 곳이다.

## 1. 지금 플레이되는 것
| 무엇 | 위치 | 비고 |
|---|---|---|
| 비공개 베타(최신) | Claude 아티팩트 slug 9cf25bf5-e61e-4885-9e79-a7bfec3774e0 · https://claude.ai/artifact/LP4qGsSfBXVhg2wmC3L7vF | 게시 창구는 web-claude 한 곳. 저장 이름 p(fdp*) |
| 공개판 | nyamnyam 저장소 main·gh-pages 루트 | 저장 fd* |
| 공개 베타(옛) | nyamnyam beta/ | 저장 fdb*, 12-07 이전 내용 |
| 공개 테스트(옛) | nyamnyam play/ | 12-07 15:21판, 저장 fdp* |

## 2. 조립에 쓰는 원본 — 이름 고정
| 무엇 | 위치 | 고정 이유 |
|---|---|---|
| 게임 그림·소리 기본 | nyamnyam: a/ b/ s/ av.js | mkprivate.sh가 통째로 복사, av.js가 그림 경로 표 |
| 코드 기준(c14) | nyam-ops: src/c14/fruit/ , src/c14/diag/ | 회귀 테스트와 focus-goal 빌더 입력 |
| AUDIT02 연출 34개 | Dropbox /NyamPrivateOps01/AUDIT02-Claude.zip → motion/ | game.js·hall.js 변경과 한 묶음 |
| 목표 기능 | nyam-ops design/T-20261207-008-followup/implementation-01/product/focus-goal/ (build-focus-candidate.py, focus-goal-ui.js, 테스트 2개) | 빌더가 상대 경로로 읽음 |
| 그림 연결 층 | nyam-ops design/…/implementation-01/asset-integration/v5-fix/candidate/assetlink.js (afff92de…) | 현재 베타에 그대로 실림 |
| 맵 모서리 4장 | nyam-ops handoff/web-claude/T-20261207-008-beta-v4/map-corner-stage/a/mapcorner_*.webp | assetlink가 a/mapcorner_* 이름으로 부름 |
| 문구 수정 ftue | nyam-ops design/…/product/onboarding-20261208/copy-fix/candidate/ftue.js (ccacd37f…) | 현재 베타 ftue |
| 조립 도구 | nyam-ops tools/mkprivate.sh, mkpack.py, pkboot.js · src/c14/diag/tools/mkplay.py, mkbeta.py, mkapp.py | 서로 같은 폴더에 있다고 가정 |

베타에 들어갈 때 바뀌는 이름(원본 → 게임 안): R06 g0~g8_128.webp → a/eqf_g0~8.webp · LowerTier `<이름>.webp` → a/lt_`<이름>`.webp · 모서리는 이름 그대로.

## 3. 받은 묶음 (Dropbox /NyamPrivateOps01/, 12-08 수신·SHA 확인)
| 파일 | 안에 든 것 | 게임 반영 |
|---|---|---|
| NyamNyam_03_Runtime_Candidates_20261208.zip | packages/ 아래 30팩: LowerTier_VFX_R01~R07, R06_Runtime_Handoff(등급 테두리), Map_Corner_Decor_R01, Common_Panels_R01, Panel_Slice_R02, Equipment_UI_R01, Frame_Overlay_R02, Grade_Frames_R04, Reward_Chests, SkillIcon_02·03, Environment_Candidates_1207, HERO033·034·037, Dool_R03, A01·A02, ArtPack_A01 등. 최상위에 CLAUDE_IMPORT_GUIDE.md·package_use_policy.json | 투사체 8·명중 5·등급 테두리 9·(모서리는 총괄 선정본 사용). 나머지 미반영 |
| NyamNyam_Asset1_Complete_Handoff_20261207.zip | originals/ (캐릭터·신수 원화), handoff_packages/, prior_preflight/ | 미반영(원화) |
| NyamNyam_Asset2_Complete_Handoff_20261207.zip | 00_Backup/ (UI·환경 원본 40), 10_GameOnly/ (가공 묶음 10) | 미반영 |
| NyamNyam_04_Source_Art_20261208_P01~P07.zip | 원화·도감·모션 참고·스토리보드 213장. 원래 이름 색인은 NyamNyam_Source_Art_Index_20261208.csv | 미반영(원화) |
| 00_READ_ME_Claude_Asset_Recovery_20261208.md · NyamNyam_Asset_Recovery_Manifest_20261208.json | 안내문·해시 목록 | — |
| (이전) AUDIT02-Claude.zip, NyamNyam_T008_v2_Test_Phase12_Private.zip, PublicReferences16.zip, u59_Azure_R03_*.zip, NyamNyam_u59_Codex_SourcePack_4K_R02.zip, NyamNyam_CombatFX_20_20261207.zip, NyamNyam_WaterFX_Candidates_20261207.zip, NyamNyam_Office_Handoff_20261207.zip | 연출·검토 영상·참고 그림 | AUDIT02만 반영 |

## 4. web-claude가 쓴 문서 (nyam-ops)
| 주제 | 위치 |
|---|---|
| 성공·실패 사례 조사, 첫 7일 안 | design/web-claude/ONBOARDING-RESEARCH-20261208.md |
| 총괄께 드린 조언(구글 플레이 일정·차단 항목) | design/web-claude/ADVICE-TO-DIRECTOR-20261208.md |
| 베타 v3~v5 결과·3분류 목록 | design/T-20261207-008-followup/implementation-01/RESULT-web-claude-beta-v3.md |
| v5 화면 증거 | handoff/web-claude/T-20261207-008-beta-v5/ |
| 인수 표 | design/INTAKE-web-claude.md |
| AUDIT02 수신·적용 검토 | handoff/T-20261207-012/ |

## 5. 임시 작업 공간 (세션이 끝나면 사라질 수 있음 — 정본 아님)
/home/claude/v5pk(현재 베타 조립본), /tmp/v4(조립 원본), /home/claude/rec/x(10ZIP 푼 것). 필요한 것은 위 nyam-ops 경로에서 다시 만들 수 있다.

## 6. 정리할 때 부탁
- 2번 표의 경로를 바꾸면 한 줄 알려 주면 내 도구 쪽 경로를 맞추겠다. 말없이 바뀌면 다음 베타 조립이 실패한다.
- nyamnyam 공개 저장소의 a/·b/·s/·sw.js·manifest는 지금 공개판이 직접 쓰는 파일이라 이름을 바꾸면 사용자 폰의 설치본이 깨진다.
