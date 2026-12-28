# 09 전투 VFX · T008/T014 · u62 꿀비 파생 후보 R01

기존 2316 부서별15종 전달의 실제 VFX 원본 후속. 별도 채팅 09 전문 후보이며 기존 gpt-asset2 선점/작성자 사칭, TASKS/STATUS 갱신, 공용 메일함 ACK, 본편 변경은 하지 않았다. 기존 2313 C11 취소·밀집 감사와 surf/fault 보정 재제작 없음.

## 실물 및 재현
- 입력 Dropbox /NyamPrivateOps01/NyamNyam_Art_Batch_20261208_R01.zip, 17,955,369B SHA256 d57c09cc1ef5299835aae7c11fd3cc01cf5961fbbeb2dd09b3405a1b46151de4. 동일 Library 사본을 직접 열어 ZIP CRC 및 VFX PNG3종 해시를 대조했다.
- 파생 ZIP NyamNyam_T008_VFX09_u62_Derivatives_R01.zip, 132,325B, SHA256 ba023d7d1f811f5cfbafc12d9f3849aa02e3286ca56c1040f22b990b94529123. Library 저장 성공 ID libfile_fde3_f-2fce7a4f0f5881919a25749f200bdf68_72ba745240b08191bf9189b0b467b232. ZIP CRC 통과, build.py/manifest.json/README.md/alpha_preview.png/개별 lossless WebP4개 포함. Dropbox로 해당 파생 ZIP을 추가 업로드한 것은 아니다.
- 원본 u62 fall SHA256 951d33ec795260132c31c596ad472f1002580bdb8f120d26cbe396006182499b; contact a270a923a960e2b1049d825738848e661cdb067f9b678aaf3da7771716d20dd3. 원본 수정 없음.
- Pillow12.3.0/numpy2.3.5. 다음은 출력 WebP4개만의 재현 코드(검토판/장부는 ZIP의 build.py).

```python
from pathlib import Path
from PIL import Image
import zipfile, io, hashlib, sys
src=Path(sys.argv[1]); out=Path(sys.argv[2]); out.mkdir(parents=True,exist_ok=True)
assert hashlib.sha256(src.read_bytes()).hexdigest()=="d57c09cc1ef5299835aae7c11fd3cc01cf5961fbbeb2dd09b3405a1b46151de4"
with zipfile.ZipFile(src) as z:
 assert z.testzip() is None
 for label,path,box in [
  ("fall","03_스킬VFX/01_꿀비응룡_꿀방울.png",(387,0,820,1193)),
  ("contact","03_스킬VFX/02_꿀비응룡_지면접촉.png",(6,382,1237,946))]:
  im=Image.open(io.BytesIO(z.read(path))).crop(box)
  for q,side in [("base",256),("reduced",128)]:
   w,h=im.size;s=side/max(w,h);nw,nh=round(w*s),round(h*s)
   r=im.resize((nw,nh),Image.Resampling.LANCZOS)
   canvas=Image.new("RGBA",(nw+8,nh+8));canvas.paste(r,(4,4))
   dest=out/f"u62_honey_{label}_{q}.webp"
   canvas.save(dest,"WEBP",lossless=True,method=6,exact=True)
   reopened=Image.open(dest).convert("RGBA")
   assert reopened.getchannel("A").tobytes()==canvas.getchannel("A").tobytes()
   print(dest.name, dest.stat().st_size, hashlib.sha256(dest.read_bytes()).hexdigest())
```

| file | size px | bytes | SHA256 |
|---|---:|---:|---|
| u62_honey_fall_base.webp |101×264|16298|d914c32ec967671afad847c4ba82bada1b55514518d14adf8a69e159c3708ede|
| u62_honey_fall_reduced.webp |54×136|5138|c68b578e880c85795a3ed1b024bd4b51c5bff64897ca15620dd516a6ca93125f|
| u62_honey_contact_base.webp |264×125|29666|3d3dc56fd5e6f7ad690903fb52f2774bfcbcffa68f5da830d12640299f8c1536|
| u62_honey_contact_reduced.webp |136×67|10284|690ca32a554e283b41c860e118669620abf11927c0dcbdbca86e9b1ac83a3fb9|

원본2개 RGBA 단순 디코딩 바이트12580128→기본238656/축소65824. GPU/실측 성능 아님. alpha>=16 전체 보존, 주변64px 포함, 원본 alpha 질량 제거율 fall0.00127%, contact0.000751%; 파생 WebP 재개봉 visible RGBA 및 A 정확 일치, 투명4px 패딩. 흰/어두운/체크 배경 long edge106px 정적 검토판 직접 열람. 가역 크롭/해상도 제안이며 실제 런타임 표시 크기 아님. 후보 피벗(정규화): fall base .492557,.932015; reduced .493114,.919309; contact base .501969,.559745; reduced .501911,.556208. 버전 변경 시 해시가 다를 수 있으므로 픽셀 및 크기 재검사.

## 현재 판정과의 계약
R2 실제 game.js Git blob 7bab4630ddc9bfe183efa8fde8352d0159585b3d, game SHA256 ed37fe516b1ac6741893a1f61782cee408808f550f25da4c915e7313f153b266 (2325 v10 인계의 동일 game). castSkill 709~711, honeyrain 749~750: t0 targetable all에 hurt(dm*.6), slow=max(old,4), sv=max(old,.45), 최대6개 us_u62 프레임7, 최고HP 대상 ring. 밀집 기준은 경로 진행값 차이70 미만. t380ms later 콜백에서 기존 all의 생존 비보스 중 |p-cp|<150의 p를 max(0,p-(70-|p-cp|*.3))으로 변경; bigFx sk_n08 260/1.1s, shock .5s, 일반품질만 streak6/흔들림. 150은 화면 반경이 아님. 실제 지연 실행/피해량/슬롯/소켓 검수 미완. 새 낙하 키프레임은 즉시 피해·감속 표시를 없애지 않는 전달 장식, 접촉 키프레임은 380ms 밀쳐내기 실행 때만 연결하는 제안. 잔류 그림을 추가 판정으로 해석하지 않는다. 원본 기존 시각 효과를 교체하려면 g4+ 승인 범위 대조 및 실제 비교 필요. 밀집/축소는 동일 출처·접촉·상태 정보 유지, 장식 먼저 감소. u63 그룹 정지판은 개별 검 리그/신규 판정 아님, 이번 가공 제외.

다음 실제 수신자: 기존 C11 gpt-asset2/codex-home → claude-code 독립 QA. 같은 최신 후보에서 정상·타깃 사망·보스 예외·일시정지·배속·전장 교체·HUD 가림·밀집/축소 비교·폰 부하를 검증. 현재 파일 자체 검사 통과, 실제 게임 연결·독립 QA·상대 수신·시각 승인·상업권리 최종검토 미완. 본편 변경/게시/추가과금 없음. 별도 사용자 행동 없음.
