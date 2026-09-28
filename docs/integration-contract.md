# Operation Web 외부 연동 협의 항목

## 출처 및 동기화 기준

| 구분 | 출처 문서·자료 | 반영 범위 |
| --- | --- | --- |
| 시나리오 연동 요구 | [`scenario-map.md`](scenario-map.md) | 정책 전달, 체험권 활성화, Feature 실행, Kill Switch, Safe Default에 필요한 결과 |
| 주 시나리오 | [`완료보고 Demo 상세 시나리오_기능제어 및 Kill Switch_v0.7.docx`](../../00_자료/03_WP3/Demo%20계획/완료보고%20Demo%20상세%20시나리오_기능제어%20및%20Kill%20Switch_v0.7.docx) | Operation Web과 IVI·영상 사이에 필요한 Step별 결과 |
| 주 워크플로우 | [`PoC1_Workflow_v0.33.html`](../../00_자료/03_WP3/Workflow/PoC1_Workflow_v0.33.html) | 정책 전달, 차량 판단, 실제 실행·차단 처리 흐름 |
| IVI 기술 구성 | IVI 담당자가 공유한 React·Node.js Mock Server·HTTP endpoint·SSE 구성표 | 현재 확인된 통신 방식과 Mock 서버 구성 |

주 시나리오, `scenario-map.md` 또는 주 워크플로우가 변경되면 이 문서의 `시나리오상 필요한 연동`을 함께 검토한다. IVI 담당자가 endpoint·event 명세를 수정하거나 정식 연동 문서를 전달하면 `현재 확인된 범위`와 `담당자와 확인할 항목`을 함께 갱신한다. IVI 기술 구성표는 아직 저장소에 없으므로 정식 문서가 저장되면 이 표를 실제 파일 경로로 교체한다.

## 문서 목적

이 문서는 새로운 연동 규격을 정의하지 않는다. Operation Web과 IVI·차량 Runtime·RC카를 연결할 때 기존 구현과 상세 정의서에서 확인해야 할 항목을 기록한다.

HTTP, SSE, endpoint, event 이름과 데이터 형식은 현재 확정하지 않는다. IVI 담당자가 구현 중인 Mock 서버 규격과 기존 플랫폼 자료를 확인한 뒤 합의된 내용만 이 문서에 추가한다.

## 현재 확인된 범위

| 항목 | 현재 확인 내용 | 상태 |
| --- | --- | --- |
| IVI 명령 입력 | 로컬 HTTP endpoint 사용 예정 | IVI 담당자 확인 필요 |
| IVI 상태 전달 | Server-Sent Events 사용 예정 | IVI 담당자 확인 필요 |
| IVI Mock 서버 | Node.js 내장 HTTP Server 사용 | 공동 사용 가능 여부 확인 필요 |
| Operation Web 독립 실행 | 외부 시스템 없이 가상 데이터로 시나리오 재현 | 구현 대상 |
| 차량 Runtime·RC카 연결 | 구체적인 전달 경로 미확정 | 추가 확인 필요 |

### IVI 기술 구성 참고

아래 내용은 IVI 담당자가 공유한 현재 기술 구성이다. Operation Web이 같은 라이브러리 버전이나 화면 구현 방식을 사용해야 한다는 의미는 아니다. 두 프로젝트는 실제 연동에 필요한 HTTP 요청과 SSE 데이터 형식만 합의한다.

| 구분 | IVI 기술 |
| --- | --- |
| UI | React 19 |
| 언어 | TypeScript 7 |
| Build·개발 서버 | Vite 8 |
| Mock 서버 | Node.js 24 내장 HTTP Server |
| 상태 전달 | Server-Sent Events |
| Trigger·Action | 로컬 HTTP endpoint |
| 지도 | Google Maps JavaScript API |
| 경로 | Google Maps JavaScript Routes Library |
| API Loader | `@googlemaps/js-api-loader` |
| 화면 | 사용자 제공 SVG Layer |
| 배치·스타일 | CSS, 1920×1080 기준 |
| PC·Jetson Trigger | PowerShell + SSH |
| 목표 실행 환경 | Jetson Chromium Kiosk |

IVI 기술 구성이 변경되면 이 표와 상단의 출처 정보를 함께 수정한다. 지도, SVG Layer, 화면 해상도 같은 IVI 내부 표현 기술은 Operation Web 연동 계약의 대상이 아니다.

## 시나리오상 필요한 연동

다음 항목은 endpoint나 event 이름이 아니라 PoC 시나리오에서 주고받아야 하는 업무 내용이다.

| 구간 | Operation Web에서 전달하거나 요청할 내용 | 외부에서 확인할 결과 |
| --- | --- | --- |
| 정책 적용 | 사전 등록된 정책의 적용 정보 | 정책 적용 완료와 IVI 체험권 배너 표시 결과 |
| 체험권 활성화 | 체험권 제안 또는 활성화 판단에 필요한 정보 | 사용자 수락, 사용 권한 반영 결과 |
| Feature 실행 | 정책과 사용 권한에 따른 기능 판단 요청 또는 정보 | 사용 허용·불가 판단, 실제 실행 결과 |
| 이상 감지 | 없음 또는 데모용 오류 Trigger | 오류 Feature, 차량, 사용 정책 정보 |
| Kill Switch | 차단 대상 Feature와 차단 요청 | 차단 정책 수신, 실제 차단 결과 |
| Safe Default | 기본·대체 동작 전환 요청 | 실제 전환 결과 |
| 초기화 | 데모 실행 상태 초기화 요청 | 각 화면과 장비의 초기 상태 복귀 |

## 결과 표시 원칙

아래 구분은 신규 상태명을 만드는 것이 아니라 기존 PoC 시나리오에서 서로 다른 결과를 혼동하지 않기 위한 것이다.

- 정책 전달 시작과 차량 정책 수신 결과를 구분한다.
- 정책 수신 결과와 차량의 사용 허용·불가 판단을 구분한다.
- 사용 허용 판단과 Feature의 실제 실행 결과를 구분한다.
- Kill Switch 요청과 차량의 실제 차단 결과를 구분한다.
- Safe Default 선택과 차량의 실제 전환 결과를 구분한다.

UI와 Mock 구현에서는 위 결과를 표현하되, 저장 값과 메시지 이름은 기존 자료 또는 담당자 합의 없이 새 표준으로 만들지 않는다.

## 담당자와 확인할 항목

| 확인 항목 | 합의 결과 |
| --- | --- |
| IVI Mock 서버의 실행 장비와 주소 | 미정 |
| Operation Web에서 호출할 기존 HTTP endpoint | 미정 |
| 각 endpoint의 요청·응답 데이터 | 미정 |
| IVI가 보내는 기존 SSE event 이름 | 미정 |
| 각 event의 데이터와 발생 조건 | 미정 |
| 차량 ID, Feature ID, 정책 버전의 기존 필드명 | 미정 |
| 체험권 수락 결과 전달 방식 | 미정 |
| 차량 Runtime·RC카 결과 전달 방식 | 미정 |
| 연결이 끊겼을 때 현재 상태를 다시 확인하는 방식 | 미정 |
| 데모 전체 초기화 방식과 실행 주체 | 미정 |

## 규격 확정 후 기록 형식

담당자와 합의가 끝난 항목만 다음 형식으로 기록한다.

```markdown
### 정책 전달

- 근거 자료 또는 담당 구현:
- 호출 주체:
- 수신 주체:
- Method와 endpoint:
- 요청 데이터:
- 응답 데이터:
- 결과 event:
- 실패·재시도 처리:
```

예시 값이 필요할 때는 반드시 `예시`라고 표시하고 실제 규격과 구분한다.
