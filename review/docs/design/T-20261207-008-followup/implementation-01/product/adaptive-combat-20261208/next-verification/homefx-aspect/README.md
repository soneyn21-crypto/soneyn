# HomeFX surf/fault 입체 표시 접점

2026-12-08 · 에셋2 20:52 감사의 실제 픽셀 후속 · 총괄 인수 후보

## 판단

원본 surf/fault atlas와 실제 HomeFX.draw·auditFit·adaptive renderer를 native Canvas에서 실행해 `homefx-comparison.png`로 비교했다. 이미지 decode를 await하고, 각 프레임이100픽셀 이상 실제 색을 그렸는지 확인했다. 수식만 대조한 결과가 아니다.

현재 가로 화면에서는 물기둥·파편이 납작해지고 세로에서는 길게 늘어나는 것을 이미지에서 확인했다. 두 atlas는 바닥 링/균열과 입체 기둥/파편이 한 장에 구워져 있어, 현재 비균등 확대가 바닥 부분에만 적용되지 않는다. 기존 원본의 이미 그려진 원근과 입체 형상을 보존하는 작은 표시 보정이 적절하다. 전체 지면 효과나 다른 모든 효과를 균등 확대할 근거로 쓰지 않는다.

## 수정 범위

HomeFX.draw의 **surf·fault 두 hit종**에만 기존 beginBillboard(ax,ay)/try/finally endBillboard를 적용한다. 원래 auditFit 위치와 피벗(0.5,166/256), 프레임 crop,24프레임,32ms간격/768ms수명, lowfx의짝수프레임 선택, 효과 발동과 실제 타격 판정은 바꾸지 않는다. breath 및 공통sprite 함수, 나머지 효과, 모든 이미지 원본은 그대로다. adaptive API가 없으면 기존 표현을 그대로 쓴다.

`overlay/motion/presentation.js`는 원래1817b4ef 입력의 CRLF를 보존했다. `homefx.before.js`, `homefx.after.js`, `homefx-only.patch`로 같은 접점만 합칠 수 있다. 정본·next-candidate는 직접 수정하지 않았다.

## 검증

`render-comparison.cjs`: **9/9 통과**. 두 효과 각각24개 crop·768ms수명·저품질 프레임 선택·auditFit 피벗, 양 방향 균등비율, API없는 legacy의 PNG바이트동일, 실제 HomeFX.breath 경로의 동일성, draw예외 후Canvas stack과 adapter frame복원을 확인했다. 변경 대상 밖바이트와 기존CRLF도 보존했다. 구문 검사 통과.

가로844×390에서 surf의 현재표시181.67×85.13 → 후보97.90×97.90, fault226.71×106.23 →122.17×122.17. 세로390×844에서 surf113.14×159.55 →130.11×130.11, fault141.19×199.11 →162.36×162.36. 원래 지점피벗의 차이는 native matrix 정밀도 범위(약0.00001CSSpx)다. 크기는 기존 adapter의 캐릭터/입체표현 균등배율을 재사용했고 새로운효과크기·밸런스를 설계하지 않았다.

이는 실제 함수·원본이미지·native Canvas 검사이며 브라우저/폰·전체효과 합성·사용자의 외형/스킬 승인 완료가 아니다. 승인기록·MASTER단계를 올리지 않는다. 요청된 두 표시 접점만 확인 후 범위를 마감했다.

## 실행

```bash
node next-verification/homefx-aspect/render-comparison.cjs
```

입력SHA256: `1817b4ef2f708f0516a093ff3c7f0b415f28559dee3504f905a8704214d8faa5`

출력SHA256: `25178cf114c65606a65dbfa3d0ba8e9771aef5809bc8ad94212c50e5b78859e9`

최종 결과는 총괄이 고정한 next-candidate의 presentation.js와 바이트 단위로 같다. 런타임도 같은 next-candidate의 adaptive-combat.js를 사용해9개 검사를 다시 확인했다. 현재 HomeFX.hit의 실제 호출자는 surf/fault2종이다. 비현행 가상hit종까지 일반화하지 않고 실제 별도breath 경로 보존을 검증했다. 이전1817입력은 source-presentation-1817.js에 고정했다.
