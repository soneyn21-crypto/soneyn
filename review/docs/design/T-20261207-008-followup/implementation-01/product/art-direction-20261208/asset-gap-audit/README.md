# 기존 에셋 확보·검수·게시 연결 감사

기준은 공식 v7 `1796716711-c713` 회수 실물과 private `nyam-ops@930089cfa917196b86d8b5ecbae1a2367a02c4f1` 인계 기록이다. **기존 그림이 전반적으로 없는 상태가 아니다. 실물 묶음은 확보됐지만 메뉴·모서리·프레임·일부 효과만 연결됐고, 전체 배경·패널·공용 아이콘 연결은 남아 있다. Hero20은 별도의 알파 손실 문제가 보고돼 있다.**

이 감사는 실물 ZIP의 이미지 바이트를 열고, 공식 팩 `pk/index.json`의 오프셋으로 추출한 게시 바이트 및 느슨한 이미지 파일과 SHA-256을 대조했다. 코드의 연결도 별도로 읽었다. 브라우저 노출·화풍 승인·실기기 성능을 새로 검증한 결과는 아니다. 같은 바이트가 없다는 것은 검사한 변형 그대로 들어 있지 않다는 뜻이며 모든 파생 이미지의 부재를 뜻하지 않는다. 원본 18개는 편집 없이 `existing-samples/`에 복사했다. [E1]

## 8개 묶음의 실제 차이

| 묶음 | 실제 확보 | 기술 조건·기존 검수 기록 | v7 연결 | 미적용 범위와 가장 좁은 후속 작업 |
|---|---|---|---|---|
| **맵 모서리** | Asset2의 `ART2_map_corner_candidates.zip`, Runtime03의 별도 `Map_Corner_Decor_R01.zip` 실물 | 현재 84px 변형은 최대변 84, 4종 합계 43,232B. 4K 세부 묘사 충족 판정으로 바꿔 말할 수 없음 | 과수원 2종·설원 2종이 원본과 정확히 일치. `assetlink.js:13,25–32`는 map 1·8의 기존 좌우 두 위치만 대체 | 다른 8개 맵 전체나 배경 교체가 아니다. 별도 장식 4종의 10개 월드 제안표도 실연결과 구별. 먼저 실제 첫 전장에 맞는 기존 배경·장식 조합을 선정 |
| **전체 배경·환경** | Asset2 원본 전경/전장 그림과 Environment의 단일 오브젝트 16종(native/512 변형 32파일) 실물. 대표 전체 그림 3장과 오브젝트 2개를 복사 | 원본 일부 잘림은 여백 추가로 복원되지 않음. Environment README에 피벗 추정·게임 ID/타깃 미정이라고 명시 | 검사한 32개 환경 변형과 대표 전경 3장의 정확 바이트 일치 없음. `game.js:1192–1201`은 색상·길·칸을 직접 그림. 홈은 기존 `a/home_bg.webp` | 원화 존재와 게임 배경 완성은 다르다. 기존 길/칸/전투 가독성에 맞는 화면 배치가 남아 있음. 전체 그림을 그대로 덮으면 그림 속 길·UI와 실제 게임이 중복될 수 있어 배치 설계 필요 |
| **ArtPack_A01 UI** | 로비·전당·버튼·배지·패널·메뉴의 master/runtime 실물 | README는 로비/전당 941×1672를 짧은 홈 사냥터에 넣으면 심한 크롭이 생긴다고 기록. 장식 패널의 임의 늘리기 금지, 작은 크기/안전영역 검수 필요 | 원본과 정확히 일치하는 메뉴 192px 이미지 **15개**와 `menu-assets-v1.js:9–18`의 ID 연결 확인. 로비·전당·전체 패널 교체는 미연결 | **15개 등록은 15개 실제 노출 보증이 아님.** `menu_theme`는 `h_theme`만 대상으로 삼는데 FTUE는 이를 숨기고 이미지 없는 `dh_theme` 버튼을 생성. 기존 `menu-theme-target/` 후보가 이 좁은 누락을 다룸. 전체 UI는 별도 화면별 통합 필요 |
| **공통 패널/9-slice** | Common Panels R01의 6종과 R02의 같은 5종 재사용·slice 제안 실물 | R02 slice 경계는 수동 추정이며 게임 연결/기기 테스트 완료가 아님. R01·R02 같은 이미지의 중복을 새 디자인 수로 세지 않음 | 검사한 후보의 정확 바이트 일치 없음. 전체 `.pn/.b`를 교체하는 신규 연결도 확인되지 않음 | 파일 없음이 아니라 가변 크기·본문·닫기/터치영역과의 연결 미완료. 첫 홈/정산/팝업 중 한 실제 화면의 기준 크기에서 기존 조각을 검토 |
| **장비 UI/등급 프레임** | Equipment UI R01, Prestige Frames R06, R06 Runtime Handoff 실물 | 오래된 R01 프레임과 투명 프레임 후속판은 구분. Runtime Handoff 9개는 R06의 동일 바이트 부분집합 | `a/eqf_g0.webp`~`g8.webp` **9종**이 R06과 정확히 일치. `assetlink.js:37–71`은 장비 `.eqt` 테두리를 삽입 | 장비 그림·장비창 전체 개편 완료가 아니다. 18개 출현 일치는 두 묶음의 중복이며 적용 18종이 아님. 현재 프레임을 기준으로 본문/아이콘과의 화풍 조화를 판단 |
| **공용/소환 아이콘** | settings, quest, recipe_book, flour_sack, oven_timer, crafting 6종과 별도 소환 아이콘. 크기/포맷 변형 실물 | 공용 묶음은 후보 크기, 별도 소환 manifest는 게임 ID/실제 타깃 미정. 오래된 `unapproved` 문자열만으로 지금 모든 항목에 재승인을 요구하지 않음 | 검사한 후보 변형의 정확 바이트 일치 없음. 현재 소환 메뉴는 A01 `menu_summon`, 재화 표시는 기존 `ui.js` 키 | 아이콘 두 후보 중 이미 메뉴에 선택된 것과 아직 슬롯이 없는 것을 구별. 모든 공용 키를 일괄 대체하지 않고 실제 슬롯별로 기존 후보를 비교·연결 |
| **하위 유닛 VFX** | LowerTier R01–R07에 14유닛/16정적 부품 실물. 프리뷰·PNG/WebP를 효과 수로 합산하지 않음 | 원래 사건/공격 방향·피벗·예산과 연결해야 하는 부품. 8투사체의 게시 크기는 24~58px로 원본 64px와 달라 정확 바이트가 일치하지 않음 | `assetlink.js:74–107`의 **8투사체+5접촉 효과 슬롯** 및 게시 파일 13개 확인. 접촉 5개는 원본과 정확 바이트 일치. u28은 두 슬롯이므로 13유닛이 아님 | `u16_honey_pool_surface`, `u37_juice_vortex_glow`, `u39_stop_clock_glow`는 이 연결에 없음. 13개 슬롯을 전체 스킬/궁극기 적용 완료로 보고하지 않음. 중앙 궁극기는 별도 담당 감사에 연결 |
| **Hero20·기존 주인공 후보** | 과거 여성 용/젤리 직업 1600×900 시트 2개 실물은 확보. **정상 Hero20 개별 RGBA 20종 확보 근거는 아직 없음** | 최신 15:05 기록: 여성 창기사1 흰 모자 내부 투명, 남성 수호자2 밝은 장식 소실 및 배경 잔재. 도감 분리 가공본 문제로 R2 전체 적용 보류. 후속 요청은 기존 정상 개별 원본/마스크 확보 | 공식 팩은 기존 `hero_*` 10개, 신규 `_t0~t3/base` 연결 없음. 과거 여성 시트 2개도 검사한 바이트와 일치 없음 | 이 항목은 소스 품질·정상 원본 인수 문제가 명확함. 과거 시트·배경/라벨 합본·원본 위치 요청을 Hero20 정상 원본 20개로 세지 않음. 사용자 요청 범위를 넘는 승인 외형 재설계/전투 유닛 전면 교체 결론은 내리지 않음 |

## 바로 열 수 있는 기존 개별 원본

아래 파일들은 모두 기존 ZIP에서 **동일 바이트로 복사한 것**이다. 승인/추천 화풍으로 새 선정한 것이 아니라 총괄의 기준 화면 비교에 쓸 자료다.

- 로비: `existing-samples/a01_ui/lobby.png`; 전당: `hall.png`; 버튼: `button_primary.png`
- 전체 전장: `existing-samples/environments/ART2-014__a_vibrant_candy_themed_tower_defense_battle_scene.png`, `ART2-039__battle_layout_concept.png`
- 전체 월드: `existing-samples/environments/ART2-001__a_bright_colorful_cute_cartoon_candy_land_game_i.png`
- 환경 오브젝트: `existing-samples/environments/ART2-003_native.webp`, `ART2-010_native.webp`
- 패널: `existing-samples/panels/panel_main.webp`, `button_teal.webp`
- 공용 아이콘: `existing-samples/common_icons/settings_128.webp`, `quest_128.webp`, `summon_candidate_128.webp`
- 미연결 효과: `existing-samples/lower_vfx/u37_juice_vortex_glow.webp`, `u39_stop_clock_glow.webp`
- 과거 여성 직업 시트: `existing-samples/hero/hero_f_dragon.webp`, `hero_f_jelly.webp` — Hero20 묶음과 구별

이미 게시된 메뉴15개와 모서리4개의 느슨한 원본 위치는 각각 아래다.

- `/workspace/scratch/0b998c409f11/beta_dev/today_beta_20261208/headless-review/official-input/integration/a/candidates/artpack_a01/`
- `/workspace/scratch/0b998c409f11/beta_dev/asset_integration/map-stage-3x/a/`

## 총괄에게 필요한 조치

기존 자료를 다시 만들어 달라고 묶어서 요청할 단계가 아니다. 위 원본에서 **첫 홈·첫 전장·주요 메뉴의 실제 크기 기준 화면**을 만들 대상과 슬롯을 정하고, 정상 파일은 그 화면에 통합하는 작업을 이어가면 된다. Hero20의 정상 개별 원본 인수와 중앙 궁극기 교체 판단은 분리한다. 파일 존재·픽셀/알파 조건·게시 연결·실제 노출·작은 화면 가독성/성능을 각각 완료시켜야 한다.

이 감사는 새 그림 발주, 원화 변경, 화풍 확정, 과일 모드 복귀, 4K 목표 폐기, 배포/코드 변경을 수행하지 않았다. 첨부 기획안의 사용자 직장명은 게임 브랜드 근거에서 제외했다.

## 근거

- **E1 `asset-byte-evidence.json`**: 실물 외부 ZIP 3개의 전체 SHA-256·크기, 검사한 내부 ZIP/이미지 SHA·크기·치수·공식 팩 일치 경로, 개별 복사 18개의 원본 경로와 해시. 파일 출현 수는 변형·중복·프리뷰를 포함한다.
- **E2 `asset-map.json`**: 8묶음별 게시 연결·미연결·소스 코드 위치·기술 한계의 요약. 공식 v7 관련 코드 SHA-256 포함.
- **E3 `report-sources.json`**: 930089 커밋의 Hero20 알파 검수/원본 인수 요청 원문 및 Git blob SHA. 도감/보고/목록을 실제 정상 원본으로 집계하지 않는다.
- **E4 기존 기술 기록**: `/workspace/scratch/0b998c409f11/beta_dev/asset_integration/slot_sources/pack_notes/`, `slot-map.md`; `/workspace/scratch/0b998c409f11/beta_dev/today_beta_20261208/menu-theme-target/README.md`. 해당 기록의 당시 후보 상태를 최신 전체 승인 상태로 일반화하지 않았다.
