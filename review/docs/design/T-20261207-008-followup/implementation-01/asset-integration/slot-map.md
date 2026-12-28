# v3 UI·맵·하위 VFX 실제 연결표

검토일: **2026-12-08 (한국 시간)**. 실제 v3 소스와 수신 ZIP 내부 파일을 대조했다. **기존 홈 아이콘 10개는 이미 있는 키로 공급할 수 있고, 나머지 대상은 기존 화면/전투 사건의 시각 연결만 추가하면 된다.** 아래의 “설계 선택”은 그림의 범위·앵커 선택이며 게임 판정이나 승인 모션 변경을 뜻하지 않는다. 게임 파일 수정·배포·실기 화면 검증은 이 보고에서 수행하지 않았다.

## 1. 기준과 증거

| 표기 | 실제 파일 | SHA-256 |
| --- | --- | --- |
| G | beta_dev/asset_integration/slot_sources/v3-game.js | b1dad8c09f51eb8f2abc69e838a261ca7894f7906a08c15f0c03e60a937b7ab2 |
| H | beta_dev/work/candidate/home.js | ce8fd590b2d942ef6c6824ce85ec477f92f0df5375ee5a5bc7a9ab4822e14b80 |
| F | beta_dev/work/candidate/ftue.js | 2357dce99d81659ee597d62daa78d2c94c0af5fbcfc08efdeeef11b17aadc4f1 |
| I | beta_dev/asset_integration/slot_sources/v3-index.html | 65280417f32c9d7d00e793830aa2fa3f2fbb0705a195bc8cf79a2c422194b174 |
| D | beta_dev/source/src/c14/fruit/data.js | 329cebaab70524b5f731f125b714930211eb1a7295ec0a947a116917f9d646f9 |
| C | beta_dev/source/src/c14/fruit/char.js | 3e2d324b66b7002a7be0bdc4502c093674ebf61ddefba7221eed565efe09b174 |
| UI | beta_dev/source/src/c14/fruit/ui.js | 54ced93cdb62f6d62f82f84b0bf40e8ce4806f7141d017b268ff590395a5443f |
| EQ | beta_dev/asset_integration/slot_sources/eq.js | 3338d3f6ebab053196f2197d77c2e7c66256636769f9543e7d15631648ce9b00 |
| REPORT | beta_dev/asset_integration/slot_sources/RESULT-web-claude-beta-v3.md | 1a7fe4aec1eb20345c173db3d9785b5ce46c524f1e87b314e279fd2f6f3dbe2a |

G는 private repo의 `inputs/audit02-on-c14/game.js`를 읽어 전체 SHA-256을 계산한 **b1dad8c0…** 입력 소스다. H/F는 이전 director candidate 파일의 전체 SHA-256을 독립적으로 확인한 **ce8fd590… / 2357dce9…** 이다. **v3 RESULT는 해시 앞12자만 기록**하며 이 값들은 그 접두사와 일치한다. 실제 live artifact의 game/home/ftue 바이트를 독립적으로 내려받아 검증한 것은 아니다. **I는 `inputs/audit02-on-c14/index.html`의 v3 입력·레이아웃 기준**이며, 패킹 후 v3 artifact index의 바이트가 아니다. 원래 c14 game(d400449a…)나 v2 Azure A를 대상 소스로 혼동하지 않았다. 아래 함수/CSS 분석은 이 입력 소스에 근거한다. v3 보고의 “연결됨”은 코드 사용처를 설명하며, 이번에 받은 후보 픽셀이 현재 live artifact에 들어 있다는 확인은 아니다.

ZIP 20개와 내부 파일 431개의 크기·SHA-256을 대조했고, WebP 205개를 읽어 실제 캔버스·프레임 수·알파 유무를 확인했다. **PanelSlice 5개는 CommonPanels의 같은 바이트**, **R06 Runtime 9개는 Prestige R06의 같은 바이트**다. 형식/크기별 파일을 새 디자인 수로 세지 않았다. 전체 파일 기록은 `slot_sources/pack_inventory.json`에 있고, 원문 manifest는 package_registry가 가리키는 실제 원본 ZIP 안에 있다. 작업 중 읽은 pack_notes 사본을 원본 대신 새 정본으로 배포하지 않는다.

## 2. 로더 연결 규칙

- **DOM image existing key** — src(n)→av(a/n.webp). Existing AOVR[path] can supply candidate URL; handler unchanged. (G:43,47 / H:66–77)
- **canvas existing image** — BASE_IMG/EXTRA_IMG preloaded; fitImg only draws IM[n]. Changing AOVR after images loaded does not refresh IMRAW cache automatically. (G:25–39,1141)
- **canvas new static key** — LAZY only us/ms/uc/sk/hero/mt/ps/ua prefixes. Proposed u16_honey_... or mapcorner_... keys are not auto-loaded by IM. Use explicit preload or gxIm with AOVR entry; preserve fallback until loaded. (G:28–31,416–417)
- **unit sheets** — us_ may resolve skinNm and b/ combat sheet. Whole sheet replacement changes character/motion; new static VFX must be separate key. (G:29,44–45,1348)
- **CSS raster** — CSS literal url(a/...) bypasses av/AOVR. Inject scoped resolved CSS variable/style or deploy exact URL; existing h_go slice is specific to ui_btn_orange. (I:327)
- **theme fruit** — fN uses M.theme. Fixed-map native fruit refs must use av(a/th_fruit_N.webp), not theme-dependent fN. (G:46–48 / D:399)
- **nine-grade badge** — gBadge uses AOVR-only a/rank_badge_{common,uncommon,rare,hero,legend,beast,celestial,genesis,taegeuk}.webp,18–20px; this is not equipment frame slot. (H:9–10)

즉, 기존 HTML 아이콘은 `AOVR["a/ic_m_quest.webp"]` 등으로 공급하면 되지만, 새 VFX 파일을 압축에서 풀기만 하거나 `U.p`를 바꾸기만 해서는 화면에 나오지 않는다. 또한 AOVR을 이미 로딩한 뒤에 바꿀 경우에는 해당 이미지 캐시를 갱신해야 한다.

## 3. 홈·캐릭터 아이콘: 16개 정확한 사용처

ArtPack_A01의 모든 행에는 `runtime/<candidate>_96.webp`와 `_192.webp`가 있다. 홈 .mb 이미지는 최종 CSS상 34×34, 짧은 화면(700px 이하)에서는 28×28이다(I:246,348). 고해상도 variant를 선택하더라도 버튼 레이아웃은 기존 크기를 유지한다.

| 후보 | 실제 DOM ID | 현재 이미지/SVG 키 | 실제 handler | 반영 범위 |
| --- | --- | --- | --- | --- |
| menu_deck | h_deck | ic_m_deck | deckPanel | 기존 키 공급 |
| menu_summon | h_gacha | ui_ticket | gachaPanel | 해당 버튼만 그림 연결 |
| menu_shop | h_shop | ic_m_shop | shopPanel | 기존 키 공급 |
| menu_codex | h_codex | ic_m_codex | hallPanel | 기존 키 공급 |
| menu_quest | h_quest | ic_m_quest | questPanel | 기존 키 공급 |
| menu_mini | h_mini | ic_m_mini | miniPanel | 기존 키 공급 |
| menu_deco | h_deco | d_sd_coral1 | decoPanel | 해당 버튼만 그림 연결 |
| menu_tower | h_tower | ic_m_tower | towerPanel | 기존 키 공급 |
| menu_mail | h_mail | ic_m_mail | mailPanel | 기존 키 공급 |
| menu_daily | h_daily | ic_m_daily | startPanel(true) | 기존 키 공급 |
| menu_help | h_how2 | ic_m_how | howPanel | 기존 키 공급 |
| menu_hall | 독립 ID 없음 | h_codex와 대안 | existing h_codex already invokes hallPanel | 같은 자리 대안 선택 |
| menu_mount | hc_mt / ct_mt | icH(mount) | heroPanel(mt) | 해당 버튼만 그림 연결 |
| menu_equipment | hc_eq / ct_eq | icH(shield) | heroPanel(eq) | 해당 버튼만 그림 연결 |
| menu_job | ct_job | icH(badge) | heroPanel(job) | 해당 버튼만 그림 연결 |
| menu_theme | h_theme | ic_m_theme | themePanel | 기존 키 공급 |

H:66–77이 이미지, H:87이 버튼 연결이다. 캐릭터 탭은 C:21,25에서 `ct_${k}`를 만들고, 홈 캐릭터 칩은 H:64다. `h_codex`는 이미 `hallPanel()`로 이어진다. `menu_hall`을 위해 새 메뉴를 만들 필요는 없다.

주의할 실제 공유키: **h_gacha는 현재 ui_ticket**이다(옛 manifest의 mcap 아님). `ui_ticket` 전체 교체는 재화/보상까지 바꾼다. **h_deco는 d_sd_coral1**이며 같은 키가 지도에도 쓰인다. 두 메뉴는 각 `<img>`의 src만 범위 한정해서 바꾼다. 장비/탈것/직업은 공용 SVG 자체 대신 해당 chip/tab만 지정한다.

### 다른 아이콘 팩의 겹침과 기존 전투 버튼

| 후보 | 확인한 기존 자리 | 연결 판단 |
| --- | --- | --- |
| quest | H home #h_quest / a/ic_m_quest.webp | ArtPack menu_quest와 같은 한 slot의 대안 |
| settings | H #h_snd → sndPanel(home); paused panel #snd | 현재 icH(sound); 소리·화면 화면의 기존 버튼에만 선택적으로 적용 |
| recipe_book | G drawBar BAR.id=myth → barTap → recipePanel | 현재 u_rw_crown, 18px. crafting과 같은 한 자리 대안; DOM #myth 아님. |
| crafting | G drawBar BAR.id=myth | recipe_book과 의미/모양 선택 필요; u_rw_crown 전역 변경 아님. |
| flour_sack | 확정 자리 없음 | 현재 재화/자원과 일치하는 확정 slot 없음. 진주나 코인을 임의로 밀가루로 바꾸지 않는다. |
| oven_timer | 확정 자리 없음 | 자동/배속/웨이브 시계 중 확정된 대상 없음. 기능 추가 없이 목적을 먼저 정한다. |
| summon_candidate | H #h_gacha 또는 G BAR.id=sum | 홈 뽑기와 전투 뽑기·합성은 다른 슬롯. 선택한 슬롯 하나의 그림으로 적용; 버튼 동작/비용 불변. |

전투 버튼은 DOM이 아니라 **G `drawBar()`**다. `BAR.id=sum`은 `u_rw_gift`를 `(b.x+24,b.y+21)`,28px로 그리고 `smartSum()`으로 간다(G:1422,1474). `BAR.id=myth`는 `u_rw_crown`,18px이고 `recipePanel()`로 간다(G:1426,1474). v3 보고의 drawBtn 표현보다 이 실제 함수명을 사용한다.

| ArtPack 보상 후보 | 현재 키 | 연결 시 범위 |
| --- | --- | --- |
| reward_coin | u_rw_coin | u_rw_coin은 전투 코인과 일부 진주 UI에서 공유한다. home 진주는 gxSrc(ic_currency_pearl,u_rw_coin) 별도 연결점이 있음. |
| reward_gem | ui_gem | 보석 아이덴티티 범위에서 교체 |
| reward_ticket | ui_ticket | 일반/고급은 같은 키+색 필터. 홈 뽑기 메뉴까지 영향을 준다. |
| reward_gift | ui_gift, u_rw_gift | HTML gift와 전투 sum 그림은 서로 다른 키이다. |
| reward_chest | 미확정 | 상자 보상 수령 renderer는 이 범위에서 확정하지 않음. |

홈 진주에는 이미 `gxSrc("ic_currency_pearl","u_rw_coin")`가 있다(H:48). 코인 그림 하나를 모든 재화에 덮어 씌울 필요가 없다.

## 4. 공용 패널과 버튼: 이미지 키가 아니라 CSS 자리

H `show(html,key)`는 `<div class="pn"><button id="xb" class="xb">…` 구조를 매번 만든다(H:24). `.pn` 자체에 이미지 로더 키는 없다. 배경/테두리 장식 CSS로 연결하고, 제목·버튼 텍스트·스크롤·클릭 ID는 그대로 둔다.

| 후보 | 실물 WebP | 실제 자리 | R02 slice TRBL | 필요한 연결 |
| --- | --- | --- | --- | --- |
| panel_main | 792×455 | .pn | 145,180,85,180 | 반응형 max-height와 overflow:auto 유지. R02 slice 사용 시 padding과 border 두께를 현재 화면에서 맞춘다. |
| label_dark | 688×218 | .pn h2 | 65,100,65,100 | 제목은 live text. 그림은 배경 장식만; title 텍스트가 그려진 이미지로 대체하지 않는다. |
| panel_inset | 693×300 | selected inner content group of .pn | 60,65,60,65 | 어느 묶음을 inset으로 감쌀지 class를 정해야 함. 모든 .row를 무차별 교체하지 않는다. |
| button_teal | 627×267 | .b.mint (scoped) | 70,145,70,145 | 버튼의 live label/disabled/focus/click target 보존. 기존 h_go orange border-image slice는 재사용 불가. |
| button_amber | 623×249 | .b.yel (scoped) | 65,135,65,135 | R02 manual slice를 사용하되 작은 row button에서 잘림 확인. |
| button_close | 255×252 | #ov .pn #xb.xb | 없음 | 최종 CSS는 40×40 !important. 닫기 ID·aria-label·bind의 표시/숨김을 유지. |

R02 slice는 수동 추정값이고 그 팩 자체도 device test를 주장하지 않는다. `.pn`은 가변 높이/overflow:auto다. 큰 패널 전체를 단순 늘리기보다 slice와 안쪽 padding을 맞춘다. 기본 .b는 min-height48, row 버튼은40, 탭은 min-height40/min-width44이고, 닫기 최종 규칙은 **40×40 !important**다. `h_go`는 기존 `ui_btn_orange.webp` 전용 `62 140 62 190` slice를 이미 쓰므로 새 패널/버튼의 slice와 섞지 않는다(I:327,342).

ArtPack_A01의 panel_plain/arch/shop/curtain, 버튼 4종·탭 2종은 같은 기존 자리에 쓸 수 있는 다른 외형 후보다. CommonPanels와 동시에 겹쳐 적용할 별도 기능은 아니다. 패널별 우선 외형을 정한 후 scoped CSS로 적용한다.

## 5. 등급 프레임: 캐릭터 장비 8칸에 연결

정확한 자리는 **C `heroPanel("eq")`의 tile(e)**다(C:34). `it = eqInv().find(i => i.u === M.eq[e.id])`에서 **`it.g`**를 읽어 `.eqt`를 만든다. DOM ID는 `es_helm, es_shield, es_shoes, es_gloves, es_cape, es_ring, es_brace, es_neck`이고, 현재 `GC[it.g]`가 `--gc` 색으로 쓰인다(EQ:2–10, I:233–235).

| g | 등급 | 현재 색 | R06 Runtime의 실제 파일 |
| --- | --- | --- | --- |
| 0 | 평범 | #8f9cab | assets/grade_frames_r06/g0_128.webp |
| 1 | 비범 | #3d9bff | assets/grade_frames_r06/g1_128.webp |
| 2 | 진귀 | #22b573 | assets/grade_frames_r06/g2_128.webp |
| 3 | 영웅 | #a35cff | assets/grade_frames_r06/g3_128.webp |
| 4 | 전설 | #ffb000 | assets/grade_frames_r06/g4_128.webp |
| 5 | 신수 | #f0386b | assets/grade_frames_r06/g5_128.webp |
| 6 | 천상 | #2aa8ff | assets/grade_frames_r06/g6_128.webp |
| 7 | 개천 | #ff8a1a | assets/grade_frames_r06/g7_128.webp |
| 8 | 태극 | #c8323c | assets/grade_frames_r06/g8_128.webp |

`assets/grade_frames_r06/gN_128.webp`는 후보 팩이 제안한 경로이며 v3 native loader 키는 아니다. 해당 파일을 공급한 뒤 `av(fullPath)`로 CSS 배경 URL을 만들거나 별도 그림 속성을 부여한다. `.eqt`의 현재 76×62 영역 안에 장식으로 놓고 `.ei` 아이콘, `.el` 강화치, `.eg` 등급·빈 슬롯 이름, 선택/알림 표시와 `es_*` 클릭을 보존한다. 로딩 실패/빈 슬롯은 기존 CSS가 남는다.

| 팩 | 차이/역할 |
| --- | --- |
| NyamNyam_Equipment_UI_R01.zip | 6色 frame +7 slot symbols; frame center opaque per manifest; not a transparent overlay. No numeric grade binding. |
| NyamNyam_Frame_Overlay_R02.zip | 6色×64/128 center aperture overlays; manual aperture; not all9grades; alternative raw materials |
| NyamNyam_Grade_Frames_R04.zip | g0–8 ×64/128; numeric grade mapping; equipment tile .eqt |
| NyamNyam_Prestige_Frames_R06.zip | g0–8 ×64/128; revised9grade candidates; runtime pack is128WebP subset |
| NyamNyam_R06_Runtime_Handoff.zip | same9WebP128; exact byte-identical subset, not9new designs |

Equipment_UI_R01 슬롯 그림은 head→helm, gloves→gloves, feet→shoes는 기존 자리와 대응한다. accessory는 ring/brace/neck 3칸 중 어떤 표시로 쓸지 선택이 필요하다. weapon/body/bag는 현재 EQS에 같은 장비칸이 없다. 현재 8칸에 맞지 않는 그림 때문에 새 장비 시스템을 만들지 않는다.

**유닛 카드와 등급 배지는 별도 자리**다. H `cardHTML`의 .ucard와 .cardbig는 3:4(큰 카드는150×200)이고, `gBadge`는18–20px의 `rank_badge_*` 전용 자리다. 사각 장비프레임을 배지 키나3:4 카드에 그대로 덮는 것은 맞지 않는다. 카드용 적용은 별도 비율/크롭 설계가 필요하다.

## 6. 맵 index 1·8: 서로 다른 두 팩

| 팩 | 바이트 | SHA-256 | 대상/내용 |
| --- | --- | --- | --- |
| ART2_map_corner_candidates.zip | 89021 | b0ad16313bfc23f1f7a38d2195e6077f82b4adb6d49c67278435620a75ce6913 | index1·8 /4원화×56·84 |
| NyamNyam_Map_Corner_Decor_R01.zip | 54888 | d2dfbff2baea37b2489db062ccc6db09988857fc1d0255eabb5917823ec91473 | 전체10맵 제안 /4generic128그림+native refs |

현재 G `drawBg()` 끝에는 모든 맵에 같은 두 그림이 있다(G:1200). **왼쪽 coral1 중심(24,74),box28; 오른쪽 shell 중심(376,74),box26**이다. `mapOf(r)=min(9,floor((r-1)/100))`이고 MAPS[1]은 사과 과수원(101–200R), MAPS[8]은 눈꽃 체리 설산(801–900R)이다(G:292,D:321–332).

| index / 맵 | 왼쪽 | 오른쪽 | 연결 |
| --- | --- | --- | --- |
| 1 사과 과수원 | mapcorner_orchard_tree_84.webp | mapcorner_orchard_bush_84.webp | ART2의 기존 두 모서리 전용 후보 |
| 8 눈꽃 체리 설산 | mapcorner_snow_tree_84.webp | mapcorner_snow_crystal_84.webp | ART2의 기존 두 모서리 전용 후보 |

84 variant는 최장변28logical×3 배율을 커버하고56은×2 후보다. 84 이미지도 각각75×84/84×69/71×84/84×78로, 전부84정사각이 아니다. 기존 fitImg의 최장변 맞춤·중앙 앵커를 유지한다. 다른8맵과 누락/로딩실패 시 기존 coral/shell은 그대로 두는 분기가 가장 좁은 반영이다. `DECO` 구매 물품이나 충돌/path 데이터에 넣지 않는다.

Runtime `Map_Corner_Decor_R01`은 별도 환경원화에서 온 대안이다. index1에 wood_fence+**고정 th_fruit_6(사과)**, index8에 crystals+**고정 th_fruit_2(체리)**를 제안하며, 다른 맵도 바꾼다. 동봉 map-corner-decor.js는 selector/draw/clear 모듈이지만 v3에 설치되지는 않았다. 이 보고에서 그 모듈의 동봉 검수112건을 재실행한 것으로 세지 않는다. `f6/f2`로 읽으면 사용자의 테마가 달라져 과일도 바뀌므로 고정 `av("a/th_fruit_N.webp")`가 필요하다.

**ART2와 Runtime 팩은 출처·해시·그림·대상범위가 다르다.** 이름이 비슷하다고 합치거나 두 후보를 같은 모서리에 겹치지 않는다. 요청된 index1·8에 직접 맞는 ART2를 우선 연결안으로 제시한다. 이는 소스 적합성 판단이며 실제 화면 미관 검증을 대신하지 않는다.

## 7. LowerTier 14유닛 /16그림의 실제 사건 연결

중요: 대상14개 모두 최종 `UNOP=true`다. `unitTick`은 `s.img=null`을 넣고, `drawShots`는 **`us_<unit>` 4×2 시트의 cell6**을 그린다(G:549,551,1348). 탄착은 **같은 시트 cell7**이다(G:556). manifest의 legacy `u_jbc0`, `fx_bubble`, `fx_spark`나 U.p는 실제 일반탄 경로가 아니므로 그것을 교체하면 신작 그림이 나오지 않는다.

| 유닛 / 등급 | 팩 / 후보 | 실제 기존 사용처 | 실물크기 / pivot |
| --- | --- | --- | --- |
| u05 바나나 부메랑 / 비범 | R04 / u05_banana_boomerang | cell(us_u05,2,1,4,2): sheet cell6 | 64×64 / [32, 32] |
| u06 물뿌리개 코끼리 / 평범 | R03 / u06_water_droplet | cell(us_u06,2,1,4,2): sheet cell6 | 64×64 / [32, 32] |
| u07 호두까기 수달 / 평범 | R03 / u07_walnut_cluster | cell(us_u07,2,1,4,2): sheet cell6 | 64×64 / [32, 32] |
| u08 프로펠러 비둘기 / 평범 | R02 / u08_blueberry_projectile | cell(us_u08,2,1,4,2): sheet cell6 | 64×64 / [32, 32] |
| u12 옥수수 개틀링 / 비범 | R01 / u12_popcorn_projectile | cell(us_u12,2,1,4,2): sheet cell6 | 64×64 / [32, 32] |
| u14 민트초코 펭귄 / 비범 | R01 / u14_ice_shard | cell(us_u14,2,1,4,2): sheet cell6 | 64×64 / [32, 32] |
| u15 수박바 곰돌이 / 평범 | R05 / u15_watermelon_slam_contact | us_u15 sheet cell7 | 128×96 / [64, 48] |
| u16 꿀단지 날다람쥐 / 비범 | R04 / u16_honey_contact_splash | us_u16 sheet cell7 | 128×80 / [64, 62] |
| u16 꿀단지 날다람쥐 / 비범 | R04 / u16_honey_pool_surface | Canvas ellipse radius26,10 color#ffc23d | 128×48 / [64, 24] |
| u19 캔디케인 여우 / 진귀 | R02 / u19_candy_projectile | cell(us_u19,2,1,4,2): sheet cell6 | 64×64 / [32, 32] |
| u21 바나나 쌍검 원숭이 / 진귀 | R05 / u21_banana_blade_arc | us_u21 sheet cell7 | 128×80 / [64, 40] |
| u28 연금술사 까마귀 / 영웅 | R06 / u28_poison_bubble | cell(us_u28,2,1,4,2): sheet cell6 | 64×64 / [32, 32] |
| u28 연금술사 까마귀 / 영웅 | R06 / u28_poison_puff | us_u28 sheet cell7 | 128×96 / [64, 48] |
| u29 드릴 두더지 / 영웅 | R06 / u29_ground_contact | us_u29 sheet cell7 | 128×96 / [64, 48] |
| u37 믹서기 탱크 / 전설 | R07 / u37_juice_vortex_glow | efx: us_u37 cell7; also SI/skPop sk_vortex | 160×128 / [80, 64] |
| u39 모래시계 부엉이 / 전설 | R07 / u39_stop_clock_glow | sk_stop via bigSk, first3 monster locations | 160×128 / [80, 64] |

모든16개는 정적1프레임 WebP다. 전용 새 키 제안은 **`a/<candidate_id>.webp`**이며 현재 native 키가 아니다. 기존 시트의 캐릭터/승인 모션은 보존하고, 해당 위치에 그리는 그림만 별도 키로 선택한다. 명시적 s.img를 가진 다른 스킬/효과는 이 분기에 넣지 않는다. 14유닛 모두 native a/와 b/ 시트가 존재하며 해당 Git blob도 JSON에 기록했다. 실제 선택은 skinNm 및 AV 조건을 따른다. 새 키는 자동지연 로딩 prefix에 해당하지 않으므로 전용 preload 또는 AOVR+gxIm 연결과 기존 그림 fallback이 필요하다.

| 구분 | 정확한 함수/사건 | 유지해야 할 값 |
| --- | --- | --- |
| 투사체8개 | G unitTick→drawShots(1348), s.img가 없는 기존 시트 분기에서 s.k별 그림 선택 | s.x/s.y/s.ang, 탄수·속도·충돌 그대로. 이 8종 일반탄 s.sz26, 기존 추가발사 proc탄24; 원본 시트는×1.3로 그림. 단순 s.img 설정만으로는 회전 안 됨. |
| 접촉5개 | G hitShot→hitfx0(556)→fx(391)→drawFx(1368) | 실제 hit 좌표와 .3초. radius가 있는 경우 현재 r×1.6 그림 크기; 피해범위는 기존 그대로. |
| u16 웅덩이 | G pool 생성562 / drawBg1198 / 시간·slow668,677 | ppos(p.p)+(0,6),52×20, alpha=min(1,t)×.6. 현재 pool 유닛은 u16 한 개. |
| u37 소용돌이 | castGen sig→castSkill vortex727→efx(tg,140) | 실제 목표 tg 한 점. 기존 pull/slow/damage/GR 호출 보존. rain 일반스킬에는 적용하지 않음. |
| u39 시간정지 | castGen sig→castSkill stop726→bigSk386 | 기존 first3 targets80px/.7s. 한 번 표시 후보는 단일 앵커를 명시; stop3초/보스1.5초·무피해 보존. |

앵커 조정이 특히 필요한 것은 u06의 우상향 물방울, u14의 좌상향 얼음, **u16 splash의 하단 pivot(64,62)**이다. 가운데 fitImg만 사용하면 u16 splash가 접촉점에서 어긋난다. u19의 chain secondary fx_spark는 원본 탄과 다른 경로이고, u28 poison_puff는 접촉1회이며 지속 피해 지역이 아니다. u29는 기존 실제 under 타격에만 붙인다.

u37의 `skPop(sk_vortex,…,all)`은 좌표 인자를 주어도 list가 있으면 처음3마리로 분산한다(G:387). 실제 목표점 후보는 **`efx(tg,140)`**에서 연결해야 한다. u39는 현재 전역 1회 표시 슬롯이 없으므로 R07의 의도에 맞는 단일 표시 앵커를 기존 stop 사건 안에서 정한다. 어떤 경우도 스킬 상태·탄수·피해·새 타이머/RNG를 자산 때문에 추가할 필요가 없다.

## 8. 바로 진행 가능한 연결과 별도 시각 선택

1. **기존 키 공급:** 메뉴10종, 보석 등 의미가 확정된 기존 아이콘. 파일을 선택하고 AOVR 또는 동일 native URL 공급으로 연결한다.
2. **기존 자리에 제한된 그림 어댑터:** h_gacha/h_deco/캐릭터 탭, 공용패널 장식, .eqt 프레임, map1·8 모서리, per-unit projectile/contact, 기존 u16 pool, u37 실제 vortex target. 기존 handler·게임값을 그대로 사용한다.
3. **시각 설계 선택:** 한 도감 자리의 codex/hall 대안,3:4 카드에 사각frame을 쓰는 비율, inset 영역 선택, u39 1회 표시 앵커, flour_sack/oven_timer 의미. 기존 UI만으로 확정되지 않는 항목을 자동으로 새 기능/화면에 연결하지 않는다.

이 연결표는 game.js 단일 작성자에게 정확한 앵커를 전달하기 위한 자료다. 본 검토는 원격 쓰기나 게임 수정 없이 끝냈다. 승인된 u59 포효/해일·다른 승인 모션, 가격/소유권/저장, 피해/타겟/난수는 이 자산 연결의 변경 대상이 아니다. Asset2의 ART2_033/034/035_036 음식 발판 팩은 별도 용도이며 이 모서리/VFX 슬롯에 섞지 않는다.

기계 판독용 전체 파일명·크기·SHA-256·캔버스·pivot·proposed loader key는 [slot-map.json](slot-map.json)에 있다. 원문 팩의 pending/candidate 표시는 그 문서의 상태로 보존했다. 이를 신규 사용자 승인 요청이나 이미 완료한 배포 주장으로 바꾸지 않았다.
