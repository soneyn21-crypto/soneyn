# 베타 v3 (web-claude, 2026-12-08 11:00) — 비공개 Claude 아티팩트

- 접속: https://claude.ai/artifact/LP4qGsSfBXVhg2wmC3L7vF (아티팩트 slug 9cf25bf5-e61e-4885-9e79-a7bfec3774e0, 버전 1796695119-3483). **공개 GitHub 링크(/nyamnyam/play/)와 다른 곳**이며 공개판·공개 저장은 바꾸지 않음.
  - 주의: 사용자가 이 아티팩트를 '링크 있는 누구나 보기'로 공유해 둔 상태(read=public). 공개 범위 결정은 사용자 몫으로 보고함.
- 화면 배지: `테스트 베타 v3 12-08 11:00 · 비공개 · 공개판 저장과 분리`. 저장 이름 p(fdp*).

## 코드 구성 (해시 앞 12자)
| 파일 | 해시 | 출처 |
|---|---|---|
| game.js | b1dad8c09f51 | c14 + AUDIT02 (승인 Codex 모션 그대로). **v2의 azure A(composed_review_PRIVATE.diff)는 빼냄** — 1030 approved-motion-lock(u59 roar/tide 덮어쓰기 금지)에 따름 |
| ftue.js | 2357dce99d81 | ftue-next-goal + focus-goal (director 출력과 동일) |
| home.js | ce8fd590b2d9 | focus-goal (director 출력과 동일) |
| motion/ | 34개 | AUDIT02 그대로 |

focus-goal: git apply --check 통과, build-focus-candidate.py 출력 해시 일치, node --test 41/41. 브라우저에서 카드 상세 → 'Lv2을 내 목표로' → 확인 → `M.focusGoal={v:1,kind:accountLevel,target:u07,toLevel:2}` 저장·'목표를 저장했어요'·홈 표시 확인. (작은 점: 저장 직후 카드 상세의 버튼 문구가 그대로 남음 — 다시 열면 갱신)

## 이번에 고친 실제 결함 (사용자 '준비 완료에서 안 넘어감')
- pkboot가 끝에 보내는 DOMContentLoaded를 bubbles 없이 보내서, home.js의 `addEventListener('DOMContentLoaded',go)`(window에 걸림)가 못 받는 경우가 있었음 → 로딩이 100%·'준비 완료'에서 멈춤. 재현 3/3 → 수정 후 0/3. tools/pkboot.js 반영.
- 저장이 막힌 브라우저(시크릿 등)에서도 메모리 저장으로 진행 + 로딩 화면에 오류 표시.

## 디자인 연결 대조 (ID 기준)
| 항목 | 상태 |
|---|---|
| home #h_quest → ic_m_quest | 이미 연결돼 있음(home.js 기존 코드) — 변경 없음 |
| 전투 sum → u_rw_gift 28px / myth → u_rw_crown 18px | 이미 연결돼 있음(game.js drawBtn) — 변경 없음 |
| MAPS index1·8 모서리 장식 ZIP 89021B b0ad1631… | **미연결**: 파일이 GitHub·사용자 드롭박스(/NyamPrivateOps01, /NyamHome16Private) 어디에도 없음(GPT 비공개 인박스에만 존재). ART2-ARCHIVE 기록상 '미승인 검토 후보'. 받는 즉시 지정 슬롯에만 연결 |
| 드롭박스 PublicReferences16 유닛 20장(u23,u23L,u42,u45,u59,u61,u61s1,u63,u64,u65 uc/us) | 게임 파일과 바이트 동일 — 이미 반영 |
| 드롭박스 Phase12 v2 빌드 | 코드 동일, 영웅 시트 7장은 해상도만 다른 같은 그림 |
| u44 주작·u55 현무 | 참고 시트뿐(투명 낱장 없음) — 미연결 |
| A01~A03 | 승인 전 — 미연결 |

남은 것: 정상 무료 첫 3판(빈 저장) 별도 확인, 맵 모서리 ZIP 수신.

---

# 베타 v4 (web-claude, 2026-12-08 12시대 순찰) — 같은 비공개 아티팩트 갱신

- 접속: 같은 주소 https://claude.ai/artifact/LP4qGsSfBXVhg2wmC3L7vF · 새 버전 id `1796699364-e65b`. 공개 링크(/nyamnyam/play/)·공개 저장은 바꾸지 않음. 공유 범위는 v3와 같음(사용자가 정한 '링크 있는 누구나 보기').
- 화면 배지: `테스트 베타 v4 12-08 · 비공개 · 공개판 저장과 분리`. 저장 이름 p 그대로.

## 바뀐 파일 (나머지 181개 파일은 v3와 바이트 동일)
| 파일 | v3 | v4 | 출처 |
|---|---|---|---|
| home.js | ce8fd590b2d9 | **7ba34c15f156** | build-focus-candidate.py 현재본(2142bb0 단일 카드 강화 확인 포함) |
| ftue.js | 2357dce99d81 | **84c6c4b9e26e** | 위와 같음 |
| index.html | ab6a7a16e73c | fa2a2184f551 | 배지 문구 한 줄만 변경 |
| game.js | b1dad8c09f51 | b1dad8c09f51 (변경 없음) | 승인 모션 잠금 유지, azure A 제외 유지 |

- 누적 diff를 v3 위에 다시 붙이지 않았다. 같은 고정 입력(src/c14/fruit/home.js 9ffc45d6…, product/candidate/ftue.js 301229da…)에서 생성기를 다시 돌려 README 출력 해시와 정확히 일치하는 두 파일로 교체했다. v3의 두 파일은 이전 지원본의 출력이었으므로 결과는 "추가 helper/handler만 반영"과 같다.
- 검사: 생성기 입력·출력 해시 일치, `node --test` 65/65(모델16+UI25+카드강화24), `node --check` 2/2.
- 게시 후 아티팩트에서 두 파일을 다시 받아 sha256 일치 확인.

## 브라우저 확인 (헤드리스 Chromium 390×844, 로컬 복제본, 빈 저장)
- 부팅 1.3~1.5초, 페이지 오류 0, 홈 표시·배지 v4 확인. 스크린샷 handoff/web-claude/T-20261207-008-beta-v4/v4_home_390x844.png.
- 카드 상세(u07)에서 조각 40 → `강화` 두 번: Lv1→Lv3, 조각 40→30(2+2×1, 2+2×2). primary 저장값도 Lv3/조각30으로 일치. 이어서 버튼이 `강화 (조각 8)`, `Lv4을 내 목표로`로 갱신됨(v3의 "버튼 문구가 그대로 남음" 작은 점은 이 경로에서 재현 안 됨).
- 로컬 복제본엔 motion/gfx/s 낱파일을 받지 않아 그 그림·소리 요청 74건은 404였다(실제 아티팩트엔 있음). 실제 아티팩트 주소에서의 첫 로딩 화면은 이번에 열어 보지 않았다.

## 팩 목록 (요청 4번)
- v4는 팩을 다시 만들지 않았다(v3와 같은 pk/). 목록과 크기·SHA는 handoff/web-claude/T-20261207-008-beta-v4/pack-summary.json, 원본 pk/index.json 사본은 같은 폴더 pk-index.json(29,087B).
- 4팩 합계 56,617,042B, 팩 안 파일 595개. 공용 mkpack KEEP 중복 제외판으로의 재포장은 다음 빌드(맵 모서리 연결 때)에 한 번에 한다.

## 맵 모서리 4부품 (요청 2·3번)
- Dropbox /NyamPrivateOps01/NyamNyam_Asset2_Complete_Handoff_20261207.zip 직접 수신: 89,740,750B, sha256 bfd6a1c2…2f62 — map-corner-selection.json과 일치.
- stage_map_corners.py 실행: 안쪽 ZIP b0ad1631… 일치, 4이미지 43,232B 모두 바이트·크기·알파 일치. 스테이징 사본 handoff/web-claude/T-20261207-008-beta-v4/map-corner-stage/a/.
  - 3px/논리단위(일반 폰): 4/4 밀도 충분. 5.4px/논리단위(4K 세로): density_shortfall(84px < 152px) — 4K에는 부족, 기록대로.
- **게임에는 아직 연결하지 않음.** 실제 그리는 곳이 game.js 1200행 `fitImg('d_sd_shell',376,74,26);fitImg('d_sd_coral1',24,74,28)`(맵 장식 호출)이고 game.js는 codex-home 단일 작성자다. codex-home 우편함에 스테이징 경로·해시·슬롯을 보냈다. 연결본이 오면 같은 아티팩트에 v5로 올린다. 미승인 시각 후보 상태 그대로.

## 아직 남은 것
- 실제 아티팩트 주소에서 정상 무료 첫 3판 → 목표/성장 → 코디/복귀 통과 확인(이번 순찰은 로컬 기능 확인까지).
- 맵 모서리 game.js 연결(codex-home) 뒤 재포장·v5.

# 베타 v5 (web-claude 대화창, 2026-12-08 12:20) — GPT 회수 10ZIP 인수 + 연결

- 같은 주소, 버전 1796699957-7ddd, 배지 `테스트 베타 v5 12-08 13:30 · 비공개`. v4(자동 순찰)의 home 7ba34c15·ftue 84c6c4b9·game b1dad8c0 그대로 위에 얹음.
- **game.js 수정 없음**: 새 파일 assetlink.js(handoff/web-claude/T-20261207-008-beta-v5/)가 전역 fitImg·drawShots·hitShot을 감싸 그림만 바꿈. 그래서 codex-home에 보낸 모서리 game.js 연결 요청은 베타용으로는 불필요(본편 반영 때 다시 판단).
- 서버가 index.html 앞에 기본 스타일 문서를 덧씌운 것을 발견해 제거(edit_version).

## 실수신 (Dropbox 직접, SHA256 전부 READ_ME와 일치, 내부 ZIP 53개 CRC 정상)
A1 292c9f43… / A2 bfd6a1c2… / 03_Runtime 4db449ae… / P01 383aa1ea… P02 3580af15… P03 04e32cf8… P04 066f7070… P05 b37de0e4… P06 e62aae46… P07 4541f4d3…

## 이번에 반영 (화면 확인)
| 대상 | 파일 | 연결 | 확인 |
|---|---|---|---|
| MAPS1 사과 과수원 모서리 | mapcorner_orchard_tree_84 / _bush_84 (ART2 b0ad1631…, 총괄 selection과 동일) | drawBg 장식 호출(24,74,28)/(376,74,26) | 스크린샷 |
| MAPS8 눈 지역 모서리 | mapcorner_snow_tree_84 / _crystal_84 | 같은 슬롯 | 스크린샷, 그 외 지역은 기존 산호·조개 |
| 장비 칸 등급 테두리 g0~g8 | R06_Runtime g0~g8_128 → a/eqf_g0~8 | char.js .eqt 장식층(::before, 클릭·글자 그대로) | 8칸 스크린샷 |
| 하위 투사체 8 | LowerTier R01~R06: u05 바나나(회전)·u06 물방울·u07 호두·u08 블루베리·u12 팝콘·u14 얼음조각·u19 사탕·u28 독방울 → a/lt_* | 해당 유닛 탄만 교체(공용 u.p 키 유지) | u08·u06 화면 확인 |
| 하위 명중 효과 5 | u15 수박 충격·u21 바나나 칼날·u16 꿀 튐·u28 독 연기·u29 땅 접촉 | 기존 hitShot 직후 fx 1회 | u15·u21 발동 확인(16프레임), 나머지 연결만 |

## 원본 있으나 미반영 (남은 일)
- u16 꿀 웅덩이 표면·u39 시계·u37 소용돌이: 웅덩이/스킬 발동 지점 연결 필요.
- Common Panels R01·Panel Slice R02: 9-slice 전역 UI 교체 → 화면별 대조 필요.
- Equipment UI R01(빈 슬롯 아이콘7·중심 불투명 프레임6)·Frame Overlay R02·Grade Frames R04: R06 채택으로 보류.
- Reward Chests 3: 보상 ID 매핑 없음.
- SkillIcon 02·03: 슬롯 미정, 고정 신수 스킬 보호.
- Environment 16: 게임 ID·피벗 미정, 11개 가장자리 접촉.
- Map_Corner_Decor_R01(10지역 확장안): 총괄 선정이 1·8만이라 보류.
- HERO034 여캐 화룡·젤리: 대기 1장씩(공격 프레임 없는 단일 그림) → 8칸 동작 시트 필요.
- HERO037 안경 2종: 단일 자세 기준, 시트 프레임별 위치 맞춤 필요.
- 신수 계열(u23 magma·u59 water·u64 gravity·u63 slash·해태 chain·Dool R03): 승인 모션 잠금 → 연결 안 함.
- A01/A02 리뷰: 비활성 후보.
- Asset1 원화·Asset2 원본 40·추가 원본 213장(P01~P07): 원화·도감·스토리보드 — 낱장 분리·ID 연결 전.

## 실제 미확보
- 여캐 화룡·젤리 공격 포함 8칸 시트, u44·u55 투명 낱장, 1·8 외 지역의 확정 모서리 장식.

## 실행 결과
- 로컬 헤드리스(390×844): 오류 0, 404 0, 정상 저장·저장 차단 모두 홈 진입, 목표 저장 확인. 실제 아티팩트 주소에서 정상 무료 첫 3판 통과는 미확인.
