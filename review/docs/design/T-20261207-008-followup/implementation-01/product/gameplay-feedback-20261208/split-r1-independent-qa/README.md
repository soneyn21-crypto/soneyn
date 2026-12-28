# 선행팩 split-R1 독립 경계 검토

## 결론

**응답이 503으로 끝나거나 연결 오류로 거부되는 뒤 팩의 복구 R1은 조건부 인수할 근거가 있다.** 정확한 후보 index에서 가져온 로더 함수의 작은 독립 실행8개를 통과했다. 전체 게임·실제 브라우저·실폰·게시 적용 검수가 아니다.

고정 원문은 nyam-ops 커밋 `13e0a05d6645240fbee1f9fdb3f83fb77b0db8ea`의 다음 자료다.

- `handoff/web-claude/T-20261207-008-beta-v10/split-r1/README.md`
- 같은 폴더의 `index.html`, `pack-fault-test.cjs`
- 같은 폴더의 `evidence/r1_stale.json`, `r1_transient.json`, `r1_p0down.json`
- `tools/split_first_pack.py`

원문의 Git blob과 복사한 UTF-8 바이트를 대조했다. 실제 index SHA256은 `c04622554a686704fccaeea8400f807c0e520330ed81b6d60883f14ae6fb2aa0`, 도구는 `9c4130e84887c8bcfa6307a0dd521e43c16c35e996826acfd8474f3214a8a64e`로 README와 일치한다. 원문 파일·도구는 변경하지 않았다.

## 이번에 독립 실행한 범위

`verify-boundaries.cjs`는 정확 index의 pending·CSS·sweep·get·put·bg·note 함수를 추출해 Node VM에서 실행한다. 최소한의 DOM, 가상 시계, fixture fetch와 1바이트 팩을 사용한다. 실제 네트워크 요청·화면 렌더·게임 실행·소유/재화 주입은 없다. MutationObserver의 브라우저 스케줄링은 재현하지 않고 fix/sweep를 직접 호출했다. 연결된 IMG와 분리된 IMG를 확인했으며 Audio 디코딩은 검사하지 않았다.

| 독립 경계 | 결과 |
| --- | --- |
| 옛 blob → 미도착 키 A → 최신 키 B → A 먼저 도착 | B 대기 유지, B 도착 뒤 B 표시값으로 교체 |
| 같은 IMG 6회 대기 등록 | WAIT 1개 유지 |
| 대기 중 새 외부 src 지정 | 대기 취소, 뒤 팩 도착으로 새 src를 덮지 않음 |
| DOM에서 분리된 IMG | WAIT에 남아 도착 때 갱신 |
| style 속성 및 style 태그의 미도착 URL | BLANK로 보류하고 원문을 보관, 도착 때 blob으로 복원 |
| 첫 뒤 팩이 계속503 | 해당 팩9회 뒤 종료, 다른 뒤 팩 진행, failed 목록과 다시 받기 안내 생성 |
| 실패 뒤 수동 재시도·연속 호출 | 실패 팩만 요청, loading 중 중복 호출 거부, done 뒤 안내 제거 |
| 연결 거부3회 및 정상 완료 | 연결 거부는4번째 요청에 복구, 두 경우 모두 최종 불필요한 실패 안내 없음 |

실행 JSON의 체크 묶음은8개다. 위 표에서 최신 키·중복 등록은 하나의 실행 묶음이다. 실패 종료 시각53.5초는 초기 선행팩과 실제 전송 시간을 제외한 **가상 시계 값**이다. 원작성자 Chromium의64.347초와 같은 성능 측정으로 취급하지 않는다.

## 조건과 남은 제한

1. **무한 미응답에는 앱 자체 시간 제한이 없다.** get에는 AbortController나 요청/본문 제한시간이 없고 Promise가 거부되거나 응답이 끝난 뒤에만 다음 단계로 간다. 절대 완료되지 않는 fixture fetch를 별도로 넣으면 첫 뒤 팩만 요청한 채 loading에 남고 다음 팩은 요청하지 않는다. 이는 소스 및 좁은 실행으로 확인한 한계다. 실제 네트워크 장애를 재현한 결과는 아니다. 이번 R1을 모든 종류의 네트워크 정지 해결로 완료 처리하면 안 된다.
2. **초기 선행팩 p5 실패는 그대로다.** 게임 시작 전 실패의 기존 새로고침 안내를 유지한다. R1의 뒤 팩 복구와 분리한다.
3. **세로 안내·배지 겹침은 원작성자가 인정한 잔여 표시 문제다.** 이번에는 스크린샷을 열거나 CSS 기하를 검사하지 않았다. 안내의 최소 높이32px·nowrap도 실제 좁은 화면 가독성 검수 대상으로 남는다.
4. **현 v11에 후보 index 전체를 복사하면 안 된다.** 이 원문 index는 과거 v10 게시 후처리본이다. 현재 v11 및 새 표시 CSS를 보존하는 정확 입력에 R1의6개 앵커가 각1회 맞는지 확인하고 같은 패치만 적용해야 한다. 게임·팩·현재 SC·CSS 링크를 보존한 최종 결합본을 기존 게시 담당이 대조한다. 여기서는 v11 게시 index에 적용하거나 게시하지 않았다.

## 원작성자 Chromium 증거와 구분

원작성자의 pack-fault-test.cjs는 실제 로컬 Chromium/Playwright route에서 HTTP503·connectionreset을 주입했다. 읽은 JSON에는 stale 케이스 WAIT +1·원하는 그림 natural640·CSS 및 style 태그 복구·4xx0/pageerror0, transient 케이스 p2요청4회 뒤 done, p0down 케이스 다른 뒤 팩303/303·p0초기0/164·9회503 뒤 failed·버튼 재시도 뒤164/164와 done이 기록돼 있다. 이 결과는 **원작성자의 실행 증거**이며 이번 독립 실행으로 대신 증명한 것이 아니다. 실제 이동통신·artifact 호스트 장애·실폰은 양쪽 모두 확인되지 않았다.

## 재현과 전달

```bash
node verify-boundaries.cjs /absolute/path/to/split-r1/index.html
```

index 해시가 다르면 실행을 거부한다. 결과는 같은 폴더 `execution.json`에 쓴다. 납품은 이 README, `execution.json`, `verify-boundaries.cjs` 3파일이면 충분하다. 원문 임시사본 `source/`와 수집 장부는 로컬 대조용이며 기존 저장소 원문을 중복 납품하지 않는다.

다음 담당은 기존 web-claude 조립·게시 담당이다. 작은 경계 검토를 마쳤고 추가 반복 검사·원격 쓰기는 하지 않는다. 사용자 추가 조치는 없다.
