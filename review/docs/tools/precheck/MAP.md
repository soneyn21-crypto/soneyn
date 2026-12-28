# 냠냠디펜스 관계도

node map.mjs 가 코드에서 읽어 만든다. 손으로 고치지 않는다.

바꾸기 전: node map.mjs log <부분이나 파일>
바꾼 뒤: node map.mjs changed
올리기 전: node check.mjs, 통과하면 node map.mjs record "이유"

### 본체
- 파일: beta.js, clock.js, fruit.css, fruit.js, helper.js, index.html, library.js, power.css, power.js, scene35.js, turn.js, world.css, world.js
- 이것을 쓰는 곳(이름 수): 조합과 소환 90, 요리몬그림 72, 전투화면 69, 이야기와모험 47, 영웅과성장 43, 로비와화면틀 27
- 함께 볼 곳: 조합과 소환, 전투화면
- 볼 화면: 로비에서 전투 시작까지 한 판

### 조합과 소환
- 파일: dishes.js, handlock.js, high-recipes.js, pantry-bridge.js, pantry-data.js, pantry-engine.js, pantry-icons.js, pantry-stamp.js, pantry-ui.js, risk.js, season-recipes.js, suggest.js, summon.css, summon.js, unit-identity.js, v60.css, variety60.js
- 이것을 쓰는 곳(이름 수): 본체 19, 영웅과성장 6, 로비와화면틀 5, 요리몬그림 5, 전투화면 5, 이야기와모험 3
- 함께 볼 곳: 본체, 요리몬그림, 족보연출
- 볼 화면: 소환 예고, 놓인 자리, 전투 시작 앞뒤 배치

### 요리몬그림
- 파일: action-frames.css, actors.css, actors.js, assets.js, aura.css, aura.js, celestial45.js, crown.js, divinity41.js, foil.js, hybrid.js, identity53.css, illustration53.js, imperial.js, lane-worker52.js, motion-bank.js, pixelskin.js, puppet-data.js, puppet-skins.js, puppet.js, season-art.js, skill-raster.js, sovereign.js, spritefit.js, strip-worker.js, v53-data.js, v53-motion.js, v53-series.js, v53.js, volleys41.js, yorimon-data.js, yorimon.js, yoriskin.js
- 이것을 쓰는 곳(이름 수): 본체 16, 전투화면 10, 조합과 소환 9, 영웅과성장 8, 소리 7, 로비와화면틀 6
- 함께 볼 곳: 조합과 소환
- 볼 화면: 전장, 도감, 뽑기 결과의 같은 요리몬

### 족보연출
- 파일: gacha-fx.js, juice.js, rankfx.js
- 이것을 쓰는 곳(이름 수): 본체 4, 요리몬그림 2, 전투화면 2, 영웅과성장 1, 조합과 소환 1, 로비와화면틀 1
- 함께 볼 곳: 조합과 소환
- 볼 화면: 족보 열다섯 가지

### 전투화면
- 파일: battlefield.css, battlefx.js, bossintro.js, coinfx.js, coinunit.js, crowd-gpu.js, enemy-sprites.css, enemy-sprites.js, feedback.js, finale.js, hasmark.js, hitfeel.js, horde1216.js, mobvariety.js, noticestack1216.js, skill-range.js, ui-battle.css
- 이것을 쓰는 곳(이름 수): 본체 12, 요리몬그림 10, 조합과 소환 2, 소리 1
- 함께 볼 곳: 본체, 소리
- 볼 화면: 물량이 몰릴 때와 보스전, 저사양

### 영웅과성장
- 파일: ads.js, chef-avatar.js, daily.js, economy.js, grow.js, hero-grade.js, hero-split.js, invite.js, offers.js, stars.js, sys-battle.js, sys-core.js, sys-tutorial.js, sys-ui.js, sys.css, wardrobe.js
- 이것을 쓰는 곳(이름 수): 본체 16, 로비와화면틀 14, 이야기와모험 10, 상점 7, 조합과 소환 6, 요리몬그림 5
- 함께 볼 곳: 본체, 상점
- 볼 화면: 영웅 정보, 출전 편성, 출석

### 상점
- 파일: fruit-store.js, shop-controls.css, shop.js, themes.css, themes.js
- 이것을 쓰는 곳(이름 수): 본체 2, 조합과 소환 1, 이야기와모험 1
- 함께 볼 곳: 영웅과성장, 저장
- 볼 화면: 상점 전 칸(모의 결제)

### 로비와화면틀
- 파일: bootlane.js, button-art.css, cabinet41.css, composition.css, emblems.css, emblems.js, freshness1216.js, gallery.css, install.js, kitchen.css, kitchen.js, landscape.js, lobby-std.css, lobby.css, lobby.js, orient1216.js, platform.css, play-fix.css, popup-std.css, portrait1216.css, portrait1216.js, press.css, restaurant.css, showcase23.css, showcase23.js, studio.css, stylekeys.js, sw.js, taprescue1216.js, touch.css, ui-art.css, ui-icons.js, ui-kit.css, ui-lobby.css, ui-meta.css, ui-meta.js, ui-polish.js, ui-std.css, ui-std.js, ui1216.css, ui1216.js
- 이것을 쓰는 곳(이름 수): 본체 16, 족보연출 4, 영웅과성장 4, 조합과 소환 2, 전투화면 1, 요리몬그림 1
- 함께 볼 곳: 본체
- 볼 화면: 640x320, 915x412, 1280x591, 세로

### 이야기와모험
- 파일: chronicle.css, chronicle.js, cinema.js, coach.js, feast.js, fun.js, fun2.css, fun2.js, maps40.css, modes.css, modes.js, stages.css, stages.js, story60.js, trailer-player.js
- 이것을 쓰는 곳(이름 수): 본체 11, 영웅과성장 2, 상점 2, 로비와화면틀 1
- 함께 볼 곳: 본체
- 볼 화면: 지도, 이야기 그림, 특별 모드

### 소리
- 파일: bgm2.js, combat-audio.js, music.js
- 이것을 쓰는 곳(이름 수): 영웅과성장 7, 전투화면 6, 요리몬그림 4, 이야기와모험 3, 조합과 소환 3, 로비와화면틀 3
- 함께 볼 곳: 전투화면
- 볼 화면: 귀로 듣는다

### 저장
- 파일: save-recovery.js
- 이것을 쓰는 곳(이름 수): 없음
- 함께 볼 곳: 영웅과성장, 상점
- 볼 화면: 새로 고침 뒤 이어 하기
