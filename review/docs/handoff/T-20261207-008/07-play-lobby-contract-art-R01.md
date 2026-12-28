# T008 / 07 — 로비·영웅 계약 상징 실물 연결 후보 R01 (12/12)

격리 후보. 07 공식 발신 ID는 PROTOCOL §1에서 확인되지 않아 mailbox/ACK/장부 승인 상태 변경 없음. 기존 resume-R01 및 design/00-ceo/TODAY.md 후속 참조.

- 입력 공개 main 9969466ba07b5f80e386b78bcbe46a92adecfa81 / gh-pages 48d98537ce1f4087f46f61f87be4f25445232847, index Git blob 01667c846f7f8c89f165196e9a999e43cedc22ce, 양쪽 전문 동일. LAB34 source bebb573646ea05f41e5c64ff664d1d1f00e23863 유지. 08의 8시트 회수 및 09 R24 결과를 읽고 08/09 프레임·효과를 변경하지 않았다. 직전 07 R03 a01c7daeb81f3b1e04ef810d55023553f902d251 확인; 도감 페이지 기존 반영 확인으로 중복 적용하지 않음.
- 로비 요리몬 버튼은 기존 분홍 수호몬 대신 현재 실제 일반 요리몬 솥동이(G1, form0) 256×256 셀 연결. 전체 256×768 아틀라스 상단 1/3. 원래 버튼 크기/텍스트/접근성/동작은 동일. 실제 전투의 수호몬 아틀라스 및 외형 원본 변경 없음.
- 계약 상징 4개 슬롯만 교체: 로키 0→1(광대 모자), 마이다스 1→2(금화), 데메테르 12→5(수확 바구니), 헤파이스토스 2→11(불붙은 조리 팬). 기존 4×4 768px 아틀라스 셀 192px; 좌표 계산 기존 sigil 유지. 판도라와 데메테르가 바구니를 공유하므로 고유 영웅 일러스트 승인 전 임시 상징으로만. 전신 원화 준비 중 문구 유지. 나머지 9개 슬롯 불변. 저장/전투/경제 변경 없음.
- 실제 원격 아틀라스 두 개 시각 열람: 솥밥 3진화와 행동 아이콘 16개 확인. 원본을 재가공/공개 업로드하지 않고 이미 게임 내 등록된 파일의 셀만 재사용. 실제 작은 화면/알파 픽셀 전수 검사는 미실시.

| 실물 | Git blob | SHA256 | bytes | 규격 / alpha flag |
|---|---|---|---:|---|
| play/actions.webp | fd16c392f4effaeb65fc84d2618562c74537e90b | 97157db279d714bb8eb14aaa12cb6d236b15ab4a0a3fc167da07c6e1f879c0d6 | 327656 | 768×768 / true |
| play/evo-hq-r07-riceBowl.webp | 54cbeace15e317bf430b1b0be1f10e9b1d8d173a | 83df5a17bf0364f6255e84c2b0bf87085a545cb5708e52c9c6b5de253c4ff72b | 55206 | 256×768 / true |

- [실행기](07-play-lobby-contract-art-R01.cjs) commit 2ca68ecd09b5203b2c32fe60b40e1f9edcc9a5db, blob 446f6646cb0c5066e6e4fdeb15a8f378223e3b92, SHA256 e098d6fac778f03d6b7f370a943cae1b6a93aa356b0cb703db91375634a1e51e.
- 실제 원격 입력 SHA256 a2530024482af998a087c5977ab640451964e17999b2163d162c70b7f1c26882, 가공 출력 SHA256 85a291294becb53373c28f29773053de04f6cee6f57feb32f0928d806116aa23. 35개 소스 검사(두 브랜치 전문 동일·13개 슬롯/범위·중복/앵커 누락 차단·원격 파일 일치 등) 후 원격 실행기를 다시 읽고 patch 함수 실제 재실행; 인라인 3개 JS Function 파싱 통과. Node CLI 전체 실행 및 실제 브라우저/모바일 렌더 미확인. 원문 역치환 동일 확인; 출력 파일은 공개판에 쓰지 않음.
- 실행: 동일 입력 커밋의 play/ checkout 및 원본 두 WebP가 있는 상태에서 `node /path/07-play-lobby-contract-art-R01.cjs play/index.html /tmp/07-candidate-index.html`. 기존 입력 SHA와 원본 blob 해시 검증 및 새 경로만 쓰는 가드. 다른 HEAD에는 재조립/재검수 필요.
- 다음: 기존 11/Codex 단일 통합자가 실제 후보를 열어 SHA 재검증, 13이 844×390/667×375/390×844 화면에서 로비 진입, 6탭, picker/영웅 이야기의 아이콘 크기·글자·선택·기존 동작 비교. 디자인부 승인 전 최종 교체 금지. 기존 04 전신 영웅/타로 원화 회수 및 08/09 기술 후보 별도 추적. R1 원본 ZIP 전달은 이번 회차 미확인. 실제 수신/통합/배포/독립 검수 없음. T005/픽셀 스킨 보류·원본·공개판 불변.


### 2026-12-12 — 기존 R02 원화 4개 회수·실물 연결 후보 (B/UI)
- 최신 통합 후보 index blob `ddb15d28535fa8a1c9f861b4d72a92a51f4c8235`, LAB34 source `bebb573646ea05f41e5c64ff664d1d1f00e23863` 기준. 앞선 로비/계약 sigil 작업은 현재 통합 후보에 이미 존재하여 반복하지 않음. 04의 navigation CSS 후보와 별개 접점. 07 등록 발신권 미확인: 기존 비공개 인계 경로만 사용. MCT4/11-2 단일 작성 및 13 독립 검수 유지.
- 기존 production-batch-20261208-r02 원본 18종 갤러리 HTML(16562130 bytes, SHA256 553f0b51a4c37e5f49c2cf2b4df5bf9ef3451e80b68c6a3932d2952b5e49e3d7) 회수. 마지막 5개 원본 PNG의 SHA256 원본 manifest와 일치. 1254×1254 RGBA 원본 보존. 설정은 현재 tools.webp 연결 확인으로 제외. 아래 4개 기존 원화만 사용; 새 그림 생성 없음.
- 실제 WebP 경로: `design/T-20261207-008-followup/implementation-01/asset-integration/ui-repair-20261208/production-batch-20261208-r02/ui-menu-{equip,pet,mount,wing}-96.webp`. alpha>=16 bbox+24px 원본 여백을 사용하고 투명 128px에 최대 108px로 맞춘 뒤 96px로 LANCZOS 축소, WebP 재인코딩(128px q88→96px q68). 원본 손상 없음. 96px 재디코딩 및 alpha bbox 최소 9px 여백 검사. 96/40/28px 크림/녹색/회색 바탕 시각 표본 검토. 날개는 밝은 바탕 대비 약함: 정식 승인/실제 화면 비교 전 HOLD. 크기·압축 방식은 07의 기술 제안.

| key | 원본 SHA256 | 파생 Git blob | 파생 SHA256 | bytes | alpha>=16 bbox |
|---|---|---|---|---:|---|
| equip | cb97e27a91e072504b0e651533e97971ab0d4539190feea6582a30fbfc0e504e | 574149603457a42592d4a1863e15ea4b71ede301 | 455eb53bc77e79039c01788cc07ec586d20249fc8a0baecb34bf517c50b6a737 | 3338 | 9,9,87,87 |
| pet | 86d53711d4ed005f2cd26db5e4128a80d46622d088c41bfd6a4bff13de0f2bb8 | 6c43824dcd0612bb1fa206ccda5d0240e3e0811d | bcaecc488ea863069eadf29353ade1f377a6cc9e3af87d6ed3dd310aab7f52e3 | 2800 | 9,12,87,84 |
| mount | 2978c862f7a6d895f5a3f9c9852816da923d16fad82cf046b107e4965520b982 | 60430b2fdf9ca8167f9892a97734a9a3cb3b8d23 | 34359d3a1ad980cc05399b34d3737c9c4e76e909676a36a3802f64c89b1250f1 | 3792 | 9,12,87,83 |
| wing | e1e936e6b9ca2706163cdad679c973a9e9dbce69f14f68c3d3494ce09329622f | 8bfb2f6abeaa0f0180b3101f43b7b38c01e6a5e3 | bbd6b2dd4c7bf41c0d642146bf98a6cffb6417af6071a6999b72138fb75c029b | 2740 | 9,22,87,74 |

- 11-2/MCT4만 최신 통합 후보 play/ 루트에 위 이름 그대로 복사하고 아래 정확 앵커 교체 후 통합 manifest 업데이트. 현재 세션은 통합 소스/배포 미변경. 4개 메뉴 키에만 대응, 장비 개별 슬롯 6개/영웅/능력치/선택 아이콘은 기존 임시 glyph 유지(정식 그림 미확보). 화면 글자/탭 이벤트/선택/잠금/비용/저장/전투 판정 변화 없음. 이미지 로드 실패 시 글자 유지.
- V8 검증: 앵커 정확 1회, 역치환 원문 동일, inline script 구문 3/3, 실제 decorate 추출 mock 13/13 키 통과(4 이미지/9 기존 glyph, 버튼 라벨·콜백·disabled·aria-pressed·aria-hidden 및 실패 제거). 실제 브라우저/기기/독립 QA, 통합 수신 및 실제 표시 미확인. 13 동일본 844×390/915×412 및 지원되는 세로 회전 정책, 밝은/어두운 선택 상태, 28px 아이콘 및 날개 대비, 접근성/오터치 확인 필요.

```js
function patch(s){
  const old="const decorate=(b,key)=>{const n=el('span');n.className='wardrobeIcon';n.setAttribute('aria-hidden','true');n.innerHTML='<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"'+heroGlyphs[key]+'\"/></svg>';b.prepend(n);return b};";
  const next="const decorate=(b,key)=>{const n=el('span');n.className='wardrobeIcon';n.setAttribute('aria-hidden','true');const art={equip:'ui-menu-equip-96.webp',pet:'ui-menu-pet-96.webp',mount:'ui-menu-mount-96.webp',wing:'ui-menu-wing-96.webp'};if(Object.prototype.hasOwnProperty.call(art,key)){const img=el('img');img.src=art[key];img.alt='';img.draggable=false;img.style.cssText='display:block;width:100%;height:100%;object-fit:contain';img.onerror=()=>img.remove();n.append(img)}else{n.innerHTML='<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"'+heroGlyphs[key]+'\"/></svg>'}b.prepend(n);return b};";
  if(s.split(old).length!==2)throw Error('07 B/UI stale or duplicate anchor');
  return s.replace(old,()=>next);
}
```


### 2026-12-12 02시 — 현재 단일 후보에 맞춘 B/UI 4개 연결 + 날개 대비 합류 코드 (기존 후보 보강)
- 06ea0a31 이후 16커밋 변경 대조. TODAY `5918071f`, LAB34 `bebb573646ea05f41e5c64ff664d1d1f00e23863`, 통합 manifest `f7d88d03c8ec548d09d91429075ea2a7735fa261`, index `4a7bd3726e58cee89b0ebc7f1868a71756cc6a3c` 직접 확인. 04 금옥 탐색 버튼 이미 통합되어 재적용 없음. 04 02시 [날개 대비 실제 크기 격리 검수](07-art-production-resume-R01.md) 인수: 24 전후 상태쌍은 04 보고, 이번 07 실제 브라우저 검사 아님. 현재 index에는 4개 실제 그림 매핑이 아직 없음. 원격 4개 WebP Git blob/RIFF/VP8X/96×96/alpha flag 16개 검사 통과, 위 기존 해시와 일치. 원화 재가공/재생성 없음.
- 아래 **단일 합류 함수**는 위 기존 patch와 04의 미선택 날개 국소 필터를 함께 적용하므로 앞선 patch를 따로 적용하지 않는다. 이미지 오류 시 빈 아이콘 wrapper 자체를 제거해 기존 라벨/접근성/클릭을 유지(자체 작은 개선). CSS에서 실제 이미지 contain 규격 지정, 선택/비활성 및 forced-colors는 04 제안 범위 그대로. 다른 9개 임시 glyph는 승인 원화 미확보라 그대로 보류. 실제 활성 영웅은 HERO_IDS 5개뿐이며 7개 보류 계약을 활성화하거나 새 역할·수치를 넣지 않았다.
- 직접 V8 검증 248 assertion: 4 원격 실물 헤더 및 blob, 13 key × 2 pressed × 2 disabled = 52 모의 DOM 상태(라벨/aria/동작/선택/비활성/원화 매핑/실패 시 제거), 인라인 3/3 구문, 역치환 입력 전문 동일, 재적용 차단 및 아래 함수 출력 일치. 실제 브라우저/실폰/전체 앱/독립 QA 아님. 입력 외 최신 index 변경 시 함수의 앵커와 전체 회귀 재검수. 네 파일의 시각 승인 및 04 날개 대비 판정 수락 전 정식 통합/활성화 금지.
- MCT4/11-2 단일 통합 담당만 기존 R02 네 WebP를 기존 integrated-play/에 정확히 복사하고 현재 index에 아래 함수를 사용하여 동일 manifest에 actual blob을 반영할 수 있다. 13은 동일본에서 4탭 및 다른 2탭, 선택/미선택/오류/forced-colors/가로·세로, 기존 장비 선택 및 접근성 전후 캡처를 검수. 여기서는 기존 격리 인계 문서만 갱신, 공식 07 발신 ID 미확인, 수신/승인/실제 적용·배포 미확인. F2 HOLD/T005/저장·전투·비용 보호. R1 HTML 3개 기존 회수 경로 재확인, 원 ZIP 미전달 상태 그대로.

```js
function patchIntegratedWardrobe(s){
  const old="const decorate=(b,key)=>{const n=el('span');n.className='wardrobeIcon';n.setAttribute('aria-hidden','true');n.innerHTML='<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"'+heroGlyphs[key]+'\"/></svg>';b.prepend(n);return b};";
  const next="const decorate=(b,key)=>{const n=el('span');n.className='wardrobeIcon';n.setAttribute('aria-hidden','true');const art={equip:'ui-menu-equip-96.webp',pet:'ui-menu-pet-96.webp',mount:'ui-menu-mount-96.webp',wing:'ui-menu-wing-96.webp'};if(Object.prototype.hasOwnProperty.call(art,key)){const img=el('img');img.alt='';img.draggable=false;img.onerror=()=>n.remove();n.append(img);img.src=art[key]}else{n.innerHTML='<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"'+heroGlyphs[key]+'\"/></svg>'}b.prepend(n);return b};";
  const cssold="body #heroPanel .wardrobeIcon svg{width:100%;height:100%}";
  const cssnew="body #heroPanel .wardrobeIcon svg{width:100%;height:100%}\nbody #heroPanel .wardrobeIcon img{display:block;width:100%;height:100%;object-fit:contain}\n@media (forced-colors: none) {\n  body #heroPanel .heroLayout > nav button:enabled[aria-pressed=\"false\"] .wardrobeIcon img[src=\"ui-menu-wing-96.webp\"] {\n    filter: drop-shadow(0 0 .65px #67442d) drop-shadow(0 0 .45px #67442d);\n  }\n}";
  if(s.split(old).length!==2||s.split(cssold).length!==2||s.includes('ui-menu-wing-96.webp'))throw Error('stale/duplicate candidate');
  return s.replace(old,()=>next).replace(cssold,()=>cssnew);
}
```


### 2026-12-12 03시 — B 영웅 6탭 선택 상태의 기존 청옥 실물 재사용 (단일 통합용 국소 연결)
- 직전 94e7414 이후 19커밋/19변경 경로 대조. 기존 LAB34 `bebb573646ea05f41e5c64ff664d1d1f00e23863` 및 mailbox/all 변경 없음(비교 범위). 현재 단일 manifest `9944c0a2c38a69c5107f5d7fc17448f7c23570f5`, index `8271b57e3e6d1f6abde92f88680a866cf23e8887`, button-art.css `3cad2a863c89429e0f1541d9ad34c0f23dd6b7b2` 직접 대조. 기존 4 WebP 매핑 아직 미합류/시각 HOLD이므로 재작업하지 않음. 기존 04 금옥 navigation 및 11 E/G HUD 변경 보존. 07 R1/R2 HTML3 기존 회수 경로 직접 재확인, 원 ZIP 미전달 유지.
- 기존 base play/button-jade.webp 실제 원격 blob `23c1cef88b45f078b24537d8ddea5694bbaff89b`, 768×123 청옥 채색 버튼 원화 시각 열람. 새 그림·복제 원본·별도 시안 없음. 현재 6탭 선택은 단색 배경뿐이므로 **활성 선택된 탭 1개에만** 기존 청옥 실물 nine-slice 연결; 일반/disabled/forced-colors 및 다른 선택 버튼·출전/장비 슬롯은 그대로. 글자/클릭 영역/상태/저장·전투 변경 없음. 7px rim·텍스트 그림자는 07 제안으로 시각 승인 미완료.
- 국소 Chromium selector/geometry fixture 실제 실행: 667×375, 844×390, 915×412, 390×844, 1280×720 × forced-colors on/off × 6 선택 × enabled/disabled = 120상태, 11,520 assertion 통과(8 버튼의 x/y/w/h/배경색/글자색/border폭/label/pressed/disabled/outline 동일; 적용 대상만 borderImageSource 확인). 격리 fixture는 실제 source의 관련 CSS 및 동일한 6탭 키/라벨을 사용하되 합성 레이아웃이며 원화 파일은 이 Chromium에서 decode하지 못했다(외부 DNS 차단). 실제 painted 픽셀의 전체 게임 캡처·터치·실폰·독립 검수로 인정 금지. 원격 원화 자체 열람과 브라우저 표시 검수는 별개. 전체 index inline 3/3 V8 구문 통과, cache token 역치환 및 CSS 기존 prefix 보존, stale/중복3/3 거절.
- 기존 11-2/MCT4가 현재 같은 manifest의 button-art.css와 index cache token에만 아래 함수를 적용하고 정확 blob 기록. 04/13은 기존 실물 사용으로 선택/미선택/오프라인/키보드 focus/forced-colors와 실제 게임 화면의 대비·모서리·정렬을 동일본에서 캡처 검수; 4개 WebP 승인 및 별도 원형 미확보 장비 glyph HOLD 유지. 기존 구판 ic_equip_blade/boots/helm/shield 원격 4개 실제 시각 열람: 단순 선 아이콘·보라/분홍 구형 배지, 현재 승인 채색 화풍과 불일치하므로 대체 사용 금지. 신규 아트/업무ID/문서/메일/배포 없음. 공식 07 발신권 미확인, 기존 격리 경로만 갱신. F2/T005/비용 및 본편 불변.

```js
function patchSelectedHeroTab(index,css){
 const old='button-art.css?v=34-r14-play-s4-nav', next=old+'-hero-selected';
 const marker='body #heroPanel .heroLayout > nav button:enabled[aria-pressed="true"]';
 if(index.split(old).length!==2||index.includes(next)||css.includes(marker)||!index.includes("const b=decorate(button(t,()=>{tab=id;redraw()}),id);b.setAttribute('aria-pressed',String(tab===id))")||!css.includes("body #startSheet #worldOpen:enabled"))throw Error("stale or duplicate");
 return {index:index.replace(old,next),css:css.trimEnd()+"\n\n"+rule+"\n"};
}
```
위 함수의 `rule`은 다음 원문을 템플릿 문자열로 지정한다.
```css
@media (forced-colors: none) {
  body #heroPanel .heroLayout > nav button:enabled[aria-pressed="true"] {
    border-image: url(button-jade.webp) 36% 9% 40% 9% fill / 7px stretch;
    text-shadow: 0 1px 2px #103e2f;
  }
}
```


### 2026-12-12 04시 — B 영웅창 가로 4행 레이아웃 정정 및 03시 중복 청옥 후보 철회
- 직전 50f5ab72 이후 18커밋/18경로 비교(관측 응답), LAB/all 신규 변경 없음. 현재 단일 manifest `15f903ff73bbdf516c6ec894329faf91acd41dab`, index `6edc5f08f98f037352eed018fa8a9e4dbac59be8`; 기존 base 48d98537의 lobby.css `859e6595e67c8170d2df54e29114a9980bc99e96` 실제 원문 재확인. **정정:** 03시에는 외부 lobby.css의 더 구체적인 선택자 누락으로 선택 탭을 단색으로 잘못 분류했다. 기존 `body #heroPanel .heroLayout>nav button[aria-pressed=true]`가 이미 button-jade.webp를 지정한다. 실제 관련 CSS cascade Chromium fixture에서 computed borderImageSource=button-jade.webp 확인. 따라서 위 03시 청옥 재연결 함수는 중복으로 철회/미적용(이력 보존). 별도 원화 decode/실제 전체 화면 확인은 여전히 미완료.
- 실제 redraw는 header → featureGuideHint → heroLayout → saveNote 순서 4개 자식을 붙이는데 현재 일반 영웅창의 grid-template-rows는 auto / 1fr / auto (3개)라 안내문이 잔여 높이를 차지하고 실제 조작 영역이 auto로 밀린다. 가로 일반 화면만 4행 auto / auto / 1fr / auto로 바로잡는다. 기존 그림/버튼/문구/이벤트/저장 로직·세로·picker·HUD 그대로. 새 아트·시안·업무 없음. 04 04시 기존 job 방패 WebP 입고 `1ccac44132b7d30c045415c04e076bc7bbd98129` 확인, 승인/화풍 HOLD이므로 기존 네 WebP와 함께 활성화하지 않음.
- 로컬 Chromium 실제 격리 시험(관련 원문 CSS 및 실제 4자식 순서, 모의 상세 내용/기본 폰트): 640×360/667×375/844×390/915×412/1280×720, 6탭×짧은/긴 상세=60조건. 짧은 상세 30/30 조작영역 높이 증가(667×375 job 167.6→247.9px), 긴 상세는 6/30 증가·24/30 감소(상세 영역 자체 스크롤 유지, 긴 내용 24/30 스크롤 필요). 안내 높이 최대 358.7→20.4px, footer 60/60 전후 패널 내부, 수정 후 nav 60/60 패널 조작영역 내부. 세로 390×844/360×640 24/24 기하 동일, picker 7/7 동일. 최소 nav 높이는 짧은 상세 24.31→35.62px, 긴 상세 38.42→35.62px; 아직 44px 목표 미달이므로 터치 편의 합격 아님. 실제 전체 게임/실제 원화 decode/실폰/독립 QA 아님. 원격 공개 raw DNS 실패로 전체본 로컬 수집은 미완.
- 아래 단일 삽입 함수 실제 현재 index 원문에서 실행, 역치환 전문 동일, inline JS 3개 byte-for-byte 보존, stale/duplicate/누락 앵커 3/3 거절. MCT4/11-2만 기존 integrated-play index 및 manifest에 합류하고 13 동일본에서 6탭 및 picker/세로/긴 장비·능력치 스크롤·하단 저장상태·최소 터치 높이 실제 검수. 이전 03시 청옥 함수 재적용 금지. 04 네 WebP/job 원화 승인 및 전체 화면 HOLD 유지. 공식 07 발신 ID 미확인, 기존 인계 파일만 갱신, 수신·통합·게시 미확인. F2/T005/본편/공개/비용 불변.

```js
function patchHeroGrid(s) {if(s.split(old).length!==2||s.includes(rule)||!s.includes("guideHint.className='featureGuideHint';d.append(guideHint)")||!s.includes("d.append(layout,saveNote)")||!s.includes("body #heroPanel.heroPicking[open]{grid-template-rows:auto auto minmax(0,1fr) auto}"))throw Error("stale or duplicate");return s.replace(old,old+"\n"+rule)}
```
위 함수에 필요한 상수:
```js
const old="body #heroPanel[open]{display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:5px}";
const rule="@media(orientation:landscape){body #heroPanel[open]:not(.heroPicking){grid-template-rows:auto auto minmax(0,1fr) auto}}";
```


### 2026-12-12 05시 — B 영웅 6탭 44px 터치 및 재그리기 스크롤 복원
- 직전 07 d3c4eff54 이후 main 비교 13커밋/12변경경로, LAB/all 신규 경로 없음(해당 비교 기준); LAB34 source bebb573646ea05f41e5c64ff664d1d1f00e23863 유지. TODAY 대규모 업데이트/QUEUE B 우선. MCT4 04:45 실제 합류 기록 및 manifest 4c818203c8bcb9ac51d582a5de39aa7f1711784c/index 2466b75ad3cf30ff654c501f96ad33394056a01f 재조회: 04시 영웅창 4행 수정은 이미 합류, 재적용 금지. 기존 04 네 WebP/job/08 원본 HOLD와 F2 HOLD 유지. 청옥 기존 실제 CSS 보존.
- 현행 CSS 6행 minmax(0,1fr) 및 nav button min-height:0으로 작은 가로 화면에서 터치 높이 부족. 44px 최소 행 및 nav 내부 세로 스크롤만 허용; 좁은 가로에서 6개가 한꺼번에 보이지 않을 수 있는 대신 정확한 터치 면적 확보(자체 UX 제안). redraw가 기존 nav를 제거하므로 스크롤 위치 보존, 선택 버튼 완전 노출, 기존 nav에 포커스 있었을 때만 선택 버튼으로 포커스 복원(preventScroll). picker·portrait CSS·기존 그림·버튼 라벨·저장·게임 동작 불변. 일반 화면 redraw의 포커스 복원은 세로에도 적용.
- 실제 원문 앵커 3개 교체, 838540→839333 JS 문자열 길이, 역치환 전문 동일, 중복/누락/선행 4행 미적용 5/5 거절, 인라인 스크립트 3/3 V8 구문 통과(앞 2개 byte 동일, 마지막의 nav 복원만 변경). 로컬 Chromium 격리 DOM(실제 관련 CSS/4자식 순서 및 모의 긴 상세, 기본 폰트, 실제 원화 미포함): 640×320/667×375/844×390/915×412/1280×720/390×844/360×640 × 7회 탭 전환(0→5→2→4→1→3→0). 키보드 Enter 147/147 높이·선택 노출·포커스 검사, touch emulation tap 98/98 높이·선택 노출 검사. 최소 640×320 29.36→44px, 667×375 37.98→44px, 844×390 40.17→44px, 915×412 43.30→44px, 큰 가로 88.20 유지 및 두 세로 44 유지. 격리 fixture이지 실제 전체 화면/실폰/독립 QA 아님.
- MCT4/11-2만 아래 함수 최신 원문 재검사 후 기존 overlay에 합류. 13 동일 전체 후보에서 실제 원화, nav 스크롤 발견 가능성, 회전 후 선택 탭 노출(이번 fixture 미검증), 6탭/장비 details/피커 전환·포커스·가로세로·안전 영역 실제 캡처/실폰 확인. 공식 07 발신 ID 미확인으로 기존 인계 경로만 갱신; ACK·실제 합류·게시 미확인. 새 문서/새 업무/공개/본편/저장/결제/경제/전투/T005 변경 없음.

```js
function patchHeroNav(s){
 const a='body #heroPanel .heroLayout>nav button{min-height:0;display:flex;gap:4px;align-items:center;justify-content:center;font-size:clamp(11px,3dvh,17px)}';
 const css='@media(orientation:landscape){body #heroPanel[open]:not(.heroPicking) .heroLayout>nav{grid-template-rows:repeat(6,minmax(44px,1fr));overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain}body #heroPanel[open]:not(.heroPicking) .heroLayout>nav button{min-height:44px}}';
 const b="function redraw(){d.replaceChildren();d.classList.toggle('heroPicking',picker);";
 const bn="function redraw(){const priorNav=d.querySelector('.heroLayout>nav'),navTop=priorNav?.scrollTop||0,restoreNavFocus=!!priorNav?.contains(document.activeElement);d.replaceChildren();d.classList.toggle('heroPicking',picker);";
 const c="d.append(layout,saveNote);if(tab==='equip'&&requestedGear)";
 const add="if(d.open){left.scrollTop=navTop;const selected=left.querySelector('[aria-pressed=true]');if(selected){if(restoreNavFocus)selected.focus({preventScroll:true});if(left.scrollHeight>left.clientHeight){const n=left.getBoundingClientRect(),b=selected.getBoundingClientRect();if(b.top<n.top)left.scrollTop+=b.top-n.top;else if(b.bottom>n.bottom)left.scrollTop+=b.bottom-n.bottom;}}}";
 const cn="d.append(layout,saveNote);"+add+"if(tab==='equip'&&requestedGear)";
 if(!s.includes('body #heroPanel[open]:not(.heroPicking){grid-template-rows:auto auto minmax(0,1fr) auto}'))throw Error("requires prior grid fix");
 for(const [old,next] of [[a,a+"\n"+css],[b,bn],[c,cn]]){if(s.split(old).length!==2||s.includes(next))throw Error("stale or duplicate hero nav");s=s.replace(old,next)}
 return s;
}
```


### 2026-12-12 06시 — B 영웅 6탭 가로 회전 후 선택 탭 노출 보강 (기존 nav 후속)
- TODAY 대규모 통합/B 관문, R03/R04/07 기존 연구, PROTOCOL/DECISIONS/TASKS/STATUS/catalog, 기존 QUEUE 및 재개 문서 확인. 직전 07 d23786566602be776ece83a986d5d45de0736019 → 관측 ops bc24b9b4411c0975a26b8fe4362f0d1cf8fed5f5 16커밋/16경로, LAB/all 변경 없음(비교 범위), LAB34 bebb573646ea05f41e5c64ff664d1d1f00e23863 유지. MCT4 05:45 실제 단일 manifest 81c83743f65d9a0a43180fdb0faca555f89eb398/index bab08d4ac35132f5b9a69a7058fba6246f9e7c37의 44px nav/선택 포커스 보존 코드 직접 확인: 이미 합류, 재적용 금지. 04 원화/08/09/11 선점 유지. 04 조리 완료 표시 후보는 기존 정상 전투에서 cookreceipt가 display:none!important이고 연습만 노출되는 CSS를 고려해 13이 연습/실제 등장 안내를 구분 검수할 것; 이번에 중복 변경하지 않음.
- 이전 nav의 선택 탭 노출은 redraw 시에만 계산; 세로 3×2 탭에서 640×320 등 낮은 가로로 회전할 때 redraw 없이 스크롤 높이만 바뀌면 선택 탭이 스크롤 밖으로 밀릴 수 있음. 아래 기존 nav 보강기는 가로 방향 전환 후 한 프레임에서 현재 선택 탭만 필요한 만큼 nav 내부 스크롤. 실제 선택 변경/재렌더/포커스 이동/세로 전체 스크롤 변경/피커/닫힌 dialog/저장·전투·경제 없음. 다음 가로 전환 전까지 임의 resize마다 스크롤 재설정하지 않음. 자체 UX 제안.
- 실제 index 원문을 받아 아래 삽입 코드를 V8에서 실행. 가상 nav 높이 96/140/188/247/284/340, 6개 탭, 초기 스크롤 5비율, 정상/닫힘/피커/세로/프레임 전 닫힘/피커/재회전/선택 누락/높이0 총 1620조건·7566 assertions. 정상 180조건에서 선택 탭 잘림 58→0, 비정상 1440조건 스크롤 쓰기 0, 이미 노출된 경우 쓰기0. 실제 CSS/브라우저 회전 관측이 아닌 기하 DOM 대역. 인라인 스크립트 3/3 구문, 정확 역치환 전문 동일, 재적용/anchor 누락/선행 가드 누락 3/3 거절. 전체 이미지/가로세로 캡처·실기·독립 QA는 미완료.
- MCT4/11-2만 최신 동일본 대조 후 기존 index에 합류 검토. 13은 실제 회전에서 6탭 각각 노출, 닫힘/피커 전환 및 수동 스크롤, 실제 원화/터치/회귀 확인. 공식 07 발신 ID 미확인으로 기존 인계 경로만 갱신(수신/적용 미확인); 새 업무/문서/예약/본편/공개/원화/저장/비용/T005 변경 없음. F2 HOLD 유지.

```js
function patchHeroNavRotation(s){
 const anchor="const openHero=(all)=>{if($('homeScreen').hidden||$('playMenu').hidden)return;";
 const add=`const heroNavLandscape=matchMedia('(orientation:landscape)');
function syncHeroNavAfterRotation(){
 if(!heroNavLandscape.matches||!d.open||picker)return;
 const nav=d.querySelector('.heroLayout>nav'),selected=nav?.querySelector('[aria-pressed=true]');
 if(!selected||nav.clientHeight<=0||nav.scrollHeight<=nav.clientHeight)return;
 const n=nav.getBoundingClientRect(),b=selected.getBoundingClientRect();
 if(b.top<n.top)nav.scrollTop+=b.top-n.top;
 else if(b.bottom>n.bottom)nav.scrollTop+=b.bottom-n.bottom;
}
heroNavLandscape.addEventListener?.('change',e=>{if(e.matches&&d.open&&!picker)requestAnimationFrame(syncHeroNavAfterRotation)});
`;
 if(s.split(anchor).length!==2||s.includes("const heroNavLandscape=")||!s.includes("restoreNavFocus")||!s.includes("grid-template-rows:repeat(6,minmax(44px,1fr))"))throw Error("stale or duplicate rotation source");
 return s.replace(anchor,()=>add+anchor);
}
```


### 2026-12-12 08시 — B/F AI 상대판 요리몬 등급 표기와 기존 원화의 겹침 해소
- TODAY 5개 실무 그룹/격리 시험 승인 및 B 관문, 기존 PROTOCOL/DECISIONS/TASKS/STATUS/catalog/QUEUE, LAB34·07 재개 및 09 최신 기록 확인. 직전 72a27ada 이후 최초 비교 49커밋/24변경경로, LAB/all 변화 없음(해당 범위). 현재 manifest d58474cf621de52d7ce5c578e46efb41815a85db, index 30c4f92c12baeabad41102ac676c664daef019a4 일치. 이전 영웅 회전 보강 및 rankVisibleLifetime은 이미 실제 합류 확인, 재적용 금지. 04 상점 원화·08/09 연출·11 AI 판정 선점 유지.
- 실제 private preview [run 48894728149](https://github.com/soneyn21-crypto/nyam-ops/actions/runs/48894728149) artifact 16578954050 ZIP 다운로드, SHA256 2234e2a95f43b480df6ae2fa78be0be7bbc9d8a28e4c6eed587afa5212025d1c; 해당 index 15ea4e523a45064f4fd4ae24234dfc2f3eb97049, pieces.webp 7ba72587a276dbc0521e22fd96b36e786a09c448 로컬 blob 확인. 최신과 dualArenaR01 CSS 전문 동일 직접 비교. 실제 URL navigation ERR_BLOCKED_BY_ADMINISTRATOR; 대체로 다운로드 ZIP의 실제 wrap DOM 및 전체 관련 CSS/한글 폰트·원화 URL을 로컬 data URI로 로드, 엔진 실행/실사용자 저장·외부 요청 없음. 이전 artifact 기반 격리 렌더이며 최신 전체 게임 실제 실행으로 인정 금지.
- 상대판 20칸의 기존 실제 재료 원화와 등급 배지가 작은 화면에서 겹침. 현재 rivalCell의 컨테이너 content box에 등급 높이만큼 상단 공간을 마련하여 기존 그림·등급 위치/문구·타일/경로·전투·조작을 보존. 신규 그림 없음. 테스트: 568×320/640×320/667×375/844×390/915×412/1280×720 × 영웅바 on/off, 각 20개 강제 셀(G9, 기존 쌀 원화의 스트레스 fixture, 실제 AI 손패 아님). 전후 24상태/480 셀 표본. 겹침 220/240→0/240, 후속 그림 외곽 초과0, 12쌍 모두 양 전장과 20칸 x/y/w/h 전문 동일. 640×320 일반 최소 그림 26.08→21.72px, 영웅바 표시시 25.70→14.52px로 작아지는 단점. 큰 화면 1280×720 59.20px 유지. 원화 겹침 개선을 위해 필요한 공간을 양보하는 07 제안, 작은 화면 인지성/실제 grade별 art 식별 승인 전 HOLD. 솔로/세로/왼손 및 실제 게임 조작·독립/실폰은 아직 미시험.
- 실제 Chromium 캡처 640×320 전 SHA256 703839175c843d105283a5d26cc8e1154a772985daed102619727fa43de5847e / 후 d7e578dc66a63359d83657ab6b1bb2ef77a32e54b6e8b1e65dbdc5703f6d8c0b / 결과 JSON 9aea1a11ce13961bac037bbbfa6629b7a6a7ee1d438b7947df2f70779d9f3381 (로컬 실제 시각 대조, 바이너리 원격 등록 아님). 정확 최신 원문 적용 후 역치환 일치, stale/중복/앵커 누락 4/4 거절, JS/DOM/저장/판정 무변경. 기존 MCT4/11-2만 공유 index 편집/manifest 합류, 13은 동일 최신 패키지에서 실제 AI 경기·영웅바·작은 화면 원화 인지성/조작 검수. 원본 R1 ZIP 미전달 유지, 기존 회수 HTML/원화 HOLD 및 F2 병행. 미등록 발신 ID 메일 없음, 실제 수신/합류/전체 QA/게시 미확인. 기존 문서만 갱신.

```js
function patchRivalGradeArt(s){
 const anchor="body .wrap .layout #rivalGrid .rivalCell{container-type:size;position:relative;min-width:0;min-height:0;display:grid;place-items:center}";
 const grade="body .wrap .layout #rivalGrid .rivalGrade{position:absolute;top:0;right:0;z-index:1;background:#61402c;color:#fff3d3;font:clamp(8px,2.5dvh,12px)/1.15 Kitchen,sans-serif;border-radius:3px;padding:1px 2px}";
 const piece="body .wrap .layout #rivalGrid .rivalCell .piece{width:min(100cqw,100cqh);height:min(100cqw,100cqh);max-width:100%;max-height:100%;margin:0}";
 const rule="body .wrap .layout #rivalGrid .rivalCell:has(>.rivalGrade){padding-block-start:calc(1.15 * clamp(8px,2.5dvh,12px) + 2px)}";
 if([anchor,grade,piece].some(k=>s.split(k).length!==2)||s.includes(rule))throw Error("stale/duplicate rival grade");
 return s.replace(anchor,anchor+"\n"+rule);
}
```


### 2026-12-12 09시 — B 주방 원화 반복 경계 제거 (13 기존 P2 실제 캡처 후속)
- TODAY 08:20/5그룹·B 관문 및 기존 07 재개, PROTOCOL/DECISIONS/TASKS/STATUS/catalog/QUEUE/LAB34 확인. 이전 e0590c73043cd5aedec72ce19c44ea3b525ede7f 이후 최초 비교 9커밋/9경로, LAB/all 변경 없음(해당 범위). 기존 조리 R1/R2/P0 원문 동일 HTML 3개 회수 기록 유지, 원 ZIP 미전달. 기존 07 상대판 등급 공간 후보는 index 미합류 및 작은 그림 HOLD 그대로. MCT4 최신 한글 fallback·04 상점 쌀 원화 합류 직접 확인, 재적용 금지. 04/08/09/11 기존 선점 유지.
- 실제 [private preview 48901134476](https://github.com/soneyn21-crypto/nyam-ops/actions/runs/48901134476) [실행 ZIP 16582952414](https://github.com/soneyn21-crypto/nyam-ops/actions/runs/48901134476/artifacts/16582952414) 다운로드 SHA256 a6ce7e170328ef5b8895669b965e81e498e34ce4e99d4175ac57be6fe13b3613. 최신 index 1b531845f72ce87ffbdf5a88e227fe4b444621ab 및 manifest c8dc1c35ba83ff2e6ebbbdd2eea970bad45ffb0f, touch.css f899013d376c6d770fc775bf13f79faa46d478d5 직접 대조. 원본 hall.webp 1672×941, blob 89c4b327a71043a6e481c0c294781abbd946803b / SHA256 c1fd12c91f69162e81f7ef2b9137ca3375c2ab7570c7429b36a651ddca393a20 실제 decode.
- 기존 265% 배경의 오른쪽 원화 영역만 631×941 무손실 crop(1041,0,1672,941)하고 cover/no-repeat로 변경. 원본 픽셀 동일, 원본 hall 및 다른 화면 사용 보존. crop 159464B, Git blob c60149f85473ca7c1864e0936c9f23336a1889e5, SHA256 b339343eb812ebc4f59780262a2e81b1d1cf5bfc2b628d07ea415f7de5245d7b. 기존 원본의 재질과 오른쪽 주방 크롭 유지, 새 원화 없음. 크롭 위치와 cover 적용은 07 UX 후보; 좁고 높은 패널에서 확대되는 원화 부분은 실제 시각 승인 필요.
- 실제 ZIP의 DOM/CSS/폰트/원화 기반 Chromium 격리 렌더, 5개 재료는 강제 fixture(엔진·실저장·외부 요청 없음). 568×320/640×320/667×375/844×390/915×412/1280×720 6쌍과 390×844 숨김 상태 1쌍, 패널 및 모든 버튼 사각형 동일. 배경 한 타일 높이 부족분(계산)은 순서대로 0/4.77/59.77/13.62/4.30/149.74 CSS px → 0 전부, computed cover/no-repeat 확인. 버튼 16개씩 96개 전후 위치/크기 동일(숨김 세로 별도). 세로는 현행 rotateNotice 정책으로 숨김이며 세로 게임 UX 검수 아님. 1920×1080 포함 최초 전체 배치 실행은 시간 한도로 중단, 완료한 7쌍만 집계. 실제 844/1280 전후 화면 4장 로컬 생성 및 1280 시각 대조(기존 패널 반복 경계 완화, 정확 이미지 경계 픽셀 비교는 미실행). 844 before 3ab5712acb341c88d466261e5473573cd9312996b1c9cee3d7878734cfb616d8 / after 7964c97af9c74e716289982c46b8555bfc6fbeca7b178d2340bd7236f1171614; 1280 before 915cd1d8b0e9106cac56c08c1301cea6d4a282ae00a24c6057cebca6d7bdb5e6 / after f1a8ef035a0089eb425371e7a4a21bfd847ec65f9732111ec09807281545dc11. 로컬 바이너리/캡처는 아직 원격 등록 아님.
- 아래 기존 소스용 실제 재현기(Pillow 12.3.0/libwebp 1.6.0에서 검증된 동일 crop 및 CSS 치환). MCT4/11만 최신 manifest 기준 격리 staging에서 실행 후 새 필수 crop과 touch.css를 기존 overlay에 합류, index touch.css 캐시토큰/manifest 및 private preview build의 바이너리 검증 지원 여부 확인. 13은 동일 최신 패키지에서 844/1280 주방/첫판/조리/AI/큰 글꼴/강제 색상/회전 실화면과 UI 회귀 확인. 원본·공개판·저장·전투·경제·T005·비용·예약 변경 없음. 신규 업무/문서/발주 및 미등록 ID 메일 없음. 실제 ACK/통합/독립 QA/게시 미확인.

```python
# 실행: python (아래 코드 저장 파일) /path/to/isolated/play
# 공유 정본 또는 사용자 실제 play에서 실행 금지. 임시 preview 사본만.
from pathlib import Path
from PIL import Image
from hashlib import sha1, sha256
from io import BytesIO
import sys
p = Path(sys.argv[1])
def blob(b): return sha1(f'blob {len(b)}\0'.encode() + b).hexdigest()
raw = (p/'hall.webp').read_bytes()
css = (p/'touch.css').read_bytes()
old = b'background:#b59d8a url(hall.webp) right center/265% auto;'
new = b'background:#b59d8a url(hall-kitchen-crop.webp) right center/cover no-repeat;'
assert blob(raw) == '89c4b327a71043a6e481c0c294781abbd946803b'
assert blob(css) == 'f899013d376c6d770fc775bf13f79faa46d478d5'
assert css.count(old) == 1 and new not in css
out = p/'hall-kitchen-crop.webp'
assert not out.exists()
src = Image.open(BytesIO(raw)).convert('RGB')
assert src.size == (1672,941)
crop = src.crop((1041,0,1672,941))
buf = BytesIO()
crop.save(buf,'WEBP',lossless=True,method=6)
b = buf.getvalue()
assert Image.open(BytesIO(b)).tobytes() == crop.tobytes()
patched = css.replace(old,new)
assert patched.replace(new,old) == css
assert blob(patched) == '240072c29abf535c1d581b6a02ac4823a260017b'
# Different WebP encoder versions can produce different encoded bytes despite identical pixels.
# Exact original tested output is the gate; do not silently claim equality.
assert sha256(b).hexdigest() == 'b339343eb812ebc4f59780262a2e81b1d1cf5bfc2b628d07ea415f7de5245d7b'
out.write_bytes(b)
(p/'touch.css').write_bytes(patched)
print(blob(b),blob(patched))
```
