# 요리몬 채색 통일 3차 주문 (이 문서가 최신. 앞 버전은 무시)
## 왜 다시 하나
091~024 를 검수했더니 뒤로 갈수록 **입력과 거의 똑같은 그림**이 왔다. 잔선, 자글자글한 하이라이트, 두꺼운 검은 외곽선이 그대로다. 대표가 싫다고 한 것이 바로 그것이다. 그 그림들은 `all/old/` 로 옮겼다. 다시 칠한다.

## 달라진 것
1. `all/in/` 재료를 새로 바꿨다. 잔선을 미리 지운 **밑그림**이다. 반드시 다시 받아서 쓴다
2. 그림을 만들 때마다 `ref/style.png` 를 **채색 참고 그림으로 함께 넣는다**. 밑그림은 자세와 윤곽, style.png 는 채색
3. 만든 뒤 `python3 smooth.py all/out/NNN-big.webp` 로 잰다. 1, 2, 3단계 순서로 **8 / 9.5 / 10.5 이하면 합격**(091~102 는 9 / 10.5 / 11.5). **너무 밋밋해도 불합격**: 5 / 7 / 8 보다 낮으면 음식 질감과 명암이 지워진 것이다(달걀, 푸딩, 두부처럼 원래 매끈한 음식은 낮아도 된다). 벗어나면 한 번만 다시 하고, 두 번째 것은 넘어도 올린다. 필터로 숫자를 맞추면 안 된다
4. act 는 재지 않아도 된다. big 과 같은 채색으로

## 그림 지시문 (이대로 쓴다)
Repaint the first image as polished 3D-looking painted game art, exactly in the rendering style of the second image. Large smooth rounded volumes, soft airbrushed gradients with a clear light side, core color, shadow side and subtle rim light, soft ambient shadow where shapes overlap, only one or two big clean glossy highlights per shape. Thin outline in a darker tone of the local color, never thick black. Clean natural colors, no yellow cast. FOOD MUST STAY APPETIZING AND INSTANTLY RECOGNIZABLE: fried coating is covered with many plump rounded golden crumbs, each softly shaded; grilled meat keeps glossy glaze with darker char marks; rice keeps soft rice grains; berries keep seeds; bread keeps a baked gradient and sesame; noodles keep separate strands. Never turn food into smooth plastic. Remove hatching, tiny scratches, speckles, noisy micro highlights and engraved lines. Keep every pose, expression, costume part, silhouette, size and position in the grid exactly the same. Pure white background, no shadow, no text.

## 할 것
- 입력 `all/in/NNN-big.webp`(3072x1024, 3칸), `all/in/NNN-act.webp`(3072x1536, 6칸 3줄) → 결과 `all/out/` 같은 이름 webp 품질 95, 같은 크기
- `all/out` 에 이미 있는 것(016, 115, 048-big, 129-big)은 합격. **없는 것만** 한다
- 012, 016, 115 는 합격. **013, 014 는 질감이 사라져 다시**: 013 은 치즈스틱 튀김옷, 014 는 닭꼬치의 구운 자국과 윤기가 보여야 한다. `ref/ok.png` 의 048(돈가스)과 129(딸기)가 질감의 본보기
- 순서: 012 ~ 090 → 091 ~ 121 → 122 ~ 145 → 스킨 103s, 104s, 106s → 관절 조각 rigNNN 44장
- rig 는 조각 모음이다. **조각의 자리, 모양, 크기, 회전, 개수를 바꾸지 말고 채색만.** 합치거나 완성된 몸을 그리면 안 된다. 색은 같은 번호 big 3단계와 맞춘다
- 한 종(두 장) 끝날 때마다 커밋하고 푸시. 멈추거나 묻지 말고 끝까지
- **뒤로 갈수록 느슨해지지 않게** 열 종마다 결과를 style.png 와 나란히 놓고 비교한다
