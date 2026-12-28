# 승아·세아 놀이터 (3~4세 유아 놀이 모음)

## 파일
- main.html: 본문 (자리표시 /*ART*/ /*COOK*/ /*CARE*/)
- art.js 퍼즐 그림 / cook.js 요리 엔진 / care.js 아기 돌보기
- ./build.sh → play/index.html (배포본, 문법 검사 포함)
- 아티팩트 slug: f96aa1b9-eb1e-4d92-95f3-e4cad8eb1fc0 (publish_files, as=index.html)
- 오프라인본: 승아세아_놀이터.html (= play/index.html 복사)
- 테스트: /tmp/t.py(전 놀이 열기) t5.py(요리 끝까지) t7.py(돌보기 끝까지) t8.py(전체 캡처)

## 구조
- GAMES 한 줄 추가 = 메뉴 자동 등록. 분류는 CATS, 재분류는 CMAP
- 실행함수(c): c.after / c.every / c.loop / c.music / c.stops
- 공통: tdrag, edrag, rub, baby, tip/setTip, sbar(단계 막대), win(축하+다음), hintTick(5초 멈추면 손가락 안내)
- 요리: RECIPES[id].steps = [['cut','carrot',5],...] / STEP에 단계 종류 추가
- 이야기: STORY 배열(하루 12단계), SAVE.story 진행. 축하 화면 "다음"은 이야기 중이면 다음 이야기, 아니면 nextOf(같은 분류 다음 놀이)
- 단계: lv(id,max) = 클리어 횟수로 난이도 상승

## 규칙
- 기존 애니메이션 캐릭터·동요 금지(비슷한 변형도 금지). 직접 그린 아기(BABY)·friend() 동물만
- 버튼 80px 이상, 연타·다중 터치 무시, 홈/뒤로는 확인창, 실패 없음
- 수정은 부분 치환, 수정 후 build.sh + 테스트
- more.js: 동물 돌보기·농장 (자리표시 /*MORE*/), 테스트 /tmp/t10.py
- fun.js(퀴즈·분류·병원 등 /*FUN*/), tale.js(피아노·이야기 극장 EPS /*TALE*/), pics.js(퍼즐 사진 /*PICS*/), sk.js(색칠 밑그림 /*SK*/)
- new.js(/*NEW*/): seek 넓은 맵 숨바꼭질, link 선 잇기(LSETS), trace 따라 그리기(TR.line/num/han 획 좌표 0~100), smash 화면 쾅쾅. 테스트 /tmp/n.py
- 새 캐릭터(GPT 그림): 원본 gpt/NN.png(프롬프트 번호), 잘라낸 것 cast/*.png. 분홍(#FF00FF) 배경 제거는 min(r,b)-g 기준. 주연 솔이·별이(토끼), 조연 뒤뚱·방울·살랑, 서브 삐삐·또르·반짝, 보조 부엉 선생님·붕이·쏙쏙. 동작 그림(13~28번)이 오면 몽이·친구들을 교체
- 이야기 극장은 주인공이 아이 이름({야},{이름})을 부르며 직접 말 거는 방식. 시작 때 승아/세아/둘이 같이 고름
- teeth2(new.js): 입안 클로즈업 양치. 닦고 씻는 놀이는 더러움→깨끗 전후가 크게 보이게
- chars.js(/*CHARS*/): CH[키]=새 캐릭터 정면 그림(webp), CHN=이름. 지금은 seek(친구 찾기)에만 사용. gpt/02~12.png가 기준 그림
- 캐릭터 전면 교체(2026-12-01): 몽이·루루·달리·붕붕·뚝이 삭제. 주인공=솔이. BABY는 <use href="#so-포즈">묶음(SOLP, chars.js), 포즈 전환은 data-p="hi|point|ask|thumb|clap|bye|yum|w1.." 또는 .baby.chew/.yum/.sleep. friend(k)는 FMAP(bunny→별이, chick→삐삐, puppy→뒤뚱, kitty→방울, bear→살랑)로 CH 그림 사용. 내부 키 mong/bunny 등은 그대로 둠
- 옷 입히기(dress) 놀이는 목록에서 뺌(옷 입은 그림이 오면 다시 만들기). 퍼즐 새 그림 NIMG n0~n6
- 솔이 포즈 원본: gpt/13.png(말 걸기 16), gpt/15.png(움직임). 14·16번(얼굴 크게·생활)이 오면 자기/목욕/입 벌리기 포즈 추가
- rescue(new.js): 출동! 구조대. 클리어 횟수에 따라 소방차→구급차→경찰차 순환. vtop/vside가 차 그림(SVG). 테스트 /tmp/r.py
- panim(el,[포즈...],ms,반복): 솔이 포즈를 차례로 넘겨 움직이게 함(홈 화면 인사, 춤 놀이, 축하 화면, 요리 구경)
- PDF 그림(2026-12-02): gpt/pdf1/A1~E4.png(솔이 A1~A11, 별이 B1~B11, 조연 C1~C6, 서브 D1~D6, 효과 E1~E4), src2.pdf에 E5 추가분. 반영한 것은 솔이 A3·A6·A7·A8·A9·A10·A11 일부뿐. 별이·조연·효과는 미반영
- 솔이 포즈: 전신(idle, mud/wet/foamh/foamb/towel/clean, sick/band/happy, o1~o9 옷, flag/balloon/gift/cup/fall, 옛 13·15번 hi/point/ask…) / 상반신(t1~t4 말하기, m2~m4 입 벌리기, ch1~ch3 씹기, g4 꿀꺽, sl3·sl4 침대). 상반신은 .p-lens(흰 원)와 함께 확대 장면처럼 보여 줌. HEAD()는 svg.hd로 상반신 hd0 기본, 말할 때 talkA가 t1~t4 순환
- STEP.cut(cook.js 끝): 칼이 손가락을 따라가고 안내선에 맞춰 실제로 갈라짐. A1·A2(걷기·점프)는 캐릭터가 약 100px로 작아 못 씀
- 친구 그림(PDF C·D·B9): chars.js의 FR[키][포즈] (front/happy/ask/thumb/clap/yay/eat/sleep/cry/wow/peek/bye 등). friend(k,포즈)로 그리고 fpose(el,k,포즈)로 바꿈. CH[k]도 FR front로 덮어씀. 효과 그림 FXI[이모지] → fx()가 이모지 대신 그림 사용(✨⭐💦💧💗💨🫧🔥🎆)
- 소리 자리: AUD[파일이름]=dataURL 을 /*AUD*/ 자리에 넣으면 됨. 대사는 VMAP(문장→번호, voice_map.json과 대사목록.txt 기준)로 찾아 AUD[번호_PV]→AUD[번호]→없으면 기기 음성. PV=1 승아,2 세아,3 둘. 효과음은 SMAP(S.chop→s_chop 등)에 있는 것만 연결됨. 배경음악(m_*)과 나머지 효과음(s_siren_* 등)은 파일이 오면 연결 코드 추가 필요
- 녹음 음성: aud/game/*.mp3(원본 217개, 엣지 TTS) → aud/enc(32kbps) → audio.js(Object.assign(AUD,…), /*AUD*/). 빠진 대사는 대사목록_추가.txt(x001~, voice_map2.json) — 파일이 오면 VMAP에 x 번호도 합쳐야 함

## 2026-12-02
- 녹음 음성/효과음은 `aplay(name,vol,voice)`로 WebAudio(ac) 재생 (new Audio(dataURL)는 기기에서 막혀 무음이었음). 실패 시 TTS로 넘어감.
- spr.js(SP) 반영: `wash(c,'dish'|'home'|'pet')` 3종(설거지·빨래와 청소·동물 목욕, id dish/laundry/petbath), 세균 스프라이트(germSVG→img, scare), 숨바꼭질 tree/box/tent/나비/새, 구조대 bush·불 스프라이트.
- MP3.zip(12/2)은 기존 217개와 동일 파일. 효과음(s_*)·배경음(m_*)·추가 대사(x001~)는 아직 없음.
- 남은 것: G(요리)·H(소품 프레임) 시트, E5/E6 미사용. 게시 버전은 publish 결과 참고.
- 밥 먹이기 = feed2 (new.js): 아기 의자(hchair, CSS) → 숟가락으로 떠먹이기(SP.bowl0-3/meal0-3, 숟가락 SVG에 음식) → 손에 쥐고 먹기(SP.burger/kimbap/pizza, mask로 베어문 자국, 앞발 .paw) → 입 닦기. SAVE.clear.meal로 메뉴 순환. 우유(milk)는 옛 feed 그대로(SP.bottle0-3 미사용).
- 받은 그림에 없는 것: 의자에 앉은 포즈, 음식 쥔 포즈, 음식 뜬 숟가락 → 코드로 그림. 요청 시 프롬프트 제공.
- I1(UI) 반영: SP.ustar0-3/ulock/ulock2/utrophy/utrophy3/uplay. 완료 화면 별·별 개수·잠금 배지·업적 제목에 사용. 재생 버튼(uplay)·별 채움 단계는 미사용.
- 먹기 공용 함수(new.js): hchair(par), spoonEat, handEat(drink 지원), wipeMouth. feed2(밥), milk2(우유, SP.bottle0-3), cook.js STEP.eat(만든 요리를 의자에서: 🍔🍕🥢=쥐고, drink=들고 마심, 나머지=숟가락)에서 사용. 테스트 /tmp/t5.py(요리 8종), fd.py, mk.py.
- 다음 후보: 요리 과정에 G시트(씻기·썰기·냄비/팬 단계) 반영, 별 채움 단계(ustar0-3) 활용, 추가 대사 녹음 연결.
- 요리 stir(cook): G3 그림 kpot0-3(수프)/krice0-3(볶음밥) 프레임을 .ves.spv 위에 표시(spvOn), plate 단계도 마지막 프레임. kegg0-3·kcake0-3은 잘라 두었으나 미사용(달걀·팬케이크 단계는 기존 방식).
- eatAfter(c,foods,msg,intro) (new.js): 쿠키·도시락·케이크 완성 뒤 아기 의자에서 먹는 마무리. 아이스크림 가게는 손님에게 주고 끝(먹는 장면 없음). 테스트 /tmp/ef.py.
- 색칠하기(coloring, 'art' 카테고리 id color): sk.js 그림은 split_sk.py(H=14,minpx=2200)로 큰 칸을 잘록한 곳에서 나눠 회색(150) 선을 구워 넣은 640x561 PNG. 원본은 sk_orig.js. 칠하기는 regions()로 칸 번호(lab)를 미리 매겨 칸 전체+선 가장자리까지 칠함(흰 틈 없음). 색칠 그림에 옛 캐릭터(더듬이 캐릭터 등)가 아직 남아 있음 → 새 선화 필요.
- 이야기 극장 2 (cine.js, 빌드 시 new.js 뒤에 붙음): cine(c) → K.shot(배경,build,cam) / K.actor / K.say(대화 중 터치 잠금 .cnlock) / K.tap·K.drag·K.hold·K.stir(빛나는 대상만 조작, data-m에 방식) / K.fly / K.who / K.end. 소품 SVG는 CP, 배경은 CBG. 1화 ep_lemon(t_lemon '레모네이드 가게'): 사용자가 준 대본(f90af429-attachment.txt, 6편: 레모네이드·타임캡슐·눈 오는 날·망가진 장난감·성 만들기·캠핑) 1번 기반, 대사는 유아용으로 새로 씀. 음성은 기기 TTS. 테스트 /tmp/cn.py [w h].
- 사용자 요구: 알피 게임 형식(캐릭터끼리 대화, 장면마다 구도 변화, 장면 속 물건 조작, 팔면 줄어드는 디테일), 대화 중 터치 잠금, 게임마다 조작 방식 다양화(누르면 끝나는 방식 반복 금지).
- 병원놀이 = hospital2 (cine.js): cine 틀 사용. 사례 3개가 SAVE.clear.hospital 순서로 돈다(window.__hc로 강제 가능): ①살랑 감기(귀 체온계 끌기+꾹, 청진기 움직이기, 콧물 닦기, 물약 따르기+먹이기, 이마 패치) ②뒤뚱 발 다침(엑스레이, 소독, 붕대 감기, 목발, 배지) ③삐삐 배탈(청진기, 찜질팩 꾹, 배 문지르기, 약). 부위 좌표 HA, 도구 SVG HT. 도구는 전부 코드 그림(받은 그림 없음).
- 설거지 세균 버그: img의 내장 속성 x와 겹쳐 도망 안 가던 것 → g.gone/g.sc로 수정(겁먹고 도망).
- 사용자 요구(12/2): 이모지·도형으로 때운 소품 전부 목록화 → 사용자가 그림 받아옴. 물 헹굼·씻김 쾌감, 실제 같은 과정(착즙기·믹서 등), 카테고리별 고유 조작 방식.
- 이모지 → Fluent Emoji 3D(Microsoft, MIT; npm @lobehub/fluent-emoji-3d 1.1.0, vendor/fl): emj.js(EMJ, 312개 88px webp)를 /*EMJ*/에 넣고, 스크립트 끝의 MutationObserver가 글자 이모지를 <x-e class="emj e-코드"> (글자는 숨겨 둔 채 유지 → textContent 비교 로직 그대로)로 감싼다. 새 이모지를 쓰면 emj.js 재생성 필요(스캔 스크립트는 12/2 대화 참고). 캔버스에 그리는 이모지와 CSS content는 그대로.
- chars.js 전 캐릭터 그림의 자홍빛 테두리 제거(원본 chars_orig.js).
- 사용자 목표(12/2): 출시해도 될 품질. 스스로 불편한 점을 찾아 계속 개선하고, 혼자 안 되는 것은 사용자에게 요청.
- 숨바꼭질 = seek2 (new.js): 장소 3곳(SK2: park 놀이공원 / kids 키즈카페 / green 공원, SAVE.clear.seek 순환, window.__sk로 강제) × 숨는 방법(l r t in up under group pit ride), 빈 곳(헛짚기) 포함, 가끔 빼꼼. 소품은 Fluent 이모지(200px). 장면 그림·숨은 포즈 그림은 사용자가 구해 올 예정.
- 이야기 극장 2 전 6화 완성(cine.js): ep_lemon, ep_capsule, ep_snow, ep_toy, ep_castle, ep_camp (t_lemon…t_camp). K.em(3D 이모지 소품), K.bg, K.choose 추가. gen_emj.py가 emj.js 재생성(SK2·cine.js 이모지는 200px). 옛 이야기 5편(tale.js EPS)은 아직 남아 있음.
- 사용자 지시(12/2 14:54): "게임 콘텐츠 다 뒤져서 내가 말한 것 전부 적용" → 남은 범위: 옛 이야기 5편 교체/삭제, 요리·생활·퍼즐·두뇌 카테고리 조작 다양화, 씻기·헹굼 쾌감, 실제 같은 조리 기구 과정.
- 전수 점검(12/2 15:40): /tmp/audit.py가 79개 게임 첫 화면을 찍어 직접 검토. 이번 반영: cine 손가락 안내(tap/hold/circ)·조작 중 캐릭터 반응(.cnw.busy)·세로 화면 장면 크게(asp .78)·땅 파기 표시+삽, 옛 이야기 5편 메뉴에서 제외(코드는 tale.js에 남음), 퀴즈 9종 문제 카드+솔이 반응, 폰에서 솔이 크게, 방 소품, 옛 캐릭터 색칠 그림 3장 제외.
- 점검에서 찾은 남은 문제(우선순위): ①요리 씻기·김밥·케이크·쿠키·도시락이 단색 도형 ②목욕·재우기·기저귀 장면 빈약 ③퍼즐 그림이 옛 디자인 ④흔들리는 곳 찾기(hide)가 숨바꼭질과 겹치고 빈약 ⑤불 끄기(fire)·장보기(mart)·낚시(fish)·풍선 장면 빈약, 조작이 '누르면 끝' ⑥정리·분류 3종 소품 작음 ⑦춤·악기 캐릭터 동작 부족.
- cine: K.pour(el,target)(대상 위로 이동→기울임→내용물 떨어짐→제자리), K.pourHold, K.stream. 레모네이드: 수도꼭지 물줄기, 설탕 붓기, 숟가락은 물통에 꽂혀(CP.pitcher 4번째 인자=기울기) 좌우로 젓기. 타임캡슐 물뿌리개·병원 물약병도 pourHold. 사용자 원칙: 도구는 대상에 가서 실제처럼 작동(밖에서 허공에 움직이면 안 됨), 터치 한 번에 자연스러운 연출이 이어져도 좋음. 비슷한 맥락은 전부 같이 고칠 것.
- fire2(new.js): 누른 채 겨눠 물줄기 쏘기 + 물탱크 게이지 + 소화전 꾹 눌러 채우기 + 사다리 꾹 올려 고양이 구조. fishing2: 낚싯바늘 끌어 내리기→물면 위로 끌어올리기, 쓰레기(장화·깡통)는 쓰레기통으로. 테스트 /tmp/ff.py, fd2.py.
- 새 대본(73a41150-attachment.txt, 10화, 알피 게임 모티브·카메라 구도 표기) 반영: 이야기 극장 10편 = ep_lemon·ep_capsule·ep_snow·ep_toy·ep_puppy·ep_castle·ep_ghost·ep_camp·ep_school·ep_dino. 신규 4편(강아지 뭉치: 움직이는 대상 잡기·과자 들어 앉히기·악수·쓰다듬기·공 던지기 / 유령의 집: 변장, K.torch 손전등으로 초인종 찾기, 유령=부엉 선생님, 사탕 담기 / 새 학교 첫날: 가방, 응원, 인사 고르기, 자리 앉히기, 공 받기 / 공룡 시간 여행: 빨간 단추, 화면 흔들림, 사탕 주기, 쓰다듬기, 파란 단추 충전). 기존 6편도 새 대본에 맞춰 대사·등장인물 수정. 아기 곰·뭉치·티라노는 이모지 그림.
- mart2(new.js): 선반→카트 끌어 담기, 계산대 스캐너 위로 지나가게 끌기(edrag에 move 훅 추가), 동전 n개로 계산. 테스트 /tmp/mt.py.
- 퍼즐: 이야기 장면 8장(sp0,sp2~sp7,sp9; /tmp/cap.py로 .cnv를 2배 해상도 캡처→900px webp)을 NIMG에 추가(spr.js 끝 Object.assign), 그림 고르기 2열.
- seek2 보강: 원근(먼 줄 작게·가까운 줄 크게), 그림자, 지평선 풍경(hz), 장식 움직임(관람차 회전·구름·풍선), 키득키득 단서, 찾으면 색종이, 다 찾으면 모두 모여 환호 후 완료.
- 공통 연출(스크립트 끝): 터치 물결(.rip), S.ding/S.boing에 안내 솔이 반응(r-yes/r-no), 3연속 성공 시 칭찬 띠+음성(이야기 중엔 제외), 15초 멈추면 안내 다시 읽기.

## 2026-12-02 저녁 — 사용자가 준 그림 6장 반영
- 원본 gpt/j/*.png(wash, kimbap, bake, lunch, care, scene) → cutj.py/cutj2.py/cutj3.py로 잘라 gpt/j/*.webp → spr2.js(Object.assign(SP,…), build.sh에서 spr.js 뒤에 붙음). 키: jw0-3(수도꼭지+당근 4단계, 수도꼭지 위치 맞춤), jk0/jk1/jk2/jk3/jkS(김만)/jks(김밥 한 개), jb0/jb1(쿠키 판), jbc0/jbc1(쿠키 낱개), jb2(시트+짤주머니)/jb3/jb3n(촛불 끈 것), jl0-3(도시락, 상자 기준 정렬), jtub, jspg(스펀지), jcrib, jpow(파우더), jsk0-2(키즈카페·공원·놀이공원 섬), jo_bin/jo_sl/jo_st1/jo_st2(쓰레기통·미끄럼틀·그루터기).
- up.js(build.sh에서 cook.js 뒤에 붙음, CSS는 실행 시 <style> 주입): STEP.wash(당근=프레임 전환, 그 외=같은 수도꼭지+거품→헹굼), 김밥 STEP.spread/top/roll/plate/eat(마스크로 밥·속 재료 드러내기), cookie2(밀대→틀 찍기→오븐→구운 판→먹기), cake2(꾹 눌러 크림→딸기→초→jb3→후 불기→먹기), lunch2(칸별 마스크로 jl1/jl2 드러내기→jl3). GAMES는 cookie2/cake2/lunch2로 연결(옛 함수는 그림 없을 때 대체용).
- care.js: 목욕 욕조=jtub(오리 누르면 삑), 비누 도구=jspg, 재우기=jcrib(앞 난간·이불을 clip-path로 덮음). 기저귀(main.html): 매트(.dmat, CSS), 파우더 통이 가서 기울여 톡톡(한 번 누르면 연출).
- seek2: SK2의 이모지 자리에 SP 키를 쓰면 그림으로 표시(G()), 놀이공원·공원 지평선에 섬 그림(아래쪽 페이드), 쓰레기통·미끄럼틀·그루터기 교체. 키즈카페 섬(jsk0)과 jo_st2(눈 보이는 그루터기)는 미사용.
- 받은 그림 중 사람 아기가 들어간 것(목욕 2번째, 기저귀)은 아기 부분을 쓰지 않음.
- 사용자에게 준 파일: 그림체_참고.png(캐릭터·소품·화면 모음), 그림_요청문.txt(공통 문구 A~D + 요소 A~G, 애니메이션 4컷 M·N·P, 캐릭터 포즈 Q, 배경 R 목록). 사용자가 이 목록대로 그림을 만들어 올 예정.
- 테스트: /tmp/wsh.py(씻기), ck.py cookie|cake|lunch cook, cr.py(목욕·재우기·기저귀), sk3.py(숨바꼭질 지평선). t5.py는 느려서 레시피 하나씩 실행.
- 빌드 크기 16.1MB (한도 16.78MB) — 그림을 더 넣으려면 audio.js(5.6MB)나 chars.js를 줄여야 함.
- 검수 규칙(12/2 사용자 지적: 당근이 화면 아래로 잘림): 새 장면은 390x844만 보지 말고 /tmp/vw.py로 360x640·390x664·390x844·768x1024·1024x768에서 대상 요소가 화면 밖/안내 말풍선 밑으로 가는지 확인. 당근 씻기(.jws)는 work가 아니라 화면 높이 기준(T0~H-16)으로 크기를 잡음.
- 12/2 밤: 배경 4장(b77ba509) → gpt/j/bgroom·bgnight·bgbath·bgkit.webp(spr2.js). up.js 끝의 <style>: .kitchen(조리대 윗선이 화면 58%에 오도록 위치 계산, 아래는 나무색 #fdca8d), room()이 기본/분홍이면 .bgr, 목욕(d8f3ff)이면 .bgb, 재우기 .night.bgn=밤 방. 이야기 극장(.cnw.room/.kitchen)과 병원에는 아직 미적용.
- 12/2 밤(2): PDF 3개+PNG 3장 수령. 중복 제거 결과 새 시트 7장 → gpt/k/ (I1-K3-001=I2 왕관·메달·별·무지개, 002=J1 구름·해·비·눈 얼굴 4컷, 003=J2 꽃·풀·별·달 4컷, 004=K1 경찰차·구급차·소방차 옆/위/앞, 005=K2 경광등·사다리·구급차 문·주행 4컷, 006=K3 제복 솔이·별이(경찰·구급·소방)+불난 집·집·구급상자, NEW_A12=쿠키 반죽 4모양). I1(000)은 기존과 동일해 제외.
- cutk.py: 흰 배경+흰 물체용 key2(T≥250, 열림 연산으로 누수 방지, 아래쪽 14% 옅은 그림자 제거) → gpt/k/out/*.webp → spr2.js. 키: jd_star/heart/moon/bear, ve_pol/amb/fire(옆), vt_*(위, 위쪽이 앞), vp0-3·vf0-3·va0-3(4컷), u_sol_|u_byeol_ + pol/med/fire, hs_fire, hs_ok, kit, wc0-3(구름), ws0-3(해), rb0-3(무지개), crown.
- 적용: gen_emj.py에서 🚒🚓🚑를 ve_*로 교체(전 게임), rescue의 vside/vtop=K1 그림, rspk()로 제복 솔이 추가, 집=hs_ok, fire2에 소방관 솔이+사다리 4컷, cookie2 틀 찍기=반죽 그림 4모양, .sun/.cl=해·구름 얼굴 4컷(CSS keyframes), 완료 화면 무지개(.wrb). 미사용: J2 전체, 비·눈 구름, 메달·왕관, vp/va 4컷, 별이 제복, hs_fire, kit, 차량 앞모습.
- audio.js: recomp_aud.py로 앞뒤 무음 제거(32k 유지) → 5.6MB→4.2MB (원본 audio_orig.js). 빌드 15.3MB.
- 12/2 밤(3): v2 설계 프롬프트로 만든 그림 수령(playground_v2_R1-Q6.pdf + 낱개 PNG, gpt/v2/). 세로 배경 R1~R4 → pbroom/pbnight/pbbath/pbkit(1024x1536, 바닥선 61%/61%/59.7%/58%), up.js 끝 <style>의 @media(orientation:portrait)에서 바닥선을 화면 60% 부근에 맞춰 배치(가로 화면은 기존 bgroom 등 가로 그림 유지). B3 욕조 tb_back/tb_front+foam1/foam2(.tub.jt2), B4 침대 bd_back/bd_front/bd_blk(.crib.b2, .bdblk, .inbed), 곰인형 teddy는 🧸 이모지 교체(gen_emj). jtub·jcrib는 빌드에서 제외.
- Q1·Q2·Q5·Q6 캐릭터 시트는 미사용: 귀가 아래로 처지고 앞머리가 있는 다른 생김새(솔이는 귀가 위로 선 토끼). 사용자 결정 대기(다시 생성 vs 솔이 디자인 전체 교체). R3 다른 버전(베이지 바닥)도 보관만.
- 12/3: 간편 로그인 도입(main.html). PROFILES(seunga/sea/kinder)+손님 guestP(name). login(u): SAVE를 'pl-save@<id>'에서 불러옴(승아·세아는 자기 기록 없으면 예전 'pl-save' 물려받음), PV=u.pv(손님 9 → 이름 든 대사는 TTS). LS의 last/on/hat/trm/tri* 키는 사용자별(UKEY). 시작 화면 #who(whoDraw), 허브 #ubtn(바꾸기→showStart). cine K.who는 USER.pn 사용(선택창 없음). 테스트용 숨은 #go=승아 로그인. 테스트 /tmp/lg.py.
- 사용자 방향(12/3): "옛 야후꾸러기처럼" — 미니게임 포털. 요청 백로그: ①아바타 옷 입히기 ②손님 주문형 음식점(슈 게임 방식 참고, 캐릭터·그림 복제 금지) ③만두 가게 ④수족관 사건(상어로부터 물고기 지키기, 물고기 종류 확대) ⑤대문을 포털처럼. 필요한 그림은 이미지_제작_설계프롬프트.txt v3의 S~W 목록. 아직 구현 전.
- 미결정: 캐릭터 생김새(귀 선 솔이 유지 vs 귀 처진 새 토끼) — 옷 입히기 기준 몸(S1)이 여기에 달림.
- 아티팩트 링크는 고정(같은 slug에 계속 게시). 사용자에게 안내함.
- 12/3 오전 게시(1796...다음 버전): up.js에 추가 — guard(바다 지킴이, sea 카테고리; sk_ang/sk_dz/sk_sc/sk_hap, fs_* 물고기), teeth3(치약 짜기 연출→빠른 닦기→수도꼭지·컵·가글·뱉기), STEP.flip v2(.fr2 서서히 익음+뒤집개 .spat 끌기), STEP.cut v3(위에서 본 칼 .kn3, 조각 .slc 그대로 남김, 볶음밥은 가로 3번 다지기 .dcb), STEP.plate 볶음밥(.jrp, krm 그림 3숟가락+고명), 볶을 때 들썩(.tos,.jgr). cook.js: 토핑 슬롯 배치(SL), ingSVG가 SP.ig_<재료>(Fluent 3D 임시) 사용. new.js mart2 checkout: 레일→계산원 스캔→모음→장바구니→천 원 지폐 N장(번호 칸, 숫자 세기). care.js 목욕 물자국 제거. dance·toys는 GAMES/STORY에서 제거(함수는 남김). krice/kpot 프레임은 가장자리 조각 제거본으로 spr2.js에서 덮어씀.
- 사용자 원칙(12/3): "목적은 재미와 교육". 아기가 무엇을 눌러야 하는지(빛·손가락)와 축하받는 느낌을 명확히. HTML 파일은 사용자가 완성했다고 할 때까지 만들지 말 것(링크만 갱신).
- 백로그(사용자 요청, 미착수): 낚시 v3(미끼 고르기→던지기→기다림→입질 시 연타로 감기→"○○를 잡았다!"→크기 랜덤·최대 기록 왕관; 새 에셋 gpt/k/sea.png=바위3·해초2·산호2·모래·조개), 농장(씨앗 고르기→팔 곳 표시·모종삽→심기·덮기·물→씨앗별 성장→수확→창고), 요리 잠금 연계(잠긴 요리 터치→필요한 수확물/생선 안내→해당 게임 이동), 옷 입히기, 주문형 음식점, 만두 가게, 대문 포털화, 장난감 정리 재제작 여부, cbar 8단계 폭 넘침(390px).
- 12/3 09:25 게시: fishing3(up.js; 미끼 3종→동그라미 눌러 던지기→기다림→입질 연타 게이지→"○○를 잡았다!" 크기 cm·자·SAVE.frec 최고 기록 왕관, 감는 중 50% 확률 상어 추격 연출; 바닥 장식 sd_* = sea.png 9종), guard v2(파도마다 속도·체력 증가, 3번째 파도부터 2마리, 하트 3개, 닿으면 물고기 다침(🩹)·하트 감소, 0이면 "다시 지켜 주기"). fs_*/sd_* 가장자리 조각 제거. 구름 .cl 흰 덩어리(::before/::after) 제거.
- 남은 백로그: 농장 개편+창고+요리 잠금 연계, 옷 입히기, 주문형 음식점, 만두 가게, 대문 포털화, 장난감 정리 재제작, cbar 8단계 폭, 달걀 고명 이모지(🍳가 프라이팬 그림).
- 12/3 09:40 게시: farm2(up.js; 씨앗 4종 고르기→3곳 중 터치→모종삽 파기 연출→씨앗 끌기→덮기→꾹 눌러 물→새싹→해님 터치→자람(plantSVG 작물별)→물→수확(딸기·토마토=따기, 당근=뽑기, 감자=캐기)→창고 SAVE.barn[crop]+=3). 숨은 요리 4종(RECIPES berry/potsoup/tomsal/carjuice, GAMES c_berry 등) LOCKS로 잠금, open()에서 isLocked면 lockPop(필요 재료·보유 수·"농장에서 길러 오기"→SAVE.wantCrop). 타일 잠금 클래스는 tlk(.lk는 기존 자물쇠 스타일과 충돌).
- 공개 접근: 아티팩트 read=owner(비공개). 사용자는 로그인 없는 공개 사이트를 원함. GitHub 미연결이라 내가 배포 불가 → 사용자에게 GitHub 연결+빈 공개 저장소 요청함(연결되면 GitHub Pages로 배포, 이후 push로 갱신). 시작 화면에 딸 이름·어린이집 이름이 공개로 보인다는 점 안내함.

## 2026-12-03 10시 — 공개 공유 대응(게시 구조 변경)
- 사용자가 공유→"링크가 있는 모든 사용자"를 누르면 "이 버전을 공개 공유용으로 검토하지 못했습니다(이미지 JPEG/PNG/GIF/WebP, 오디오 MP3/WAV…)" 오류. 한 파일(inline base64)로는 SVG data URL 제거, MP3에 ID3 머리말, 이모지 완성 주소, 내장 글꼴 제거까지 해도 계속 실패.
- 그래서 게시 구조를 파일 분리로 바꿈: `sh build.sh`(play/index.html, 테스트용 한 파일) → `python3 split.py` → play2/index.html + play2/m/ (a.mp3 = 소리 217개 이어 붙인 MP3 하나 + AUD 값 'm/a.mp3#오프셋,길이', e0/e1.webp = 이모지 그림판 2장(EMJ={이모지:[판,열,행]}, EMA), j*.jpg, p*.png, w*.webp). **한 버전 최대 512개 파일** → 지금 501개. split.py의 DEAD/DUP 목록이 안 쓰는 그림을 뺌(그림을 추가하면 개수 확인).
- 게시: publish_files에 index.html + m/ 파일을 256개 이하씩 나눠 올림(파일 이름은 순번이라 play2.cnt.json의 개수로 목록 작성). 그림 내용이 바뀌면 이름↔내용 대응이 통째로 바뀌므로 전부 다시 올려야 함(1회차 mode:"replace", 2회차 patch). 코드만 바뀌고 그림·소리 목록이 그대로면 index.html만 올려도 됨(split 결과 cnt가 같고 m/ 파일 해시가 같은지 확인).
- main.html aplay: data: 주소, 일반 파일, '파일#오프셋,길이' 모두 지원(APK 캐시). 글꼴 Jua는 뺌(font.css·vendor/font에 내장용 남아 있음, build.sh의 <!--FONT--> 자리). 퍼즐의 옛 SVG 그림(ART)은 목록에서 제외.
- split 버전 테스트: play2에서 `python3 -m http.server 8123` 후 /tmp/t_http.py(전 게임 열기), /tmp/sp.py(요청 실패·소리 217개 디코드).
- 화질 개선 진행 중: sr/sr.py(Real-ESRGAN anime 6B, 4배), sr/sea4.png·fish4.png·shark4.png, hq.py(다시 자르기 → gpt/k/hq/). hq.py는 kelp·coral1·물고기 시트·sk_dz가 안 나오는 문제 남음(마스크가 칸 가장자리에 닿는 조각을 버려서). 아직 게임에 미반영.

## 2026-12-03 11시 — 공개 통과 후
- 파일 분리 구조로 공개 공유 통과(read=public). 이후 게시는 shared_live:'public' + artifact_title:'승아·세아 놀이터' 필수. 마지막 게시 버전 1796262913-53f9 (502개 파일: index.html, m/a.mp3, m/e0·e1.webp, m/f.woff2(Jua 글꼴 파일, 공개 유지 확인), j·p·w 그림).
- split.py: 이름 고정(play2.map.json 해시→이름), 실행하면 play2.todo.json에 올릴/지울 파일 목록. 게시 뒤 `cp play2.cur.json play2.pub.json; cp play2.map.new.json play2.map.json`.
- 이모지: gen_emj.py 192px, split이 그림판 2장(14열, 칸 192)으로 묶고 실행 때 canvas로 한 칸씩 잘라 CSS 규칙 생성(CSS 위치 방식은 정사각형이 아닌 칸에서 옆 그림이 비쳐서 폐기).
- 수정: STEP.flip 멈춤(busy 플래그), 퀴즈 엔진(fun.js quiz: lay()로 문제 카드·보기 겹침 방지, 같은 문제 중복 방지 seen, 손가락 도움은 2번 틀리거나 14초 뒤에만, pattern은 한 줄+빈칸(.qpc/.qsl), NEED 상황 그림 교체), 허브 타일 아이콘 크게(cqw), .pill 가운데 정렬, 버튼 포커스 테두리 제거, 안내 말풍선은 3초쯤 뒤 작게 접힘(.say.mini, 누르면 다시 커짐).
- 사용자 화면은 약 531x475, 690x500 같은 작은 창(Claude 미리보기 창)인 듯 → 검수 크기에 531x475 추가(/tmp/tipt.py, /tmp/qz.py).
- 남은 요청(미착수): ①게임마다 어른용 설명(어떤 놀이·교육 효과) 버튼, 있다는 표시 ②게임 이름 새로 짓기(후보 제시 후 사용자 선택) ③전 게임 검수: 작은 창에서 장면이 작고 단계 표시가 캐릭터를 가림(밥 먹이기 등), 크기·직관성·실제 같은 조작 ④화질: 에셋 4배 선명화 일괄(sr/sr.py, hq.py) + 스프라이트 주변 부스러기 제거(피자·김밥 등) ⑤팬케이크 뒤집기 끝까지 자동 시험 ⑥백로그(생선 구이 연계, 옷 입히기, 음식점, 만두, 포털 대문).

## 2026-12-03 11:20 — 전용 사이트(GitHub Pages) + PWA
- 사용자 GitHub: soneyn21-crypto/soneyn (공개, push 가능, Claude GitHub App 설치됨). 클론 /home/claude/soneyn. 주소 https://soneyn21-crypto.github.io/soneyn/ (Pages 켜짐 여부는 내가 확인 불가: WebFetch 차단, gh api pages 차단 → 사용자에게 Settings→Pages 안내).
- 배포 순서: sh build.sh → python3 split.py → python3 site.py(play2→soneyn: manifest.webmanifest, sw.js, 아이콘, 설치 안내 띠 #pwab, .nojekyll) → soneyn에서 commit → `git -c push.negotiate=true push origin main` 그리고 `git push origin main:gh-pages`(두 가지 다 같은 내용 유지).
- 아티팩트 링크도 계속 유지(같이 갱신). 이야기 극장: 대사 상자 넘침 방지(글씨 자동 축소), 장면 모양은 세로/가로 중 화면을 더 채우는 쪽 선택(cine.js fitA) — 사이트에는 반영, 아티팩트에는 아직 미게시.

## 2026-12-03 12:30 — 이름 "솔이랑 놀자", 사이트 가동
- 게임 이름: 솔이랑 놀자(제목·매니페스트·아티팩트 제목). 아티팩트 게시 때 artifact_title:'솔이랑 놀자'. 사이트(https://soneyn21-crypto.github.io/soneyn/) 정상 동작을 사용자가 확인. 마지막 아티팩트 버전 1796268748-7fcb(505개 파일; 512 한도 주의).
- 받은 그림: gpt/n/food1.png(햄·바나나·피자·소시지: 통째/썬 것/깍둑/익힌 것), egg1.png(달걀 2개·금 간 것·깨지는 것·프라이). cutn.py가 sr/*_4.png(4배)에서 잘라 gpt/n/out/*.webp → spr3.js(build.sh에서 spr2 뒤). 지금 쓰는 것: ig_sausage(햄), ig_banana, pizza(옛 그림 대체, split DUP), egg_fry(볶음밥 고명). 안 쓴 것: ig_wiener, hamsl, hamdc, bansl, pizza_hot, egg_two/crk/open(달걀 깨기 단계에 쓸 것).
- 12/3 낮 수정: blocks(BUILDS 13종, 최근 한 것 제외 3개, 겹침 순서 z=10+순번, lay()로 안내 아래 배치, window.__blk 시험용), balloon(3판: 아무거나→말한 색→말한 색+아기 새 풍선 금지, 별·큰 풍선, .balc 진행 표시), STEP.cut(조각 n×m을 미리 나눠 벌어지게 → 썬 모양 유지, 볶음밥은 가로 3번 다지기, 톡 눌러도 썰림), 볶음밥 담기(밥 담긴 숟가락 .jsp, 고명=달걀프라이·파·케첩 하트), add 재료 통에 이름표(.itl)·누르면 이름 읽기, 수프 색 유지(stir 끝에 st.liq=o.base), 낮은 화면 머리줄 압축(@media min-width:420px and max-height:640px: cbar 위로, 안내 98px, .work 아래 배치), 햄(소시지→햄)·바나나 그림.
- 사용자에게 준 파일: 이미지_요청_프롬프트_v4.txt(공통 문구 + A 요리, A-과정 K·P·S, B 솔이 포즈, C 소품, D 동물 돌보기, E 배경·아이콘).
- 남은 것: 달걀 깨기 단계에 egg 그림 적용, 전 게임 작은 창 검수(/tmp/as_*.png 81장 찍어 둠, 미검토), 에셋 4배 선명화 일괄, 어른용 설명 버튼, 동물 돌보기 자유 놀이로 재제작, 김밥 중간 과정(그림 오면), 네이버·구글 검색 등록 안내, 백로그.

## 2026-12-03 13:30 — 새 그림 대량 반영, 주 배포처는 사이트
- **주 배포처 = GitHub 사이트**(https://soneyn21-crypto.github.io/soneyn/). 아티팩트는 파일 512개 한도 때문에 버전 1796268748-7fcb에서 멈춤(그림이 559개로 늘어 더는 못 올림). 배포: build.sh → split.py → site.py → soneyn 커밋 → push main + main:gh-pages.
- 받은 시트(gpt/n/): food1(햄·바나나·피자·소시지), egg1(달걀 4단계), kit1(조리 도구 6·손 도구 6·재료 통 12), veg1(채소·과일 8종 × 통째/썬 것/깍둑), kb1(김밥: 김발 4단계, 속 재료 8, 다 올린 것, 반 만 것, 통김밥, 조각; **투명 배경 PNG** → cutn.py가 알파를 그대로 사용). 전부 sr/sr.py로 4배 → cutn.py(`--only 시트` / `--skip`=spr3.js만 다시) → gpt/n/out → spr3.js(USE 목록).
- 반영: ADDS 아이콘(물 주전자·기름·우유·밀가루·밥·요구르트), 팬·냄비 그림(.ves.pan/.pot ::before), 볶음밥 숟가락(a_spoonrice)·접시, ig_* 8종 통째 그림, add 칸의 썬 재료 그림(sl_/dc_, 햄 hamdc/hamsl), 달걀 깨기(STEP.crack: egg_crk→egg_open→egg_fry), 김밥(STEP.spread/top/roll: kb0~3 프레임, 속 재료 5개 하나씩 → kb4 → kb5 → kb_roll, 썰기 ig_kimbap=kb5에서 자른 것, 조각 kb_pc).
- 화면: #vivid 테마(쨍한 색·광택·파란 집/초록 다시 버튼·재료 칸 카드), 안내 말풍선은 읽은 뒤 집 버튼 아래 솔이 얼굴 단추로 접힘(.say.mini), 머리줄 압축(420px 이상), 대문 이야기 순서 아이콘(.strip i) 누르면 그 놀이로 이동, 기저귀: 더러운 기저귀(.dpv+.dstain)→휴지통, 아이콘 👶.
- 아직 안 쓴 그림: a_board, a_gbowl, a_knife, a_spatula, a_ladle, a_whisk, a_spoon, a_blender, a_juicer, a_sugar, a_salt, a_butter, kf_spi/egg/crab, ig_wiener, pizza_hot, egg_two. 냄비 안 재료 조각(pieceSVG)은 아직 코드 그림.
- 남은 것: 전 게임 작은 창 검수(/tmp/asheet0~4.png 미검토), 옛 스프라이트 4배 선명화, 어른용 설명 버튼, 동물 돌보기 재제작, 믹서·착즙기·거품기 등 남은 도구 그림 연결, veg 시트 경계의 흰 점선 다듬기, 검색 등록 안내.

## 2026-12-03 14:40
- 안내 말풍선: 뜬 뒤 1.2~1.9초에 완전히 사라짐(.say.mini=opacity 0). 요소별 타이머(el._t), 15초 다시 알림 때도 다시 떴다 사라짐. 접힌 단추 방식 폐기.
- 하품(아기 기본 동작)에서 .sleep 쓰던 것 제거(자는 그림이 나와서). 기저귀: .baby.lying + .dmat2(누운 매트), 앞판 젖힘(.dopen)/입히기(.dwear,.tp1,.tp2), 파우더 통은 translate 속성 사용(rotate와 transform 혼용 시 위치 틀어짐). 재우기: .pathand 손 토닥.
- cutn.py: 고해상도 가장자리 배경 띠 제거(bgl) + veg1은 eb=True(위아래에서 이어진 흰 주머니 제거; dc_onion·dc_potato 제외). jwS(물 틀기 전 당근)는 파인 자리를 메워 spr2.js에 직접 교체(gpt/j/jwS.webp).
- 김밥 속 재료 칸은 한 줄(.tray.ktr), 김발은 칸 위에 맞게 축소(fit).
- 주의: Claude 대화 옆 미리보기(아티팩트)는 12:30 버전에서 멈춰 있음 → 사용자가 거기서 보면 옛 화면. 확인은 사이트 주소에서.
- 남은 것: 팬/냄비 속 조각(pieceSVG)을 받은 그림으로, 미사용 도구 그림 연결, 옛 스프라이트(spr/spr2) 테두리·선명화, 81개 작은 창 검수, 요리 자동 플레이 스크립트(cp.py)가 끝까지 못 감(win False) 원인 확인.
- 14:55: jw0-3을 wash.png 전체에서 덩어리별 소속 칸으로 다시 자름(옆 칸 잎 조각 제거), 수도꼭지 기준 같은 폭(293/610) → .jws 비율·tapk·ingw 값 갱신, jwS도 같은 폭. spr/spr2/spr3 전체에서 가장자리에 잘려 붙은 작은 조각 자동 제거(47장, 백업 /tmp/spr*_bak.js). 김밥 먹기 그림 = kb_pc(선명).
- 15:30: 당근 씻기 새로 만듦(washCarrot, up.js 끝): jwC(깨끗한 당근=jw3 당근+jwS 수도꼭지)+jwD(흙 층, 캔버스) — 문지른 자리만 지워짐, CSS 물줄기(.wst)·튀는 물(wdrops)·흙탕물(.mdp)·거품(bubs), 다 씻으면 수도꼭지 눌러 잠그기. 그림을 수도꼭지(위 31%)/당근(아래 36%) 두 칸으로 나눠 붙여 당근을 크게. 💦/🫧 이모지는 전부 wdrops/bubs/chips(썰 때 조각)로 교체. 안내 말풍선은 pointer-events:none.
- 김밥 담기·먹기 새로 만듦: 접시 a_plate + kb_pc 6조각(.kbp2), 먹기는 접시째 의자 위, 젓가락(.chop)으로 하나씩 집어 입에. 옛 jk3 마스크 방식은 kb_pc 없을 때만.
- 남은 것: 샐러드·수프 등 그릇 속 조각(pieceSVG)이 작은 코드 그림 → sl_/dc_ 그림에서 낱개 조각을 잘라 써야 함. cp.py는 피자(반죽 펴기)를 처리 못 함.
- 15:55: 화면 배치 공용 규칙(cook.js safeTop/safeBot/layW): 요리 .work를 머리줄(집·다시·단계 막대·안내) 아래~바닥(재료 칸 위) 빈 공간 가운데에 최대 크기로, 화면 회전·재료 칸 등장 때 다시 맞춤. washCarrot도 같은 규칙(L()). 
- 썰기: 재료 크게(통 92%, 둥근 것 60%). 다지기(볶음밥·야채 수프): 줄 긋기 대신 아무 데나 톡톡 → 칼이 내려치고(.kn3.slam, 도마 .thud) 가까운 조각 3개+큰 조각 2개가 둘로 쪼개지며 흩어짐(e.r 사각 영역 clip, 조각 중심 기준 회전), 16번 치면 끝, 진행 막대(.chbar). 당근은 다지기 전에 꼭지를 떼어 냄(ig_carrot_nl/lf, spr2.js 끝).
- 16:15 중대 버그 수정: split.py가 play2.map.json을 12:32 이후 저장하지 않아(아티팩트 게시 때만 저장) 배포할 때마다 같은 파일 이름(w427…)에 다른 그림이 배정됨 → 서비스 워커가 그림을 이름으로 영구 캐시해서 기기에서 그림이 뒤바뀜(김밥 판·햄·접시·칼·볼 등). 이제 그림 파일 이름 = 내용 해시 앞 12자리(m/w<hash>.webp), 쓰지 않는 옛 파일 삭제, sw 캐시 이름 nolite-v2(옛 캐시 삭제)·fixed 정규식 [wpj][0-9a-f]{12}.
- 12/3 밤: 바다 지킴이 v3(up.js 끝 guard, 옛 것은 guard_v2): PLAN=shark→trash→jelly→rescue(+ink L≥1, +shark2 L≥2)→boss. 상어 톡톡(닿아도 물고기가 휙 피함, 실패 없음·하트 제거), 쓰레기 🥫🛍️🍾🥤🧴를 배 🛶🧺로 끌어 올리기(환경 교육), 해파리 🪼 톡, 그물 구조(새 친구 GNEW, SAVE.fdex 도감), 문어 🐙 먹물 캔버스 문질러 닦기(30% 남으면 끝), 두 판마다 먹이 주기(🫙→먹이 알갱이, 물고기가 따라가 먹음), 대장 상어(hp 6+L, 화면 흔들림)→친구. 시험 window.__gL, /tmp/gd.py W H. 이모지는 gen_emj.py로 emj.js 재생성.
- 12/4 오전: 공용 터치 보강(main.html 본 블록 끝 hubDraw(); 다음): addEventListener 패치로 기능 있는 요소에 _h/_c 표시(head 첫 스크립트), 미끄러져 취소된 단추 클릭 보정(36px), inR 기본 여유 +26px, 기능 없는 그림 터치 시 통통 튐+뿅 소리+.tpuff(pointer-events:none 장식도 좌표로 찾음). 엄마·아빠 요소: 숨은 별(.hstar, 놀이마다 1개, SAVE.hstar, 대문 🌟 개수 #hsp), 완료 화면 기록 시간(#wtime, SAVE.best), 솔이 5번 빠르게 누르면 장난(빙글·깡총·에취), 어른용 설명 ⓘ(info.js INFO[id]=[놀이,기르는 힘,같이 하기 팁], build.sh COOK 자리에 포함). 바다 지킴이: landOnly(세로면 '휴대폰을 옆으로' 안내 후 시작), 상어 출발 -28/128%·최소 6초(대장 8초)에 걸쳐 접근, 바닥 장식 max-height 32vh.
- 주의: main.html 본 코드는 `{ … }` 블록 안(878~1443) — open/win/hubDraw를 덮어쓰려면 블록 안에서 해야 함(밖에서 바꾸면 window.open만 바뀜).
- 12/4: 솔이 멜빵바지 포즈 12장(gpt/s/pose1.png→cuts.py→gpt/s/out/sp_*.webp) → chars.js SOLP: idle·happy·hi·bye·think·wow 교체, cry·angry·hurt·sleepb·run·back·cheer 추가(main.html .ps CSS에 규칙). 축하 화면 cheer→happy, 솔이 5번 장난에 포즈. 원본 chars.js는 /tmp/chars_before_sp.js.
- 12/4: 김밥 밥 뜨기(.kbowl 밥그릇+주걱 .kpd → 김 위로 2번 끌기 → .kmound 밥 더미 → 쓱쓱 펴기). 주의: .pad 이름은 기존 놀이(simon)와 충돌. 어른용 ⓘ는 재료 칸 있으면 왼쪽 위로.
- 12/4: 그릇·냄비 속 조각 = SP.pc_<재료><번호>(gpt/n/pc, dc_ 낱개 덩어리·sl_ 맨 앞 동그라미를 잘라 spr3.js 끝에 추가). pieceSVG가 그림 있으면 무작위 조각+회전. addItem 반경 .06~.33, 조각 크기 18.
- 12/4 16시: 믹서 STEP.blend v2(up.js 끝, a_blender: 조각이 통에 떨어짐→빨간 단추 .blb 꾹→유리통 모양(.blq clip) 안에 주스 차오름·소용돌이→믹서가 컵 위로 가서 기울여 따름(.blsp 주둥이 위치 측정), 시험 /tmp/blt.py W H, window.__R=RECIPES).
- 12/4 새 그림: gpt/s/pose2(가리키기·질문·박수·엄지척·말하기/먹기 상반신·누운 기저귀), pose3(솔이 13포즈 최신), byeol1(별이 12포즈), shark_owl(튜브 상어 5·부엉 선생님 5). cut2.py(흰 배경 시트 범용 자르기, 미리보기 /tmp/prev_<접두어>.png) → gpt/s/out/sp2_*,sp3_*,by_*,so_*. SOLP 교체(idle·happy·cry·angry·hi·bye·wow·think·hurt·sleepb·run·cheer·yum·point·ask·clap·thumb, 상반신 t1-4·s4·m2-4=talk, ch1-3·g4=eat, lie 새로), FR.byeol 12개, FR.bu(front·point·read·thumb·wow·ask·sleep). 백업 /tmp/chars_before_sp3.js.
- 기저귀: data-p=lie(매트 포함 그림, .lie2), 헌 기저귀 위치 left41% top60% rotate-24, 벗긴 뒤 .bare(엉덩이), .dmat2는 lie 그림 없을 때만.
- 바다 지킴이 길잡이 gpal(튜브 상어 SP.so_sh_*): 상어(.gshark) 나오면 울고, S.ding이면 웃고, 누르면 인사.

## 2026-12-04 대공사(마스터 프롬프트 v2) 1단계
- 마스터 프롬프트: /mnt/user-data/uploads/2d0e0cad-attachment.txt (v2). 원칙: 기존 놀이 삭제 0개, 깊이 우선, 메인 「솔이 키우기」 중심, 대표 콘텐츠=그림 퍼즐·바다 지킴이.
- 소스 백업: soneyn/src/ (코드 + 그림 묶음 js + 빌드 도구). 작업 폴더가 사라져도 src에서 build.sh로 다시 만들 수 있음. 동기화: sh sync_src.sh (작업 폴더 → soneyn/src).
- 이미 있던 안전·부모 기능: 홈 확인창(#cfm), 뒤로 가기 hashchange 막기, 우클릭·확대 막기, 톱니 2초+덧셈(parentGate), 부모 모드(음량 3종·놀이 시간 알림·백업·전체 테스트), 화면 복귀(visibilitychange).
- 기존 81개 → 새 큰 놀이 대응표(3-6 기준, 집 안 돌보기는 메인으로):
  [메인·솔이네 집] meal milk bath teeth sleep diaper(별이 앨범) whack(놀이방 까꿍) clean dish laundry(집안일 이벤트) dress(침실 옷장) animals petbath(반려동물)
  [솔이네 주방] c_rice c_soup c_salad c_pizza c_burger c_juice c_pancake c_kimbap c_berry c_potsoup c_tomsal c_carjuice cake cookie lunch icecream(손님 가게)
  [마트 장보기] mart / [병원놀이] hospital / [농장 체험] farm
  [바다 마을★] guard fish fishfeed sea
  [숨바꼭질 대탐험] seek hide(아기 모드)
  [출동! 구조대] rescue fire / [자동차 운전] car
  [그림 퍼즐 대탐험★] puzzle pz_rot pz_swap pz_half shapes
  [미로 찾기] maze / [같은 그림 찾기] memory link(짝 잇기)
  [퀴즈 기차] q_color q_count q_size q_shadow q_odd q_pattern q_sound q_need q_feel
  [정리 대장] s_color s_kind s_home
  [한글·숫자] trace numbers / [그림 공방] draw color / [음악 놀이] instr simon
  [블록 쌓기] blocks rocket(완성 후 발사) / [쾅쾅 놀이] smash balloon
  [이야기 극장] t_lemon t_capsule t_snow t_toy t_puppy t_castle t_ghost t_camp t_school t_dino
- give(종류,개수,그림): SAVE.inv 저장 + 축하 화면 #wgive에 '그림 +개수' 표시. 연결: 농장 수확(crop_*), 낚시(fish_*), 바다 지킴이 구한 친구(friend). 방울=튜브 상어(FR.bang 새 그림, 바다 길잡이 gpal도 방울). 확인창 '계속 놀기/나가기', overscroll-behavior:none.
- 12/4 17시: 바다 지킴이 피드백 반영 — 쓰레기=큰 초록 재활용 통(.gbin, 잡으면 뚜껑 열림)+손가락 시범(.gdemo), 쓰레기는 물속에 떠 있음(y≤66). 먹이=통을 잡고 흔들면 먹이가 솔솔(.gjar2, 물고기마다 2개 먹으면 '냠냠!'), 먹물=6% 남을 때까지, landOnly 나갈 때 screen.orientation.unlock. 그림체 기준표 솔이랑놀자_그림체_기준.png, 요청 목록 그림_요청_v5.txt(사용자에게 줌). R.pdf(gpt/v3) 새 그림은 R11 놀이공원 맵뿐.
- 12/4 17시 2단계(솔이네 집) 1차: house.js(build.sh /*HOUSE*/, main.html 본 블록 hubDraw() 뒤). hubDraw 감싸서 VIEW 없으면 집(#house, 예전 .hh·#hbody 숨김), VIEW='__drawer'면 예전 분류 화면(서랍). 방 6개 HROOMS(거실 h_living·주방 bgkit·욕실 bgbath·침실 h_bed·놀이방 h_play·마당 h_yard): 그림 비율 그대로 .hscn에 깔고 누르는 자리(hs: x,y,w = 그림 % 좌표, img/em 없으면 점선 빛 테두리 .inv)는 가구 위에. 세로 화면은 좌우로 밀어서 구경(hpan), 방 이동은 ◀▶·점. 상태 4개 SAVE.st(h/c/s/m, 시간당 감소, 낮으면 솔이 머리 위 말풍선→해당 방), 오늘의 부탁 3개 SAVE.q(날짜별, 하면 별+1, 3개 다 하면 +3), 자주 하는 놀이 5칸 SAVE.plog(14일), 키 재기 hgrow, 동네 지도 hmap(임시 이모지). win 감싸서 상태 회복·부탁 체크. 시험 /tmp/hs.py.
- 배경 gpt/h/*.jpg(Dreamina) → wm.py(워터마크 지우기, 1920 webp) → SP.h_living/h_bed/h_play/h_yard/h_lnight(lnight 미사용).
- 새 포즈 p4_*(gpt/v3/p4top_4.png): ch1·ch3=볼 빵빵 씹기, g4=웃음, seat1·seat2(아기 의자 숟가락), nude, dsit(기저귀 차고 앉음 — 기저귀 끝 장면), sl1·sl2(누워 자기), shy, cheer2, peek, peekb. 냉장고 fr_closed/empty/full/heart, 목욕 소품 b1_*, 아기 용품 b2_*(shampoo·diapers·wipes는 영어 글자 있음), 감자·사과·귤 ig_* 교체.
- 받은 소품 2차(gpt/v3): rw_coin/stars3/crown/gift, hx_toybox/toyopen/door/dooropen, lp_lampoff/lampon/curtain/window, sea_seahorse/turtle/dolphin/whale/octopus/crab/starfish/jelly, st_bread/drop/moon/heart. 적용: 집 상태 아이콘·별 동전, 바다 지킴이 해파리·문어·그물 친구(GNEW). 미사용: rw_* 나머지, hx_*, lp_*.
- 12/4 18시 집 v2(사용자 지적: 귀 잘림·아이콘 박스 밖·글자 깨짐·넘김 버벅·무슨 놀이인지 모름): 가구 위 누르는 자리 방식 폐기 → 방 배경(cover) + 그 방 놀이를 큰 그림 카드(.hcard, 흰 카드+이름, 둥실) HSLOT 자리에. 카드 아이콘은 GICON(받은 그림) 우선, 없으면 이모지. 아래 .hbot2(오늘의 부탁·자주 하는 놀이(가로만)·놀이 서랍). 처음 들어오면 안내 말, 6초 가만히 있으면 손가락 .hhand가 카드 콕+솔이 가리키기. 빈 곳 옆으로 밀면 방 이동. resize는 폭 60px 이상 바뀔 때만 다시 그림(주소창 때문에 버벅이던 것). 주의: .hbar·.hl·.hp·.k3(min-width 230)는 기존 스타일과 충돌 → 집에서는 안 씀.
- 12/4 18시반: 아이콘 교체(gen_emj.py REP: 🧩🦈🔍🍋🩺🗄🎵🔊🍞💧🌙❤🪙⭐🎁🏠⚙🐠🐟🦐🐙🩹🫙🐬🐳🐢🦀🪼 → 받은 점토 그림 ic1_/ic2_/fsh_/sea*_/gt_, house.js·info.js도 스캔). 바다 지킴이 물고기=fsh_*·sea2_rainbow/angler 섞어 6마리. v5.pdf(gpt/v5): FIX Q=솔이 앉기(sit,sit2,sitchew,sitlaugh)·위에서 본 매트 기저귀(lie=찬 것, lien=벗은 것)·잠(sl1,sl2)·shy·cheer2·peek·peekb, H1·H4=h_living·h_bed 교체(워터마크 없음). 기저귀: 헌 기저귀 벗기면 data-p=lien, 새 기저귀 입히면 lie. UI 틀(토글·막대·말풍선) gpt/v5/ui 미사용.
- 12/4 19시 3단계-퍼즐 1차(main.html puzzle): 그림 팩 탭(새 그림 pz_*·친구들 n*·이야기 극장 sp*·그림책·우리 사진, LS pz-pack), 그림 카드마다 별 3개(6·12·20조각 넘으면)·'○조각까지'·모든 조각 수를 깨면 금테(.pic.gold), 기록 SAVE.pz[k]={lv,best{lv:ms},gold}, 도우미 SAVE.pzhelp(켜면 흐린 정답+쏙 거리 1.05, 끄면 .6·정답 숨김), 완성 pzDone(): 판이 들썩이며 반짝(.alive, .pzflash), give('puzzle'), 다음엔 조각 수 하나 올림. 새 퍼즐 그림 pz_friends/pz_car/pz_town(Dreamina 워터마크 제거, NIMG). 시험 /tmp/pzt.py W H.
- 12/4 20시: 그림 다시 자르기 — cut3.py(흰 배경 흘려 채우기+가장자리 색 되돌림)로 소품·캐릭터 시트 전부 다시 자름, fringe.py로 바깥 회색 그림자 띠 벗김(칫솔·통조림·돌고래·욕조·상어 아이콘·문어는 벗기면 망가져서 cut3 결과 유지). p4 아기 의자 포즈는 붙어 나와 반으로 나눔. 새 물고기 fs2_puff·fs2_stripe(복어·줄무늬, fs_puff·fs_angel도 덮어씀). sw.js 일반 요청은 fetch(r,{cache:'no-cache'})(옛 화면 캐시 문제). 백업 /tmp/outbak, /tmp/chars_before_cut3.js, /tmp/spr3_before_cut3.js.
- 12/4 21시: 다시 받은 그림 반영 — gpt/v6/redo.png(투명 시트 58개, 4배 선명화 redo4.png, /tmp/v6cut2.py로 알파>200 덩어리 나누기)와 낱장 6장(칫솔 분홍·파랑(b2_brush2), 통조림, 돌고래, 욕조, 상어 아이콘, 문어). spr3.js 끝 Object.assign으로 SP 48개 덮어씀, chars.js SOLP 옛 포즈 11개(sleepb,o7,sick,o2,band,foamh,wet,flag,balloon,o4,towel) 그림만 교체. 아직 옛 스티커 그림체인 것: germ 나머지·germx 나머지·ustar1/3·ulock2·utrophy3·kbat1/3·plate0/2/3·pot0/2/3·mug2/3·spoon0/2/3·shirt·socks0·동물 0/1/3·bird0·bfly1·솔이 옛 포즈(o1,o3,o5,o6,o8,o9,d1-4,w1-4 등).
- 바다 마을 seatown(up.js 끝, sea 분류 첫 놀이): 지도 5곳(바다 지킴이·낚시터·물고기 밥·바다 생물 찾기·내 수족관), 아직 안 해 본 곳이 반짝(.go), 별=클리어 수. aquarium(c): 기본 물고기 3 + 구한 친구(SAVE.fdex)·낚은 물고기(SAVE.inv fish_*) 헤엄, 누르면 이름, 먹이 통 흔들기, 아래 도감(못 만난 친구는 그림자+'가 보기'). 집 거실 카드·동네 지도도 seatown으로. 시험 /tmp/stw.py W H, 디버그 window.__dbg.S/open.
- split.py DEAD 그림이 여러 번 정의돼도 전부 지움(dropall).
- 12/4 21시반: 집 세로 화면 배경 — 주방 pbkit·욕실 pbbath(세로 그림), 거실·침실·놀이방·마당은 그림을 위쪽 56% 높이로 두고 아래는 바닥색(FL)으로 이어 붙임(확대 과다 해결). 솔이·별이에 갈색 그림자(배경과 구분). 별이: 9초마다 머리 위 말풍선에 그 방 놀이 하나를 추천(.hbysug), 누르면 "별이랑 ○○ 하자!" 하고 그 놀이로 이동.
- 새 시트 gpt/v6/redo2.png(4배 redo2_4.png, /tmp/w6cut.py, 바탕 옅은 알파 70 이하 제거): 세균 4·자물쇠 열림·트로피 은/동(utr_s/utr_b 미사용)·별 2(미사용)·강아지 목욕 4컷(dog0~3)·솔이 옛 포즈 30개 교체(left는 right 뒤집기, up·down은 옛 그림 남음). 도망 세균 germx*는 초록 하나로 통일.
- 설거지 dish2(up.js 끝): gpt/v6/sink.png 4컷(sink0~3, 칸 그대로 잘라 정렬 유지). 수세미 끌어 문지르기(sink0→1 캔버스 지우기) → 수도꼭지 눌러 물 틀고 손가락으로 헹굼(물줄기가 손가락 따라감, sink1→2) → 수건 문지르기(sink2→3) → 반짝·축하. 진행 막대 .dbar, 두 그림이 다른 칸만 진행률에 셈. 시험 /tmp/dsh.py W H.
- 12/4 22시: FIX_S01-S03.pdf(gpt/v7/s1~s3.png, 1024 투명) → 솔이 foamb·cup·o8 고해상도로 교체.
- 12/4 22시반: gpt/v7/w1.png(설거지·빨래·청소 단계 그림, 고양이·돼지·곰 목욕 4컷, 솔이 위/아래 가리킴)·w2.png(강아지 목욕 4컷 v2, 솔이 싱크대 4컷=미사용) → 4배 선명화 후 /tmp/cut_w1.py(알파 흐림 4.5) → /tmp/reg_w.py로 SP 44개(plate·pot·mug·spoon·shirt·socks·floor 0~3, cat·pig·bear·dog 0~3; 동물은 0더러움 1샤워 2거품 3깨끗) + SOLP up/down. 시트 한 칸이 작아(130px쯤) 가장자리가 조금 거침. 빨래·청소의 창문·분무기 등은 옛 그림.
- 12/4 23시: 그림자 맞추기 pz_shadow(up.js 끝, puz): SHSETS 4묶음(바다·과일채소·목욕·반짝 아이콘)이 클리어마다 순환, 3~6개(lv), 화면에 맞는 격자 자동 선택, 아래 칸 그림을 끌어 그림자에 놓으면 색이 채워짐, 8초 멈추면 그림자 반짝 힌트. 스티커 놀이 stickers(art): 배경 4곳(마당·놀이방·거실·주방), 아래 스티커 칸에서 끌어 붙이기·옮기기·눌러서 통통·휴지통으로 떼기, SAVE.stb[배경]에 저장, 5개 붙이면 '다 했어요' 버튼→win. 시험 /tmp/shd.py W H.
- 주의(12/4 23시): soneyn 저장소에 다른 작업(뚝딱 오피스, /office 폴더)이 같이 올라옴. 배포 전 꼭 `git fetch && git rebase origin/main` 후 push. site.py는 m/ 안의 안 쓰는 파일만 지우므로 office/는 건드리지 않음.
- 같은 사이트(soneyn21-crypto.github.io)에 앱이 여럿: 게임 sw.js는 'nolite'로 시작하는 캐시만 지움(오피스 캐시 ttukttak-* 보호). 저장 키는 게임 pl-*/UKEY, 오피스 tt_* — 새 앱은 고유 접두어 쓸 것. gh-pages는 -f 금지(rebase 후 push).
- 12/4 23시반: 이야기 극장 배경 — CBG.room/living/kitchen/yard를 그림(h_play/h_living/bgkit/h_yard)으로(cine.js CBGI, 장면 틀 .cnv 배경에도 깔고 K.shot마다 초기화). 가로로 낮은 화면(W>H*1.25, H<700)은 .cn.side: 장면을 높이 가득, 말상자는 오른쪽 옆. clinic·porch 등은 아직 코드 그림.
- 12/4 23시: FIX_S01-S08.pdf(gpt/v8/s1~s8) → 솔이 foamb·cup·o8·gift·fall·bjoy·w1·w2 고해상도 교체.
- 12/4 23시반: 바다 지킴이 먹이 버그 — 한 물고기가 먹이를 독차지하고 먹이 60개 제한에 걸려 끝나지 않던 것. 두 번 먹은 물고기(f.full)는 더 안 쫓음, 먹이는 화면에 40개 넘지 않게만 제한, 필요 수는 그물에 걸린/대장 물고기 제외, 총 먹은 수가 need*2+6이면 끝.
- 12/4 자정: 피자 v2 pizza2(up.js 끝, c_pizza): gpt/pz/sheet.png → SP.pz2_*(card0-3, flour, jug, bowl0-5, kn0-3, rise0-3, sp0-3, sa0-3, ch0-2, t_ham/pep/mush/olive/pine/corn/basil/tom, oven0-2, plate, sol0-4). 고르기→밀가루 붓기→콕(우물)→물→주걱 섞기→꾹꾹 치대기 9번→꾹 눌러 부풀리기→밀대→국자 소스→숟가락 펴기→치즈 솔솔→토핑(별표=추천, 5개 이상 '다 올렸어요')→canvas로 합성(compose)→오븐(넣기·문 닫기·하나~다섯·꺼내기)→피자 칼 4번 긋기(각도 맞춤)→8조각 clip-path→한 조각 치즈 늘어나며 접시로→솔이에게→톡톡 3번→엄지척→win. 시험 /tmp/pz.py W H. 썰기 칼 .kn3.kimg=SP.kn_up(gpt/ck/knife2.png), 도마 a_board2. gpt/ck/knife.png(썰기 동작 프레임·깍둑)·kn_edge·kn_blur·kn_side는 아직 미사용.
- 12/5 01시: 요리 그림 v6 PDF(gpt/v6c/src.pdf, 79쪽 → p01~p79.png) → SP.c6_*(board, boardkn, knife, bowl0-3, kn01-10(kn02는 180° 돌림), pan0-3, pot0-3, lid, oven0-3(닫힘·열림 빈·불빛·김), whisk, wspat, ladle, flip, pin, pipe, pcut, tongs, spoon, fork, chop, plate, pzboard, sbowl, salad, glass, lunch0/1, flour, jug, milk, sugar, salt, oil, ketchup, mayo, butter, chair, carw0-3, car_top/car_nt/car_leaf, carc0-3, car_sl/dc/mn, ptw0-3, pt_sk/pt_pl/pt_peel). spr3.js 끝 별칭: a_board·a_whisk·a_wspoon·a_ladle·a_spoon·a_plate·a_flour·a_wjug·a_milk·a_sugar·a_salt·a_oil·a_butter·a_gbowl·kn_up·ig_carrot(눕힌 것)·ig_carrot_nl·ig_carrot_lf·sl/dc_carrot·ig_potato·pz2_flour/jug/plate → c6. 피자 오븐=c6_oven1(열림)에 피자 겹쳐 넣기→문 닫기 oven2→셋에서 oven3(김)→열기→꺼내기. 밀대 c6_pin, 피자 칼 c6_pcut. 아직 안 바꾼 것: 팬·냄비(.ves.pan/.pot 위치값이 옛 그림 기준), 뒤집개(SPV 회전), 당근 씻기 4컷·썰기 4컷·다진 것, 감자 씻기·껍질, 아기 의자 c6_chair, 그릇류.

## 2026-12-24 완성도 올리기(대공사)
- 새 파일(빌드 순서: … house.js → lift1.js → lift2.js → lift3.js, 모두 main.html 본 블록 안 /*HOUSE*/ 자리). 같은 이름 function을 다시 선언하면 뒤의 것이 이김 → 옛 함수(maze, memory, numbers, shapes, balloon, clean, car, icecream, whack, hide, simon, sea, quiz, sorter)는 lift2.js의 새 것으로 대체됨(옛 코드는 남아 있음).
- lift1: A4(k)=SP.a4_*, AI(k)=img, N4=낱말 이름, BGX[놀이 id]=배경(bk_* 또는 h_*), room()이 artRoom()을 먼저 씀, area()/gridFit()/onsz() 배치 도우미, MIS[id]=시작 임무 카드([그림, 동작 tap|drag|rub|hold|trace, 한 줄, 놓을 곳]; 시험 때 window.__nomis=1로 끔), 도장 5개→보물 상자(chest, SAVE.stamp)→스티커 3장 중 고르기(SAVE.stk는 이제 상자에서만 늘어남), SKL/AREAS 발달 영역(SAVE.sk, 부모 모드 막대), sfx()/S.* 실제 효과음, bgm 배경음악(bgm_*), duck(말할 때 음악 줄임), voSay(녹음 목소리: 전체 글→문장별 이어 말하기, 없는 글은 window.__miss).
- lift3: 새 놀이 CSS + 나머지 놀이 배경·도구 그림 교체(양치 입안, 아기 의자, 소방 건물, 마트 진열장, 이야기 극장 배경) + 부모 모드 막대.
- 그림: Arena(gpt-image-2.6-flare)로 뽑은 시트 gpt/ar/x_*.png → cut_ar.py, 추가분 y_*.png → cut_y.py → gpt/ar/out/*.png → pack_ar.py → spr4.js(a4_*, bk_*) + 옛 스티커 그림 이름을 새 그림으로 별칭(AL). dedupe.py가 옛 그림 데이터를 비움. 이모지 그림은 gen_emj.py의 AR 표로 새 그림 사용.
- 솔이 표정·걷기 시트 주문은 Arena가 약관 위반으로 막음 → 다시 넣지 말고 기존 SOLP 포즈 사용.
- 소리: sfx/(CC0 FSD50K, CREDITS.txt), bgm/(ACE-Step 1.5, 사용자 5080의 ComfyUI로 제작, bgm/mk.py가 고리 만들기), 목소리 vo/(collect.py 대사 모으기 → gen.py Supertonic-3 음성, 배역별 목소리·높이 → pack.py 묶음). mk_aud.py가 play/m과 auds.js 생성(build.sh가 먼저 실행). 대사를 바꾸면 collect→gen→pack→build.
- 5080용 고급 목소리(VoxCPM2) 작업기: C:\AIwork\목소리켜기.bat (사용자가 두 번 눌러야 켜짐, 127.0.0.1:8190). 켜지면 같은 lines.json으로 더 좋은 목소리로 바꿀 수 있음.
- 시험: /tmp/s.py W H 태그 id들 ms (모아 찍기), /tmp/bot.py W H id들 (자동으로 끝까지 하기).
- 성능: 그림 미리 받기는 집 화면에 있을 때만 fetch로(디코드 안 함), 음악은 2곡만 메모리에 둠.
- 12/24 오후: lift4.js(lift3 뒤, spr5.js=제미나이 그림 g_*; gpt/gm → cut_gm.py(자홍 바탕) → pack_gm.py). 팬·냄비는 모든 단계에서 같은 그림(vessel 감싸기, .vart), 굽기=.fry.gf(날것→익음), 담기=gmDish(그릇이 한 숟가락씩 차오름, 먹을 때 gmf로 줄어듦), 햄버거 쌓기·유리컵·싱크대·덤불도 새 그림. 당근 외 재료 씻기도 washCarrot(k)로 통일(실행 때 흙을 그려 붙임).
- 이모지 그림은 낱개 파일로 필요할 때만 받음(켤 때 렉 원인이던 묶음 그림판 방식 폐기). 구조대는 소방차·구급차·경찰차 자유 선택(SAVE.rsn). 숨은 별은 누르는 것 위에 겹치면 비켜남.
- @keyframes 이름도 전역이라 겹치면 뒤의 것이 이김(mdp 사고) → 새 이름은 겹치는지 grep.
- 그림 뽑기: Arena(gpt-image) 하루 한도 있음, 막히면 제미나이 gemini.google.com/image(기준 그림 첨부 + 자홍 #FF00FF 바탕 4x3 시트 주문이 잘 됨).
- 요리 단계별 화면 찍기: /tmp/stp.py, 담기·쌓기·먹기 실제 손동작 시험: /tmp/pl.py W H [요리들]. window.__R(요리), window.__STEP.
- 아티팩트는 갱신하지 않음(그림·소리 1,770개라 게시 호출에 파일 목록을 다 적어야 함). 확인은 항상 사이트에서.
- 터치 진동(lift4 끝): buzz(패턴,세기순위), S.* 소리와 짝(V 표), 손 댄 직후에만 울림, 설정 SET.vib. 아이폰은 navigator.vibrate가 없어 switch 체크박스 방식(될 수도 안 될 수도). 시험 /tmp/vb.py.

## 2026-12-28 전수 점검
- 새 파일: lift5.js(마지막 층: 이야기·병원 소품을 점토 그림 p_*로, 겹침 정리 tidy(), 가로 화면 배치), spr6.js(cut_pr.py --pack 으로 생성, 원본 gpt/pr/out/*.png). 배포는 `sh dep.sh "설명"` 한 번(2~3분, 백그라운드로 돌리고 /tmp/dep.log 확인).
- 시험(tests/ 보관): kid.py = 손가락 안내(HD)와 .ghand만 따라 하는 가상 아이. `python3 tests/kid.py W H 놀이들 태그 [제한초]` → O 끝냄 / X 막힘(마지막 안내 순서와 /tmp/kid_태그_놀이.jpg). 놀이를 고치면 세로 390x844와 가로 844x390 둘 다 돌릴 것. 정상적으로 X가 나오는 것: 자유 놀이 smash·instr·stickers, trace(전용 안내), puzzle, seek, seatown(지도). story.py = 이야기·병원 끝까지.
- 손가락 안내 규칙: 요소에 .hnt(최우선), data-ht=tap|hold|rub|down|up, data-hto=끌어다 놓을 곳의 선택자. 새 놀이는 단계마다 꼭 붙일 것. 끌기 도구는 rub()이 화면 어디서 눌러 끌고 들어와도 문지르기로 인정.
- 클래스 이름 충돌 주의(실제 사고: .bk=피아노 검은 건반 ↔ 카드 뒷면, .room=집 배경 ↔ 이야기 장면). 새 층에서는 고유 이름 사용.
- 없는 그림 이름을 쓰면 투명해져 놀이가 안 끝남(곰인형 teddy 사고) → window.__A4(k)로 확인.
- 이날 고친 막힘: 미로 2판부터 안 움직임(mv 초기화), 자동차 정류장 앞에서 멈춤·승객이 차 뒤에 가려 안 눌림, 가로 양치하기 수도꼭지가 컵에 가림, 구조대 반창고 안내가 나은 곳을 가리킴, 숨은 별이 주인공 위를 덮음.
- 색: 그리기 #141414, 색칠하기 #222226(선이 보이도록 살짝 밝은 검정).
