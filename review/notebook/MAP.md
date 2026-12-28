# 관계도

node map.mjs 가 코드에서 읽어 만든다. 손으로 고치지 않는다. 새 파일의 자리는 map.json 에 적는다.

바꾸기 전: node map.mjs log <부분>
바꾼 뒤: node map.mjs changed
검사와 기록: sh ship.sh "무엇을 왜 바꿨는지"

### 상품 장부
- 파일: goods, tariff, products
- 이것을 쓰는 곳(연결 수): 무기 14, 외형 8, 상점 7, 전투 6, 베기 4, 탈것 4
- 연결이 코드에 안 보여도 함께 볼 곳: 상점, 무기, 외형, 베기
- 볼 화면: /tmp/goods.png
- 검사: goods-test till-server-test screens-test

### 상점
- 파일: shop, shopPlan, shelves, bundle, setPreview, effectShop, effectPreview, effectLoadout, wardrobe, patron, purse, gifts, unveil, currency, cost, album, schools, parcel, postbox, invite, backup, fetchArt, revive
- 이것을 쓰는 곳(연결 수): 대전과 시작 화면 12, 전투 9, 결제와 복원 6, 베기 5, 무기 3, 적과 장수 3
- 연결이 코드에 안 보여도 함께 볼 곳: 상품 장부
- 볼 화면: 상점 네 칸(명검, 외형, 베기, 특별)
- 검사: goods-test till-test screens-test

### 결제와 복원
- 파일: checkout, receipts, payment, onestore, benefits
- 이것을 쓰는 곳(연결 수): 상점 13, 대전과 시작 화면 6, 성장과 보상 3, 2권 2, 전투 1
- 연결이 코드에 안 보여도 함께 볼 곳: 상품 장부
- 볼 화면: 특별 칸의 구매 복원
- 검사: till-test till-server-test onestore-test store

### 무기
- 파일: armament, armorArt, bladeDimensions, bladeInk, masterSteel, techArms, techSteel, forge, gearInk, signature, myth, swordqi, forms, affinity, equipmentInk, shieldArt, relics, registry, spoils
- 이것을 쓰는 곳(연결 수): 전투 29, 상점 24, 대전과 시작 화면 9, 베기 8, 적과 장수 4, 1권 이야기 4
- 연결이 코드에 안 보여도 함께 볼 곳: 상품 장부, 탈것, 소리와 진동
- 볼 화면: /tmp/goods.png
- 검사: goods-test regression screens-test

### 외형
- 파일: coats, moonlight, aura, warrior, master, castArt, penFigure, lineHelm, riderCuts, ensemble, regalia, stationery, sheetImage
- 이것을 쓰는 곳(연결 수): 전투 13, 상점 9, 대전과 시작 화면 4, 탈것 3, 적과 장수 3, 무기 2
- 연결이 코드에 안 보여도 함께 볼 곳: 상품 장부, 탈것
- 볼 화면: /tmp/goods.png 의 걷기와 탈것 칸
- 검사: goods-test screens-test

### 베기
- 파일: slashes, fury, edges, trails, wake, legendTrail, release, arcSheets, fxSheets, effectInk, effectPaper, acts
- 이것을 쓰는 곳(연결 수): 전투 21, 상점 11, 외형 6, 무기 3, 1권 이야기 3, 탈것 2
- 연결이 코드에 안 보여도 함께 볼 곳: 상품 장부, 무기
- 볼 화면: /tmp/goods.png 아래 다섯 줄
- 검사: goods-test regression screens-test

### 탈것
- 파일: folded, riding, steeds
- 이것을 쓰는 곳(연결 수): 전투 5, 상점 4, 외형 1, 적과 장수 1, 대전과 시작 화면 1
- 연결이 코드에 안 보여도 함께 볼 곳: 외형
- 볼 화면: /tmp/goods.png 의 탈것 칸
- 검사: goods-test screens-test

### 전투
- 파일: engine, gauge, physics, swift, gore, felled, art, renderer, state, types, rush, tactics, posture, pressure, footwork, focus, spin, spinArt, blows, warfx, inkPressure, scars, score, leaf, brutes, champions, guard, damage, input, touch, pace, ink
- 이것을 쓰는 곳(연결 수): 적과 장수 40, 상점 31, 무기 25, 1권 이야기 25, 대전과 시작 화면 21, 외형 18
- 연결이 코드에 안 보여도 함께 볼 곳: 2권
- 볼 화면: 1권 전투와 2권 전투
- 검사: volume-frame-test regression style-trial-test

### 화풍
- 파일: desk, styleTrial, styleTrailer, illustrationStyle, boldPrint, marginArt, brand
- 이것을 쓰는 곳(연결 수): 전투 5, 대전과 시작 화면 5, 상점 4, 1권 이야기 4, 무기 1, 베기 1
- 연결이 코드에 안 보여도 함께 볼 곳: 무기, 외형, 전투
- 볼 화면: 낙서, 세밀화, 명화 셋
- 검사: style-trial-test

### 성장과 보상
- 파일: growth, progression, soul, renown, reputation, honors, ranking, hunt, trialTable, missions, loan, opening
- 이것을 쓰는 곳(연결 수): 전투 14, 대전과 시작 화면 10, 상점 9, 적과 장수 5, 외형 2, 1권 이야기 2
- 연결이 코드에 안 보여도 함께 볼 곳: 전투, 저장
- 볼 화면: 사냥터, 단련, 순위
- 검사: regression

### 적과 장수
- 파일: officers, plans, encounters, fronts, fieldArt, frontArt, battlefield, naval, siege, wancheng, direction, challenge, firstDuel, lastwar, goals
- 이것을 쓰는 곳(연결 수): 전투 28, 1권 이야기 14, 대전과 시작 화면 12, 상점 6, 성장과 보상 4, 외형 1
- 연결이 코드에 안 보여도 함께 볼 곳: 1권 이야기
- 볼 화면: 장수전, 공성, 수전
- 검사: regression

### 1권 이야기
- 파일: story, romance, chronicle, episodes, aftermath, sayings, vignettes, drama, cinema, sceneCaptions, sceneLines, marginScenes, pageCuts, pages, plates, portraits, portraitInk, chapterArt, turningPoints, ending, verse, handwriting, orders, sprites, skip
- 이것을 쓰는 곳(연결 수): 전투 14, 상점 12, 대전과 시작 화면 12, 적과 장수 7, 2권 7, 성장과 보상 4
- 연결이 코드에 안 보여도 함께 볼 곳: 번역
- 볼 화면: 차례와 장면 쪽
- 검사: volume-frame-test

### 2권
- 파일: night, nightBook, nightTales, soulText, hangul, volume, homecoming, westTales, westBook, westFoes, westShelf, westTrials, westShots, west, thirdGate
- 이것을 쓰는 곳(연결 수): 전투 7, 상점 5, 대전과 시작 화면 5, 성장과 보상 4, 베기 3, 적과 장수 2
- 연결이 코드에 안 보여도 함께 볼 곳: 무기, 외형, 전투, 번역
- 볼 화면: 저승 열 곳의 바닥과 요괴, 상처 네 단계
- 검사: volume-frame-test goods-test screens-test

### 소리와 진동
- 파일: audio, music, voices, haptics
- 이것을 쓰는 곳(연결 수): 전투 13, 상점 12, 2권 8, 적과 장수 7, 무기 4, 1권 이야기 3
- 연결이 코드에 안 보여도 함께 볼 곳: 무기
- 볼 화면: 소리는 귀로 듣는다
- 검사: sound-test regression

### 번역
- 파일: lang
- 이것을 쓰는 곳(연결 수): 1권 이야기 3, 대전과 시작 화면 2, 상점 1, 전투 1, 2권 1
- 연결이 코드에 안 보여도 함께 볼 곳: 상점, 1권 이야기, 2권
- 볼 화면: 언어를 English 로 바꾼 360px 화면
- 검사: lang-pack

### 저장
- 파일: keys
- 이것을 쓰는 곳(연결 수): 상점 4, 결제와 복원 1, 성장과 보상 1, 2권 1, 번역 1
- 연결이 코드에 안 보여도 함께 볼 곳: 결제와 복원, 성장과 보상
- 볼 화면: 앱을 껐다 켠 뒤의 상태
- 검사: till-test regression

### 대전과 시작 화면
- 파일: main, online, install, policy, owner, business_info, tour
- 이것을 쓰는 곳(연결 수): 2권 2, 상점 1
- 연결이 코드에 안 보여도 함께 볼 곳: 없음
- 볼 화면: 로비와 설정
- 검사: regression store tour-test
