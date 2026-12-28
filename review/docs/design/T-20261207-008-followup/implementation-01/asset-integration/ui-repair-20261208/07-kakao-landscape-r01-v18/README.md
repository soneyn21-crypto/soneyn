# T008 · 07 카톡 가로 홈 안내 R01 (v18 R04 CSS)
사용자 직접 위임: v18 검수 중 확인된 가로 375px 화면의 12부 안내 y≈453px 개선. 기존 07 R04, v17/18 정본 및 12 안내의 동작을 보존한다. 새 game/index/home/save/JS 파일 없음. 실제 12 안내 삽입 ID는 클래스가 아니라 `#nyam-kakao-open-r01`이다.

## 실행 (CSS 1파일만)
```bash
node design/T-20261207-008-followup/implementation-01/asset-integration/ui-repair-20261208/07-kakao-landscape-r01-v18/apply.cjs /verified/v18/ui-polish.css /work/new-overlay/ui-polish.css
```
출력 부모 폴더는 미리 생성하고 출력 파일은 없어야 한다. 정확 입력/패치/출력 SHA 고정, 원본 prefix 바이트 동일, 기존 출력·심볼릭 링크·다른 CSS·재적용 거부. 전체 정본이나 이전 index 덮어쓰기 금지. 적용 후 기존 게시 담당이 최신 장부의 CSS 한 파일 및 필요한 내부 장부만 갱신한다. 새 CSS가 이미 있으면 소유자와 재기준; 가드 완화 금지.

| 항목 | SHA256 |
|---|---|
| 입력 ui-polish.css (18976B) | 84a47df8f3b5c47c19081eb0f20d22aea6de43c3aaf668a04034ed736c15841c |
| 추가 CSS (1817B) | f0c8b62ea82a7ab6813afcdbbd821ab8247ae09163f46998948ceac0d6729f9f |
| 출력 ui-polish.css (20794B) | 1670f3b3461495bd1e6ffb4ca33ab55df1faecd568ab858ef24c5bc1b8f5a20b |
| 확인한 unsplit index (수정하지 않음) | c49c54d8d287a73db74faf610cdfaa1de3902e90ac92f4fea29f93cd9886f731 |

## 배치
가로 폭 480px 이상, :has 지원, 홈 on/brand/polish 및 실제 안내 존재 조건에서만 작동. 스크롤되는 #home 컨테이너의 상단에 절대 배치(뷰포트 고정 오버레이 아님), 안전영역 상/좌/우 반영. 안내 아래 64px 공간을 확보하여 원래 툴바·재화·출발/이어하기를 덮지 않는다. 12의 상태 문구가 펼쳐지면 공간 108px로 늘린다. 기존 44px 버튼/전체 텍스트 유지. 직접 홈에 붙거나 brand-actions에 붙는 두 경우 지원. #ov.on 또는 dialog[open] 동안 visibility:hidden 및 pointer-events:none; 모달 닫히면 복귀. 닫기로 기존 안내 노드 제거되면 예약 공간 자동 원복. 세로, 안내 없는 UA/닫힌 상태, 좁은 폭/미지원 :has 엔진은 기존 레이아웃 유지. 실제 링크, 클릭 시 OS 스킴, 닫기 키/저장, UA 검사, DOM 재부착, 상태 텍스트, R04 조합/설정/HUD는 변경하지 않는다.

## 증거
12 patch.cjs의 원문과 이전 index/gate를 실제 재구성하여 v17 unsplit c49c54d8… 일치. R04 CSS도 세 원문을 정확 합쳐 84a47df8… 일치, 출력 append만. Chromium 144 headless의 source-derived 격리 home fixture 24/24 가로, 세로/안내 없는 조건 4/4 위치 동일. 812×375·667×375·568×320 × 직접/내부 부착 × 이어하기 유무 × 노치 모의. 안내 일반 y10~64, 모의 inset y24~78; 안내 상태 표시 시에도 툴바 미가림. 812/667 가로 출발/이어하기 유지, 568×320 기존 단일열 출발은 스크롤 필요(이번 범위 아님). 실제 게임 크롬/폰, WebView 호환성/외부 앱 실행은 미확인. 원본 테스트/상세 결과는 이번 세션 격리 로컬 자료(해시 EVIDENCE.json); GitHub에는 요약 증거. 전체 파일시스템 CLI 정상 적용은 게시자 실물에서 수행.
web-claude: v18 또는 다음 정본에서 이 CSS만 인수, 812×375/667×375/375×812 및 가로 노치·큰글자에서 Kakao UA/일반 UA, 모달 첫 환영·설정·확률, 외부 열기 상태·닫기·홈 재생성, 출발/이어하기 클릭과 R04 조합 스크롤 회귀 확인. 12 실제 카톡 Android/iOS와 13 독립 QA 별도. F2 지인 초대 보류/T005 유지. 실제 수신·통합·게시 미확인.
