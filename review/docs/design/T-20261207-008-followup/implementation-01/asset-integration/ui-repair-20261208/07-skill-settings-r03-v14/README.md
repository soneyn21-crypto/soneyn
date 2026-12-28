# T008 07 · R03 exact v14 재기준 (R01 표시 구현 그대로)

2026-12-09 KST. 게시 담당 v14 1796744664-77cd 실제 source200 장부 확인. 이전 R02-v14는 예상 입력 및 home 직접 변경 후보라 **사용하지 않는다**. 사용자 승인 R01 DOM 원본 노드 이동과 실제 hand 연결 접점을 보존하는 R03가 후속 인수본이다. 기존 R01/R02 파일은 이력 보존.

실행: 저장소 checkout에서
```bash
node design/T-20261207-008-followup/implementation-01/asset-integration/ui-repair-20261208/07-skill-settings-r03-v14/apply.cjs --base /verified/v14-unsplit-www --out /work/07-v14-display-www --profile v14
``
전체 200 경로/해시 일치만 허용. v14 장부 SHA256 8c3436916149ca55a4e92ecd8ee346f89aaf475a94e3acbccc62136e0e6277ce. v13 대비 변경은 game/save/index/내부 장부 4개뿐이다. 정확 R01 ui-transform.cjs와 skill-settings.css를 옆 폴더에서 읽어 원문 해시 검증한다. 새 디렉터리와 외부 SHA256SUMS만 생성. 기존 source 및 game fba506d8d7cfca366442de4dc0cd22e3949e9f434adf758fdfdbbc5df1a9912f, save, index, home, 기타 파일 보존. 다른 게임 해시나 split index 또는 이미 CSS 추가된 201/202는 거부. lifecycle/06 맵/저장 파일을 직접 수정하지 않는다.

출력 SHA256: adaptive-controls.js e1c866ff94c3f76494a0fa556c268f6855421f934b6ddaa35db5d0fcc53c7345; ui-polish.css 3af43eb85b37be2178d608f67669418e95a167c42ec599f7363fa29804355a4d. 내부 장부만 함께 갱신하고 나머지 197개 완전 동일을 확인하도록 적용기에 고정. 정확 R01 출력 controls 해시 그대로; 기존 준비/충전/대기·설정 3묶음·무과일 두 행 숨김·실제 B2 주손 노드 이동을 유지. 현재 주손 기능 미연결은 문구만 표시. 새 저장 키/전투/경제/배치 변경 없음.

이번 회차 22/22 실제 원문 및 장부/가드/구문 검사. R01의 기존 107 검사 결과는 그대로 인용하며 재실행으로 합산하지 않는다. 전체 200 실물 및 Node CLI·실제 브라우저·폰 미실행. web-claude 기존 통합자가 v14 source 단계에서 인수 후 director의 CSS47622 (별도 CSS 파일/링크) 및 기존 선행팩 실패복구/저장 후속을 같은 최신본에 유지. 이미 이후 build가 게시됐으면 가드를 풀거나 구버전을 덮지 말고 해당 작성자와 controls/CSS 접점만 대조한다. 812×375/667×375/375×812와 큰글자, 기술 실제 발동/차감/자동·설정 슬라이더/닫기·과일 legacy, 향후 B2 연결 검수. 독립 QA의 v14 저장 경쟁 결함 및 지인 초대 관문을 별도 유지. T005 보류.
