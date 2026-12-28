# 10 사운드·음악부 — 유닛 개성·역할별 타격음 독립 제안 R02
상태: **독립 제안·보완 요청 / 미합의 / 미적용**. 2026-12-09 19:17 KST 이후, T-20261207-008, 10 사운드·음악부. 대표 최종 결정권, 최신 [합동검수 관문](../library/00_스튜디오_운영/합동검수_관문_규칙.md), [전체 범위 공지](../mailbox/all/20261209-1848_web-claude_범위공지_전체화면보완.md), [DECISIONS](../DECISIONS.md) 적용. 기존 07:35 web-claude 직접 구현/통합/게시와 별도 QA·Codex 위임 구역 유지. 새 합의 없이 보호 원형, g4+, 스킬/타이밍·저장/경제/공개판 변경 금지. 신규 자체 합성은 격리 청음 시안만. 비용 표의 0원은 외부 지출/유료 API만 의미; 실제 인력·런타임 비용은 합의·측정 전 미정.

## 현행 근거와 한계
공개 app SW v64 및 G=app/game.js blob 357da766d835f6453ecd55e4321222c1c30d806d, app/data.js GN/UD/role flags 확인. G540~548 unitTick에서 동일 SFX.shot 호출, G554~573 hitShot의 aoe/burnAoe/pierce/chain/pool/poison/single 판정, slow/freeze/stun/burn/push/armorBreak 상태 적용, G609~620 hurt는 inv/흡수/회피 후 실제 HP 감소에서 SFX.crit 또는 SFX.hit. G626 kill에서 SFX.kill 공통. **역할 행동이 일부 존재하지만 소리 대부분은 공통 발사/공통 타격으로 수렴한다는 소스 근거**. 예: data.js u01 빠른 찌르기, u02 쌍권총 연사, u03 multi. 현재 게임 실제 청취와 최신 web-claude override 적용 미검증, 역할 변경·수치/보유·ID 변경 없음.
역할별 음향은 등급별 소환/성장 테마와 별개. 3음절의 밝은 공통 재질(나무/유리/간식 재질 추상화) 안에서 시간·스펙트럼·잔향·리듬을 바꿈. 단순 색/피치 바꾸기만으로 개성을 주장하지 않음. 동일 역할 g0에도 정확한 역할 cue, g4+의 위엄은 승인 고유기술에 별도 연결(대표 승인 대상). 기존 u63 등 보호 기술음/모션 타이밍 확정 전 변경 금지. 아래 값은 10의 합의용 시험 제안이며 02 판정 설계를 새로 확정하지 않는다.
## 10역할 비교 (독립안, 역할 식별자는 임시)
|역할 / 행동의 차이(02·11 확인)|청각 시그니처 및 제안 길이·볼륨·wall gap|실제 이벤트/경계 조건|필요 실물·다른 팀/우선도|
|---|---|---|---|
|1 속사 / 짧은 연속 사격, 실제 빠른 표적|rapid.mp3 95ms, 가벼운 나무 찍음+짧은 마찰, .14, 85ms|유효 접촉 1묶음당, 타격당 재생 금지; 빗나감/발사만 성공음0|08 짧은 접촉/반동,09 얇은 탄도,11 실제 burst ID; P1|
|2 강타 / 긴 준비 후 단일 강공|heavy.mp3 260ms, 175→49Hz 낙하 저음+금속성 중역, .24, 160ms|실제 강타 HP/방패 판정 시 1회; 예고와 타격 구분; 취소면 접촉0|08 준비/접촉 무게,09 굵은 충격; P1|
|3 마법 관통·연쇄 / 경로 통과·대상 연쇄|pierce.mp3 240ms, 상승하는 마찰+유리 타격·짧은 두번째 톤, .19,120ms|관통/연쇄 유효 hit-group당1; 각 점프 실제 판정일 때만 후속 cue 후보(최대2)·타수 없는 가짜 소리0|08 발사/경로,09 실제 타격별 표시,11 attack ID; P1|
|4 광역 폭발 / 모인 적 다수|blast.mp3 360ms, 둔탁한 압력파+퍼지는 마찰, .26,180ms|한 AoE 공격 확정 1회, 적 n마리에 n폭음 금지; 대상 없는 시전은 시각/준비만|09 실제 범위와 burst,08 힘전달; P1|
|5 보스 단일딜 / 우선표적 실제 보스|boss_focus.mp3 420ms, 금속 예비결+집중 저음·짧은 고역, .27,240ms|실제 보스 대상/보스 특효 발동에만 강조; 일반 적에선 강타/기본 cue, 보스 경고/처치와 다른 신호|02 상성·표적 정의,11 보스 여부,09 단일 집중; P1|
|6 둔화·빙결 제어 / 실제 제어 성공|control.mp3 290ms, 명료한 고역 두음 하강, .20,250ms|새 상태 적용 또는 유효 갱신(최대1); 면역·실패·이미 상태 유지에 얼림 성공음0, DOT 틱 무음|11 상태 적용 flag/면역,09 실제 둔화 링; P1|
|7 버프 지원 / 실제 아군 지원|support.mp3 390ms, 세 음 상승 장화음, .18,350ms|버프·자원 실제 변경 1그룹1회; 유지 중 지속음 금지, 회복 불필요/0 증분 무음|02 대상/중첩,08 시전 자세,09 실제 buff HUD; P1|
|8 방깎 디버프 / 방어 감소|armor_break.mp3 310ms, 단단한 금속 깨짐+저음, .21,220ms|armor/status 변화 확정에만; 방패 완전 흡수/회피/HP 타격과 별개. 대상 다수는 group1|11 기존 armorBreak 및 shield branch 구별,09 파편/아이콘; P1|
|9 소환·덫 / 설치·발동 행동|trap_summon.mp3 340ms, 낮은 고정음→두 개 짧은 탄성음, .19,280ms|설치/배치 확정에서 1회, 덫 발동은 실제 event에 별도 역할 타격. 유효 대상 없이 폭발음0. 현재 실제 역할 정의 미확정|02/11 새 역할 승인 선행,08 접지·설치,09 영역; P2|
|10 경제·보급 / 실제 재화·자원 제공|economy.mp3 320ms, 짧은 코인성 3음·낮은 강도 .16,500ms|실제 자원 증가/receipt1회, 틱당 최대1; 기존 보상음/구매 감사 중복 금지, 무료/유료 동일 신호|03 경제 명세,11 보급 event,07 수량; P1 조건부|
## 이벤트 계약 (새 판정 아님)
- 08/09/11 합의 후 기존 이벤트에 read-only AudioCue {runId, attackId, roleKey, phase, sourceUnitId, targetId, didDamage, didApplyStatus, isBoss, resultId, authoritativeTime} 전달. 명중·상태·자원 결과가 이미 확정된 경우만; 사운드가 전투 RNG 소비, 피해, 속도, 상태, 위치, 저장에 영향0. 기존 음향 RNG VR과 GR 분리 확인. roleKey는 02/D02 승인 아키타입으로 명시 매핑하며 태그/희귀도 추측 자동 배정 금지. 역할 모션·표적·상성 정의 미정이면 기존음 유지.
- 충돌 규칙: 동일 attackId+phase+effectClass 1회; 같은 공격의 AoE/연쇄 다중 피해는 요약 1회 우선, 타격과 치명타 중복 재생 금지(치명타는 주 cue 변형 후보); 중요 역할 정보 우선. 적의 회피·흡수·무적은 피해성공 큐와 별개. 지속 피해/지속 버프 tick당 발음0 원칙. 1/3배속은 이벤트 밀도만 바뀌고 소리 rate=1. 전역 동시발음 8(일반4/UI2/위험·핵심2 예약), 동일 공격 보조음 1~2, -1dBFS 목표는 기존 10-detail 시험안이며 전체 기기 믹싱 후 수정. 오래된 일반음만 15ms fade, 취소·홈·판종료·다른 run 재생/예약 폐기. no target/fail/decode 지연 cue 소급 금지.
- 승인된 기술 prepare/impact는 보호, 외부 샘플 금지. 다른 팀과 역할 매핑이 다르면 실제 행동 근거·선호 실험으로 수정. 전설 g4+ 역할/능력 변경은 합의안→대표 승인. 
## 실물
[assets/sfx-unit-identity-R02](../assets/sfx-unit-identity-R02/)에 역할별 독립 자체 합성 10 MP3 및 30초 동일 순서 몽타주, 편집 synthesize.js, manifest, README. 10 cue 31,104B + demo 240,768B = 271,872B, 32kHz mono 64kbps. 원본 PCM 11개 클리핑0; 10개 동시 onset+속사 추가1 모형 1배속 -9.65dBFS, 3배속 밀도 -10.06dBFS, 클리핑0. 이는 원본 PCM 산술 모델이며 MP3 재디코딩·실청·BGM 혼합·게임 실행·취소 검증 아님. 저장소 실제 등록 파일만 인계; 이번에 기존/새 테마 어느 것도 강제 교체하지 않음. 외부 녹음/기성 음악/유료 API 없음. 음색 선호·실제 역할 식별률 미확보.
## 근거 사전 (2026-12-09 조회; 수치/기능 근거와 가설 구분)
- S1 Heikkilä/Danso/Luck (2026-10-27) [PLOS One, DOI 10.1371/journal.pone.0361519](https://doi.org/10.1371/journal.pone.0361519), [PubMed](https://pubmed.ncbi.nlm.nih.gov/42945289/). 14연구, 6 메타분석; 소리 전체 긍정 경험 g=.48(95%CI .22~.74), 특정 자기선택 음악 조건 제외 .34(.18~.50); SFX 탐색 g=.46, 음악의 추가효과 불확실. 몰입·재미의 가능성이지 우리 매출/잔존/특정 음색의 인과 증명 아님.
- S2 Altmeyer et al. (CHI 2022) [DOI 10.1145/3491102.3517581](https://doi.org/10.1145/3491102.3517581). 음향 감정평가 N49, 과제 N317; 수행·즐거움·몰입 등 유의 효과 없고 긴장감만 차이. 반복 보상음이 재미를 보장한다는 주장에 대한 반례.
- S3 [Xbox XAG105 Audio accessibility](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/105), [IGDA 접근성 지침](https://igda-gasig.org/get-involved/sig-initiatives/resources-for-game-developers/sig-guidelines/), [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com/provide-separate-volume-controls-or-mutes-for-effects-speech-and-background-music/). Grounded의 분리 슬라이더, 음향 정보의 시각/촉각 대체, 동시 소음 완화. 공식 원칙이지 모바일 유저 표본/최적 수치 아님.
- S4 Riot [Clarity in League](https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/) (2021-03-12): 공격·기술 식별/중요도 계층/소음 감소. 전투 소리 방향의 근거; LoL 음원·캐릭터 모방 금지.
- S5 [Android haptics design principles](https://developer.android.com/develop/ui/views/haptics/haptics-principles) — 빈도·중요도·시청각 일치, keyclick 10~20ms 예시, 실제 actuator 잔향·기기차. 모든 기기에 10~20ms가 맞는다는 뜻 아님.
- S6 Dixon et al. (2015) [PMID 24198088](https://pubmed.ncbi.nlm.nih.gov/24198088/), 슬롯 시뮬레이터 N157/300회; 손실을 축하하는 소리가 결과 오인을 높인 조건. Scarfe et al. (2021) [PMID 32965629](https://pubmed.ncbi.nlm.nih.gov/32965629/) 두 실험에서도 손실 신호 조작 영향. **도박 연구를 게임 과금 효과로 전이하지 않음**; 오인·압박 방지에만 사용, 16의 규제 검토 별도.
- S7 [쿠키런: 킹덤 공식 음향 문제 도움말](https://cs-cookierunkingdom.devsisters.com/hc/en-us/articles/35126137453849-I-can-t-hear-any-music-or-sound-effects), [공식 사이트 MEDIA](https://www.cookierun-kingdom.com/)의 OST·Combat Sneak Peek 목록. 공식 음량/복구 안내 존재 확인. 동영상 직접 음향 재생/청취 미실시. 경쟁작 음원 채취/복제 없음.
- S8 내부 14 [리뷰 파일럿](14-review-mining-R02.md): 6게임 Apple 편의표본 n=20, 캐릭터 개성 6/20, 그래픽 5/20, 모션·컷신 2/20, 안정성 부정 3/20. 음향 취향에 대한 표본 통계 없음; 시각/기능 근거를 음색 선호율로 전환 금지. 07 추출 11작 구조(상태 10/11, 주행동 7/11) 별도 분모. 15 [영상·커뮤니티](15-video-community-R02.md): 공개 이미지 15개 직접 관찰 보고, 운빨 채널 표본 상위24편 중 숏폼19, 상위9편 중 구체 캐릭터/조합/능력·육성 제목8; 제목/반응 수일 뿐 음향 재생·프레임 시계열 관측 없음. Claude [R04 이미지 벤치마크](../library/10_리서치/R04_이미지기반_UI_분석_벤치마크.md) 35장 직접 관찰 기록; 이 10부서가 그 외부 이미지를 다시 전수 열람한 것은 아님. 표본/영상/논문 간 임의 합산 금지.
- S9 [Web Audio 사용](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Using_Web_Audio_API), [AudioScheduledSourceNode.stop](https://developer.mozilla.org/en-US/docs/Web/API/AudioScheduledSourceNode/stop), [AudioContext.resume](https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/resume): 설계·시험의 기술 참고.

## 합의/테스트
1) 02/Claude D02 역할·상성, 05 실루엣, 08 준비/발사/접촉, 09 VFX, 11 판정/성능과 독립 비교. 정확한 D02 원문은 이번 트리에서 발견하지 못함. 현재 02-differentiation-R02의 덱/역할 전략 및 09-detail의 실제 판정과 시청각 일치 원칙만 보완 근거로 확인. 새로운 부서 독립 동의는 수신하지 않음.
2) 14가 무작위 역할순서, 이름/희귀도 가림, 음향 단독 및 무음 시각 및 A/V 동시(같은 음량/기기) 비교. 사전 가설: 속사/강타/광역/제어/지원/자원 등 역할 분류가 기존 공통음보다 개선, 사용자 부담/오류율 악화 없음; 소규모 5~10명은 탐색용, 10×1 청음 및 60초 실제 판 비교, 3배속 포함. 목표 후보 10개 중 주요6개 80% 식별 및 무음 정보 누락0, 14가 표본·측정 기준 확정 전 결과/목표 달성 주장 금지.
3) 13/Claude Code/Codex 독립 기기/판정 로그: 대상 유효/무적/회피/완전·부분 흡수/상태면역/유효 AoE1·20마리/3배속/새판·pause/종료/미리듣기 충돌. actual audio onset과 접촉 frame ±50ms(제안), 오발·중복·취소 잔류0, 볼륨0 완전무음, frame/오디오 clip0. 07/04/디자인 각 3뷰포트 확대, 16 권리, 14 결과·반례, 전원 독립 결론. 미합의·P0 반대·미회신이면 적용·게시 금지.
