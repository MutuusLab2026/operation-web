# Operation Web 외부 연동 협의 항목

## 출처 및 동기화 기준

| 구분 | 출처 문서·자료 | 반영 범위 |
| --- | --- | --- |
| 시나리오 연동 요구 | [`scenario-map.md`](scenario-map.md) | 정책 전달, 체험권 활성화, Feature 실행, Kill Switch, Safe Default에 필요한 결과 |
| 주 시나리오 | [`완료보고 Demo 상세 시나리오_기능제어 및 Kill Switch_v0.7.docx`](../../00_자료/03_WP3/Demo%20계획/완료보고%20Demo%20상세%20시나리오_기능제어%20및%20Kill%20Switch_v0.7.docx) | Operation Web과 IVI·영상 사이에 필요한 Step별 결과 |
| 주 워크플로우 | [`PoC1_Workflow_v0.33.html`](../../00_자료/03_WP3/Workflow/PoC1_Workflow_v0.33.html) | 정책 전달, 차량 판단, 실제 실행·차단 처리 흐름 |
| IVI 기술 구성 | IVI 담당자가 공유한 React·Node.js Mock Server·HTTP endpoint·SSE 구성표 | 현재 확인된 통신 방식과 Mock 서버 구성 |
| RC카 HTTP 서버 규격 | RC카 담당자가 전달한 `Operation Web → RC카 전송 규격`(2026-10-13, 같은 프로젝트의 IVI-WEB 연동 채팅에 관련 대화) | `RC카 LED 이벤트` 절 |

주 시나리오, `scenario-map.md` 또는 주 워크플로우가 변경되면 이 문서의 `시나리오상 필요한 연동`을 함께 검토한다. IVI 담당자가 endpoint·event 명세를 수정하거나 정식 연동 문서를 전달하면 `현재 확인된 범위`와 `담당자와 확인할 항목`을 함께 갱신한다. IVI 기술 구성표는 아직 저장소에 없으므로 정식 문서가 저장되면 이 표를 실제 파일 경로로 교체한다.

## 문서 목적

이 문서는 새로운 연동 규격을 정의하지 않는다. Operation Web과 IVI·차량 Runtime·RC카를 연결할 때 기존 구현과 상세 정의서에서 확인해야 할 항목을 기록한다.

IVI와의 HTTP endpoint와 event 이름·데이터 형식은 아래 `IVI 이벤트` 절 등에 구현된 규격을 적었다(IVI 저장소 `server/trigger-dispatcher.mjs` 기준). IVI 담당자의 최종 확인이 필요한 항목은 맨 아래 합의 표에 남긴다. RC카 쪽은 아래 `RC카 LED 이벤트` 절의 규격을 전달받아 확정했다. IVI 담당자가 구현 중인 Mock 서버 규격과 기존 플랫폼 자료를 확인한 뒤 합의된 내용만 이 문서에 추가한다.

## 현재 확인된 범위

| 항목 | 현재 확인 내용 | 상태 |
| --- | --- | --- |
| IVI 명령 입력 | 로컬 HTTP endpoint 사용(구현함) | IVI 담당자 확인 필요 |
| IVI 상태 전달 | Server-Sent Events 사용(RC카 → IVI 구독, 구현함) | IVI 담당자 확인 필요 |
| IVI Mock 서버 | Node.js 내장 HTTP Server 사용 | 공동 사용 가능 여부 확인 필요 |
| Operation Web 독립 실행 | 외부 시스템 없이 가상 데이터로 시나리오 재현 | 구현 대상 |
| 차량 Runtime·RC카 연결 | RC카는 Jetson의 HTTP 서버 `POST /event`로 전달(아래 절) | 규격 확정, 화면 동작과의 연결 구현됨 |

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

## RC카 LED 이벤트

RC카 담당자가 전달한 규격이다. 값은 그대로 옮겼다.

| 항목 | 내용 |
| --- | --- |
| 호출 주체 → 수신 주체 | Operation Web(브라우저) → Jetson의 HTTP 서버 |
| Method와 endpoint | `POST http://192.168.219.100:8080/event` (주소는 전달받은 값이며 장비가 바뀌면 달라질 수 있음) |
| Content-Type | `application/json` |
| 요청 Body | `{"event":"policy"}` 형식. 대상 지정 값은 보내지 않으며 항상 ECU 1~4 전체가 대상 |
| 성공 | HTTP 성공 응답이고 응답 JSON의 `ok`가 `true` |
| 실패 | HTTP 오류 응답이고 응답 JSON의 `ok`가 `false` |
| 응답 시점 | Jetson이 RPi 2대와 Arduino 4대의 ACK를 모두 집계한 뒤 응답 |
| 접속 조건 | Web UI PC와 Jetson이 같은 네트워크에 연결되어야 함 |
| CORS | 브라우저에서 직접 호출할 수 있도록 허용됨 |

실제 응답 예시(2026-10-13, `reset` 호출 결과). 규격 문서에는 `ok`만 적혀 있고 나머지 필드는 실제 응답에서 확인한 값이다. Operation Web은 `ok`만 사용한다.

```json
{"ok":true,"requestId":8,"event":"reset","command":"RESET","target":"all",
 "startedAt":"2026-10-13T04:46:48.826Z","completedAt":"2026-10-13T04:46:55.921Z",
 "durationMs":7095,"ack":{"exitCode":0,"targets":[...]}}
```

응답까지 약 7초가 걸렸다(모든 장비의 ACK 집계). 화면 안내 문구에는 RC카 전달 결과를 표시하지 않는다(진행 과정은 RC카 디스플레이 화면에서 보여 준다).

지원 이벤트:

| event | RC카 동작 |
| --- | --- |
| `policy` | 상품 정책 적용: 초록색 순차 점등 |
| `fault` | 기능 이상: 빨간색 동시 점멸 |
| `kill` | Kill 정책 적용: 주황색 순차 점등 |
| `reset` | 전체 LED 소등 및 초기화 |

### 화면 동작과 event의 연결 (구현됨)

| 화면 동작 | 보내는 event | 화면에 보이는 결과 |
| --- | --- | --- |
| Policy 상세 `정책 Flag`를 끔 → 켬 | `feature`(선택한 Feature는 켜고 선택하지 않은 Feature는 끔) 뒤 `policy` | `<정책명> 정책 Flag를 활성화했습니다.` |
| Policy 상세 `정책 Flag`를 켬 → 끔 | `deactivate`(끈 정책 이름 포함) | `<정책명> 정책 Flag를 비활성화했습니다.` |
| 정책이 켜진 동안 구성 Feature별 Flag를 켬·끔 | `feature`(IVI 기능제어 매핑에 없는 Feature는 정책 단위 동작인 `policy`·`deactivate`) | `<Feature명> Flag를 활성화(비활성화)했습니다.` 정책이 꺼져 있을 때는 선택만 바꾸고 보내지 않는다 |
| Kill Switch 상세 `Kill Switch 요청` → 확인 팝업 `확인` | `kill` | `Kill Switch 승인 요청이 접수되었습니다.` |
| 상단 사용자 메뉴의 `설정` > `데모 초기화` | `reset`(RC카 연동을 켠 경우) + IVI dispatcher `reset`(항상) | `데모를 초기화했습니다.` (Unleash의 A/B 정책도 함께 삭제) |
| (연결하지 않음) | `fault` | Operation Web에서는 연동하지 않는다(운영자 결정). 규격에는 있으나 웹이 보내지 않는다 |

- RC카 호출이 실패하거나 응답이 없어도(15초 제한) 화면 시연은 그대로 진행하며, 안내 문구에는 성공·실패 모두 RC카 결과를 표시하지 않는다. 실패 사유는 `RC카 연결 설정`의 `연결 확인`으로 볼 수 있다(화면 왼쪽 아래의 `RC카 연결됨` 배지는 운영자 요청으로 없앴다, 2026-11-11).
- RC카 연결 상태가 `connected`일 때만 RC카로 보낸다. 꺼짐·확인 중·이벤트 실패·연결 안 됨이면 정책 Flag 활성화는 IVI dispatcher(`4176`)에 `offer`, Kill Switch 요청은 `kill`을 직접 보낸다(운영자 요청, 2026-10-20). 이때 RC카 디스플레이 화면(`display.html`)은 미연동 시연으로 표시한다. `reset`(데모 초기화)은 RC카에는 연동을 켠 경우에만 보내고, IVI dispatcher에는 RC카 연결과 상관없이 항상 보낸다(운영자 요청, 2026-11-05). IVI 화면이 처음 상태로 돌아가 수동 `TRIGGER reset`이 필요 없다. 실행 중이 아닌 화면은 dispatcher가 건너뛰고, 전송이 실패해도 초기화는 그대로 진행한다. RC카가 이미 예약한 IVI 알림(`policy` 후 약 20초 안에 도착하는 `offer`)은 웹이 취소할 수 없다. (RC카가 연결돼 있으면 `deactivate` 중계가 대기 중인 `offer`를 취소한다. 아래 `기능제어의 RC카 중계` 절 참고.)
- Kill Switch 요청을 IVI dispatcher로 직접 보낼 때 `kill`에 `featureId`(`FEAT-NNNNN`)와 `featureName`(최대 60자)을 함께 실을 수 있다(2026-11-09). 차량 카드가 그 기능 이름으로 안내한다. 구버전 dispatcher는 모르는 필드를 400으로 거절하므로 웹은 `/health`의 `capabilities`에 `kill-feature`가 있을 때만 붙인다. 차량(p1)은 Kill Switch 적용 뒤 정상 주행 중(`safe-default-driving`)에도 `notification`을 다시 받아 다른 Feature의 Kill Switch를 한 번 더 진행한다(dispatcher는 외부 `kill`을 화면 서버의 내부 `notification`으로 바꿔 전달한다).
- 연동은 **기본으로 꺼져 있다**(Mock, 네트워크 호출 없음). 켜고 주소를 바꾸는 방법은 두 가지이며, 설정한 값은 이 브라우저에 저장되어 다시 열어도 유지된다(데모 초기화로는 지워지지 않는다). 웹은 연결 상태(`connected`)를 내부에서 판단하며(화면의 `RC카 연결됨 · 주소` 배지는 2026-11-11에 없앴다), 연동을 켜 두는 것만으로는 `connected`가 되지 않고 **RC카가 실제로 동작할 때만** `connected`다. 서버가 응답하는 것만으로는 부족하고 `reset` 이벤트가 성공해야 한다. 연동을 켜거나 다시 닿을 때 `reset`을 한 번 보내 확인하고(LED를 모두 끈다), 이후 5초마다 같은 주소에 GET만 보내(이벤트 아님, 3초 안에 응답이 없으면 연결 안 됨) 서버가 살아 있는지 본다. 이벤트를 보낼 때마다 그 결과로 바로 갱신하며, 서버는 응답하나 이벤트가 실패(예: HTTP 502, 처리 중 409)하면 `connected`가 아니게 된다. 이때 진행 중인 LED 동작을 끄지 않도록 `reset`을 자동으로 다시 보내지 않으며, 다음 이벤트가 성공하거나 `RC카 연결 설정`의 `연결 확인`이 성공하면 다시 `connected`가 된다. `reset` 확인은 연동을 켤 때와 응답이 없던 서버에 다시 닿을 때만 한 번 보낸다. 성공 응답의 `ack.targets`에서 장치별 ACK 문자열(`response='ACK PRODUCT_ON_FRONT'` 등)을 꺼내 RC카 디스플레이 화면(`display.html`)에 전달하며, 이 메시지 규격은 `src/display/protocol.ts`에 있다. 실제 Jetson은 GET에 404로 응답하며 서버가 응답하면 닿는 것으로 본다. 탭이 숨겨져 있는 동안은 확인을 쉬고 다시 보일 때 바로 확인한다.
  - 상단 사용자 메뉴의 `설정` `RC카 연결 설정`: Wi-Fi 환경이 달라졌을 때 Jetson 터미널에서 `hostname -I`로 IP를 확인해 입력하고 `완료`. `연결 확인`은 `reset`을 한 번 보내 응답을 확인하며, `연동 끄기`도 있다.
  - 주소 끝에 `?rc` 또는 `?rc=on`(기본 주소) / `?rc=주소:포트` / `?rc=off`.
  - 기본 주소는 전달받은 규격의 값(`192.168.219.100:8080`)이다.
- 브라우저가 호출하므로 Web UI는 `http://`로 열어야 한다(`https://` 화면은 혼합 콘텐츠 제한으로 호출할 수 없다). 같은 네트워크 조건은 위 표와 같다.
- 구현: `src/adapters/rcCarAdapter.ts`(켜짐 여부와 주소), `httpRcCarAdapter.ts`(실제 호출), `mockRcCarAdapter.ts`(Mock).

환경별 통신 설정(핫스팟 등 주소가 바뀌는 환경)은 아직 정하지 않았다.

### RC카 → IVI 배너 (IVI 쪽 구현, 2026-10-14)

IVI 서버(현재 폴더 `001_IVI/IVI-Navigation`, 2026-10-14에는 `ivi-app-mock-trigger-3d-2026-10-14`)가 Jetson의 `http://192.168.219.100:8080/ivi/events`(SSE)에 먼저 연결해 이벤트를 받는다. Operation Web이 보낸 `policy`의 LED 동작이 끝나면 IVI 초기 화면에 체험권 배너(`offer`)가, `kill`이 끝나면 주행 화면에 정차 안내(`notification`)가 자동으로 뜬다. Operation Web은 이 과정에 관여하지 않으며 추가 설정이 없다. LED 종료 시점은 Jetson이 펌웨어 동작 길이(13초)로 계산한다. IVI 화면 상태가 맞지 않으면(`offer`는 초기 화면, `notification`은 주행 중일 때만) IVI가 이벤트를 버리고 로그만 남긴다. Jetson 주소가 바뀌면 IVI 실행 전 `IVI_RC_EVENTS_URL`을 설정한다. 연결 상태는 IVI의 `/health`의 `rcLink.connected`로 확인한다.

### 기능제어의 RC카 중계 (운영자 결정 2026-11-10, 웹·IVI·RC카 서버 코드 구현, 2026-11-12 PoC Jetson 배포·시험, RC카 담당자 반영 대기)

기능제어(시나리오 1)는 Unleash 없이 웹이 정한 값을 이벤트에 실어 전달한다. RC카가 연결되면 아래 이벤트가 모두 RC카를 거쳐 IVI로 가고, 연결되지 않으면 웹이 IVI dispatcher로 직접 보낸다.
A/B Test(시나리오 2)는 이 절과 무관하다(RC카 미사용, Unleash 사용). 위 `RC카 LED 이벤트` 표의 전달받은 규격(`policy`·`fault`·`kill`·`reset`)은 그대로이고, 이 절의 추가 이벤트와 필드는 우리가 고친 RC카 서버(`002_RC-Car`, 변경 요약 `CHANGES-기능제어-중계.md`)에서 동작하며 **RC카 담당자 반영 전**이다. 가짜 장비 호출(`fake-dispatch`)로 시험한 뒤 2026-11-12에 PoC Jetson(`192.168.219.100`)에 배포해 실제 장비로도 시험했다(서버 응답·장비 ACK·IVI 알림 시각은 확인했고, LED 색과 동작의 육안 확인은 하지 못했다).

| 웹이 RC카에 보내는 body | LED | IVI에 도착하는 이벤트와 시점 |
| --- | --- | --- |
| `{"event":"policy","validFrom":"YYYY-MM-DD","validTo":"YYYY-MM-DD"}` (두 필드는 선택) | O | `offer`. LED 연출이 끝난 뒤 약 20초. 두 필드는 IVI로 가지 않고 Dashboard에만 전달 |
| `{"event":"kill","featureId":"FEAT-NNNNN","featureName":"…"}` | O | `notification`(IVI dispatcher에서는 `kill`). 약 20초, 대상 Feature 이름 포함 |
| `{"event":"deactivate","policyName":"…"}` | 소등(`RESET`) | `deactivate`. 즉시(LED 소등은 약 7초) |
| `{"event":"feature","featureId":"FEAT-NNNNN","enabled":true}` | X | `feature`. 즉시 |

- 약 20초는 RC카 설정값에서 계산했다(동기 시작 대기 `SYNCHRONIZED_START_LEAD_MS` 7초 + LED 연출 `IVI_LED_DURATION_MS` 13초). 2026-11-12 실제 Jetson 로그에서 `policy`·`kill` 요청 약 20초 뒤 IVI 알림(`offer`·`notification`) 발행을 확인했다.
- RC카 서버가 하는 일(구현, 2026-11-12 Jetson 배포): `deactivate`·`feature`는 LED 단계(`dispatch.sh`)를 거치지 않고 SSE(`/ivi/events`)의 `ivi` 이벤트로 바로 내보낸다. 처리 중인 LED 이벤트가 있어도 409로 거절하지 않는다. `deactivate`는 대기 중인 `offer`를 취소한다(대기 중인 Kill 알림 `notification`은 취소하지 않는다). `kill`의 SSE 데이터에는 `featureId`·`featureName`을 함께 싣는다. `deactivate`는 장비에 `RESET`을 보내 LED를 모두 끈다(운영자 요청 2026-11-12, 이전에는 `POLICY_OFF` 파랑). `RESET`이 장비로 나가는 동안(약 7초) 들어온 `policy`·`kill`은 그 뒤에 나간다(같은 RPi 시리얼 포트를 동시에 열면 한쪽 장비 전달이 실패한다).
- 허용하는 추가 필드와 형식은 IVI dispatcher와 같다: `featureId`는 `^FEAT-\d{5}$`, `featureName`은 제어문자를 뺀 60자 이하, `policyName`은 120자 이하, `enabled`는 boolean. `policy`의 `validFrom`·`validTo`는 실제 달력에 있는 `YYYY-MM-DD`이고 `validTo`는 `validFrom`과 같거나 이후여야 한다(`validTo`는 비워 둘 수 있다). 이벤트별로 정한 필드 외에는 400이다(이 변경 전의 옛 RC카 서버는 `event` 외 필드를 모두 400으로 거절했다).
- Dashboard의 `유효기간`은 웹이 `policy`에 실어 보낸 값(정책 대상 상품이 등록되면 그 상품의 유효기간, 아니면 기본값 접속일~2026-11-30. 접속일이 2026-11-30보다 늦으면 종료일을 비워 `validTo`를 싣지 않는다)을 그대로 보인다. RC카 서버가 마지막으로 받은 값을 기억해 Dashboard 스트림(`/dashboard/events`)에 SSE 이벤트 `validity`(`{"validity":{"validFrom":"…","validTo":"…"}}`, 값이 없으면 `{"validity":null}`)로 내보낸다. Dashboard가 연결될 때 한 번, `policy`를 받을 때와 `reset`을 받을 때(값을 비운다) 다시 보낸다. `kill`은 마지막 `policy`의 값을 그대로 쓰고 `deactivate`는 값을 지우지 않는다. 필드 없이 `policy`를 받으면 값을 비운다. 값이 없을 때(정책을 켜기 전, `reset` 직후, 옛 RC카 서버) Dashboard는 웹의 기본값과 같은 규칙(접속일~2026-11-30)으로 채워 보인다(운영자 결정 2026-11-13). 이 기본값은 Dashboard(`app.js`의 `DEFAULT_VALID_TO`)에도 따로 있어서 웹의 기본값을 바꾸면 함께 바꿔야 한다. 옛 RC카 서버가 필드를 400으로 거절하면 웹은 필드 없이 `policy`를 다시 보낸다(LED와 차량 알림은 그대로, Dashboard 유효기간은 기본값 규칙으로 보임).
- 중계 이벤트의 응답은 기존 필드에 `relayed: true`와 `ivi: { subscribers }`(그 순간 SSE로 연결된 IVI 수)를 더한다.
- IVI가 할 일: RC카 SSE 구독부가 `deactivate`·`feature`와 추가 필드를 받아 dispatcher의 `deactivate`·`feature`·`kill`로 넘긴다. 형식 검증은 dispatcher가 한다.
- 웹이 하는 일(구현): RC카가 `connected`이면 끄기·Feature도 RC카로 보낸다(중계 호출은 3초 안에 응답이 없으면 실패로 본다). RC카 호출이 실패하거나(옛 RC카 서버의 400 포함) `ivi.subscribers`가 0이면(SSE가 끊긴 동안의 이벤트는 다시 보내 주지 않는다) 같은 이벤트를 IVI dispatcher로 직접 보낸다. 중계 이벤트의 실패는 RC카 연결 상태에 반영하지 않는다(아직 이 이벤트를 모르는 RC카 서버의 거절일 수 있다). `kill`에 필드를 실어 400을 받으면 필드 없이 다시 보내 LED와 차량 알림은 그대로 가게 한다(대상 Feature 이름만 빠진다). Unleash에는 기능제어 Feature Flag를 기록하지 않는다.
- 데모 초기화(`reset`)는 이 절의 범위가 아니다. 지금처럼 RC카와 IVI dispatcher 양쪽에 보낸다.

## IVI 이벤트 (A/B Test·RC카 미연동)

A/B 정책을 등록할 때 Operation Web은 `{"event":"ab-prepare"}`를 보낸다(2026-11-16, 운영자 결정: 9화면을 정책 등록 때 보이게 대기시킨다. 11/11의 `ab-preload`는 되돌렸다). IVI는 전체 화면을 초기화하고 9화면으로 전환해 모든 화면을 2D 초기 상태로 표시한다(`/health`: `displayMode=ab`, `abPrepared=true`). 이 단계에서는 주행하지 않는다. `ab-preload`(9화면을 숨긴 채 미리 로드)는 IVI에 구버전 Web 호환용으로만 남아 있다. A/B 정책의 켜짐·꺼짐은 Unleash가 정본이다(2026-11-11): Unleash로 동작하면 웹은 정책을 끄거나 지울 때(dispatcher가 `ab-follow`를 알리는 경우) IVI에 아무것도 보내지 않고, dispatcher가 Flag를 계속 보다가 꺼지거나 지워지면 9화면을 처음 상태로 돌리며 시작한 뒤에 새로 켜진 A/B Flag는 스스로 시작한다(Variant 가중치로 비율 결정). 웹은 `ab`에 정책 요약 `policy`(`{conditions:[{field,operator,value}], validFrom, validTo}`)를 Unleash 여부와 상관없이 함께 보내고, Unleash 없이(Mock) 동작하거나 dispatcher가 `ab-follow`를 알리지 않는 구버전일 때는 끌 때 `ab-stop`을 보낸다. IVI는 Unleash SDK를 쓸 수 없을 때 이 요약과 비율로 대상 그룹·적용 기간·비율을 스스로 판단한다. `/health`의 `capabilities`에 `ab-policy`·`ab-stop`·`ab-follow`가 있으면 웹이 이를 쓴다(없는 구버전 dispatcher는 예전처럼 비율만). A/B 정책을 활성화하면 Operation Web은 IVI dispatcher 단일 포트(기본 `4176`)로 `ab`와 대상군 배분 비율(`ratio`)을 보낸다. dispatcher가 IVI 9대에 A/B를 배정하고 `start` + `view`를 동시에 보낸다. 이미 주행 중이면 먼저 reset한 뒤 새 비율로 다시 출발한다. Unleash에 연결돼 있고 dispatcher가 `/health`의 `capabilities`에 `ab-flag`를 알리면 웹은 정책 ID(`AB.<Feature ID>.<번호>`)를 `flag`로 함께 보내고, dispatcher의 Unleash Node SDK가 화면별 Variant를 평가할 수 있다. SDK가 꺼져 있거나 평가할 수 없으면 dispatcher가 기존 `ratio` 배정으로 폴백한다. 웹에는 SDK나 클라이언트 토큰을 넣지 않는다. RC카 연결이 `connected`가 아닐 때는 같은 dispatcher에 정책 Flag 활성화 `offer`, Kill Switch 요청 `kill`을 직접 보낸다. 정책(또는 Feature) Flag를 끄면 `deactivate`와 끈 정책 이름(`policyName`)을 보낸다(RC카가 `connected`이면 RC카가 중계하고(LED는 `RESET`으로 소등), 아니면 이 dispatcher로 직접 보낸다. 아래 `기능제어의 RC카 중계` 절). `데모 초기화`는 RC카 연결과 상관없이 `reset`을 보내 실행 중인 모든 화면을 처음 상태로 돌린다. 구현: `src/adapters/iviTriggerAdapter.ts`.

| 항목 | 값 |
| --- | --- |
| 주소 | 기능제어와 A/B 모두 dispatcher 단일 포트 `4176`(`http://<IVI>:4176/mock/trigger`). IVI 주소는 `RC카 연결 설정`의 `IVI Dispatcher 주소`(또는 웹 주소 끝 `?ivi=IP[:포트]`)에서 가져오며 브라우저에 저장 |
| 방식·본문 | `POST`, `Content-Type: application/json`. A/B는 `{"event":"ab","ratio":{"a":70,"b":30}}`(ratio는 퍼센트, 합 100)이며, Unleash에 연결돼 있고 `/health`가 `ab-flag`를 알릴 때만 `"flag":"AB.<Feature ID>.<번호>"`를 추가한다. 기능제어는 `{"event":"offer"}`, `{"event":"kill"}` 또는 `{"event":"deactivate","policyName":"<끈 정책 이름>"}`(`policyName`은 선택, 문자열 120자 이하) |
| 보내는 시점 | `ab-prepare`: A/B 정책 등록 성공 콜백에서 전달(9화면 표시·모두 2D 초기 상태로 대기, 2026-11-16)<br>`ab`: A/B 정책 상세의 `정책 활성화`(RC카에는 보내지 않음)<br>`offer`: Policy 상세의 정책 Flag(또는 Feature별 Flag)를 켤 때(배포 완료만으로는 보내지 않음, 운영자 요청 2026-11-02) RC카 연결이 `connected`가 아닐 때<br>`kill`: Kill Switch 상세의 `Kill Switch 요청` 확인 시 RC카 연결이 `connected`가 아닐 때<br>`deactivate`: Policy 상세에서 배포완료 정책 Flag 또는 Feature Flag를 끌 때. RC카가 `connected`이면 RC카가 중계하고(LED는 `RESET`으로 소등, 아래 `기능제어의 RC카 중계` 절), RC카 호출이 실패하거나 RC카에 IVI가 연결돼 있지 않으면(`ivi.subscribers`가 0) 그리고 RC카가 연결되지 않았으면 이 dispatcher로 직접 보낸다(2026-11-12 정정: 이전 문서의 "RC카 연결과 상관없이 항상 IVI로"는 옛 내용). `policyName`은 끈 정책의 이름이며, Feature Flag 하나를 끈 경우에도 그 Feature가 속한 정책 이름을 보낸다. `policyName`은 IVI 화면에 나오지 않고 기록용으로만 남는다(IVI `/health`의 `policyName`). IVI는 화면 상태에 따라 다르게 받는다(2026-11-11). 활성화 화면(`active`, 활성화 직후 5초 정차)이면 적용 완료 카드와 같은 모양의 가운데 큰 카드에 `Beginner Care Pass가 해제되었어요 / 이번 주행부터 아래 기능이 적용되지 않아요.`와 꺼진 기능 줄, 아래 가운데 `확인`을 보이고 `확인`을 누르거나 `reset`이 와야 닫히고 초기 화면으로 돌아간다(2026-11-11 변경). 주행 전 카드(`offer`·적용 중·확인)가 떠 있으면 카드를 닫고 초기 화면으로 돌린다. 주행 중이면 주행과 기능은 그대로 두고 화면 위쪽 오른쪽에 `Beginner Care Pass가 해제되었어요 / 이번 주행까지는 기능이 그대로 적용돼요. / 다음 정차 이후부터는 적용되지 않아요.` 안내를 큰 글씨로 약 10초만 띄운다(확인 버튼 없음, 내비게이션을 가리지 않는다. 그 사이 정책을 다시 켜면 바로 거둔다). 이미 정차한 목적지·리포트 화면은 받기만 하고 바꾸지 않는다. 그 밖의 상태(Kill 흐름 중 등)는 `409`(실패는 콘솔 경고만). 웹은 항상 같은 `deactivate`를 보내며 바꾼 것은 없다 |
| 응답 | 성공 `200`, `delivered`/`failed`/`results`. `ab-flag`를 지원하는 dispatcher는 `assignment:{source:"sdk"|"local"|"ratio", reason?, flag?, off?, aCount, bCount, perScreen[]}`를 더한다(`local`은 Unleash 없이 정책 요약으로 판단한 경우, `off`는 정책이 적용되지 않아 모든 화면이 A인 경우). 구버전 IVI는 `assignment`를 보내지 않는다. `ratio` 오류·`ab` 미지원은 `400`, 화면 상태가 맞지 않으면 `409`, 일부 화면 실패는 `502` |
| IVI 동작 | `ab`는 9화면 모드로 바꾸고 dispatcher가 9대에 A/B를 배정해 시작한다(`ab-prepare`는 전체 초기화 후 9화면을 2D 초기 상태로 보이게 대기시키고 주행하지 않는다. 웹이 정책 등록 때 보낸다). A는 2D, B는 3D로 **동시에** 출발한다. 이미 주행 중이면 먼저 reset한다. 50/50 → 5/4, 70/30 → 6/3, 0/100 → 0/9. SDK 모드에서도 같은 A/B 대수를 유지하도록 화면별로 일치하는 시연용 사용자 ID를 찾아 평가하며, SDK를 사용할 수 없으면 같은 `ratio` 규칙으로 폴백한다. `reset`은 다시 2D |
| 조건 | IVI dispatcher와 화면 서버가 켜져 있고 브라우저에서 그 주소로 닿을 것 |

- 저장된 IVI 주소의 포트가 옛 값(`4174`·`4175`)이면 웹이 `4176`으로 바꿔 다시 저장한다. 요청 제한 시간은 일반 요청 5초, `/health` 확인 1초, `feature` 이벤트 1초이고 capability 확인 결과는 10초 동안 기억한다.
- 브라우저가 직접 보내므로 Operation Web을 다른 서버(예: 사내 프록시 주소)에서 열어도 요청은 발표 PC의 127.0.0.1로 간다.
- 다른 출처 요청이라 IVI 서버가 CORS를 허용해야 한다. dispatcher 제어 포트(`4176`)와 `/mock/trigger`·`/health`에 CORS(사설망 접근 포함)를 허용한다.
- Operation Web을 `https://`(예: 사내 프록시 주소)로 열면 브라우저가 `http://<IP>` 요청을 막을 수 있다(`127.0.0.1`은 허용).
- `ab` 요청이 실패해도 웹 시연은 그대로 진행하고 브라우저 콘솔에만 `[IVI] A/B 비율 전달 실패`를 남긴다.
- IVI 9대는 사용자 9명이 아니라 화면 9개다. `ratio`는 화면 A/B 대수의 **시각적 근사**이며, 50/50은 5/4, 70/30은 6/3처럼 9대 단위로 반올림된다. SDK 모드의 dispatcher는 화면별로 `ivi-<화면ID>-<시드번호>` 사용자 ID를 바꿔 가며 원하는 Variant가 나오는 첫 시드를 쓴다. 이는 같은 입력에서 같은 배정을 보여 주기 위한 **시연용 결정화 장치**이며, 실제 운영에서는 차량 ID의 해시 분포를 써야 한다.
- Unleash가 꺼져 있어도 Web의 Mock A/B 정책 weight를 그대로 사용하므로 `ab` 비율 전송은 동작한다.

## A/B Test (Unleash)

A/B Test 화면은 Unleash(로컬 Docker, `unleash/docker-compose.yml`, Unleash 7.6.3 / Apache-2.0)를 저장소와 실행 엔진으로 쓴다. Operation Web 서버(Vite dev·preview)가 `/unleash-api/...`를 Unleash 관리 API `/unleash/api/admin/...`로 넘기며 로컬 시연용 관리자 토큰을 붙인다. 브라우저에는 토큰이 없다. 코드는 `src/adapters/abTestAdapter.ts`에 있다.

| 화면의 항목 | Unleash 대응 |
| --- | --- |
| A/B 정책(Policy ID) | 플래그(`default` 프로젝트, 유형 `experiment`). 이름 `AB.<Feature ID>.<번호>` |
| A/B 정책 삭제 | `DELETE /projects/default/features/<이름>`(보관) → `POST /projects/default/delete`(완전 삭제) → `DELETE /segments/<id>` |
| 정책명 | 플래그 설명 |
| 대상 Feature | 플래그 이름의 Feature ID |
| 대상 그룹·조건 | Segment(이름 `seg.<Policy ID>`, 설명 = 대상 그룹, 조건 = Segment 조건) |
| 조건 항목 | Context 필드 `ageGroup`(연령대), `drivingYears`(운전 경력), `customerGroup`(CRM 고객 그룹). 없으면 등록 시 만든다 |
| 제공 비율, 대상군 배정 기준 | `production` 환경의 `flexibleRollout` 전략 `rollout`, `stickiness`(`userId`/`sessionId`/`random`) |
| 대상군 A·B, 배분 비율 | 같은 전략의 Variant `A`, `B`(가중치 합 1000). payload(JSON)에 대상군 이름과 적용 내용 |
| 적용 기간 | 전략 조건 `currentTime` `DATE_AFTER`(시작일 0시, 한국 시간)·`DATE_BEFORE`(종료일 다음 날 0시) |
| 활성화 / 비활성화 | `production` 환경 켜기 / 끄기 |

- Unleash가 응답하지 않으면 같은 동작을 하는 Mock으로 진행한다. 미연결 안내 배지는 표시하지 않으며 Mock은 데모 초기화로 예시 정책 3건만 남은 처음 상태로 돌아간다(Unleash에 연결돼 있으면 `AB.` 정책을 모두 삭제한다).
- 차량(IVI) 쪽은 dispatcher 안에서 Unleash Node SDK를 선택적으로 사용해 Variant를 평가한다. 웹은 SDK·클라이언트 토큰을 갖지 않고 `/health`의 `ab-flag` capability가 있을 때만 정책 ID를 `flag`로 보내며, 응답의 `assignment`(`source`, A/B 대수)는 안내 문구에 붙이지 않고 콘솔에만 남긴다(운영자 요청 2026-11-11). SDK가 꺼져 있거나 준비되지 않았거나 Flag·Segment·Variant를 평가할 수 없으면 dispatcher가 기존 `ratio` 경로로 폴백한다.
- 정책은 등록 때 항상 비활성이고(등록 때는 `ab-prepare`만 보낸다), 상세의 `정책 활성화`를 하면 RC카에는 이벤트를 보내지 않고 IVI dispatcher(`4176`)로 `ab` + ratio를 보낸다. dispatcher가 9대에 A/B를 배정해 동시에 출발시킨다.
- 차량(IVI)이 Unleash에서 Variant를 받아 화면을 바꾸는 연동(SDK·Frontend API, 클라이언트 토큰)은 이 저장소 범위가 아니며 정하지 않았다.

## IVI 이벤트 (기능제어 Feature)

기능제어의 Feature는 Unleash를 쓰지 않는다. 웹이 정한 값을 `feature` 이벤트에 실어 보내고, IVI dispatcher는 그 값을 p1에 전달하고 기억한다. 정책 전체를 끌 때만 기존 `deactivate`를 보낸다. 웹이 IVI dispatcher로 직접 보낼 때는 `/health`의 `feature-flag` capability를 확인한 뒤에만 이 이벤트를 보내며(RC카가 `connected`이면 확인 없이 RC카로 보낸다), 구버전 IVI면 Feature 하나를 켜고 끄는 경우에 기존 `deactivate`/`offer` 동작으로 폴백한다(정책 Flag를 켜기 전의 Feature 값 맞추기에는 폴백이 없다).

| Feature | IVI 제어 |
| --- | --- |
| `FEAT-00189` 전방 안전거리 3단계 | 전방 안전거리 경고 카드·단계 색상 |
| `FEAT-00187` 급가속 억제 | 없음(상태만 기록) |
| `FEAT-00188` IC·JC 경로 사전 안내 | 친절한 IC·JC 사전 안내, 일반 안내는 유지 |

```http
POST http://127.0.0.1:4176/mock/trigger
Content-Type: application/json

{"event":"feature","featureId":"FEAT-00189","enabled":false}
```

- `enabled`는 `feature` 이벤트에서만, `featureId`는 `feature`와 `kill`(`featureName`도 `kill`)에서만 허용한다. 대상은 기능제어 화면(p1) 하나이며 화면 상태와 무관하게 받는다. 알 수 없는 `featureId`나 boolean이 아닌 값은 400이다.
- 응답은 기존 필드에 `featureId`, `enabled`, `applied`, `source`(`push`)를 더한다.
- dispatcher `/health`는 `capabilities`에 `feature-flag`·`kill-feature`를, `features` 배열(현재 값, `source`가 `default`/`push`)을 제공한다. p1 `/health`는 `features` 객체를 제공한다.
- Feature 값의 정본은 웹이 보낸 마지막 명령이다. 기본값은 모두 ON이다. p1이 다시 시작되어 모든 Feature가 ON으로 돌아오거나 p1이 응답하지 않아 명령이 실패해도, p1이 돌아오면 dispatcher가 마지막 값으로 맞춘다. 데모 초기화(`reset`)를 받으면 모든 Feature가 기본값(ON)으로 돌아간다.
- 웹은 정책 Flag를 켜기 전에 선택한 Feature는 켜고 선택하지 않은 Feature는 끄는 `feature` 이벤트를 보낸 뒤 `policy`를 보낸다. Kill Switch 요청 대상이 기능제어 Feature이면 그 Feature도 `feature`로 끈다.

## ALM 요구사항 연결 (화면만, 2026-10-19)

실제 ALM 연동은 없다. Feature 등록의 Requirement ID 선택 화면을 ALM(Jira 등) 조회처럼 보이게 꾸민 것이며, 요구사항 목록은 웹 코드 안의 시연용 데이터(`src/mocks/requirementFixtures.ts`)다. ALM 서버·API·네트워크 통신은 없고, 연결 결과는 화면 상태에만 남아 새로고침하면 사라진다. 아래 표는 Control Plane 사양서 v0.2 IF-01(요구관리 연계)과 비교한 것이다.

| 항목 | 지금(화면만) | 실제 연동 시 |
| --- | --- | --- |
| 요구사항 조회 | `src/adapters/requirementAdapter.ts`의 `searchAlmRequirements(검색어)`: 시연용 데이터에서 찾고, 조회처럼 보이도록 0.7초 뒤 결과와 조회 시각을 돌려준다(통신 없음) | Control Plane 서버 API를 거쳐 ALM 동기 조회(OAuth 2.0 클라이언트 자격증명 + mTLS는 서버에서). 브라우저가 ALM을 직접 부르지 않는다 |
| 요구사항 정보 | 요구 ID(데이터셋 v0.81의 20건과 상태 시연용 2건 `REQ-CARE-2300`(OBSOLETE)·`REQ-CARE-2302`(IN REVIEW)을 더한 22건), 제목·상태(APPROVED/IN REVIEW/OBSOLETE)·담당자·수정일(시연용 값). APPROVED만 연결 가능 | ALM 발행 값 그대로 |
| 연결(reqLink) | Feature 등록 때 요구 ID만 Feature 상태에 저장(연결 종류는 화면에서 고르지 않고 `충족`으로 본다) | `req_id`, `feature_id`, `link_type` 등록, 양방향 추적, 변경 이벤트 구독, 404는 대기 후 재조회·403은 중단과 감사 기록 |
| G2 Requirement Gate | 승인하기 화면 말풍선에 연결한 요구와 "유효한 상위 요구 N건"을 표시(판정은 항상 통과) | Topology가 ALM 기준으로 판정하고 Gate Record에 기록 |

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
| 차량 Runtime·RC카 결과 전달 방식 | 합의됨: 위 `RC카 LED 이벤트` 절의 HTTP 응답 `ok` |
| 연결이 끊겼을 때 현재 상태를 다시 확인하는 방식 | 미정 |
| 데모 전체 초기화 방식과 실행 주체 | 미정 |
| RC카 중계 이벤트(`deactivate`·`feature`)와 `kill`의 추가 필드(`featureId`·`featureName`) | 구현함(PoC Jetson 배포 2026-11-12), RC카 담당자 확인 필요 |
| 정책을 끌 때 대기 중인 `offer`/`notification` 취소 | 구현함(취소한다), RC카 담당자 확인 필요 |
| 정책을 끌 때 LED 처리 | 구현함: 모든 LED를 끈다(`RESET`, 운영자 요청 2026-11-12). RC카 담당자 확인 필요 |
| `policy`의 추가 필드 `validFrom`·`validTo`와 Dashboard 유효기간 전달(SSE `validity`) | 구현함(운영자 요청 2026-11-13). RC카 담당자 확인 필요 |
| SSE가 끊긴 동안 중계 이벤트가 사라지는 문제의 대응 | 미정(웹이 `ivi.subscribers` 0이면 직접 전송하는 안) |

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
