# 변경 기록

검사를 모두 통과할 때 ship.sh 가 맨 위에 적는다. 찾기: node map.mjs log <부분이나 파일>

## 2026-12-28 22:13 · 로비, 설정, 장비, 상점 정리: 한 화면에 주인공 하나, 큰 단추 하나
- 바뀐 곳: 전투, 대전과 시작 화면
- 따라 확인: 2권
- 파일: RULES.md, album-test.mjs, campaign-test.mjs, collection-test.mjs, ink-audit.mjs, launch-style.css, loadout-test.mjs, master-test.mjs, outside-test.mjs, renown-test.mjs, sayings-test.mjs, ship.sh, src-check-test.mjs, src/leaf.ts, src/main.ts, src/tour.ts, strategy-test.mjs, style-test.mjs, tactics-test.mjs, template.html, volume-frame-test.mjs, lobby-test.mjs
- 통과한 검사: volume-frame-test, regression, style-trial-test, store, tour-test, goods-test, screens-test

## 2026-12-28 14:59 · 3권: 중대형 상시, 방해물 겹침, 졸개 원거리 공격, 체력과 보스 강화, 돌진 무적 줄임
- 바뀐 곳: 2권, 전투
- 따라 확인: 무기, 외형, 번역
- 파일: VOLUME3.md, map.json, src/night.ts, src/rush.ts, src/west.ts, src/westTrials.ts, west-tales-test.mjs, src/westShots.ts, west/west-shots.webp
- 통과한 검사: volume-frame-test, goods-test, screens-test, regression, style-trial-test, lang-pack

## 2026-12-28 13:44 · 3권 방해물과 보스 기술을 서유기 것으로 전부 교체, 권마다 다른 어려움
- 바뀐 곳: 대전과 시작 화면, 2권, 전투
- 따라 확인: 무기, 외형, 번역
- 파일: VOLUME3.md, map.json, owner-only/patches.py, src/main.ts, src/night.ts, src/renderer.ts, src/west.ts, west-tales-test.mjs, src/westTrials.ts, west/west-fx.webp, west/west-people.webp, west/west-things-1.webp, west/west-things-2.webp, west/west-things-3.webp
- 통과한 검사: regression, store, tour-test, volume-frame-test, goods-test, screens-test, style-trial-test, lang-pack

## 2026-12-27 02:35 · 영어: 반쯤 바뀐 글 막기, 장 규칙 좁힘
- 바뀐 곳: 번역, 상점, 결제와 복원, 화풍
- 따라 확인: 1권 이야기, 2권, 전투, 대전과 시작 화면, 상품 장부, 무기, 외형
- 파일: lang-en.json, lang/en/30-ui.txt, src/lang.ts
- 통과한 검사: lang-pack, goods-test, till-test, screens-test, till-server-test, onestore-test, store, style-trial-test, volume-frame-test, regression, tour-test

## 2026-12-27 02:15 · 상점 특별 갈래 한 줄
- 바뀐 곳: 도구와 문서
- 따라 확인: 없음
- 파일: launch-style.css
- 통과한 검사: 

## 2026-12-27 00:52 · 3권 원고·파서·검사, 체력 막대, 영어 2권
- 바뀐 곳: 상점, 결제와 복원, 화풍
- 따라 확인: 상품 장부, 무기, 외형, 전투
- 파일: lang/en/71-sceneCaptions.txt, lang/en/72-romance.txt, lang/en/73-plans.txt, lang/en/74-story.txt
- 통과한 검사: goods-test, till-test, screens-test, till-server-test, onestore-test, store, style-trial-test, regression, volume-frame-test

## 2026-12-26 22:03 · 이용등급 표시
- 바뀐 곳: 번역
- 따라 확인: 1권 이야기, 2권, 전투, 대전과 시작 화면, 상점
- 파일: lang-en.json
- 통과한 검사: lang-pack, volume-frame-test, goods-test, screens-test, regression, style-trial-test, store, tour-test, till-test

## 2026-12-26 20:46 · 그림 도구 표시가 남은 그림 다섯 장을 새로 그린 것으로 교체, 재화 구매 창에 미성년자 안내
- 바뀐 곳: 2권, 대전과 시작 화면, 상점
- 따라 확인: 무기, 외형, 전투, 번역, 상품 장부
- 파일: hell-11.webp, hell-3.webp, hell-6.webp, hell-9.webp, opening-sink.webp, src/shopPlan.ts
- 통과한 검사: volume-frame-test, goods-test, screens-test, regression, store, tour-test, till-test, style-trial-test, lang-pack, till-server-test

## 2026-12-26 17:21 · 친구 초대(링크, 고마워 코드)
- 바뀐 곳: 번역, 상점, 결제와 복원, 화풍, 대전과 시작 화면
- 따라 확인: 1권 이야기, 2권, 전투, 상품 장부, 무기, 외형
- 파일: lang-en.json, lang/en/30-ui.txt, launch-style.css, map.json, ship.sh, src/main.ts, template.html, invite-test.mjs, src/invite.ts
- 통과한 검사: lang-pack, goods-test, till-test, screens-test, till-server-test, onestore-test, store, style-trial-test, regression, tour-test, volume-frame-test

## 2026-12-26 14:37 · 2권 엔딩: 내 이름 쓰기, 마지막 영상(그림 6장), 다시 보기 / 2권에서 상점 글씨가 묻히던 것
- 바뀐 곳: 대전과 시작 화면, 2권, 성장과 보상
- 따라 확인: 무기, 외형, 전투, 번역, 저장
- 파일: launch-style.css, map.json, ship.sh, src/main.ts, src/night.ts, src/nightBook.ts, src/opening.ts, src/owner.ts, src/pictures.mjs, film2-shot.mjs, home-crow.webp, home-gate.webp, home-home.webp, home-reach.webp, home-shore.webp, home-stone.webp, home-test.mjs, src/homecoming.ts
- 통과한 검사: regression, store, tour-test, volume-frame-test, goods-test, screens-test, style-trial-test, lang-pack, till-test

## 2026-12-26 11:38 · 선물: 카톡 안에서는 아직 받기 전이라고 알리고 코드 복사, 안 받고 닫으면 다시 뜸, 받은 뒤 재화 표시
- 바뀐 곳: 번역, 상점, 결제와 복원, 화풍
- 따라 확인: 1권 이야기, 전투, 대전과 시작 화면, 2권, 상품 장부, 무기, 외형
- 파일: lang-en.json, lang/en/30-ui.txt, launch-style.css, parcel-test.mjs, src/postbox.ts
- 통과한 검사: lang-pack, goods-test, till-test, screens-test, till-server-test, onestore-test, store, style-trial-test, volume-frame-test, regression, tour-test

## 2026-12-25 23:15 · 모든 작은 창을 화면 가운데로, 창 안 버튼 밀림과 옆 넘침 수정, 자동 검사 추가
- 바뀐 곳: 도구와 문서
- 따라 확인: 없음
- 파일: RULES.md, launch-style.css, revive-test.mjs, ui-audit.mjs
- 통과한 검사: 

## 2026-12-25 22:00 · 평타 소리를 활시위 녹음에서 바람 가르는 녹음으로 교체, 무기 갈래별
- 바뀐 곳: 소리와 진동, 대전과 시작 화면, 전투
- 따라 확인: 무기, 2권
- 파일: RULES.md, audio/cuts/43_hard_1.mp3, audio/cuts/43_hard_2.mp3, audio/cuts/43_hard_3.mp3, audio/cuts/43_hard_4.mp3, audio/cuts/43_soft_1.mp3, audio/cuts/43_soft_2.mp3, audio/cuts/43_soft_3.mp3, audio/cuts/43_soft_4.mp3, audio/cuts/sources.txt, map.json, ship.sh, src/audio.ts, src/main.ts, src/tactics.ts, audio/cuts/swing_blade_1.mp3, audio/cuts/swing_blade_2.mp3, audio/cuts/swing_blade_3.mp3, audio/cuts/swing_blade_4.mp3, audio/cuts/swing_full_1.mp3, audio/cuts/swing_full_2.mp3, audio/cuts/swing_full_3.mp3, audio/cuts/swing_full_4.mp3, audio/cuts/swing_heavy_1.mp3 밖 8개
- 통과한 검사: sound-test, regression, store, tour-test, volume-frame-test, style-trial-test, goods-test, screens-test

## 2026-12-25 21:00 · 무료 전설 완충 기술 다섯, 무기 등급 계단, 보석 표시, 부활과 부활권, 강화 되찾기·스탯 초기화 광고, 명홍도 불길 끝
- 바뀐 곳: 번역, 상점, 결제와 복원, 화풍, 1권 이야기, 성장과 보상, 대전과 시작 화면, 무기, 베기, 전투
- 따라 확인: 2권, 상품 장부, 외형, 저장, 탈것, 소리와 진동
- 파일: RULES.md, goods-test.mjs, lang-en.json, lang/en/30-ui.txt, launch-style.css, map.json, ship.sh, src/benefits.ts, src/cinema.ts, src/growth.ts, src/main.ts, src/myth.ts, src/pictures.mjs, src/registry.ts, src/release.ts, src/renderer.ts, src/shop.ts, src/shopPlan.ts, src/signature.ts, src/state.ts, src/swordqi.ts, template.html, deed-fx.webp, revive-test.mjs 밖 1개
- 통과한 검사: lang-pack, goods-test, till-test, screens-test, till-server-test, onestore-test, store, style-trial-test, volume-frame-test, regression, tour-test

## 2026-12-25 19:56 · 날아가는 기술이 파 사이·당기는 중·맞는 순간에 공중에 멈추던 것 수정, flight-test 추가
- 바뀐 곳: 전투, 대전과 시작 화면, 무기
- 따라 확인: 2권, 상품 장부, 탈것, 소리와 진동
- 파일: ship.sh, src/brutes.ts, src/main.ts, src/myth.ts, src/rush.ts, src/swordqi.ts, flight-test.mjs
- 통과한 검사: volume-frame-test, regression, style-trial-test, store, tour-test, goods-test, screens-test, till-server-test

## 2026-12-25 18:48 · 여자 외형 팔 이음, 1권→2권 보물 순서와 미리 받기, 선물 코드, 달빛 제거와 저승 물건 새 그림, 명검 균형, 새 표지
- 바뀐 곳: 번역, 상점, 결제와 복원, 화풍, 2권, 전투, 외형, 1권 이야기, 상품 장부, 대전과 시작 화면, 무기
- 따라 확인: 소리와 진동, 탈것, 베기
- 파일: build.mjs, lang-en.json, lang/en/20-gear.txt, lang/en/30-ui.txt, launch-style.css, map.json, night-karma.webp, owner-only/controls.ts, prize-band.webp, ship.sh, src/art.ts, src/benefits.ts, src/coats.ts, src/ending.ts, src/gifts.ts, src/goods.json, src/gore.ts, src/main.ts, src/myth.ts, src/night.ts, src/nightBook.ts, src/renderer.ts, src/shop.ts, src/shopPlan.ts 밖 7개
- 통과한 검사: lang-pack, goods-test, till-test, screens-test, till-server-test, onestore-test, store, style-trial-test, volume-frame-test, regression, tour-test

## 2026-12-25 17:47 · 표지를 새 대표 그림으로, 상점 카드의 장착·구매를 버튼 모양으로
- 바뀐 곳: 번역, 상점, 결제와 복원, 화풍
- 따라 확인: 1권 이야기, 전투, 대전과 시작 화면, 2권, 상품 장부, 무기, 외형
- 파일: build.mjs, lang-en.json, lang/en/30-ui.txt, launch-style.css, src/shop.ts, template.html, cover-three.png
- 통과한 검사: lang-pack, goods-test, till-test, screens-test, till-server-test, onestore-test, store, style-trial-test, volume-frame-test, regression, tour-test

## 2026-12-25 17:24 · 120Hz 떨림과 잔렉 제거: 움직인 시간 그대로 그리기, 종이 결 합성 제거, 무기와 병기 그림을 미리 나눠 준비
- 바뀐 곳: 전투, 1권 이야기, 적과 장수, 베기, 대전과 시작 화면
- 따라 확인: 2권, 번역, 상품 장부, 무기
- 파일: RULES.md, launch-style.css, src/brutes.ts, src/champions.ts, src/cinema.ts, src/fieldArt.ts, src/fury.ts, src/ink.ts, src/main.ts, src/pictures.mjs, src/renderer.ts, src/rush.ts, src/swift.ts, src/warfx.ts, template.html, grain.webp
- 통과한 검사: volume-frame-test, regression, style-trial-test, goods-test, screens-test, store, tour-test, lang-pack, till-server-test

## 2026-12-25 16:32 · 일시정지와 설정의 주요 버튼을 맨 아래로, 작은 창은 화면 아래에 붙임
- 바뀐 곳: 번역, 상점, 결제와 복원, 화풍, 대전과 시작 화면, 베기
- 따라 확인: 1권 이야기, 전투, 무기, 2권, 상품 장부, 외형
- 파일: RULES.md, lang-en.json, lang/en/30-ui.txt, launch-style.css, src/main.ts, src/slashes.ts, template.html
- 통과한 검사: lang-pack, goods-test, till-test, screens-test, till-server-test, onestore-test, store, style-trial-test, regression, tour-test, volume-frame-test

## 2026-12-25 16:14 · 베기 자국이 그 자리에 더 오래 남고, 다음 칼을 당겨도 지워지지 않게
- 바뀐 곳: 대전과 시작 화면, 베기
- 따라 확인: 상점, 전투, 무기, 상품 장부
- 파일: RULES.md, src/main.ts, src/slashes.ts
- 통과한 검사: regression, store, tour-test, goods-test, screens-test, till-test, volume-frame-test, style-trial-test, till-server-test

## 2026-12-25 15:18 · 쓰러진 적을 몸 크기만큼만 칠해 한 장 그리는 시간을 절반으로
- 바뀐 곳: 전투
- 따라 확인: 2권
- 파일: src/swift.ts, src/warfx.ts
- 통과한 검사: volume-frame-test, regression, style-trial-test, goods-test, screens-test

## 2026-12-25 14:34 · 평타는 깔끔한 칼선에 속성만 얇게, 짐승은 끝까지 모은 한 방에만. 폰 렉 원인(큰 그림 매번 줄이기, 등장 순간 제작) 제거. 사냥 버튼 찌그러짐, 권 탭 어긋남, 설정 창과 난이도 창 정리
- 바뀐 곳: 번역, 상점, 결제와 복원, 화풍, 전투, 1권 이야기, 외형, 베기, 성장과 보상, 적과 장수, 대전과 시작 화면, 무기, 2권, 탈것
- 따라 확인: 상품 장부, 저장, 소리와 진동
- 파일: RULES.md, lang-en.json, lang/en/50-fight.txt, launch-style.css, map.json, src/blows.ts, src/brutes.ts, src/champions.ts, src/cinema.ts, src/coats.ts, src/edges.ts, src/felled.ts, src/fury.ts, src/gore.ts, src/hunt.ts, src/ink.ts, src/lastwar.ts, src/main.ts, src/masterSteel.ts, src/moonlight.ts, src/night.ts, src/physics.ts, src/renderer.ts, src/riding.ts 밖 5개
- 통과한 검사: lang-pack, goods-test, till-test, screens-test, till-server-test, onestore-test, store, style-trial-test, volume-frame-test, regression, tour-test

## 2026-12-25 13:07 · 여성 외형 넷(초선·손상향·축융·구미호), 스토리 장면별 목표 아홉 가지, 장수를 베면 끝
- 바뀐 곳: 번역, 상점, 결제와 복원, 화풍, 베기, 전투, 1권 이야기, 상품 장부, 대전과 시작 화면, 외형, 탈것, 2권, 적과 장수
- 따라 확인: 무기, 소리와 진동
- 파일: RULES.md, lang-en.json, lang/en/30-ui.txt, lang/en/50-fight.txt, map.json, src/arcSheets.ts, src/brutes.ts, src/drama.ts, src/goods.json, src/main.ts, src/moonlight.ts, src/pictures.mjs, src/renderer.ts, src/riding.ts, src/rush.ts, src/shop.ts, src/volume.ts, store/onestore.md, goal-things.webp, src/goals.ts
- 통과한 검사: lang-pack, goods-test, till-test, screens-test, till-server-test, onestore-test, store, style-trial-test, regression, volume-frame-test, tour-test

## 2026-12-25 12:26 · 탈것 여덟 종을 새로 그리고 색만 다른 말 여섯 종 정리, 마지막 전장 틈 막고 두예 강화
- 바뀐 곳: 번역, 상점, 결제와 복원, 화풍, 베기, 전투, 탈것, 적과 장수, 대전과 시작 화면, 2권, 1권 이야기, 무기
- 따라 확인: 상품 장부, 외형, 소리와 진동
- 파일: RULES.md, android-pack.mjs, lang-en.json, lang/en/20-gear.txt, lang/en/50-fight.txt, lang/en/65-sceneLines.txt, map.json, pwa.mjs, rules-test.mjs, runs/0.png, runs/1.png, runs/2.png, runs/3.png, runs/4.png, runs/5.png, runs/6.png, runs/7.png, src/acts.json, src/arcSheets.ts, src/art.ts, src/brutes.ts, src/folded.ts, src/fronts.ts, src/main.ts 밖 38개
- 통과한 검사: lang-pack, goods-test, till-test, screens-test, till-server-test, onestore-test, store, style-trial-test, regression, volume-frame-test, tour-test

## 2026-12-25 11:55 · 남은 베기 넷(백여우 마무리·기린·백상·도깨비불), 붉은 잉크 피 연출과 스위치, 2권 중대형 요괴 넷, 보스 격파 연출, 1권 마지막 건업 총공세
- 바뀐 곳: 번역, 상점, 결제와 복원, 화풍, 베기, 전투, 적과 장수, 대전과 시작 화면, 2권, 1권 이야기, 무기
- 따라 확인: 상품 장부, 외형, 탈것, 소리와 진동
- 파일: RULES.md, android-pack.mjs, lang-en.json, lang/en/50-fight.txt, lang/en/65-sceneLines.txt, map.json, pwa.mjs, src/acts.json, src/brutes.ts, src/fronts.ts, src/main.ts, src/night.ts, src/pages.ts, src/renderer.ts, src/rush.ts, src/sceneLines.ts, src/warfx.ts, template.html, act-gold-finish.webp, act-gold-hit.webp, act-gold-swing.webp, act-gold-thrust.webp, act-tusk-finish.webp, act-tusk-hit.webp 밖 21개
- 통과한 검사: lang-pack, goods-test, till-test, screens-test, till-server-test, onestore-test, store, style-trial-test, regression, volume-frame-test, tour-test

## 2026-12-25 11:06 · 베기 아홉 종 더(흑룡·백호·삼족오·형광 호랑이·불사자·공작·청학·늑대, 백여우 셋) 동작별 스프라이트, 중대형 유닛 공격 연출과 피해 15% 상향, 로비 버튼 겹침과 사냥터 화면 구분, 저승 수련을 자동 성장으로, 앱 이름
- 바뀐 곳: 베기, 전투, 성장과 보상, 대전과 시작 화면
- 따라 확인: 상품 장부, 무기, 2권, 저장
- 파일: RULES.md, act-bolt-finish.webp, act-bolt-hit.webp, act-bolt-swing.webp, act-bolt-thrust.webp, act-phoenix-finish.webp, act-phoenix-hit.webp, act-phoenix-swing.webp, act-phoenix-thrust.webp, act-sumi-finish.webp, act-sumi-hit.webp, act-sumi-swing.webp, act-sumi-thrust.webp, act-wave-finish.webp, act-wave-hit.webp, act-wave-swing.webp, act-wave-thrust.webp, android/app/src/main/res/values/values.xml, launch-style.css, perf.json, pwa.mjs, rules-test.mjs, src/acts.json, src/brutes.ts 밖 41개
- 통과한 검사: goods-test, regression, screens-test, volume-frame-test, style-trial-test, store, tour-test, till-server-test, till-test

## 2026-12-25 09:14 · 기능 둘러보기, 돌진 손맛 되돌림, 먹룡·해룡·주작·뇌룡 베기를 동작별 스프라이트로, 1권을 끝내야 2권, 이름칸 안내, 서버 한도 규칙
- 바뀐 곳: 베기, 전투, 대전과 시작 화면, 무기
- 따라 확인: 외형, 상품 장부, 2권, 탈것, 소리와 진동
- 파일: OPERATIONS.md, RULES.md, launch-style.css, map.json, perf.json, pwa.mjs, rules-test.mjs, ship.sh, src/fury.ts, src/guard.ts, src/main.ts, src/registry.ts, src/renderer.ts, src/rush.ts, store-build-test.mjs, template.html, act-bolt-finish.webp, act-bolt-hit.webp, act-bolt-swing.webp, act-bolt-thrust.webp, act-phoenix-finish.webp, act-phoenix-hit.webp, act-phoenix-swing.webp, act-phoenix-thrust.webp 밖 11개
- 통과한 검사: goods-test, regression, screens-test, volume-frame-test, style-trial-test, store, tour-test, till-server-test

## 2026-12-25 01:45 · 타격·대시 그림 개성화, 화면 정돈, 운영 규칙집과 자동 검사 넷
- 바뀐 곳: 베기, 대전과 시작 화면, 전투
- 따라 확인: 상품 장부, 무기, 2권
- 파일: AGENTS.md, HANDOFF.md, SHIP.md, arc-sheets.cjs, dashes/crayon.png, dashes/crow.png, dashes/gold.png, dashes/graphite.png, dashes/marker.png, dashes/nib.png, dashes/white.png, dashes/wisp.png, hits/crayon.png, hits/gold.png, hits/graphite.png, hits/marker.png, hits/nib.png, hits/peacock.png, hits/sumi.png, hits/white.png, launch-style.css, ship.sh, src/arcSheets.ts, src/main.ts 밖 9개
- 통과한 검사: goods-test, regression, screens-test, store, volume-frame-test, style-trial-test, till-server-test

## 2026-12-25 01:21 · 타격·대시 그림 개성화, 화면 정돈, 운영 규칙집과 자동 검사 넷
- 바뀐 곳: 베기, 대전과 시작 화면, 전투
- 따라 확인: 상품 장부, 무기, 2권
- 파일: AGENTS.md, HANDOFF.md, SHIP.md, arc-sheets.cjs, dashes/crayon.png, dashes/crow.png, dashes/gold.png, dashes/graphite.png, dashes/marker.png, dashes/nib.png, dashes/white.png, dashes/wisp.png, hits/crayon.png, hits/gold.png, hits/graphite.png, hits/marker.png, hits/nib.png, hits/peacock.png, hits/sumi.png, hits/white.png, launch-style.css, ship.sh, src/arcSheets.ts, src/main.ts 밖 9개
- 통과한 검사: goods-test, regression, screens-test, store, volume-frame-test, style-trial-test, till-server-test

## 2026-12-24 23:37 · 짐승 머리 베기 열한 종을 새 그림으로, 무기 종류별 세 수와 자세, 둥근 초승달, 방패 막고 되치기, 쌍검 연속 베기, 명홍도 불길, 사인검 천문도, 타격 숫자, 쏜 방향 그대로 나가게
- 바뀐 곳: 상점, 베기, 대전과 시작 화면, 무기, 1권 이야기, 화풍, 전투, 외형, 상품 장부
- 따라 확인: 적과 장수, 2권, 소리와 진동, 탈것, 번역
- 파일: android-pack.mjs, arc-sheets.cjs, cut-bolt.webp, cut-dragon.webp, cut-phoenix.webp, cut-sumi.webp, cut-wave.webp, gale-fx.webp, hits/crayon.png, hits/gold.png, hits/graphite.png, hits/marker.png, hits/nib.png, hits/peacock.png, hits/sumi.png, hits/white.png, map.json, pwa.mjs, src/arcSheets.ts, src/cinema.ts, src/desk.ts, src/engine.ts, src/ensemble.ts, src/forms.ts 밖 29개
- 통과한 검사: goods-test, till-test, screens-test, regression, store, volume-frame-test, style-trial-test, till-server-test, lang-pack

## 2026-12-24 22:32 · 캐시템 구매 연출(궤, 보물전, 상품별 등장), 2권 검은 바탕에서 검은 외형과 탈것이 보이게 달빛판
- 바뀐 곳: 베기, 외형, 탈것, 상점
- 따라 확인: 상품 장부, 무기
- 파일: android-pack.mjs, launch-style.css, map.json, owner-only/build.py, owner-only/controls.ts, owner-only/regression.cjs, pwa.mjs, src/arcSheets.ts, src/coats.ts, src/folded.ts, src/shop.ts, src/shopPlan.ts, src/moonlight.ts, src/unveil.ts, unveil-chest.webp, unveil-hall.webp
- 통과한 검사: goods-test, regression, screens-test, till-test, till-server-test

## 2026-12-24 21:50 · 떠돌이 고수를 스토리 일반 쪽과 보스 옆에도 넣고, 전쟁 보스가 유료 탈것을 탐
- 바뀐 곳: 전투, 상점, 무기, 상품 장부, 대전과 시작 화면
- 따라 확인: 소리와 진동, 외형, 베기, 화풍, 2권, 탈것
- 파일: android-pack.mjs, map.json, pwa.mjs, src/brutes.ts, src/cost.ts, src/forms.ts, src/gifts.ts, src/goods.json, src/main.ts, src/myth.ts, src/renderer.ts, src/rush.ts, src/shop.ts, src/spoils.ts, src/swordqi.ts, brute-tigercart.webp, gale-fx.webp, src/champions.ts, war-flame.webp
- 통과한 검사: volume-frame-test, regression, style-trial-test, goods-test, till-test, screens-test, till-server-test, store

## 2026-12-24 21:36 · 불 뿜는 호차, 떠돌이 고수(유료 외형·명검·탈것·베기를 쓰는 중간보스), 간장·막야 난격과 찢긴 검기, 투사체 속도, 명검 판정 범위, 금화 가격, 보스 해금 보강
- 바뀐 곳: 전투, 상점, 무기, 상품 장부, 대전과 시작 화면
- 따라 확인: 소리와 진동, 외형, 베기, 화풍, 2권, 탈것
- 파일: android-pack.mjs, map.json, pwa.mjs, src/brutes.ts, src/cost.ts, src/forms.ts, src/gifts.ts, src/goods.json, src/main.ts, src/myth.ts, src/renderer.ts, src/rush.ts, src/shop.ts, src/spoils.ts, src/swordqi.ts, brute-tigercart.webp, gale-fx.webp, src/champions.ts, war-flame.webp
- 통과한 검사: volume-frame-test, regression, style-trial-test, goods-test, till-test, screens-test, till-server-test, store

## 2026-12-24 20:30 · 스토리에도 중형·대형 적과 전장 재해(화살비, 기병, 불수레, 통나무)를 넣음. 돌파·출석 선물을 보물 획득 화면으로 새로 만들고, 받은 뒤 장착할지 묻게 함
- 바뀐 곳: 결제와 복원, 전투, 상점
- 따라 확인: 대전과 시작 화면, 상품 장부, 2권
- 파일: android-pack.mjs, launch-style.css, pwa.mjs, src/benefits.ts, src/brutes.ts, src/gifts.ts, src/rush.ts, src/shop.ts, prize-band.webp, prize-hall.webp, prize-plate.webp
- 통과한 검사: till-test, till-server-test, onestore-test, store, volume-frame-test, regression, style-trial-test, goods-test, screens-test

## 2026-12-24 20:04 · 전쟁에서 큰 적과 낙하물 그림을 매번 줄이지 않게 해 부담을 낮춤. 출시용 브라우저 보안 머리말 추가
- 바뀐 곳: 전투
- 따라 확인: 2권
- 파일: pwa.mjs, src/brutes.ts
- 통과한 검사: volume-frame-test, regression, style-trial-test, goods-test, screens-test

## 2026-12-24 19:13 · 전쟁에 중형·대형 적(철퇴 거한·맹호·전차·코끼리·충차·투석기·상노·정란), 특성 정예, 전장 재해, 전리품, 처치 보상, 멀리서 맞붙는 양군을 넣고 병력을 늘림. 상점 비교 그림과 각성 무사 그림을 전투와 맞추고 실제 화면 대조 검사를 추가
- 바뀐 곳: 전투, 외형, 상품 장부, 대전과 시작 화면, 화풍, 무기, 탈것, 상점
- 따라 확인: 2권, 베기, 소리와 진동
- 파일: android-pack.mjs, goods-test.mjs, map.json, pwa.mjs, ship.sh, src/art.ts, src/castArt.ts, src/coats.ts, src/goods.ts, src/main.ts, src/marginArt.ts, src/master.ts, src/masterSteel.ts, src/renderer.ts, src/riding.ts, src/rush.ts, src/shop.ts, src/types.ts, src/warfx.ts, brute-ballista.webp, brute-catapult.webp, brute-chariot.webp, brute-elephant.webp, brute-giant.webp 밖 7개
- 통과한 검사: volume-frame-test, regression, style-trial-test, goods-test, screens-test, till-server-test, store, till-test

## 2026-12-24 18:11 · 그림이 은은하게 떠다니는 기운(외형 아홉, 명검 다섯, 탈것 일곱)을 더하고, 관계도와 변경 기록을 만들었다
- 바뀐 곳: 상품 장부, 대전과 시작 화면, 전투, 외형
- 따라 확인: 무기, 소리와 진동, 베기, 2권, 상점, 탈것
- 파일: AGENTS.md, SHIP.md, android-pack.mjs, goods.mjs, pwa.mjs, ship.sh, src/goods.json, src/goods.ts, src/main.ts, src/renderer.ts, map.json, map.mjs, motes.webp, src/aura.ts
- 통과한 검사: goods-test, till-server-test, regression, store, volume-frame-test, style-trial-test, till-test
