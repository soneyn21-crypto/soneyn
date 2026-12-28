# T-20261207-008 · 07 D03 R02 확률 표시 세대 계약 — 격리 검토 R01
2026-12-09 21:38 KST · 07 UX 의견의 국소 보완. 미합의·미게시. 21:22 [대표 역할 복귀](../mailbox/all/20261209-2122_director_T-20261207-008_controltower-return-to-web-claude.md) 적용: web-claude 단일 조율·게시, GPT director 전문 검토. 21:22 [D03 합의표](../decisions/D03-T008-consensus.md)의 기존 07 조건/분모 구분 및 [15 문안 차분](../mailbox/web-claude/20261209-2131_15-brand_T-20261207-008_shop-R02-qa-copy-delta.md) 인수. 새 디자인/가격/확률/저장/전투 변경 또는 발주 없음.

## 근거와 새 접점
- 공개 앱 동기 사본 v64 435d1739e0d2350fdf46a6f7fcb0db251531292b, home.js blob a34d32d0b3d93d3427eec1da1ba585546f753042 L293~350 직접 열람: ticketRates는 base/forced/next와 남은 횟수, validTicket은 카운터 검사, showTicketInfo는 열 때 계산한 rows를 DOM 문자열로 표시. 열린 창의 프로필·세대·권종 변경 재검증은 해당 함수에 명시돼 있지 않음. 실제 앱에서 변경 이벤트가 가능한지/재현 여부 미검증: 잠재 경계이며 라이브 결함 확정 아님.
- data.js blob 97660a814086a6bb8d05225a3fa63acafef674cf L2/5/395 실제 GN 9개, HID=8, 일반 [40,28,16,10,6], 고급 [0,14,28,32,20,5,1], GPITY=20. 기존 [ticket-odds R02](../design/T-20261207-008-followup/implementation-01/product/gameplay-feedback-20261208/ticket-odds-R02/README.md) 96회 격리 및 300 추첨 경계 재사용; 프로필 전환/확대는 기존 미검수. 새 확률 계산기나 모달을 만들지 않음. 13의 표본은 합성 카드 풀 격리이며 실제 전체 카드/실기 시험 아님.
- 15의 기본/확정/다음 1회 문안은 유지. 현행 무료 고급권에서 기본 신수5%/천상1%, 19연속 신수 미만이면 다음 신수99%/천상1%, 신수 이상 획득 뒤 초기화. 30.862366%는 주기당 20회 도달, 29.010624%는 주기당 실제 강제, 2.451969%는 전체 추첨 중 강제, 장기 신수7.451969%는 이론값. 어느 값도 현재 다음 1회 수치로 대체하지 않음. 유료 전환/실거래 합격 아님.

## 기존 표시 함수에 연결할 상태/이벤트 계약 (제안)
| 입력 | 표시 | 이벤트 처리 |
|---|---|---|
| OPEN / 권종 탭 / 프로필 변경 / 화면 재개 | WAIT, 이전 수치 및 남은 횟수 숨김 | 기존 권한 확인된 원천에서 현재 프로필·권종·세대의 스냅샷 조회 |
| 동일 scope/revision/kind/request + confirmed + validTicket | READY: 기존 ticketRates의 기본/확정/다음·개별 카드·남은 횟수 | 세 가지 확률 명칭은 15 문안 사용, 일반권에는 확정 열/횟수 없음 |
| 이전 응답 / 다른 프로필 / 이전 탭 / 이전 재개 요청 | STALE: 수치 표시하지 않음 | 응답 폐기, 현재 조회만 사용; 이전 표시 복원 금지 |
| 저장/지급 미확정 | WAIT | 성공/새 카운터/권리 확정 표시 금지; 12 원천의 확인 결과 대기 |
| 데이터 무효 | INVALID: 기존 '확률 데이터 확인 필요' | 임의 기본값/0%로 채우지 않음, 새로 조회/닫기 |
| CLOSE | 현재 요청 폐기 | 원래 진입 버튼 포커스 복귀, 뒤늦은 응답은 화면을 재개하지 않음 |

scope/revision/request는 기존 프로필·데이터 변경과 화면 요청을 식별하는 **UI 메모리의 불투명 토큰 제안**. 새 영구 필드/서버/저장 방식 제안이 아니다. 확인 가능한 토큰 제공 여부는 12/11과 협의, 없으면 모달 닫고 다시 열어 조회하는 최소 대안 검토. 확률 열/카드별 데이터는 같은 스냅샷 ticketRates에서 소비; 사용자에게 내부 토큰 노출/기록 금지. 이번 계약은 화면 표시만; 기존 무료 뽑기 실행·보유·차감·가격·확률 정책을 막거나 변경하지 않는다. 상품 승인/실거래 보호는 12/16 담당.

## 검증
동일 응답/세대 필터의 순수 JS 대역 21/21 통과 (고급 기본 5/1 및 남은20 / 18연속 실패 다음 기본 및 남은2 / 19연속 실패 다음 99/1 및 남은1 / 카운터 재설정 표시 / 이전 프로필 응답 무효 / 이전 데이터 세대 무효 / 일반권 탭 전환 이전 응답 무효 / 닫고 재개한 요청 이전 응답 무효 / 지급·저장 상태 대기 중 값 미표시 / 확정되지 않은 원천 미표시 / 비정상 카운터 -1 / 비정상 카운터 20 / 비정상 카운터 NaN / 비정상 카운터 1.5 / 원천 invalid 무효 / 행 누락 무효 / 다음 회차 수치 합계 불일치 무효 / 확정 회차인데 기본 수치 표시 방지 / 일반권 확정횟수 미표시 / 정상 표시 입력 불변 / 주기당 도달/강제 및 전체 추첨 분모 구분). 고정 배열과 실제 소스 대조 후 분모 재계산. 실제 기존 함수 호출/브라우저/폰/접근성/회전/확대/독립 QA 아님. 표시 행은 9개 등급 요약이며 카드별 실제 원천 매핑은 기존 ticketRates를 보존하고 13이 동일 빌드에서 검사. 20회 하드코딩은 본 검증의 v64 입력에만 해당, 통합 시 GPITY 원천을 사용.
격리 모델(아래는 계약 검증용, 직접 붙여넣기 금지):
```js
function view(current, snapshot) {
  if (!current || current.pending || !current.confirmed) return {state:"WAIT"};
  if (!snapshot || snapshot.scope!==current.scope || snapshot.revision!==current.revision || snapshot.kind!==current.kind || snapshot.request!==current.request) return {state:"STALE"};
  const {kind,counter,rows,valid}=snapshot;
  if (!valid || !["n","g"].includes(kind) || (kind==="g"&&(!Number.isInteger(counter)||counter<0||counter>=20)) || !Array.isArray(rows) || rows.length!==9) return {state:"INVALID"};
  const keys=kind==="g"?["base","forced","next"]:["base","next"];
  const near=(a,b)=>Math.abs(a-b)<1e-7;
  if (rows.some((r,i)=>!r||r.g!==i||keys.some(k=>!Number.isFinite(r[k])||r[k]<0||r[k]>100)||!near(r.next,kind==="g"&&counter===19?r.forced:r.base))||keys.some(k=>!near(rows.reduce((s,r)=>s+r[k],0),100))) return {state:"INVALID"};
  return {state:"READY",left:kind==="g"?20-counter:null,rows:rows.map(r=>({g:r.g,...Object.fromEntries(keys.map(k=>[k,r[k]]))}))};
}
```
다음: web-claude 기존 D03 안건으로 수용 여부 조율; 12/11 원천 세대/확정 이벤트 제공 여부 확인 → 07/04 승인 에셋 기준 3뷰포트·200%·양손/안전영역 → 13 실제 열린 모달에서 프로필/권종/복귀 경합 및 현재 스냅샷 값 일치 검수 → 전원 명시 합의·16 고지 검토 및 대표 결재 해당 사항 후 기존 게시자만 실행. 발신 ID는 PROTOCOL 미등록, 별도 mailbox 발송·생산 MANIFEST 등록 없음. 수신·실제 적용·독립 재검수·게시 미확인. T005 보류·원본/경제/저장/전투/공개판 변경 없음.
