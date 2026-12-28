# T008 · 09 스킬 VFX 인벤토리 R01 — 2026-12-10 08시 회차

발주: [07:41 총괄 지시](../mailbox/web-claude/20261210-0741_director_T-20261207-008_art-combat-owner-execute.md), [08:41 안건](../decisions/20261210-0841-art-combat-owner-R01.md). 기존 C11/09 담당의 **읽기 전용 인벤토리**, 신규 작업판·코드·시각 승인 아님. 기준은 공개 동기 v65 `25bc920caf7dcc0159e7d68bfeac1714ff70d518`의 data.js 97660a814086a6bb8d05225a3fa63acafef674cf, game.js 357da766d835f6453ecd55e4321222c1c30d806d, assetlink.js 77690f1f87b3b1e1b6f5d2adbe845cd38c40d9d7; 비공개 src/live 레지스트리 9e624a4a70bcca471704f2a5cd5df7509e2c672d (v101 기준 장식), SOURCE-200 장부 da09a859abafdbec554c525689ce75ab37693746 (v36), 승인 원본 색인 bea1a6f1a7b72599c633fe54226429241f54b29e. 실제 최신 실행 아티팩트의 동일성 미확인. 소스 키·장부 참조는 실물 디코드/승인/런타임 사용 확인과 다르다.

정적 UD 65행에서 BROKEN u17, u31, u34, u36, u38 5행 제외 → 60행. 이 중 u65는 채택 취소/제작 금지로 분리(그 외 59행은 데이터상 정의, 개별 획득 가능성 전수 미검증). NEWU 98종 REMAKE 제외. 등급별 정의 수 g0:8, g1:8, g2:7, g3:6, g4:7, g5:6, g6:7, g7:7, g8:4. 최종 REG 기준, 구 설계 문서의 등급명으로 덮어쓰지 않음. 스킬은 원문 genSkills의 슬롯 선택 순서를 V8에서 재현(난수 sort 구현 의존), 수치/새 효과 변경 없음. P=proc, A=act, S=aura, U=ult. 시그니처 표시와 실제 발동은 별개. PASDROP은 과거 role 생성 후 삭제된 선언 패시브이며 별도 sigTick/sigPre/sigPost 존재 가능. c6=4×2 시트의 열2행1(0부터); p는 기존 대체키, 실제 선택은 UNOP/raw/cannon/로더 조건에 따름. prefetch 및 구 레지스트리 main은 실제 게임에서 발동·로드되었다는 증거 아님.

| ID | 등급·이름 | role/sp | pas 선언 | 생성 슬롯(순서) | 전달 키 후보/현재 대체 | 접촉 전용 | SKPRE | 기존 registry 참조 | 모션/승인 보존 경계 | 후속 |
|---|---|---|---|---|---|---|---|---|---|---|
| u02 | 0 체리 쌍둥이 | boss/single | — | P:crit | us_u02 c6 / fx_heart | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 공용/시트 우선; 결손 미확정 |
| u06 | 0 물뿌리개 코끼리 | ctrl/slow | — | P:poison | us_u06 c6 / fx_drop / lt_u06_water_droplet.webp | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 전용 파츠 재사용; 결손 확인 전 제작 금지 |
| u07 | 0 호두까기 수달 | mob/aoe | — | P:chain | us_u07 c6 / u_jbc0 / lt_u07_walnut_cluster.webp | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 전용 파츠 재사용; 결손 확인 전 제작 금지 |
| u08 | 0 프로펠러 비둘기 | mob/aoe | — | P:chain | us_u08 c6 / fx_bubble / lt_u08_blueberry_projectile.webp | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 전용 파츠 재사용; 결손 확인 전 제작 금지 |
| u09 | 0 냄비뚜껑 병아리 | ctrl/stun | — | P:frost | us_u09 c6 / fx_star | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 공용/시트 우선; 결손 미확정 |
| u10 | 0 우쿨렐레 개구리 | sup/single | auraSpd | P:splash | us_u10 c6 / fx_heart | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 공용/시트 우선; 결손 미확정 |
| u15 | 0 수박바 곰돌이 | mob/aoe | — | P:burn | us_u15 c6 / f10 | lt_u15_watermelon_slam_contact.webp | — | — | 개별 승인 모션 원본 대조 미완 | 기존 전용 파츠 재사용; 결손 확인 전 제작 금지 |
| u20 | 0 클로버 아기양 | sup/single | coinKill | P:crit | us_u20 c6 / fx_star | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 공용/시트 우선; 결손 미확정 |
| u01 | 1 딸기 펜서 | boss/single | — | P:bossx / P:exec | us_u01 c6 / f0 | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 공용/시트 우선; 결손 미확정 |
| u03 | 1 블루베리 궁수 | mob/multi | — | P:chain / P:burn | us_u03 c6 / u_ic2_drop | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 공용/시트 우선; 결손 미확정 |
| u04 | 1 완두콩 저격수 | boss/snipe | — | P:exec / P:armor | us_u04 c6 / fx_spark | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 공용/시트 우선; 결손 미확정 |
| u05 | 1 바나나 부메랑 | mob/pierce | — | P:splash / P:chain | us_u05 c6 / fx_spark / lt_u05_banana_boomerang.webp | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 전용 파츠 재사용; 결손 확인 전 제작 금지 |
| u12 | 1 옥수수 개틀링 | boss/single | — | P:armor / P:bossx | us_u12 c6 / u_jbc0 / lt_u12_popcorn_projectile.webp | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 전용 파츠 재사용; 결손 확인 전 제작 금지 |
| u13 | 1 아보카도 방패곰 | ctrl/push | — | P:stun / P:frost | us_u13 c6 / fx_puff | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 공용/시트 우선; 결손 미확정 |
| u14 | 1 민트초코 펭귄 | ctrl/freeze | — | P:stun / P:poison | us_u14 c6 / u_ic2_drop / lt_u14_ice_shard.webp | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 전용 파츠 재사용; 결손 확인 전 제작 금지 |
| u16 | 1 꿀단지 날다람쥐 | ctrl/pool | — | P:frost / P:stun | us_u16 c6 / u_st_drop | lt_u16_honey_contact_splash.webp | — | — | 개별 승인 모션 원본 대조 미완 | 기존 전용 파츠 재사용; 결손 확인 전 제작 금지 |
| u18 | 2 토스터 강아지 | boss/pen | — | P:crit / P:exec / A:beam | us_u18 c6 / f6 | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 공용/시트 우선; 결손 미확정 |
| u19 | 2 캔디케인 여우 | mob/chain | — | P:splash / P:burn / A:nova | us_u19 c6 / fx_spark / lt_u19_candy_projectile.webp | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 전용 파츠 재사용; 결손 확인 전 제작 금지 |
| u21 | 2 바나나 쌍검 원숭이 | mob/aoe | — | P:multi / P:splash / A:nova | us_u21 c6 / fx_spark | lt_u21_banana_blade_arc.webp | — | — | 개별 승인 모션 원본 대조 미완 | 기존 전용 파츠 재사용; 결손 확인 전 제작 금지 |
| u22 | 2 파인애플 록스타 | mob/chain | — | P:multi / P:burn / A:nova | us_u22 c6 / fx_spark | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 공용/시트 우선; 결손 미확정 |
| u25 | 2 선인장 건슬링거 | boss/single | — | P:bossx / P:exec / A:beam | us_u25 c6 / fx_star | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 공용/시트 우선; 결손 미확정 |
| u27 | 2 도넛 바퀴 고릴라 | mob/multi | — | P:burn / P:chain / A:nova | us_u27 c6 / fx_star | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 공용/시트 우선; 결손 미확정 |
| u30 | 2 종이비행기 생쥐 | mob/multi | — | P:multi / P:chain / A:nova | us_u30 c6 / fx_fire | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 공용/시트 우선; 결손 미확정 |
| u11 | 3 고추 닌자 | mob/burn | — | P:splash / P:burn / A:nova / A:beam | us_u11 c6 / fx_fire | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 공용/시트 우선; 결손 미확정 |
| u24 | 3 사이보그 사마귀 | boss/armorBreak | — | P:exec / P:armor / A:beam / A:nova | us_u24 c6 / fx_spark | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 공용/시트 우선; 결손 미확정 |
| u26 | 3 장수풍뎅이 기사 | mob/pierce | — | P:burn / P:splash / A:nova / A:freeze | us_u26 c6 / fx_puff | 기존 hit | — | — | 개별 승인 모션 원본 대조 미완 | 기존 공용/시트 우선; 결손 미확정 |
| u28 | 3 연금술사 까마귀 | mob/poison | — | P:chain / P:splash / A:nova / A:beam | us_u28 c6 / fx_bubble / lt_u28_poison_bubble.webp | lt_u28_poison_puff.webp | — | — | 개별 승인 모션 원본 대조 미완 | 기존 전용 파츠 재사용; 결손 확인 전 제작 금지 |
| u29 | 3 드릴 두더지 | ctrl/under | — | P:poison / P:frost / A:freeze / A:nova | us_u29 c6 / fx_puff | lt_u29_ground_contact.webp | — | — | 개별 승인 모션 원본 대조 미완 | 기존 전용 파츠 재사용; 결손 확인 전 제작 금지 |
| u33 | 3 단풍 쿵푸 판다 | mob/pierce | — | P:splash / P:chain / A:sig→wave / A:buff | us_u33 c6 / fx_fire | 기존 hit | — | sig:sk_wave.webp | 개별 승인 모션 원본 대조 미완 | 기존 공용/시트 우선; 결손 미확정 |
| u35 | 4 인형뽑기 골렘 | boss/single | — | P:bossx / P:crit / A:sig→claw / A:line / S:aboss | us_u35 c6 / fx_star | 기존 hit | — | sig:sk_claw.webp | 개별 승인 모션 원본 대조 미완 | 기존만 보존/직접 결재 전 변경 금지 |
| u37 | 4 믹서기 탱크 | mob/aoe | — | P:chain / P:multi / A:sig→vortex / A:rain / S:aatk | us_u37 c6 / f8 | 기존 hit | — | sig:sk_vortex.webp | 개별 승인 모션 원본 대조 미완 | 기존만 보존/직접 결재 전 변경 금지 |
| u39 | 4 모래시계 부엉이 | sup/single | gSlow | P:splash / P:coin / A:sig→stop / A:rain / S:aspd | us_u39 c6 / fx_star | 기존 hit | — | sig:sk_stop.webp | 개별 승인 모션 원본 대조 미완 | 기존만 보존/직접 결재 전 변경 금지 |
| u48 | 4 찻주전자 지니 | sup/single | discount | P:splash / P:crit / A:sig→wish / A:rain / S:aspd | us_u48 c6 / fx_heart | 기존 hit | — | sig:sk_wish.webp | 개별 승인 모션 원본 대조 미완 | 기존만 보존/직접 결재 전 변경 금지 |
| u49 | 4 디스코 오렌지 | sup/chain | gSpd | P:coin / P:crit / A:sig→disco / A:rain / S:aspd | us_u49 c6 / f3 | 기존 hit | sk_buff, sk_disco, sk_dome, sk_u51, sk_u51b, sk_u52 | sig:sk_disco.webp | 개별 승인 모션 원본 대조 미완 | 기존만 보존/직접 결재 전 변경 금지 |
| u50 | 4 티백 잠수부 | sup/aoe | coinKill | P:crit / P:coin / A:sig→flood / A:rain / S:aspd | us_u50 c6 / u_st_drop | 기존 hit | — | sig:sk_flood.webp | 개별 승인 모션 원본 대조 미완 | 기존만 보존/직접 결재 전 변경 금지 |
| u52 | 4 망고 앵무새 | boss/single | — | P:crit / P:bossx / A:sig→mango / A:line / S:aboss | us_u52 c6 / f4 | 기존 hit | sk_u52, sk_u52b | sig:sk_u52b.webp | 개별 승인 모션 원본 대조 미완 | 기존만 보존/직접 결재 전 변경 금지 |
| u23 | 5 칠리 화룡 | mob/burnAoe | — | P:chain / P:burn / A:nova / A:rain / S:aatk / U:meteor | us_u23 c6 / fx_fire | 기존 hit | sk_chili | meteor:us_u23.webp | 기존 각성/본체 보호 | 기존만 보존/직접 결재 전 변경 금지 |
| u32 | 5 달빛 여우 무녀 | sup/single | gCrit (PASDROP) | P:coin / P:mana / A:sig→beam / A:rain / S:aspd / U:bless | us_u32 c6 / fx_star | 기존 hit | — | sig:sk_beam.webp, bless:sk_buff.webp | 개별 승인 모션 원본 대조 미완 | 기존만 보존/직접 결재 전 변경 금지 |
| u40 | 5 성기사 라이온 | sup/aoe | gDmg | P:splash / P:mana / A:sig→cross / A:rain / S:aspd / U:bless | us_u40 c6 / fx_star | 기존 hit | — | sig:sk_cross.webp, bless:sk_buff.webp | 개별 승인 모션 원본 대조 미완 | 기존만 보존/직접 결재 전 변경 금지 |
| u46 | 5 은하수 고래 샤먼 | sup/aoe | mergeMana | P:coin / P:crit / A:sig→meteor / A:rain / S:aspd / U:bless | us_u46 c6 / fx_star | 기존 hit | — | sig:sk_meteor.webp, bless:sk_buff.webp | 개별 승인 모션 원본 대조 미완 | 기존만 보존/직접 결재 전 변경 금지 |
| u47 | 5 과수원 거신 | boss/aoe | bossStun | P:bossx / P:crit / A:sig→quake / A:line / S:aboss / U:judg | us_u47 c6 / fx_puff | 기존 hit | — | sig:sk_quake.webp, judg:us_u47.webp | 개별 승인 모션 원본 대조 미완 | 기존만 보존/직접 결재 전 변경 금지 |
| u54 | 5 딸기 아기주작 | mob/burn | auraDmg (PASDROP) | P:chain / P:multi / A:sig→berry / A:rain / S:aatk / U:meteor | us_u54 c6 / fx_fire | 기존 hit | sk_tornado | sig:sk_tornado.webp, meteor:us_u54.webp | 개별 승인 모션 원본 대조 미완 | 기존만 보존/직접 결재 전 변경 금지 |
| u41 | 6 벚꽃 구미호 | sup/single | gSpd (PASDROP) | P:crit / P:coin / A:sig→orbs / A:rain / S:aspd / U:bless / U:judg | us_u41 c6 / fx_heart | 기존 hit | sk_kumiho | sig:sk_kumiho_orb.webp, bless:sk_buff.webp, meteor:us_u41.webp | R02 기존 작업 보존 | 기존만 보존/직접 결재 전 변경 금지 |
| u45 | 6 심해 크라켄 | mob/aoe | gSlow (PASDROP) | P:multi / P:chain / A:sig→tentacle / A:rain / S:aatk / U:meteor / U:bless | us_u45 c6 / fx_bubble | 기존 hit | sk_kraken, sk_tent | sig:sk_kraken.webp, meteor:us_u45.webp, glacier:us_u45.webp | 촉수4연타·surf R2 및 본체 보존 | 기존만 보존/직접 결재 전 변경 금지 |
| u51 | 6 수정 꼬리여우 | boss/aoe | bossDmg (PASDROP) | P:exec / P:crit / A:sig→crystal / A:line / S:aboss / U:judg / U:glacier | us_u51 c6 / fx_star | 기존 hit | sk_crystal, sk_u51, sk_u51b | sig:sk_crystal.webp, judg:us_u51.webp, glacier:sk_u51b.webp | R02 기존 작업 보존 | 기존만 보존/직접 결재 전 변경 금지 |
| u53 | 6 슈거스노우 백호 | sup/single | gCrit | P:coin / P:crit / A:sig→sugar / A:rain / S:aspd / U:bless / U:judg | us_u53 c6 / fx_star | 기존 hit | sk_n01, sk_n01b | sig:sk_n01b.webp, bless:sk_buff.webp, glacier:us_u53.webp | T015 방향 승인 범위 보존 | 기존만 보존/직접 결재 전 변경 금지 |
| u55 | 6 말차떡 현무 | mob/aoe | gSlow | P:chain / P:burn / A:sig→matcha / A:rain / S:aatk / U:meteor / U:judg | us_u55 c6 / fx_splash | 기존 hit | sk_matcha, sk_n02 | sig:sk_matcha.webp, meteor:us_u55.webp, judg:us_u55.webp | 승인 모션 콘티 보존 | 기존만 보존/직접 결재 전 변경 금지 |
| u57 | 6 포도젤리 궁기 | boss/single | bossDmg | P:armor / P:bossx / A:sig→qiongqi / A:line / S:aboss / U:judg / U:bless | us_u57 c6 / fx_star | 기존 hit | sk_n03 | sig:sk_n03.webp, judg:us_u57.webp, meteor:us_u57.webp | 승인 본체·모션 참고/R01 보존 | 기존만 보존/직접 결재 전 변경 금지 |
| u58 | 6 오색양갱 기린 | sup/aoe | gSpd | P:crit / P:coin / A:sig→kirin / A:rain / S:aspd / U:bless / U:judg | us_u58 c6 / fx_star | 기존 hit | sk_n04 | sig:sk_n04.webp, bless:sk_buff.webp, meteor:us_u58.webp | 개별 승인 모션 원본 대조 미완 | 기존만 보존/직접 결재 전 변경 금지 |
| u43 | 7 흑요석 흑룡 | boss/pierce | gem | P:armor / P:crit / A:sig→breath / A:line / S:aboss / U:judg / U:bless | us_u43 c6 / fx_star | 기존 hit | — | sig:sk_obsidian.webp, judg:us_u43.webp, glacier:us_u43.webp | 외형·비행/브레스 참고 원본 보존 | 기존만 보존/직접 결재 전 변경 금지 |
| u44 | 7 신수 주작 | sup/burnAoe | gDmg (PASDROP) | P:crit / P:splash / A:sig→tornado / A:rain / S:aspd / U:bless / U:judg | us_u44 c6 / fx_fire | 기존 hit | — | sig:sk_tornado.webp, bless:sk_buff.webp, judg:us_u44.webp | 확대 날개 콘티 승인 보존 | 기존만 보존/직접 결재 전 변경 금지 |
| u56 | 7 아이스크림 천익사자 | sup/aoe | gDmg | P:coin / P:splash / A:sig→icewing / A:rain / S:aspd / U:bless / U:judg | us_u56 c6 / fx_star | 기존 hit | sk_u51, sk_u51b | sig:sk_u51.webp, bless:sk_buff.webp, judg:us_u56.webp | 개별 승인 모션 원본 대조 미완 | 기존만 보존/직접 결재 전 변경 금지 |
| u59 | 7 소다 청룡 | mob/aoe | auraSpd | P:chain / P:burn / A:sig→soda / A:rain / S:aatk / U:meteor / U:bless | us_u59 c6 / fx_star | 기존 hit | sk_n05 | sig:sk_n05.webp, meteor:us_u59.webp, bless:sk_buff.webp | 기상 사슬·낙뢰 강하 LOCK; 새 보드 2·3행 금지 | 기존만 보존/직접 결재 전 변경 금지 |
| u60 | 7 약과 도철 | sup/single | coinKill | P:crit / P:mana / A:sig→taotie / A:rain / S:aspd / U:bless / U:meteor | us_u60 c6 / fx_fire | 기존 hit | sk_n06 | sig:sk_n06.webp, bless:sk_buff.webp, meteor:us_u60.webp | 개별 승인 모션 원본 대조 미완 | 기존만 보존/직접 결재 전 변경 금지 |
| u61 | 7 먹빛 도올 | boss/single | bossDmg | P:armor / P:exec / A:sig→charge / A:line / S:aboss / U:judg / U:glacier | us_u61 c6 / fx_puff | 기존 hit | sk_n07 | sig:sk_n07.webp, judg:us_u61.webp, glacier:us_u61.webp | fault R2 및 기존 승인 원본 보존 | 기존만 보존/직접 결재 전 변경 금지 |
| u62 | 7 꿀비 응룡 | mob/aoe | gSlow | P:splash / P:chain / A:sig→honeyrain / A:rain / S:aatk / U:meteor / U:glacier | us_u62 c6 / fx_star | 기존 hit | sk_n08 | sig:sk_n08.webp, meteor:us_u62.webp, glacier:us_u62.webp | 2번 원형·꿀 R01 보존 | 기존만 보존/직접 결재 전 변경 금지 |
| u42 | 8 천둥 해태 신수 | boss/chain | bossDmg | A:nova / A:stunAll / A:nova / U:judg→heavenbolt | us_u42 c6 / fx_spark | 기존 hit | sk_haetae | judg:us_u42.webp | 외형·브레스 승인 방향 보존 | 기존만 보존/직접 결재 전 변경 금지 |
| u63 | 8 오색경단 황룡 | sup/aoe | gDmg | A:freeze / A:pull / A:stunAll / U:judg→dragonking | us_u63 c6 / fx_star | 기존 hit | sk_n09 | judg:us_u63.webp | 오색비검 콘티 및 R02/R03 보존 | 기존만 보존/직접 결재 전 변경 금지 |
| u64 | 8 은하솜사탕 혼돈 | mob/aoe | gCrit | A:rain / A:pull / A:rain / U:judg→chaos | us_u64 c6 / fx_star | 기존 hit | sk_n10 | judg:us_u64.webp | R01 선호 스토리보드 보존 | 기존만 보존/직접 결재 전 변경 금지 |
| u65 | 8 꿀태양 삼족오 | boss/aoe | bossDmg | A:rain / A:stunAll / A:rain / U:judg→sunfall | us_u65 c6 / fx_fire | 기존 hit | sk_n11, sk_n11c | judg:us_u65.webp | 채택 취소·원본만 보존 | 제작 금지 |

## 공통 사건·접점·지속·취소 계약 (행별 재사용)
- 기본: unitTick 실제 발사에서 cellC.x, cellC.y-10 및 실투사체를 읽는다. 본체 입/무기 등 개별 피벗은 승인 마커 전까지 미확정. assetlink PROJ 8개는 centered pivot, u05 회전, u06 -π/4 및 u14 -3π/4 원본 방향 보정, 나머지 현행 방향 유지. raw/cannon 제외. hitShot wrapper의 HIT 5개는 기존 장식(.35s, lowfx 제외)이며 현재 후처리 위치/실제 피해 여부를 반드시 08/11 사건과 대조. 무적/흡수/회피/밀침 이후 좌표를 자동으로 실제 피해 접점이라 간주 금지. 나머지 공용키/시트 존재와 픽셀 가독성은 미검증.
- P: 실제 피해·방어막·proc 적용·상태변화 로그에 귀속. 화상/독 틱은 시전 재생 금지. S/pas: 실제 수혜 대상과 활성/만료에만 지속 표식. A/U: castNext→castGen/castSkill 실제 선택 및 접촉; 일반 castGen은 us_ID c6(선/비) 또는 c7, SFX_OF(beam fx_spark, line fx_splash, nova fx_firework, rain sk_u52, freeze sk_u51, pull/glacier sk_u51b, stunAll fx_star, buff/bless sk_buff, judg/meteor fx_firework) fallback; 상태의 유효기간과 장식 시간 분리. 즉발 피해를 지연 연출로 바꾸지 않는다. u42/u63/u64/u65 ULT_CFG.sigLink 후보는 실제 코드 분기 확인, u65는 미제작. 6 motif 레지스트리(sakura, obsidian, abyss, snow, jelly, rainbow) 및 기존 g4+ 연출 전량 보존.
- u45: 기존 Ocean18/촉수 4 callback(180ms 간격)·surf; u61: fault/FoodFX; u59: Ocean18 wave 및 승인 잠금 보존; u57: 기존 deferRunVisual 경로. surf/fault R2 9/9 기술검사 재사용, 동일 수정 재제작 금지. 9종 잔여 궁극 설계(REMAINING-KITS-R1) 후보는 새 판정/제작 허가가 아님.
- 취소: runId/simulationEpoch/sourceInstanceId/eventId 귀속, 취소·사망·합성·장면변경·복귀 시 stale callback 재생 금지. 가로/세로 회전은 투영만, 1×/3× 전투시계·정지 기준. 기본/밀집/저효과는 동일 위험·피격·상태 필수 정보. HUD/유닛/중첩 가독성, 실제 범위 및 접촉과 일치. 13-2 동일 후보 실기 PASS 전 본편 적용 없음. [MOTION-CONTRACT](../units/MOTION-CONTRACT.md) 기존 08/11 접점 재사용.

## 신규 제작 차단/인계
Arena 01a25cb8-86e9 원본은 GitHub 검색 및 Dropbox 검색에서 해당 ID 결과 0; 원본/권리/스타일/개별 투명 파츠 미확보, 타 공방 작업과 중복 금지. 현 기준에서 확정된 g0~3 신규 결손 실물 ID 없음(자산 전수 디코드 아님). 전용 8+5 기존 매핑과 기존 R1/R2/R3 장부를 먼저 인수. 기존 승인/실패 파일 전부 유지, 4K 표시 목표와 실해상도 분리. 09 신규 이미지 0, 소스 변경 0, 실기 검수 0, 배포/비용 0. 본 인벤토리의 행/슬롯 수 및 원문 키 대조만 완료. 실제 최신 아티팩트/원본 및 필수 정보 회귀를 08/11/13-2 기존 경로에 연결. 별도 권한이나 사용자 결재 요청 없음.
