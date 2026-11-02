# Operation Web 시나리오 구현 맵

## 출처 및 동기화 기준

| 구분 | 출처 문서 | 반영 범위 |
| --- | --- | --- |
| 주 시나리오 | [`완료보고 Demo 상세 시나리오_기능제어 및 Kill Switch_v0.8.docx`](../../00_자료/03_WP3/Demo%20계획/완료보고%20Demo%20상세%20시나리오_기능제어%20및%20Kill%20Switch_v0.8.docx) | 기능 제어·Kill Switch와 A/B Test의 Scene, Step, 화면, 조작과 표시 결과. 이 문서 아래 Scene 표는 v0.7 기준으로 정리된 것이며, v0.8에서 달라진 내용(Scene 2 Step 1의 정책 표시값 등)은 "Figma 기준 화면 구성" 절에 따로 기록한다 |
| 최신 시나리오 | [`PoC 상세 시나리오_v0.81.docx`](../../00_자료/03_WP3/Demo%20계획/PoC%20상세%20시나리오_v0.81.docx) (2026-10-16) | A/B Test 시나리오(3장)는 v0.81로 구현했다(운영자 결정, 2026-10-16). 기능 제어·Kill Switch는 v0.81의 대상 ID(FEAT-00022, CAT-00019)와 Scene 4 대상(전방 안전거리 3단계)을 반영했고(2026-10-19), 아래 Scene 표는 v0.7~v0.8 기준으로 작성된 그대로다. v0.81과 남은 차이는 "미결정 사항"에 기록한다 |
| 주 데이터셋 | [`Feature_Catalog_BOM_DATASET_v0.81.xlsx`](../../00_자료/03_WP3/PoC%20Data%20Set/Feature_Catalog_BOM_DATASET_v0.81.xlsx) | Mock에서 사용하는 Feature, Catalog, BOM, 식별자와 매핑 데이터. `scripts/generate_mock_fixtures.py`로 `src/mocks`의 BOM·Catalog·Registry fixture를 생성한다. 시연 중 직접 등록하는 Feature(전방 안전거리 3단계, FEAT-00022)와 상품(Beginner Care Pass 1회 체험, CAT-00019)은 예시에서 제외한다 |
| 로그인 사용자 | [`src/mocks/userFixtures.ts`](../src/mocks/userFixtures.ts) | 화면별 요청자·승인자와 Owner 표시에 쓰는 시연용 사용자·팀. Registry는 `ADAS상품기획팀`, Catalog는 `선행상품기획팀`으로 고정한다 |
| 주 워크플로우 | [`PoC1_Workflow_v0.33.html`](../../00_자료/03_WP3/Workflow/PoC1_Workflow_v0.33.html) | Scene 이면의 컴포넌트 처리 순서와 분기 참고 |
| 상세설계서 | [`Feature_Flag_통합_상세설계서_v0.81.docx`](../../00_자료/03_WP3/Feature_BOM+Catalog+Topology_정의+상세설계/상세설계서/Feature_Flag_통합_상세설계서_v0.81.docx) | Feature·Catalog Lifecycle 전이와 승인 주체(표 6, 표 17), 9 Gate 판정(Topology 수행, Gate Record 기록), BOM Baseline 확정 승인(별도 승인, 상태 불변)을 시연용 모달과 상태 표기에 반영한다 |
| 보조 시나리오 | [`Feature_Platform_Demo_진행_계획서_v0.32_의견추가.docx`](../../00_자료/03_WP3/Demo%20계획/Feature_Platform_Demo_진행_계획서_v0.32_의견추가.docx) | v0.7에서 생략된 배경과 Demo 환경을 확인할 때만 참고 |
| 화면 디자인 | Figma `Feature-Flag-Platform` 파일의 `Demo` 섹션(node `272:675`: Registry, BOM, Catalog, 정책, Kill Switch)과 이를 내보낸 [`design/figma-png/`](../design/figma-png) | 2026-10-07 기준 화면 구성, 문구, 인터랙션. 이전 [`design/figma-svg`](../design/figma-svg)의 SVG 3장(`catalog-feature-mapping-flow-v1.svg`, `bom-list-v1.svg`, `bom-detail-v1.svg`)은 이전 초안으로 보관만 한다 |

주 시나리오나 주 데이터셋의 버전 또는 내용이 변경되면 이 문서의 해당 Scene과 Mock 데이터를 함께 수정한다. 새 버전 파일이 생기면 자동으로 교체하지 않고 적용할 버전을 결정한 뒤 이 표의 링크와 버전을 먼저 갱신한다. 문서 간 표현이 다르면 Operation Web의 시연 순서와 화면은 시나리오 v0.8을 따르고, Feature·Catalog·BOM의 구체적인 값과 관계는 데이터셋 v0.81을 따른다. 화면에 직접 드러나지 않는 내부 처리만 v0.33 워크플로우를 참고한다. Figma의 데이터가 데이터셋과 다르면 화면 구조는 Figma를 유지하되 표시 값은 데이터셋을 우선한다.

## 문서 목적

이 문서는 최신 Demo 상세 시나리오를 Operation Web의 구현 단위로 옮긴 기준이다. 시나리오에 명시된 화면, 입력 정보, 사용자 행동과 표시 결과를 구현하며, 원문에 없는 상태명이나 업무 절차를 새로 만들지 않는다.

## 구현 범위

- 시나리오 1 기능 제어와 Kill Switch
- 시나리오 2 A/B Test
- Operation Web 화면과 Mock 기반 시연 제어

IVI 화면, 주행 영상, 발표자료·아키텍처와 차량 Runtime은 다른 구현물이다. Operation Web에서는 해당 결과가 필요한 위치와 연동 지점만 표현한다. 조건 기반·인증 대응 배포는 구현하지 않는다.

## 시나리오에서 구분해 보여줄 처리 결과

아래 항목은 새로운 공통 상태 체계가 아니라 v0.7에서 서로 다르게 표시하도록 요구한 결과다. 실제 저장 값은 관련 상세 정의서나 연동 규격에서 확인된 명칭만 사용한다.

| 구분할 결과 | v0.7의 화면 표현 |
| --- | --- |
| Feature 등록 결과 | Feature 등록 화면의 `등록 완료`와 Feature BOM 목록 반영 |
| 상품 등록 결과 | 상품 등록 화면의 `등록 완료`와 Catalog 목록 반영 |
| 정책 적용 진행과 완료 | 정책 화면의 `정책 적용 중`, `정책 적용 완료` |
| 상품 활성화 요청과 완료 | 상품 상태 화면의 `활성화 요청 및 처리`, `활성화 완료` |
| Feature 이상과 차단 | Kill Switch 화면의 `이상`, `실행 대기`, `비활성화 및 차단` |
| Safe Default 선택과 완료 | Safe Default 선택·정책 적용, 최종 적용 완료 |
| A/B 정책 등록과 배포 | 정책 등록 완료, 정책 배포 완료 |
| A/B 적용과 비교 결과 | A·B 적용 결과, 텔레메트리 수집 결과, KPI 비교와 B 선택 |

## 시나리오 1 기능 제어와 Kill Switch

### Scene 1 Feature 및 상품 등록

목표는 전방 안전거리 3단계 Feature를 등록하고, 기존 Feature와 함께 Beginner Care Pass 상품을 구성하는 것이다.

| Step | Operator 행동 | Operation Web 화면과 표시 | 완료 조건 |
| --- | --- | --- | --- |
| 1 | Feature BOM 목록에서 기존 Feature를 확인하고 `Feature 등록` 선택 | Feature BOM 목록, Feature 등록 버튼 | 등록 화면 진입 |
| 2 | 전방 안전거리 3단계의 필수 속성 입력 | Feature ID, 명칭, Version, Lifecycle 상태, Owner, SW ID, Control Point | 필수 정보 입력 |
| 3 | 외부 시스템의 SW 상세정보 확인 후 SW ID 선택 | SW ID, SW Version, Function, 제어기 P/No | SW ID 연결 |
| 4 | 입력 내용을 확인하고 등록 | Feature 등록 완료 표시 | 등록 결과 생성 |
| 5 | Feature BOM 목록에서 등록 결과 확인 | Feature ID, 명칭, Version, Lifecycle 상태, 국가, Owner | 신규 Feature 조회 가능 |
| 6 | 전방 안전거리 3단계 상세 확인 | Feature 전체 속성과 SW·제어기·Control Point 연계정보 | 상세정보 확인 |
| 7 | Feature Catalog 목록에서 `상품 추가` 선택 | Catalog 목록과 상품 추가 버튼 | 상품 등록 화면 진입 |
| 8 | 상품 속성을 입력하고 포함 Feature 선택 | v0.81 기준 Beginner Care Pass(CAT-00019, 체험 1일, 등록명 `Beginner Care Pass [1일 체험]`) 속성과 FEAT-00022·FEAT-00023·FEAT-00024 선택. 국가·차종·트림·판매 유형·Catalog Type·유효기간은 입력·선택하고, Owner는 기존 팀 목록에서 검색해 선택하며, Catalog 버전과 Lifecycle 상태는 입력 항목 없이 저장 시 `1.0.0`, `PROPOSED`로 자동 생성됨 | 상품 구성 완료 |
| 9 | 상품 등록 선택 | 상품 등록 완료 표시 | 등록 결과 생성 |
| 10 | Feature Catalog 목록에서 등록 결과 확인 | Catalog ID, 상품명, 구독 여부, Lifecycle 상태, 국가, 유효기간, Owner | 신규 상품 조회 가능 |
| 11 | Beginner Care Pass 상세 확인 | 정의된 Catalog 전체 속성 | 상세정보 확인 |
| 12 | 상세 화면에서 `승인 요청` 선택 | 확인 팝업("{승인자}님에게 승인 요청을 보내시겠습니까?", 승인자는 상품 상세의 `승인자` 값) `확인` → 승인자 시점의 MY APPROVAL 대시보드가 새 창으로 열림(방금 요청한 건이 NEW APPROVAL 첫 카드) → 카드를 눌러 `승인하기` → 구성 Feature 상태(APPROVED~RELEASED인지) 확인 → `승인하기` → 확인 창 `확인` → Lifecycle `PROPOSED → APPROVED`(상품 구성 승인) (운영자 요청, 2026-10-16. 이전 승인 진행 모달은 제거) | Lifecycle 상태가 `APPROVED`로 변경, 두 창에 함께 반영 |

Step 12는 실제 검증·승인 절차를 재현하지 않는 시연용 흐름이다. 승인 결과는 상품 구성 승인(`APPROVED`)까지이고, 고객 출시(`RELEASED`)는 사용자 메뉴의 `시연 상품 출시 전환`으로 바꾼다.

Catalog 등록과 Feature 매핑 UI는 연결된 Figma SVG를 시각 기준으로 사용한다. Figma와 v0.7의 입력 항목이 다르면 v0.7에서 요구한 정보가 누락되지 않도록 화면을 보완한다.

Scene 1B의 화면 구조·배치는 Figma를 유지하되 표시 속성명과 값은 v0.81 데이터셋을 우선한다. `Control Point`는 Feature 제어 속성으로 표시하며 충돌 사유로 사용하지 않는다. `EXCLUDES` 대상 Feature가 동시에 선택된 경우에만 구성 충돌로 차단하고, `REQUIRES`는 Catalog 외 차량/BOM 기준 충족 여부를 이 화면만으로 확정할 수 없으므로 확인 경고로 표시하되 등록을 차단하지 않는다.

Scene 1B 기준 결과 데이터는 `CAT-00013 Beginner Care Pass`이며 KR / NX4 PE / Premium, Catalog 버전 1.1.0, 상품 Tag `care, safety`, 판매 유형 `구독`, Owner `선행상품기획팀`, Lifecycle `RELEASED`, Catalog Type `PACKAGE`, 유효기간 2026-09-22~2027-08-31이다. 연결 Feature는 `FEAT-00022 전방 안전거리 3단계`, `FEAT-00023 급가속 억제`, `FEAT-00024 IC·JC 경로 사전안내`이다.

단, 신규 등록 화면은 저장 시 Catalog 버전을 `1.0.0`, Lifecycle 상태를 `PROPOSED`로 자동 생성하므로 화면에서 등록한 결과는 위 기준 결과의 버전(1.1.0)·Lifecycle(RELEASED)과 다르다. 이 차이의 처리는 미결정 사항에 기록했다.

### Scene 2 정책 적용 및 상품 활성화

정책은 사전에 등록되어 있다고 가정한다. 이 프로토타입에서는 정책 신규 작성·승인 화면을 이 Scene의 필수 범위로 만들지 않는다.

| Step | 행동 | Operation Web 화면과 표시 | 외부 화면·결과 | 완료 조건 |
| --- | --- | --- | --- | --- |
| 1 | Beginner Care Pass 정책 구성 확인 | 대상 상품·Feature, 20대 초보 운전자, 체험권 활성화 조건, 적용 기간, Feature 적용 상태, 정책 배포 상태 | 없음 | 등록 정책 정보 확인 |
| 2 | 대상 정책의 `적용` 선택 | 정책 적용 중 | IVI는 적용 전 대기 화면 유지 | 적용 처리 시작 |
| 3 | 정책 적용 완료 확인 | 정책 적용 완료 | IVI에 1회 체험권 제안 배너 표시 | 적용 완료 표시 |
| 4 | IVI 시연자가 체험권 선택 | 상품 활성화 요청 및 처리 | IVI에서 활성화 선택 표시 | 활성화 요청 확인 |
| 5 | 활성화 완료 확인 | Beginner Care Pass 상품 활성화 완료 | IVI에 활성화 완료와 대상 Feature 목록 표시 | 활성화 완료 표시 |

### Scene 3 Feature 정상 동작

Operation Web 조작보다 주행 영상과 IVI 동기화가 중심인 Scene이다. Operation Web에는 필요한 경우 현재 시연 구간과 상품 활성 상태만 표시한다.

| Step | 시연 구간 | IVI·영상 결과 | Operation Web 범위 |
| --- | --- | --- | --- |
| 1 | 일반 주행 시작 | 주행 기본 화면과 상품 활성 상태 | 현재 Scene 표시 |
| 2 | 전방 안전거리 구간 | 정상·주의·위험 단계 표시 | 필요 시 활성 Feature 상태 표시 |
| 3 | IC·JC 진입·진출 | 방향, 남은 거리, 차선 강조 | 별도 조작 없음 |
| 4 | 정상 동작 종료 | 주행 기본 화면 복귀 | Scene 완료 표시 |

### Scene 4 이상 발생 및 Kill Switch

전방 안전거리 Feature 이상을 확인하고 Kill Switch와 Safe Default를 적용한다.

| Step | Operator 행동 | Operation Web 화면과 표시 | IVI 결과 | 완료 조건 |
| --- | --- | --- | --- | --- |
| 1 | 데모용 이상 상태 발생 | 이상 알림 화면에 전방 안전거리 3단계 이상 표시 | 기존 주행 화면 유지 | 이상 알림 확인 가능 |
| 2 | 이상 알림 선택 | Kill Switch 화면에서 이상 Feature 식별 | 기존 주행 화면 유지 | 대상 화면 진입 |
| 3 | 대상 Feature 현재 상태 확인 | 이상, Kill Switch 실행 대기 | 기존 주행 화면 유지 | 실행 대상 확인 |
| 4 | `Kill` 선택 | 비활성화 및 차단, Safe Default·Rollback 버튼 표시 | 기존 주행 화면 유지 | 차단 결과 표시 |
| 5 | Safe Default 선택 후 `정책 적용` 선택 | Safe Default 선택과 정책 적용 표시 | 기존 주행 화면 유지 | 전환 처리 시작 |
| 6 | 최종 전환 상태 확인 | Kill 및 Safe Default 적용 완료 | Feature 중지와 안전 상태 전환을 하나의 알림으로 표시 | 최종 완료 표시 |

### Scene 5 후속 주행 및 Driving Report

이 Scene은 영상과 IVI가 중심이다. Operation Web에는 Safe Default 적용 상태와 전체 시나리오 완료 여부만 유지한다.

| Step | 시연 내용 | IVI·영상 결과 | Operation Web 범위 |
| --- | --- | --- | --- |
| 1 | Safe Default 상태 후속 주행 | Safe Default 상태와 기본 주행 화면 | 적용 상태 유지 |
| 2 | 목적지 도착과 주행 종료 | Driving Report 진입 화면 | 시나리오 종료 대기 |
| 3 | Driving Report 확인 | 주행 시간·거리, 급가속, 안전거리, IC·JC 안내와 종합 점수 | 시나리오 완료 표시 |

## 시나리오 2 A/B Test

v0.7은 IVI 1대로 A와 B를 순차 시연하고, 차량에서 수집한 텔레메트리를 대시보드에서 비교하는 방식이다.

Operation Web의 A/B Test 메뉴는 우리 화면(목록·등록·상세)으로 만들고, 저장과 실행은 Unleash 관리 API로 한다(운영자 결정, 2026-10-14. 시나리오 v0.8은 Unleash 관리 UI로 대체 시연을 전제로 하나, 화면을 플랫폼과 같은 모양으로 맞추기 위해 바꿈). 등록 화면은 시나리오 v0.81 Scene 1 Step 2의 입력(정책명, 대상 Feature, 대상 그룹, 조건 항목별 기준값, 대상군별 배분 비율, 적용 기간)만 받는다. 활성화는 등록과 분리해 상세 화면의 `정책 활성화`(v0.81 Scene 2 Step 1)로 하며, 활성화 시 RC카에는 이벤트를 보내지 않고 IVI dispatcher(`4176`)로 `ab` + ratio를 보낸다. dispatcher가 9대에 A/B를 배정해 동시에 출발시킨다(운영자 요청, 2026-10-20). 구버전 IVI는 2D·3D 두 서버 `a`·`b`로 fallback한다. Unleash가 꺼져 있으면 같은 동작의 시연용 데이터(Mock)로 진행한다. Unleash 원본 관리 화면은 `/ab-test/unleash`에 관리자 확인용으로 남겨 두고 상단 사용자 메뉴의 `설정`(`Unleash 관리 화면`)에서 연다(운영자 요청, 2026-10-15). Unleash와 주고받는 내용은 `docs/integration-contract.md`의 `A/B Test (Unleash)` 절에 있다.

### Scene 1 A/B Test 정책 등록 (v0.81)

| Step | Operator 행동 | Operation Web 화면과 표시 | 완료 조건 |
| --- | --- | --- | --- |
| 1 | A/B Test 화면에서 `정책 추가` 선택 | A/B 정책 목록과 추가 버튼 | 등록 화면 진입 |
| 2 | 정책 정보 입력 | 입력: 정책명, 대상 Feature, 대상 그룹, 조건(조건 항목·비교 기준·기준값, 추가·삭제 가능), 대상군 이름·적용 내용·배분 비율, 적용 기간. 시나리오 예시 값(20대 초보 운전자, 연령대 포함 20대·운전 경력 < 1년, A 표준 대조군 2D 내비게이션, B 비기너 맞춤형 실험군 3D 내비게이션)을 기본값으로 채운다(운영자 요청, 2026-10-19. 이전에는 조건 항목·비교 기준·대상군을 고정 표시) | 필수 정보 입력 |
| 3 | `등록하기` 선택 | 정책 등록 완료(비활성 상태로 등록) | 등록 결과 생성 |

등록과 활성화는 별도 단계다. 제공 비율(100%)과 대상군 배정 기준(고객 ID 기준)은 화면에서 입력받지 않고 고정한다.

### Scene 2 A/B Test 정책 활성화 및 기능 비교 (v0.81)

| Step | 시연 행동 | Operation Web 화면과 표시 | IVI 결과 |
| --- | --- | --- | --- |
| 1 | 정책 상세 확인 후 `정책 활성화` | 정책명, 대상 Feature, 대상 그룹·조건, 대상군 구성 및 배분 비율, 적용 기간 / 정책 활성화 완료(IVI `ab` + ratio, RC카에는 보내지 않음) | - |
| 2 | 표준 대조군(Variant A) 확인 | - | 2D 내비게이션 기반 표준 경로·거리 안내 |
| 3 | 실험군(Variant B) 확인 | - | 3D 내비게이션 기반 경로·차선 시각화 UI |

순수 대조군은 대상 그룹 유형으로만 정의하고 시연에는 포함하지 않는다. 두 Variant의 안내 시점과 내용은 같고 화면 표현 방식만 다르다.

### Scene 3 A/B 결과 확인

| Step | Operator 행동 | Operation Web 화면과 표시 | 완료 조건 |
| --- | --- | --- | --- |
| 1 | A/B 대시보드 진입 | 배포 정책 목록과 결과 조회 가능 표시 | 정책 선택 가능 |
| 2 | 대상 정책 선택 | A·B 대상군과 텔레메트리 수집 상태 | 수집 결과 확인 |
| 3 | KPI 비교 | 후보별 KPI 비교 결과 | 비교 결과 표시 |
| 4 | 개선안 B 선택 | 개선안 선택, 정식 반영 대기 | 선택 결과 기록 |

## Figma 기준 화면 구성 (2026-10-07)

운영자 요청으로 화면 구성과 흐름은 Figma `Demo` 섹션을 기준으로 구현한다. 이 경우 시나리오 v0.8과 달라지는 지점은 아래와 같으며, 업무 의미가 달라지는 차이는 임의로 맞추지 않고 그대로 구현한 뒤 "미결정 사항"에 기록한다.

### 구현하는 화면

| 영역 | Figma 화면 | 동작 |
| --- | --- | --- |
| 공통 | 상단 메뉴 `Registry`, `BOM`, `Catalog`, `Policy`, `Kill Switch`, `A/B Test` | `A/B Test`는 Figma 화면이 없어 Policy 화면 구성을 따라 만들고 Unleash로 저장·실행 |
| Registry | 목록(이전 UI 포맷), 상세, Lifecycle history, Feature 등록, VC·SW 연결 팝업 | `등록하기`로 PROPOSED 등록 → 상세 화면의 `승인 요청` → 승인 진행 모달(① Topology Gate 판정·Lifecycle 전이, ② 별도 과정인 Baseline 확정 승인) → `RELEASED`, BOM 반영. 상세의 `Lifecycle history 확인`은 해당 Feature의 확정 판정 기록만 시간 순서대로 보여 주는 별도 화면(`/registry/{key}/lifecycle`)으로 이동한다(2026-10-23 전달 이미지) |
| BOM | Feature BOM 목록, Feature 상세(SW/HW 탭) | 필터와 페이지 이동, 상세 진입 |
| Catalog | 목록(필터), 상품 상세, 상품 등록, 매핑 관계 검증 팝업, Lifecycle history | `등록하기`로 PROPOSED 등록 후 상세 화면의 `승인 요청`으로 승인 진행 모달. 상품 상세와 목록의 Lifecycle은 구성 Feature 중 RELEASED가 아닌 항목이 있으면 최대 DEVELOPING으로 제한해 표시하고, 상세의 `Lifecycle history 확인`은 Gate 없이 5단계 전이 조건·담당자·판정일·상태를 보여 주는 `/catalog/{id}/lifecycle`로 이동한다(2026-10-26) |
| Policy | 정책 목록, 정책 상세(Policy·구성 Feature 탭) | `정책 배포 승인 요청`을 누르면 `배포완료`로 변경하고 정책 Flag와 적용 Feature별 Flag는 모두 꺼진 채로 둔다(운영자 요청 2026-11-02: 발표자가 직접 켜는 것을 보여 주기 위해). RC카(또는 IVI) 이벤트도 배포 때가 아니라 Flag를 켤 때 보낸다. 배포 전에는 Flag를 바꿀 수 없고, 배포 후에는 정책 Flag와 적용 Feature별 Flag를 켜고 끌 수 있다. 정책 Flag를 끄면 적용 Feature Flag도 함께 꺼진다(2026-10-26) |
| Kill Switch | 메인(상단 카드: 이상 감지·승인 요청·월 완료, Feature 이상 감지 표, 검색·필터가 있는 Kill Switch 승인 요청 표, 배포 중 진행률, 위험도 분포), Feature 이상 감지 상세(진행 현황 6단계, 이상 감지 사유, 영향도, 관측 범위 및 검토 상태, 승인 요청), 확인 팝업 (2026-10-14 디자인) | 상세에서 승인자를 고르고 `Kill Switch 요청` → 확인 팝업 `확인`을 누르면 상세에 머물며 진행 현황이 `담당자 검토`로 넘어가고 버튼이 `Kill Switch 요청 완료`로 바뀐다. 메인에서는 이상 감지 목록에서 빠지고 승인 요청 목록 맨 위에 `Kill Switch 요청`으로 보인다 |
| MY APPROVAL (임시) | NEW APPROVAL 카드(ID·버전·이름·대상 구분(Feature/Catalog)·승인 종류(`Lifecycle 승인`→`APPROVED`, `BOM 승인`→`BOM 등록`)·요청자·요청일·`New`), LIFECYCLE HISTORY 표(Feature별 Lifecycle 전이·G1~G9 Gate Record, Step을 누르면 판정 근거·Evidence 펼침), RECENT APPROVAL 목록, WEEKLY APPROVAL 막대 그래프, 승인하기(Registry 상세 위 패널: 요청자·요청일·Owner·Gate 통과 여부·`APPROVED`) (2026-10-16·2026-10-23 전달 이미지) | 헤더 메뉴에는 넣지 않고 상단 사용자 메뉴 `승인 마스터 바로가기`로 연다. 카드를 누르면 승인하기가 열리고 `APPROVED`를 누르면 Lifecycle이 PROPOSED → APPROVED로 바뀌어 NEW APPROVAL에서 빠지고 RECENT APPROVAL 맨 앞에 보인다. Catalog 승인 화면에서도 상품 상세와 같은 `Lifecycle history 확인` 링크를 제공하고, 이력에서 돌아오면 승인 화면으로 복귀한다(2026-10-26) |

### 시나리오 v0.8과 달라지는 지점

| 시나리오 | Figma 구현 | 비고 |
| --- | --- | --- |
| Scene 1 Step 1: BOM 목록의 `Feature 등록` | `Feature 등록`은 Registry 목록에 있음 | 진입 위치 다름 |
| Scene 1 Step 2: Version, Lifecycle 입력 | Feature ID 자동 부여, Version·Lifecycle 입력 없음. 설명, ASIL, Tag, 국가·차종·트림, Topology, HW UPG 추가 | 입력 항목 다름 |
| Scene 1 Step 4~5: `등록` → `등록 완료`, BOM 목록 반영 | `등록하기`로 PROPOSED 등록 → Registry 상세의 `승인 요청`(작성자 김현대) → 승인자 시점의 MY APPROVAL 대시보드가 새 창으로 열리고(방금 요청한 건이 첫 카드) 카드를 눌러 `승인하기` 화면에서 G1 Feature·G2 Requirement·G3 Variant Gate 통과 여부를 확인하고 `승인하기` → 확인 창(명칭·현재 상태·Gate 통과 요약, PROPOSED → APPROVED 변경 안내) `확인` → Lifecycle `APPROVED` → Baseline 확정 승인(BOM 승인자, 별도 승인)은 `시연 Feature Baseline 확정`(사용자 메뉴의 시연용 백도어)으로 새 Baseline ID 발급, BOM 목록 반영. 이후 단계(DEVELOPING~RELEASED)는 말로 설명 (운영자 결정, 2026-10-16. 이전의 승인 진행 모달은 Feature에서 제거) | 결과 상태(`APPROVED`)·반영 흐름 다름 |
| Scene 1 Step 7: Catalog 목록의 `상품 추가` | Figma 목록에 버튼이 없어 시나리오 문구에 맞춰 버튼만 추가 | Figma에 없는 요소 |
| Scene 1 Step 9~10: `등록` → `등록 완료`, 목록의 구독 여부·유효기간·Owner 표시 | `등록하기`로 PROPOSED 등록, 이후 조회 화면의 `승인 요청`(Step 12, Feature와 같은 승인 화면 흐름). 목록 열은 Catalog ID, 상품명, 버전, 국가, 차종, Lifecycle, Tag | 결과 상태·표시 열 다름 |
| Scene 2 Step 1~3: 정책 `적용` → `정책 적용 중` → `정책 적용 완료` | `정책 배포 승인 요청` → `배포완료`. `정책 적용 중/완료` 상태 없음 | 흐름 다름 |
| Scene 2 Step 4~5: 상품 상태 화면 | Figma 없음 → 구현하지 않음 | 화면 누락 |
| Scene 4 Step 1: 이상 알림 화면 | Kill Switch 메인의 `Feature 이상 감지` 목록으로 대체 | 해석 필요 |
| Scene 4 Step 4~6: `Kill` → `비활성화 및 차단` → Safe Default `정책 적용` → `Kill 및 Safe Default 적용 완료` | `Kill Switch 요청` → 확인 팝업 한 번으로 요청하고 진행 현황(이상 감지 → Kill Switch 요청 → 담당자 검토 → Kill Switch 배포 준비 → 배포 중 → 배포 완료)으로 표시. 담당자 검토 이후 단계는 시연에서 진행하지 않고, Safe Default 선택 항목은 없음 | 흐름 다름 |
| A/B Test | Figma 화면 없음 → 구현하지 않음 | 화면 누락 |

### 구현 중 보완한 사항

- Figma에 없는 SW 불러오기 팝업은 VC 연결 팝업과 같은 형식으로 임의 구성했다.
- Policy 메뉴는 2026-10-13 재구성 시안에 따라 정책 목록(왼쪽 Search·Owner·상태·Tag·초기화, 오른쪽 표)과 정책 상세(Policy·구성 Feature 탭)로 구성한다. 상세의 Policy 탭은 정책 정보·Catalog 정보·세그먼트·정책 유형·활성화 비율·정책 유효 기간이고, 구성 Feature 탭은 정책 대상 Catalog의 구성 Feature다. Figma의 Metrics와 Safe-default 탭은 화면 정의가 없어 운영자 요청으로 뺐다(2026-10-16). 세그먼트 표의 세 번째 열 제목은 시안에서 `조건 항목`이 반복되어 `연산`으로 썼다. 목록은 시안이 모든 행을 같은 값(PL-00001, CAT-00024)으로 둔 예시라, 데이터셋 Catalog마다 정책 하나(정책명=상품명+구독권/체험권/구매, 상태는 Catalog Lifecycle이 RELEASED이면 `배포완료`)를 만들고 시연 정책 PL-00025를 더했다. 세그먼트·정책 유형·활성화 비율은 시안 값(시연 정책)을 모든 정책에 쓴다.
- 사용자 메뉴의 `시연 상품 출시 전환`은 시연용 백도어로, 시연 중 등록·구성 승인(APPROVED)한 시연 상품(CAT-00019)과 그 구성 Feature 중 시연 중 등록한 Feature(FEAT-00022 등)를 함께 RELEASED로 바꾼다. 사양서의 출시 조건(구성 Feature가 모두 RELEASED, Feature·상품 출시 승인)은 거친 것으로 가정한다. 상품이 APPROVED가 아니면 바꾸지 않고 안내만 한다(운영자 요청, 2026-10-16; Feature 함께 전환은 2026-10-19).
- 데모 초기화·RC카 연결 설정·Unleash 관리 화면은 상단 사용자 메뉴의 `설정`에 마우스를 올리면 펼쳐지는 하위 메뉴에 둔다(운영자 요청, 2026-10-16). 사용자 메뉴에는 `설정`과 `승인 마스터 바로가기`가 있다. (Mock 모드 전체 초기화 요구사항)
- BOM·Catalog·Registry의 표시 값은 데이터셋 v0.81을 사용하고, 데이터셋에 없는 값(Registry 등록자·승인자·등록일, 정책 조건·대상, Kill Switch 위험도·진행률)은 Figma 값을 `src/mocks`의 별도 fixture로 둔다. Figma 값이 placeholder인 곳(Registry 카드 9건의 동일 명칭, Kill Switch 상세의 이상 감지 사유 등)은 그대로 옮긴다.
- `PROSED` 오타는 데이터셋 표기 `PROPOSED`로 표시한다.
- Feature 승인은 진행 바 모달 대신 승인자 시점의 `승인하기` 화면에서 한다(운영자 결정, 2026-10-16). Control Plane 사양서 v0.2 기준으로 작성자(김현대)가 정의 승인을 요청하고, Topology가 판정한 G1 Feature·G2 Requirement·G3 Variant Gate Record(판정일·결과·판정 근거 확인 역할)를 Feature 승인자(박승인)가 확인해 `APPROVED`로 전이한다. 별도 승인인 Baseline 확정 승인(BOM 승인자, 시스템 채번·Snapshot 저장)은 승인하기 화면에 두지 않고 `시연 Feature Baseline 확정`(사용자 메뉴의 시연용 백도어)으로 하며 Lifecycle은 바꾸지 않는다(운영자 요청, 2026-10-16). 처음 확정하는 1건은 데이터셋의 시연 Baseline `BL-00028`(FEAT-00022, CAT-00019의 구성 Baseline)을, 그다음부터는 BOM의 가장 큰 번호 다음 값(BL-{5자리})을 받고 BOM 목록·상세에 반영한다(2026-10-19). Catalog의 `승인 요청`도 같은 MY APPROVAL 흐름이다.
- Registry 목록은 이전 UI 포맷(왼쪽 Search·Owner·Lifecycle·Tag·초기화, 오른쪽 표)으로, 데이터셋 Feature Registry의 모든 Feature Version(79건, 시연 중 등록하는 전방 안전거리 3단계 제외)을 보여준다. 상태는 상세설계서 v0.81 기준 Lifecycle로만 표시하며, Figma의 `승인 대기`·`검토 중`·`반려` 상태 열과 필터는 쓰지 않는다. (`승인 대기`는 PROPOSED, `검토 중`은 설계서에 대응하는 Feature 상태가 없고 `반려`는 Feature 정의 승인에 정의되어 있지 않다.) 승인자·등록일은 데이터셋에 없어 Figma 값이다.
- VC 연결 팝업과 HW UPG 표는 2026-10-16 전달 이미지대로 `UPG VC`·`부품 명칭` 열로 바꿨다(이전 `UPG NO` 열 제거). 부품 명칭은 데이터셋에 없어 VC 앞 8자리(UPG 묶음)별 시연용 이름(예: F211A115 SURROUND VIEW CAMERA)을 쓴다. 후보에는 예시 목록에서 뺀 시연 Feature의 UPG-VC `F111A114001`도 넣는다(2026-10-19). 상품 등록의 `Feature 불러오기` 후보는 Feature ID 순으로 보여 준다.
- Registry 상세의 `승인 요청`은 확인 팝업("{승인자}님에게 승인 요청을 보내시겠습니까?", 승인자는 그 Feature의 Registry 승인자 값)에서 `확인`을 누르면 승인자 시점의 MY APPROVAL 대시보드를 새 창으로 열고, 방금 요청한 건이 NEW APPROVAL 첫 카드가 된다(카드를 눌러 승인하기로 이동). 새 창은 요청한 창의 시연 데이터를 받아 같은 상태로 열리고, 승인 결과와 백도어 결과는 두 창에 함께 반영된다. 승인하기 화면 상단 사용자는 그 Feature의 승인자, MY APPROVAL 목록은 기본 Feature 승인자(박승인)로 표시한다 (운영자 요청, 2026-10-16)
- NEW APPROVAL 카드는 상태 전이(`PROPOSED › APPROVED`) 대신 승인 건의 종류를 구분해 보여 준다(2026-10-27 전달 이미지·운영자 요청). 카드 오른쪽 위에 대상(`Feature`/`Catalog`)을 색으로 구분하고, 가운데에 승인 종류를 `Lifecycle 승인 | APPROVED`(주황) 또는 `BOM 승인 | BOM 등록`(파랑)으로 표시한다. BOM 승인 요청을 보낸 Feature의 BOM 등록 승인도 별도 섹션 없이 NEW APPROVAL에 같이 두고, 요청을 보낸 순서(최근이 앞)로 Lifecycle 승인과 섞어 보인다. Gate는 담당자가 증적을 등록하고 Topology가 판정하는 구조로 별도 승인 체계가 없어 승인 종류에 넣지 않는다. 카드 아래에는 요청자와 요청일(각 승인 요청을 보낸 날)을 둔다.
- RECENT APPROVAL 표와 오른쪽 칸도 같은 기준으로 바꾼다(2026-10-27 전달 이미지, Gate 제외). 표는 머리글이 있는 `승인 항목(대상 Feature/Catalog 배지·ID·이름)·버전·BOM ID·승인 종류(`Lifecycle`/`BOM` 배지, NEW APPROVAL 카드와 같은 색)·Status·승인일·결과` 열이다. Status는 Lifecycle 승인이면 그 건의 Lifecycle, BOM 승인이면 `BOM 등록`이고, 결과는 승인한 건만 남으므로 `승인`이다(반려는 아직 없음). BOM 승인 화면에서 `BOM 등록`을 하면 그 건도 시연 중 승인 이력으로 남아 RECENT APPROVAL 맨 앞에 BOM 승인으로 나온다. 오른쪽 위에는 `승인 대기 현황`(전체·Lifecycle 승인·BOM 승인 건수, NEW APPROVAL 카드 수와 같음)을 두고, 그 아래 WEEKLY APPROVAL은 지금처럼 Feature·Catalog 건수로 두되(이미지의 Gate·Lifecycle 구분은 쓰지 않음), 주차 라벨은 오늘이 마지막 날인 최근 7일과 그 전 7일로 바꾼다. RECENT APPROVAL의 데이터셋 건 승인일도 오늘이 가장 최근이 되도록 시연하는 날 기준으로 옮긴다(가장 최근 건이 어제가 되도록 같은 간격으로 옮김).
- 승인 상세·Gate 상세 보완(사양서 대조, 2026-10-28 운영자 결정):
  - G3 상세는 대상 차량 사양을 표 위에 한 번만 보이고, 표는 `UPG-VC · 부품 명칭 · 포함 여부`(`포함`/`미포함`/`확인 불가`)로 구성하고 적용 가능 범위 값 자체는 화면에 보이지 않는다(운영자 결정: 시연 데이터가 없어 범위를 보이면 목업처럼 보이므로 포함 여부 결론만 보인다). `통과`는 G3 종합 판정(판정 결과)에만 붙이고, 개수는 `연결 UPG-VC n건 · 포함 x / 미포함 y`로 표시한다. UPG-VC의 적용 가능 범위는 PLM·부품 BOM에서 가져오는 값이라 데이터셋에 없으므로, 시연에서는 그 데이터가 있다고 보고 데이터셋의 모든 UPG-VC를 적용 가능(`포함`)으로 둔다(mocks/upgVcScopeFixtures.ts). 미포함 또는 범위 확인 불가 UPG-VC가 하나라도 있으면 G3는 미통과이고 승인이 차단된다.
  - 상단 메뉴의 `Audit & Governance`는 승인자(박승인)만 열 수 있고, 다른 계정은 상위 탭부터 비활성(회색)이다. 하위 `History & Audit`은 아직 데모에서 열지 않아 승인자에게도 비활성이다(운영자 요청 2026-10-28). 임시 마스터 계정은 확인용이라 모든 메뉴를 연다.
  - Gate 판정 결과 표기는 `PASS`/`FAIL`/`예정`으로 통일한다(Gate 상세의 판정 결과, 검증 기준·전이 조건 카드, 승인 확인 창의 Gate 결과; 검증 기준의 `Pass 조건`/`Fail 조건`과 같은 표기, 운영자 요청 2026-10-28). CONDITIONAL은 시연에서 보이지 않는다. 데이터셋 Gate Record 중 판정 결과가 `검토 중`(입력 `CONDITIONAL`)인 Gate는 판정 전과 같게 보고 `미판정`으로 표시한다(운영자 결정 2026-11-02; `검토 중` 표기는 쓰지 않는다. 근거 항목의 충족·미충족 표시는 그대로 둔다).
  - 판정 전(예정) Gate는 요청일을 판정일로 대신 보이지 않고 `예정`으로 표시한다. 판정일은 모든 Feature에서 날짜까지만 표시한다(시각·KST 표기 없음). Lifecycle history 표시는 바뀌지 않는다.
  - 승인 확인 창(Feature·상품 승인, BOM 등록)은 대상 이름·버전, 현재 상태, Gate(상품은 구성·의존관계) 검증 요약, `승인 시 PROPOSED → APPROVED로 상태가 변경됩니다`를 보이고, "확인 후 변경 불가능" 대신 `이 승인은 취소할 수 없습니다`로 쓴다.
  - BOM 승인도 Lifecycle 승인과 같은 요청 절차를 따른다(운영자 결정 2026-10-28). 정의 승인(APPROVED)이 끝나면 BOM 승인 카드가 자동으로 생기지 않고, Feature 작성자(김피처)가 Registry 상세에서 `BOM 등록 요청`(APPROVED 이후 BOM ID가 없는 Feature에서 `승인 요청` 자리에 표시)을 누르고 확인 팝업("박승인 책임연구원님에게 BOM 승인 요청을 보내시겠습니까?")에서 확인하면 승인자 시점의 MY APPROVAL이 새 창으로 열리고 방금 요청한 건이 NEW APPROVAL 첫 카드(BOM 승인)가 된다. 임시로 BOM 승인자는 박승인 책임연구원이 맡는다. 요청 뒤 Registry 상세의 버튼은 `BOM 등록 요청 완료`(비활성)이고, 승인자가 BOM 승인 화면에서 `BOM 등록`을 하면 BOM ID가 발급되어 Registry·BOM에 반영된다. 같은 Feature가 Lifecycle 승인과 BOM 승인을 각각 한 번씩 요청할 수 있어 요청 기록에 승인 종류를 함께 둔다.
  - 승인 화면과 Registry·BOM의 `Lifecycle history 확인` 화면 모두 Gate 이력 카드의 `Gate 상세 보기`는 판정 전 Gate를 포함해 모든 Gate에서 열 수 있고, Gate 상세 위쪽의 Gate 진행 표시(1·2·3…)도 모든 번호를 선택할 수 있다(운영자 결정 2026-11-02; 앞 Gate가 PASS가 아닌 Gate도 판정 근거를 미리 등록할 수 있게 하기 위해 2026-10-29의 `도달하지 않은 Gate는 열 수 없다` 규칙을 없앴다). 판정은 순서대로 해야 하므로 `검증 요청`만 앞 Gate가 PASS일 때 누를 수 있다.
  - BOM 승인 화면(`/my-approval/bom/<키>`)은 Lifecycle 승인 화면과 같은 구성 요소(요약 헤더, Gate 이력 카드, `Gate 상세 보기` 링크, 확인 창)를 쓰고(운영자 요청 2026-10-28), 차이는 네 가지다: 오른쪽의 `Lifecycle 전이 조건` 카드는 BOM 승인 화면에 두지 않는다(운영자 요청 2026-10-29). 오른쪽 카드가 `APPROVED 변경`(승인하기) 대신 `BOM 등록`(등록·발급 완료 BOM ID)이고, 왼쪽에 Gate 이력 아래로 Lifecycle 이력이 더 있으며, 확인 창이 BOM ID 발급 내용(Feature·Lifecycle·BOM ID)과 `이 승인은 취소할 수 없습니다`를 보인다. 정의 승인 뒤라 Gate 이력은 현재 Lifecycle 단계 기준으로 보이고, Gate 상세에서 돌아오면 BOM 승인 화면으로 돌아온다.
  - Gate 판정은 앞에서부터 순서대로 한다(사양서 표 17 규칙, 운영자 결정 2026-10-29): G1이 PASS가 아니면 G2·G3는, G2가 PASS가 아니면 G3는 판정하지 않고 `예정`으로 둔다(승인 화면·Gate 상세·승인 차단 사유에 `앞선 Gate 통과 후 판정`으로 표시). G4~G9도 같은 규칙이다: `검증 요청`은 바로 앞 Gate가 PASS일 때만 누를 수 있고, 아니면 버튼이 비활성이며 "Gate n PASS 후에 이 Gate를 판정할 수 있습니다" 안내가 보인다(G4는 G3 PASS가 전제). 증거 등록(Gate 상세의 `판정 근거 등록`, 승인 화면은 `증거 제출 요청`)은 증거만 접수하고 결과를 바꾸지 않으므로 앞 Gate 상태와 상관없이 모든 Gate(G4~G9)에서 열어 둔다(운영자 결정 2026-11-02). Lifecycle은 시연에서 APPROVED까지만 진행하고 이후 자동 전이(DEVELOPING·VERIFIED)는 넣지 않는다(운영자 결정 2026-10-29). 판정 전 상태의 표기는 `예정` 하나로 통일한다(`미판정` 표기는 쓰지 않는다).
  - BOM에도 UPG-VC를 여러 건 그대로 보존한다(Registry에서 연결한 전부, BOM 상세·Lifecycle history 포함). BOM 요청은 APPROVED·DEVELOPING·VERIFIED·RELEASED의 Feature만 보낼 수 있고 PROPOSED·DEPRECATED·RETIRED는 보낼 수 없다.
  - 의존 관계는 대상 Feature ID와 함께 대상 Version을 저장·표시하고(`REQUIRES → FEAT-00002 v1.6.0`), 후보에는 시연 중 등록한 Feature도 나온다(등록한 뒤 새 Feature를 등록할 때부터 나옴, 같은 국가·차종·트림 범위만).
  - 승인에는 반려가 있다(사양서 표 12·21, 운영자 요청 2026-10-29). Lifecycle 승인·상품 승인·BOM 승인 화면의 `반려` 버튼은 반려 사유를 입력해야 하고, 반려하면 그 요청은 NEW APPROVAL에서 빠지고 RECENT APPROVAL에 결과 `반려`로 남으며(RECENT APPROVAL에는 사유를 적지 않는다) 작성자는 반려 알림으로 알 수 있고(Registry·상품 상세에는 반려 안내문을 띄우지 않는다, 운영자 요청 2026-10-29) 다시 승인 요청(BOM은 BOM 요청)을 보낼 수 있다. 승인 확인 창에는 선택 입력 `승인 사유`가 있고 RECENT APPROVAL에 같이 남는다. BOM 승인 화면은 체크리스트 대신 읽기 전용 `확인 항목`을 보이되 해당하는 것만 보인다(속성 입력·적용 범위·Gate Record는 항상, 의존관계·구현 연결은 있을 때만, 이전 Baseline·변경 영향은 같은 Feature의 이전 Baseline이 있는 새 Version일 때만 — 최초 발급은 비교·영향 대상이 없고 BOM 등록 전에는 상품 연결도 없으므로 보이지 않는다). `승인하기`(등록)와 `반려` 버튼은 한 줄에 좌우로 두고 반려가 왼쪽 보조 버튼이다. BOM 상세의 HW 탭은 Registry 상세와 같이 UPG VC와 부품 명칭을 보인다.
  - 수정 화면에는 수정 범위 안내 문구를 따로 보이지 않는다(운영자 요청 2026-10-29). 수정할 수 없는 항목은 비활성으로 두고, 저장 알림도 짧게 쓴다.
  - Gate별 `판정 근거 확인 책임` 역할명은 화면에서 `~책임자`로 통일해 보인다(운영자 결정 2026-10-29, 예: Feature 정의 책임자·차량 사양 책임자·협력사 품질 책임자·기능안전·보안 책임자·OTA 릴리스 책임자·운영 출시 책임자). 사양서 표 18은 일부를 `~승인자`로 적지만, 웹에는 Gate별 별도 승인 단계가 없고 판정은 Topology가 하므로 Feature 승인자·BOM 승인자 같은 실제 승인 역할과 구분하려는 화면 표기다. 데이터셋의 Gate Record 값은 그대로 두고 화면에 보일 때만 바꾼다.
  - 상품명 꼬리표(운영자 요청 2026-10-29): 상품 등록 시 입력한 상품명 뒤에 상품 유형에 따라 꼬리표가 자동으로 붙는다. 체험은 `[n일 체험]`, 구독은 `[월간 구독]`·`[분기 구독]`·`[연간 구독]`, 구매는 `[구매]`가 붙는다(운영자 결정 2026-10-29). 상품명 입력칸 오른쪽 끝에 꼬리표가 수정할 수 없는 칩으로 보이고(체험 기간·결제 주기를 고르기 전에는 점선 안내 칩). 입력칸 아래의 `등록명` 미리보기 줄은 두지 않는다(화면이 아래로 늘어나서, 운영자 요청 2026-11-02). 직접 `[…구독]`·`[…체험]`·`[구매]` 꼬리표를 적으면 떼고 자동 꼬리표로 바꾼다. 등록된 상품명에는 꼬리표가 포함되어 저장되어 모든 화면에 같은 이름으로 보인다.
  - 기존 상품(데이터셋 v0.81)의 꼬리표: 데이터셋에는 결제 주기·체험 기간 값이 없어, 구독 상품 6건(CAT-00007·00013~00016·00034)은 시연용 결제 주기를, 체험 상품 CAT-00017은 체험 기간(30일)을 mocks/catalogSalesFixtures.ts에 따로 두고 이름 뒤에 `[월간 구독]`·`[30일 체험]` 꼬리표를 붙여 보인다(데이터셋의 ID·구성·기간·Lifecycle 등 나머지 값은 그대로). CAT-00018은 데이터셋의 `주말 체험`을 `[2일 체험]`으로, 시연 상품 CAT-00019는 `1회 체험`을 `[1일 체험]`으로 바꿔 보인다(운영자 결정 2026-10-29, 데이터셋 원본 이름과 다르다). CAT-00019는 시연 중 직접 등록하므로 상품명을 `Beginner Care Pass`로 입력하고 체험 기간 1일을 고르면 `Beginner Care Pass [1일 체험]`이 되어 시연 정책 PL-00025의 상품명과 같아진다. 같은 이름의 Beginner Care Pass 4건(CAT-00013~00016)은 결제 주기가 아니라 국가·차종·트림이 달라 나뉜 상품이다.
  - 정책명은 `국가 + 배포 비율`로 통일하고 상품명을 되풀이하지 않는다(운영자 결정 2026-10-29, 형식은 2026-11-02에 `100% 배포`로 통일): 한 상품에 정책이 여러 개 붙을 수 있어 같은 상품의 정책끼리 구분되어야 하기 때문이다. 전체 배포는 `KR 100% 배포`(구매·구독·체험 모두 같다. 체험은 상품명에 이미 `[n일 체험]`이 있으므로 정책명에 따로 쓰지 않는다), 단계 배포는 `KR 단계 배포 30%`처럼 쓴다. 상품은 목록의 상품명 열(정책명 바로 옆, 그 뒤에 Catalog ID)과 상세 제목 아래 줄에 따로 보인다. 시연 목록의 정책은 상품마다 하나씩 만들되 CAT-00013에는 정책이 둘(PL-00007 `KR 100% 배포`, PL-00026 `KR 단계 배포 30%`) 붙는다.
  - Catalog 왼쪽 트리에서 이름이 길어 `…`로 잘린 상품·Feature 이름은 그 줄에 마우스를 올리면 글자가 왼쪽으로 천천히 흘러 전체를 볼 수 있고, 마우스를 떼면 원래 자리로 돌아온다(운영자 요청 2026-10-29). 잘리지 않은 이름은 움직이지 않는다.
  - 승인 화면 오른쪽 아래 처리 카드(운영자 요청 2026-10-29, 전달 이미지)는 Lifecycle 승인·상품 승인·BOM 승인이 같은 모양이다: 제목(`APPROVED 변경`·`BOM 등록`) 아래 사유 입력칸, 승인할 수 없는 이유를 붉은 줄로(예: `Gate 3 Variant Gate - UPG-VC 미연결`), 맨 아래 `반려`(어두운 버튼)와 `승인`(승인할 수 없으면 회색 비활성, BOM은 `BOM 등록`)을 좌우로 둔다. 사유는 이 칸에 적고 `반려`는 사유가 있어야 누를 수 있으며(비어 있으면 붉은 줄로 안내), 누르면 나오는 확인 창은 적은 사유를 보여 준다. 사유 칸의 안내 문구는 승인할 수 없으면 그 조건이 되고(Feature: `G1~G3 Gate를 모두 통과해야 승인할 수 있습니다.`, 상품: 구성 Feature·의존관계 조건, Gate가 없는 상품·BOM은 해당 문구) 승인할 수 있으면 `승인 또는 반려 사유를 입력해주세요`이다.
  - 알림(운영자 요청 2026-10-29, 전달 이미지): 헤더 사용자 이름 왼쪽에 종 아이콘을 두고, 읽지 않은 알림이 있으면 빨간 점을 보인다. 누르면 `알림` 패널이 열려 알림을 최근 순으로 보여 준다(종류 아이콘·제목·`n분 전`·내용). 알림은 시연 중 일어난 일에서 만들어지며 받는 계정이 정해져 있다: 승인 요청(Lifecycle·BOM·상품)을 보내면 승인자(박승인)에게 `승인 요청`, 승인하면 요청자에게 `승인 완료`(BOM은 `BOM 등록 완료`), 반려하면 요청자에게 `반려`(사유 포함)가 간다. 계정을 바꾸면 그 계정의 알림만 보이고, 알림을 누르면 관련 화면(승인 요청은 MY APPROVAL, 결과는 해당 Feature·상품 상세)으로 이동한다. 패널을 닫으면 읽음 처리된다. 알림도 승인 상태와 같이 창 사이에 전달되고 데모 초기화로 비운다. 별도의 알림 설정·삭제 기능은 없다.
  - 승인 이력은 승인 화면(MY APPROVAL의 승인 상세·BOM 승인)과 Lifecycle history 화면의 요약 영역 오른쪽 `승인 이력 보기` 링크로 연다(운영자 요청 2026-10-30, 전달 이미지; Registry 상세 아래 표는 두지 않는다). 이 Feature 화면들은 요약 영역 오른쪽의 등록자·등록일(요청자·요청일)·Owner·Status 블록을 없애고 이 링크만 남겨 여백을 줄인다(Status는 Lifecycle 진행 표시, 요청자·시점은 팝업에서 본다). Catalog 승인 상세와 Catalog Lifecycle history도 같다(운영자 요청 2026-11-02): 등록자·등록일·Owner·Status 블록을 없애고 `승인 이력 보기` 링크만 남긴다. 상품의 이력은 `APPROVED 승인`(구성 승인)과 `RELEASED 승인`(고객 출시 승인) 구분이며 BOM 승인은 없다. 데이터셋 상품은 PROPOSED가 아니면 시연용 과거 이력(APPROVED 승인, RELEASED 이후면 RELEASED 승인)을 규칙으로 만든다. 링크를 누르면 `승인이력` 팝업이 열리고 표는 `구분(APPROVED 승인·BOM 승인·RELEASED 승인)·요청자·요청시점·승인자·승인시점·결과·사유` 열이며 최근 건이 맨 위다. 보낸 승인 요청마다 한 줄이 생긴다. 처리 전에는 승인자·승인시점·사유가 `-`, 결과가 `승인 대기`이며, 승인하면 `승인`(승인 사유가 있으면 사유에), 반려하면 붉은 `반려`와 반려 사유가 보인다. 이력이 없으면 `승인 이력이 없습니다.`를 보인다. 시연에서 새로 만들어지는 이력은 APPROVED 승인(정의 승인)과 BOM 승인이며 RELEASED 승인은 시연 흐름에 없다. 데이터셋에는 승인 이력이 없어, 표를 채워 보이기 위해 PROPOSED가 아닌 모든 Feature Version에 시연용 과거 이력을 넣었다(`src/mocks/approvalHistoryFixtures.ts`). FEAT-00001은 전달 이미지대로 `APPROVED 승인 반려`(Gate 3 Variant Gate-UPG-VC 미입력, 2026-10-26) → `APPROVED 승인`(10-27) → `BOM 승인`(10-28) 순이고, 나머지는 Lifecycle에 따라 APPROVED 승인, BOM 승인(BOM ID가 있을 때), RELEASED 승인(RELEASED 이후)을 Version마다 일정한 규칙으로 만든 값이다(일부 Version은 반려 후 재요청 이력 포함). 승인 사유는 선택이라 비워 둔다. 시연 중 보낸 요청이 같은 구분에 있으면 그 기록이 과거 이력을 대신한다. 이에 따라 `상세 정보`의 `승인자` 줄과 요청 뒤 버튼 아래의 작은 요청자 글씨(`승인 요청 완료` 아래 계정·요청일)는 없앤다(상품 상세의 `승인 요청 완료`도 같다).
  - 일부러 막아 둔 버튼·항목(비활성)은 회색으로만 보이고, 마우스를 올려도 금지 표시(빨간 원)로 바뀌지 않는다(운영자 요청 2026-11-02, 오류처럼 보이기 때문). Registry 상세의 `Feature 정보 수정`은 회색 비활성처럼 보이지 않게 흰 바탕의 일반 버튼(테두리 있음)으로 둔다.
  - Feature로 연결되는 항목(의존관계 대상 등)은 Feature ID가 같은 Version이 여러 개일 수 있어 ID만으로 연결하지 않는다(운영자 요청 2026-11-02). `FEAT-00002 · v1.6.0`처럼 ID와 Version을 같은 색·하나의 밑줄로 한 줄에 이어 보이고(전체가 한 링크), 눌렀을 때는 그 Version의 BOM 상세로 이동하고, 그 Version의 BOM이 아직 없으면 같은 Version의 Registry 상세로 이동한다(가장 높은 Version으로 대신 연결하지 않는다). Registry에도 없는 Version이면 링크 없이 글자로만 보인다.
  - Lifecycle history·Gate 상세의 `Feature 속성` 펼침 영역도 Registry 상세와 같게 보인다(운영자 요청 2026-11-02): BOM ID는 다른 값과 같은 글자 크기의 링크이고(눌리면 그 BOM 상세), 의존관계는 한 줄에 하나씩 나열한다.
  - 로그인 화면의 비밀번호 칸은 `type=password`가 아니라 글자만 가린 일반 입력이다(운영자 요청 2026-11-02). 시연용 로그인(실제 인증 없음)에서 Chrome이 비밀번호 저장·유출 경고를 띄우지 않게 하기 위함이다.
  - Catalog 승인 상세와 Catalog Lifecycle history는 같은 구성으로 보인다(운영자 요청 2026-11-02, 전달 이미지). 요약 영역 아래 왼쪽에 `구성 Feature 검증` 카드(BOM ID·Feature ID·Version·Lifecycle(파란 글씨)·의존관계 검증 열), 오른쪽에 `Lifecycle 전이 조건` 카드(구성 Feature n건·의존관계 검증·진행 가능 단계)를 둔다. `진행 가능 단계`는 `통과`가 아니라 지금 진행할 수 있는 단계를 쓴다: 구성 Feature가 모두 RELEASED이면 RELEASED, 하나라도 RELEASED가 아니면(DEVELOPING에 머무르는 Feature 등) DEVELOPING, 구성 Feature가 없거나 구성할 수 없는 상태가 있으면 `-`. 승인 상세에는 `Lifecycle 전이 조건` 아래에 `APPROVED 변경` 처리 카드가 이어지고, Lifecycle history는 이미지대로 `상품 승인 검증` 머리글 아래 같은 두 카드만 보인다(이전의 `Lifecycle 이력` 표와 `구성 Feature 상태`·`도달 가능 상태` 카드는 없앴다).
  - Owner는 등록 시 제안자(Feature 작성자)의 팀으로 고정하고, 시연에서는 제안자가 승인 요청을 보내므로 요청자 팀과 같다. 승인 상세 상단·G1·Gate 요약은 모두 Feature에 저장된 Owner 값을 쓴다.
  - 승인 화면에서 연 Gate 상세(G1~G9)에는 요청 버튼을 두지 않는다(운영자 결정 2026-10-29): 승인자는 Gate 근거를 읽고, 처리는 승인 화면 오른쪽 카드의 `승인하기`·`반려` 한 곳에서 한다.
  - 요청을 보낸 뒤 버튼(2026-10-29 전달 이미지): Registry 상세의 `승인 요청`·`BOM 등록 요청`과 상품 상세의 `승인 요청`은 요청을 보내면 회색 비활성 `승인 요청 완료`(BOM은 `BOM 등록 요청 완료`)로 바뀌고, 버튼 아래에 요청한 계정과 요청일(예: 김피처 책임연구원 2026.10.25)이 보인다. 반려되거나 수정으로 요청이 취소되면 다시 원래 버튼으로 돌아온다.
  - 정의 승인 시연 순서(운영자 결정 2026-10-29): ① 김피처(Feature 작성자)가 UPG-VC 없이 Feature를 등록하고 승인 요청 → ② 박승인이 Gate 이력을 확인하면 G1·G2는 PASS, G3는 `UPG-VC 미연결`로 FAIL이라 승인이 막히고, 승인 화면의 `반려`로 사유(예: G3 UPG-VC 미연결)를 남겨 돌려보낸다 → ③ 이사양(차량 사양 담당자)이 Registry 상세의 반려 사유를 보고 UPG-VC를 연결한 뒤 다시 승인 요청 → ④ 박승인이 G1~G3 PASS를 확인하고 APPROVED로 승인 → ⑤ 김피처가 BOM 요청 → ⑥ 박승인(임시 BOM 승인자)이 BOM 승인. UPG-VC 연결은 사양서 표 12·13대로 차량 사양/Variant 담당자만 한다: PROPOSED에서 김피처는 UPG-VC를 제외한 정보를, 이사양은 UPG-VC만 수정할 수 있고(김피처의 등록·수정 화면에서는 VC 영역이 비활성이고 마우스를 올리면 사유가 보인다), 이사양은 APPROVED 이후에는 수정할 수 없다. ASIL은 당분간 작성자가 함께 입력한다. 정의 승인 요청은 작성자와 이사양 모두 보낼 수 있고(시연 편의, 사양서는 작성자 요청), 승인 화면·NEW APPROVAL 카드의 요청자는 실제로 요청을 보낸 계정으로 보인다.
  - 승인 요청 중(Lifecycle 승인 또는 BOM 승인 요청을 보내고 아직 처리되지 않은 상태)인 Feature를 수정하면 그 요청은 취소되고 다시 요청해야 한다(운영자 결정 2026-10-29, 사양서 3.1: PROPOSED의 입력 접수는 저장된 초안의 수정·재제출 경로). 승인자가 보는 Gate 판정이 요청 시점의 입력과 달라지지 않게 하기 위해서다. Registry 상세의 `Feature 정보 수정`을 누르면 "승인 요청 중인 Feature입니다. 수정 내용을 저장하면 승인 요청이 취소되며, 저장 후 다시 승인 요청해야 합니다." 안내 창이 먼저 뜨고 `수정하기`를 눌러야 수정 화면으로 간다. 저장하면 요청이 NEW APPROVAL에서 빠지고(열려 있는 승인 창에도 반영), Registry 상세 알림에 요청이 취소되었다는 안내가 나온다. 저장하지 않고 나가면 요청은 그대로다.
- 로그인(운영자 요청 2026-10-29, 전달 이미지 3장): 창을 처음 열면 로그인 화면(사번·비밀번호, `비밀번호 찾기`·`권한요청하기`)이 먼저 나온다. 실제 인증은 만들지 않고 시연 계정 목록(mocks/loginFixtures.ts의 사번 6개와 공통 시연 비밀번호)으로만 확인하며, 로그인하면 그 계정의 대표 화면(역할별 첫 메뉴)으로 들어간다. 목록에 없는 사번은 `유효하지 않은 계정입니다.`, 비밀번호가 다르면 `비밀번호가 올바르지 않습니다.`, 비어 있으면 입력 안내 문구를 비밀번호 칸 아래 붉은 문구로 보인다. 사번 칸을 누르거나 입력하면 시연 계정이 `10000001 (김피처)` 형태로 목록에 뜨고(셰브론 없이 저장된 입력값처럼, 계정 순서는 고정), 고르면 사번과 시연 비밀번호가 채워진다. `비밀번호 찾기`·`권한요청하기`는 시연에서 쓰지 않아 동작하지 않는다. 사용자 메뉴의 `계정 변경`은 "○○○ 계정 로그아웃 후 ○○○ 계정으로 로그인 중…" 안내를 1초 보인 뒤 그 계정의 대표 화면으로 바뀌고, 사용자 메뉴의 `로그아웃`으로 로그인 화면으로 돌아오고(시연 데이터는 유지), 승인 창(`?approval`)은 승인자 계정으로 바로 열려 로그인을 건너뛴다. 새로고침하면 로그인 상태도 시연 데이터와 함께 초기화되어 로그인 화면부터 다시 시작한다.
- SW 표의 `목적`은 SW_Master의 `목적` 값이다. 이전의 `<Feature 명> 구현` 보완은 쓰지 않는다.
- 상품 등록(2026-10-19 전달 이미지): 등록 화면도 왼쪽 Catalog 패널을 둔 채 오른쪽에 연다(이전에는 별도 화면). `판매 유형`(Type, 유효기간) 아래에 `상품 유형` 구역을 두고 구매(일회성 구매), 구독(정기 결제로 지속 사용, 결제 주기 선택), 체험(체험 기간 설정, 일 수 입력) 중 하나를 고른다. 상품 유형은 등록 필수이며 구독은 결제 주기, 체험은 1 이상의 체험 기간이 있어야 한다. 시나리오 v0.81 Scene 2 Step 2의 입력 항목 `판매 유형`(데이터셋 `판매 유형` 구매·구독·체험)이 이 상품 유형이다. 상품 상세는 `판매 유형` 카드(Type, 유효기간)와 `상품 유형` 카드(유형, 체험 기간 또는 구독 결제 주기)로 나눠 보여 주며, 체험 기간은 숫자 `1`을 입력하면 `1일`로 표시한다. 시연 상품(CAT-00019)은 `체험`, 기간 `1`을 입력한다(운영자 결정, 2026-10-20: 기간 단위를 일로 통일)
- 상품 등록의 `Feature 불러오기`에는 상품에 지정한 국가·차종·트림이 모두 일치하는 Feature만 표시한다. 적용 정보를 바꾸면 새 범위에 맞지 않는 기존 연결 Feature는 제거한다(운영자 요청, 2026-10-19).
- 정책 상세(2026-10-19 전달 이미지): `정책 유형` 카드(유형·상세 조건)를 뺐다. 체험·구독 같은 판매 조건은 상품(Catalog)의 상품 유형으로 관리한다
- Catalog 메뉴 전체(목록·조회·등록)는 운영자 요청에 따라 Figma Demo 시안의 목록 화면 대신 이전 UI 디자인(`design/previous-ui/catalog-lookup-*.webp`)을 쓴다. 왼쪽 `Catalog` 패널(국가·차종·Tag·Lifecycle·Owner 선택, 검색, 상품·구성 Feature 트리, 하단 `상품 등록`)과 오른쪽 영역으로 나뉘고, 오른쪽은 상품을 선택하기 전에는 `상품 조회` 안내, 선택하면 Figma 상세 화면 형태(`상품 조회` 라벨 아래 제목·설명과 회색 패널 상세 정보·적용 정보·적용 조건이 한 흰 박스에, 구성 Feature가 별도 흰 박스에 들어가고 이전 breadcrumb은 없다. 조건에 맞으면 `승인 요청`), `상품 등록`을 누르면 별도 등록 화면으로 이동한다. 등록 화면과 `매핑 관계 검증` 팝업은 이전 UI가 아니라 Figma 최신 시안을 따른다(운영자 요청으로 변경): `기본 정보 입력`(Catalog ID 자동 부여 안내, 상품명, Owner, 설명)·`적용 정보 입력`·`판매 유형`(Type, 유효기간)·`Feature 연결`(Feature 불러오기, `관계 검증` 열), 팝업은 왼쪽 Feature 검색·선택, 오른쪽 선택 Feature 관계 검증과 충돌사유, `등록하기`. 팝업에서 상품 유형과 Feature 수(패키지 2개 이상, 단일 상품 1개)가 맞지 않거나 REQUIRES 대상이 구성에 없으면 등록 전에 확인 팝업을 띄우고, 그대로 등록하면 유형은 Feature 수에 맞게 바뀐다. EXCLUDES 충돌은 등록을 막는다. Figma 최신 시안 중 `판매 유형`(Type) 구역이 없는 한 장은 Type 규칙이 필요해 반영하지 않았다. 데이터와 입력 속성은 현재 구현(v0.81 기준 Catalog 속성)을 유지한다. 이전 UI의 `깊이`, `상위 상품`, `세그먼트`는 현재 속성이 아니라 넣지 않았다.
- Catalog 상품은 `등록하기`로 PROPOSED(Catalog 버전 1.0.0)로 등록하고, 조회 화면의 `승인 요청`(시나리오 Step 12)은 Feature와 같은 흐름이다: 확인 팝업("{승인자}님에게 승인 요청을 보내시겠습니까?", 승인자는 상품 상세의 `승인자` 값) `확인` → 승인자 시점의 MY APPROVAL 대시보드가 새 창으로 열림(방금 요청한 건이 NEW APPROVAL 첫 카드) → 카드를 눌러 `승인하기` → 구성 Feature 상태(APPROVED~RELEASED인지) 확인 → `승인하기` → 확인 창 `확인` → Lifecycle `PROPOSED → APPROVED`(상품 구성 승인). 승인 버튼은 PROPOSED 상품에만 있고, 구성 Feature 중 PROPOSED(또는 DEPRECATED·RETIRED)가 있으면 승인할 수 없다(Control Plane 사양서: 신규 구성에는 APPROVED~RELEASED Feature Version만 선택). 고객 출시 승인(RELEASED)은 별도 승인이라 이 화면에서 하지 않는다. 실제 검증·승인 절차는 수행하지 않는다. 정책 배포에는 아직 같은 모달이 없다.
- 시연에서 직접 등록한 Feature는 Registry 목록에 PROPOSED로 들어가고, Catalog 등록의 Feature 불러오기 목록에서 선택할 수 있다.
- 시연 중 처음 등록하는 Feature는 시나리오 v0.81 Scene 1A Step 2의 `FEAT-00022`, 처음 등록하는 상품은 Scene 1B Step 2의 `CAT-00019`를 받는다. 이름과 관계없이 첫 1건에 주며(입력 오타로 연결이 끊기지 않게), 두 번째부터는 가장 큰 번호 다음 값을 받는다(운영자 결정, 2026-10-19). 리허설로 먼저 등록한 건이 있으면 데모 초기화 후 시연한다.
- 정책의 대상 상품(CAT-00019 `Beginner Care Pass [1일 체험]`)은 Catalog ID로 연결한다. 해당 상품을 등록하기 전에는 정책 화면의 Catalog ID 링크와 `구성 Feature` 탭이 비활성이다. `시연 상품 출시 전환`도 CAT-00019를 대상으로 한다. 정책 목록·상세의 Catalog 정보(상품명·Catalog 버전·Owner·Tag·Lifecycle)와 정책 유효기간은 대상 상품이 등록되기 전에는 정책에 적힌 기본값(데이터셋 CAT-00019 행)을, 등록된 뒤에는 그 상품의 현재 값을 보여 준다(운영자 요청, 2026-10-19).
- CAT-00013 `Beginner Care Pass`는 예시로 남겼지만 구성 Baseline 중 BL-00028(FEAT-00022)을 뺐기 때문에 구성 Feature가 3건(FEAT-00023, FEAT-00024, FEAT-00145)으로 보인다.
- Kill Switch 목록 첫 줄(긴급)은 시나리오 v0.81 Scene 4의 대상인 시연 Feature `FEAT-00022 전방 안전거리 3단계`다(운영자 결정, 2026-10-19. 이전에는 데이터셋의 FEAT-00025 전방 안전거리 확대). 상세의 Feature 정보는 시연 중 등록한 값(Registry 현재 값, Baseline 확정 전에는 Baseline 없음)을 쓰고, 등록 전에는 이름만 시나리오 값으로 보인다. 나머지 줄은 데이터셋 Feature(FEAT-00026~00033)와 그 데이터셋 값이다. 위험도·감지 시각·요청 날짜·진행률·위험도 분포(60건)·월 완료(3건, 전월 대비 1건 감소)와 FEAT-00022의 이상 감지 사유·영향 차량·관측 범위는 Figma 값이다(`src/mocks/killSwitchFixtures.ts`). 다른 Feature의 상세 자료는 없어 `-`로 표시한다. 시연 중 Kill Switch 요청 시각은 요청한 때(이 PC의 현재 시각)로 남긴다.
- Kill Switch 날짜는 시연하는 날을 기준으로 옮긴다(운영자 요청, 2026-10-27): 데이터셋 Feature 줄(KS-2~9)의 감지·요청 날짜는 Figma 기준일(2026-10-15)과의 차이만큼 옮기고 시각은 그대로 둔다. 시연 Feature 줄(KS-1)의 감지 시각은 데모를 시작한 시각 10분 전이다. `배포 중` 기준 시각은 화면을 그린 시각, 완료 카드의 달은 시연하는 달이다. FEAT-00022 관측 기간은 최근 7일이 원칙이지만 시작일은 Feature 등록일보다 앞서지 않는다(Feature가 없으면 관측할 수 없음). 등록 전에는 `-`이다
- 신규 Feature는 Figma에 Version 입력이 없어 `1.0.0`, 등록자·승인자·등록일은 Figma 목록 카드 값(김현대 책임연구원, 박승인 책임연구원, 2026.10.06)으로 고정해 Mock 결과가 항상 같게 한다.
- Kill Switch 상세의 Feature 상세 정보 `승인자`는 그 Feature의 Registry 승인자다(2026-10-19).
- Gate 증거 제출과 Topology 검증 요청은 별도 기능이다(운영자 요청 2026-11-02). 증거 등록 화면의 실행 버튼은 `증거 제출`이고, 누르면 증거만 저장하고 Gate 상세로 돌아온다. 증거 제출만으로는 Gate 결과가 바뀌지 않고 Gate Record도 만들지 않는다(판정 전이면 `미판정` 그대로). Gate 상세 오른쪽 위의 `판정 근거 등록` 옆에 `검증 요청` 버튼이 따로 있다(운영자 요청 2026-11-02: `접수 증거 n건` 박스는 두지 않는다). 증거가 없으면 `검증 요청`이 비활성이고 마우스를 올리면 `검증할 증거가 없습니다.`를 보인다. 증거를 여러 건 제출한 뒤 한 번에 검증을 요청할 수 있고, `검증 요청`을 눌렀을 때만 모의 검증(약 1초)이 돌아 결과와 Gate Record가 만들어진다. 이미 결과가 있는 Gate에 증거를 더 제출해도 기존 결과는 유지되며 새 검증 요청 전에는 다시 판정하지 않는다. 새로 접수된 증거가 없으면 다시 요청할 수 없다. 판정 전 Gate의 상태 표시는 `예정` 대신 `미판정`이다(Gate별 판정 근거 확인 책임 표시는 그대로). 승인 화면의 Gate 상세에는 이 버튼이 없다.
- Gate 판정 근거 등록(G4~G9 `판정 근거 등록`; PASS 이후에도 같은 이름이다, 운영자 요청 2026-11-02)은 그 Gate의 `판정 근거 확인 책임` 역할만 할 수 있다. Registry 화면의 사용자(김피처 책임연구원, Feature 작성자)는 어느 Gate의 책임 역할도 아니어서 버튼이 비활성이고, 마우스를 올리면 사유를 보여 준다. 데모에서 근거 등록을 어떻게 보여 줄지는 미정이다(운영자 요청, 2026-10-27). 승인 마스터의 Gate 상세는 직접 등록 대신 `수정 요청`(G1~G3)·`증거 제출 요청`(G4~G9)을 보낸다
- 승인자 표시: 화면 전환이 있는 Feature·Catalog 상품·BOM 승인자는 모두 박승인 책임연구원으로 통일한다(Registry 승인자, MY APPROVAL·상품 승인 화면 상단 기본값 포함). 정책 배포 승인자(박지원 책임연구원)와 Kill Switch 승인자(김철수 책임연구원)는 화면 전환이 없어 기존 값을 유지한다. BOM 상세의 승인자는 정의 승인자와 다른 역할이라 라벨을 `BOM 승인자`로 표시한다(Baseline 확정은 백도어로 처리)(운영자 요청, 2026-10-20).
- 시연 중 처리한 일의 날짜는 처리한 날(이 PC의 현재 날짜)로 남긴다: 시연 Feature 등록일, Feature·상품 승인 요청일(승인하기 화면의 요청일), G1~G3 판정일(승인 요청일과 같은 날), 승인일(RECENT APPROVAL), 정책 배포 날짜, Kill Switch 요청 시각과 목록 필터의 `오늘`, A/B 시연용 데이터의 등록일. 언제 시연해도 등록 → 요청 → 승인 → 배포 → Kill Switch 순서와 날짜가 어긋나지 않게 하기 위함이며, 날짜는 시연하는 날에 따라 달라진다(운영자 요청, 2026-10-19). 데이터셋 예시 건의 날짜(감지 시각, 과거 승인일 등)는 시연용 고정 값이다.
- 정책의 유효기간은 대상 상품이 등록되면 그 상품의 유효기간을 따른다. 등록 전 기본값도 데이터셋 CAT-00019 값(2026-10-01~2026-10-31)이다(운영자 요청, 2026-10-19).
- Kill Switch 상세의 승인자 선택지는 `김철수 책임연구원` 한 명이다(Figma `[선택칸]`, 디자인의 `김현대 책임연구원`은 요청자인 로그인 사용자와 같아 운영자 요청으로 바꿈). 이전 디자인의 `safe-default`·`(미정)` 입력은 새 디자인에 없어 뺐다.
- Feature ID와 Baseline ID는 여러 화면에서 Feature BOM 상세로 이동하는 링크다. Catalog 상세의 구성 Feature(Feature ID·Baseline ID)와 Catalog 트리의 구성 Feature 행, Registry 상세의 Baseline ID·의존관계 대상, BOM 상세의 의존관계 대상, Kill Switch의 Feature ID·상세의 Baseline ID·의존관계 대상, Policy의 구성 Feature가 해당한다. Feature ID는 가장 높은 Version의 Baseline으로, 상품 구성 Feature는 Feature ID와 Version이 같은 Baseline으로 이동하며 Baseline이 없으면(`미발급`) 링크가 아니다.
- 이전 Scene 1B 구현과 승인 진행 모달은 화면에서 쓰지 않아 2026-10-19에 코드에서 지웠다(git 기록에 남아 있음).

## 데모 제어 요구사항

- 현재 시나리오, Scene과 Step을 확인할 수 있어야 한다.
- Mock 모드에서 외부 시스템 없이 모든 Operation Web 화면을 재현할 수 있어야 한다.
- IVI 연동 전에는 체험권 선택, 활성화 완료, 이상 발생과 Safe Default 완료 결과를 데모 제어로 모사할 수 있어야 한다.
- A/B 비교 전 IVI 초기화와 전체 데모 초기화를 구분한다.
- 초기화 후 동일한 순서로 반복 시연할 수 있어야 한다.
- 시나리오 원문에 없는 승인·Gate 화면을 임의로 추가하지 않는다. 워크플로우는 발표자료 또는 내부 처리 설명에만 사용한다. 단, Feature·Catalog의 `승인 요청`과 승인을 위한 `승인하기` 화면(MY APPROVAL)은 운영자 요청으로 허용한다.

## 미결정 사항

- MY APPROVAL: 이미지의 카드·목록 값(FEAT-00001 v2.1.0 `원격 스마트 주차 보조`, CAT-00323 등)은 반복된 예시라 카드는 실제로 승인 요청을 보낸 Feature·상품만(PROPOSED 전체가 아님, 운영자 요청 2026-10-16), RECENT APPROVAL은 데이터셋의 RELEASED Catalog·Feature로 채웠다. 승인일·주간 승인 건수·Gate 통과일·요청자 소속은 데이터셋에 없어 시연용 값(이미지 값)이다. 이미지의 `PROSED`/`APPLOVED`/`WEEKILY APPLOVAL`/`Regsisrty`는 `PROPOSED`/`APPROVED`/`WEEKLY APPROVAL`/`Registry`로 고쳤고, 승인하기의 경로 표시는 돌아갈 곳에 맞춰 `MY APPROVAL / Registry 상세`로 했다. 이미지의 `Gate 1~3`은 사양서 이름(G1 Feature·G2 Requirement·G3 Variant Gate)으로 표시한다(운영자 요청, 2026-10-16). 승인하기의 `APPROVED`는 Lifecycle만 APPROVED로 바꾼다. `전체보기` 목록 화면, 승인 대상(Catalog·Kill Switch 포함 여부), 헤더 메뉴 위치는 미정이다

- MY APPROVAL의 LIFECYCLE HISTORY는 `Feature_Catalog_BOM_DATASET_v0.81.xlsx`의 `Topology_Gate Record`(477건)를 쓴다. 표 순서는 Control Plane 기능·아키텍처 사양서 v0.2 표 3의 전이(PROPOSED -(G1~G3)-> APPROVED -(개발 진입)-> DEVELOPING -(G4~G7)-> VERIFIED -(G8~G9)-> RELEASED)를 따르고, Gate별 입력 항목·기준은 표 17을 쓴다. Gate Record가 없는 이후 단계는 `예정`으로 표시한다. 같은 Gate를 다시 판정한 기록은 사양서대로 별도 행(새 Gate Record)으로 보여 준다. 시연 대상 `FEAT-00022`는 데이터셋에서 RELEASED·전 Gate PASS이지만 웹에서는 이번에 등록하는 PROPOSED Feature이므로, G1~G3만 승인 요청일에 PASS로 맞추고 G4~G9는 `예정`으로 둔다(데이터셋 판정자·Evidence는 유지).
- Registry `Feature 정보 수정`의 수정 범위는 Control Plane 사양서 v0.2 표 12·13을 따른다(운영자 결정, 2026-10-27): PROPOSED는 모든 속성(ASIL·UPG-VC는 원래 기능안전·차량 사양 담당자 입력이지만 시연에서는 작성자 화면에서 함께 입력), APPROVED는 Control Point만(DEVELOPING 진입 전까지, 구현 담당자 검토), DEVELOPING은 SW 연결(Function·SW ID·SW 버전·제어기 P/No.)만, VERIFIED 이후는 없음. 승인 뒤 ASIL·UPG-VC 등 그 밖의 변경은 새 Version으로 다시 승인한다. VERIFIED 이후에도 버튼 이름은 `Feature 정보 수정`을 그대로 쓰고 수정 화면은 모두 읽기 전용이다(새 버전 생성은 데모에서 쓰지 않는다)
- Registry 상세의 `Lifecycle history 확인`(2026-10-23 전달 이미지)은 같은 Gate Record를 Feature 한 건의 단독 화면으로 보여 준다. Lifecycle은 PROPOSED→APPROVED→DEVELOPING→VERIFIED→RELEASED를 모두 행으로 보여 주고, 아직 도달하지 않은 단계는 회색 `예정`으로 둔다. Lifecycle 행은 접지 않으며, 접기·펼침은 Gate 행에서 Gate Record로 내려가는 단계에만 적용한다. Gate 행의 화살표를 펼치면 `Topology_Gate Record`의 증적(`evidenceRef`)·판정 결과·입력 검사 결과·판정 역할·판정 시각·판정 근거·전이 조건을 보여 주며, 여러 Gate를 동시에 열어 둘 수 있다. 상단은 `Feature ID + Version / 명칭 / Status`만 둔다. Registry 상세의 BOM Baseline ID가 아직 발급되지 않은(`미발급`) PROPOSED Feature는 `승인 대기` 배지로 표시한다. Gate 행을 펼친 뒤 `Gate 상세 보기`를 누르면 해당 Gate의 단독 상세 화면(`/registry/{key}/lifecycle/{gateId}`, 승인 화면은 `/my-approval/{key}/lifecycle/{gateId}`)으로 이동한다. 상세는 Gate별 판정 근거와 Feature 속성 원문을 함께 보여 준다. G1~G3은 승인 요청 시 Registry의 Feature 속성·연결값으로 일괄 자동 판정하며, Gate 상세에서는 `Topology 검증 요청`이나 `판정 근거 등록` 대신 `Registry에서 수정`으로 안내한다. 이 버튼은 Registry 상세로 이동하고, PROPOSED Feature에만 표시되는 `Feature 정보 수정`을 통해 Feature 명·설명·ASIL·Tag·Control Point·적용 정보·Requirement·의존 관계·UPG-VC·SW를 수정할 수 있다. Feature ID·Version·Lifecycle·BOM ID·등록자·승인자는 수정하지 않는다. 수정 후 승인 요청을 보내면 G1~G3가 그 시점의 입력값으로 일괄 판정된다. G3은 국가·차종·트림과 연결된 UPG-VC를 사용하며, 승인 요청 후 UPG-VC가 1건도 없으면 FAIL, 요청 전에는 미판정으로 둔다. G4~G9는 Gate 상세의 `판정 근거 등록` 버튼으로 등록 화면에 들어가 증거 유형·출처·참조 ID 또는 파일·책임자 확인을 입력하고 `Topology 검증 요청`을 보낸다. 요청 후 `검증 중`을 거쳐 Topology가 기준과 증거를 대조하고, 통과하면 새 Gate Record를 생성해 Gate 결과와 검증 항목에 반영한다. 최종 판정은 Topology가 수행한다. 시연용 판정 결과는 같은 실행 중 화면을 오가도 유지하며 데모 초기화에서 함께 지운다. 상세에서 뒤로 돌아오면 이전에 펼쳐 둔 Gate와 스크롤 위치를 복원한다. Gate 2~9의 표·요약도 `Gate Record`의 `basisItems`와 `evidenceRef`에서 파생하며, G5의 시험 케이스는 Feature에 연결된 요구사항, HW/SW 형상은 Feature의 Function·SW 값, 시험 증거는 Gate Record 증적만 표시한다. Gate Record에 개별 시험케이스·첨부파일·Safe Default 값이 없으면 임의로 만들지 않고 판정 기준과 확인된 증적을 보여 준다(2026-10-26). Gate 상세 상단에는 `판정 주체(Topology)`, `판정 근거 확인 책임(게이트별 역할)`, `판정 결과`를 함께 표시한다(2026-10-26).

- 신규 등록 상품(`PROPOSED`, `1.0.0`)은 승인하기 화면에서 `APPROVED`(구성 승인)까지만 바뀐다. 기준 결과의 Catalog 버전(`1.1.0`)·`RELEASED`와 다르며, 고객 출시 승인(RELEASED)을 시연에서 어떻게 보여 줄지 결정이 필요하다. 데이터셋의 PROPOSED가 아닌 상품(DEVELOPING 등)에는 승인 요청 버튼이 없다
- 기존 상품 수정 화면의 Catalog 버전·Lifecycle 상태 편집 규칙 (현재는 종전대로 수정 가능)
- 실제 팀 마스터 원천 (현재는 v0.82 Owner 값으로 만든 임시 목록)
- 실제 상품 Tag 원천과 신규 Tag 등록·관리 방식. 등록 화면에는 Tag 입력이 없고(시나리오 v0.81 입력 항목에 없음), 신규 상품의 Tag는 구성 Feature의 Tag를 중복 없이 모아 넣는다(운영자 요청, 2026-10-19). 데이터셋에서는 상품 Tag(예: CAT-00019 `care, safety, highway`)와 Feature Tag(예: FEAT-00022 `adas, distance-control`)가 별개 값이라, 시연 상품의 Tag는 데이터셋 값과 다르다
- A/B Test 후보 Feature, A·B 차이와 KPI 값
- A/B 대상 Feature: 시나리오 v0.8 Scene 1 Step 2는 `전방 안전거리 3단계`, Scene 2는 내비게이션 안내(차선 변경·우회전) 비교라 서로 다름. 등록 화면은 Step 2의 `FEAT-00022`를 기본값으로 두되, 시연 중 Registry에 등록하기 전에는 목록에 없어 직접 선택해야 한다
- A/B 대상군: 시나리오 v0.81로 정리됨. A = 표준 대조군(2D 내비게이션), B = 비기너 맞춤형 실험군(3D 내비게이션), 순수 대조군은 시연 제외. 기존 v0.8 기준 등록 정책(A = 순수 대조군)은 Unleash에 남아 있으면 그대로 보이므로 데모 초기화로 지운다
- A/B 대상 그룹 조건 항목(연령대, 운전 경력, CRM 고객 그룹)은 CRM 연계 전 시연용 임시 항목이다
- A/B 결과 확인(KPI 비교, 개선안 선택) 화면과 텔레메트리 출처 (시나리오 v0.8에는 없고 v0.7 Scene 3에만 있음)
- Feature `REQUIRES` 관계가 Catalog 구성 외 차량/BOM 기준에서 충족되는지 판단하는 실제 연동 기준
- 정책 적용 완료와 IVI 체험권 배너 표시를 연결하는 실제 연동 방식
- IVI 상품 활성화 결과를 Operation Web에 전달하는 방식
- 이상 상태 발생 Trigger의 실행 주체와 전달 방식
- Kill·Safe Default의 실제 차량 적용 결과를 Operation Web에 전달하는 방식
- RC카 연동: 정책 Flag 활성화(`policy`, 배포 완료가 아니라 Flag를 켤 때)·Kill Switch 승인 요청 확인(`kill`)·데모 초기화(`reset`)에 연결해 구현했다(운영자 요청, `docs/integration-contract.md`). RC카 연결 상태가 `connected`가 아니면(꺼짐·확인 중·이벤트 실패·연결 안 됨) 정책 Flag 활성화는 IVI B(3D) 서버에 `offer`, Kill Switch 요청은 B(3D) 서버에 `notification`을 직접 보내고, 디스플레이 화면은 미연동 시연으로 표시한다(운영자 요청, 2026-10-20). `fault`는 웹에서 연동하지 않기로 했다(운영자 결정). Figma에 없는 `Kill`·Safe Default 적용 단계(Scene 4)와의 연결은 정하지 않았다. 핫스팟 등 주소가 바뀌는 환경의 통신 설정과 발표 전 연결 확인 방식도 미정이다. RC카 디스플레이 화면(`display.html`, 정책·Kill 이벤트의 신호 전달 과정 표시)은 운영자 요청으로 별도 화면으로 만들었다. Jetson이 처리 중간 단계를 알려 주지 않아 중간 단계는 소요 시간에 맞춘 표시이며, 실제 단계별 진행 정보를 받을 방법은 RC카 담당자 확인이 필요하다. 실제 디스플레이 장치로 옮길 때의 전달 방식도 미정이다. 웹은 디스플레이 화면을 띄우지 않고(운영자 요청, 2026-10-19), 같은 브라우저에 `display.html`이 열려 있으면 진행 상황을 알린다
- 주행 영상 재생과 IVI 화면 동기화 방식
- Figma Demo 섹션(2026-10-07)이 시나리오 v0.8과 달라지는 지점 전체 (위 "시나리오 v0.8과 달라지는 지점" 표). Figma의 승인 요청 흐름을 따를지 시나리오의 등록·적용·Kill 흐름을 따를지
- Baseline 확정 승인의 반려 처리와 BOM 승인자 표시 (설계서: BOM 승인자는 정의 승인자와 분리. 현재는 `시연 Feature Baseline 확정`(사용자 메뉴의 시연용 백도어)으로 처리하며 BOM 승인자 화면은 없음), Feature 정의 승인 반려 처리. 시연 중 등록한 Feature는 APPROVED에서 멈추므로 RELEASED 기준 결과와 다르다
- Feature 정의 승인 반려의 표기·처리 (설계서에 정의 없음)
- 데이터셋에 없는 Registry 등록자·승인자·등록일의 확정 값
- Policy 적용 기간 문구(Figma 24시간 vs 시나리오 v0.8 체험권 활성화 시점부터 해당 주행 종료까지)
- Kill Switch 디자인(2026-10-14)의 불일치: 상세 화면 상단 경로가 `Registry / Registry 상세`로 되어 있으나 Kill Switch 화면이라 `Kill Switch / Feature 이상 감지 상세`로 구현했다. 메인 `이상 감지` 카드 숫자(1)와 표 건수(3)가 다르게 그려져 있어 카드는 요청 전 이상 감지 건수로 계산한다. 요청 직후 목록 상태는 `Kill Switch 요청`, 상세 진행 현황은 `담당자 검토` 진행 중으로 디자인과 같게 두었다
- Kill Switch 메인의 `위험도 분포` 기간 선택(`전체` 외 선택지)과 배포 중 시각 새로고침 동작
- 시연에서 직접 등록한 Feature·상품의 승인 후 BOM·Catalog 반영
- Feature 상세의 `Feature 버전 변경` 버튼 동작 (Figma에서 비활성 표시만 있음)
- Kill Switch 승인 요청 이후의 실제 담당자 검토·배포 처리와 Safe Default 적용 단계. 시연에서 진행 현황은 요청 후 `담당자 검토`에서 멈추고, 이후 단계(배포 준비~배포 완료)는 발표자가 말로 설명한다(운영자 결정, 2026-10-15. 이전의 `배포 진행 보기 (시연)` 시각효과는 제거). RC카 `kill` 이벤트(→ IVI 정차 안내)는 확인 팝업의 `확인`을 누를 때 보낸다
- Feature 등록 시 Version 입력 여부와 신규 Feature의 초기 Version (현재 `1.0.0`)
- Requirement ID: 2026-10-19 전달 이미지를 바탕으로 Feature 등록 화면 `Topology`(의존 관계 아래, 상세 화면과 같은 위치, 운영자 요청)에 `ALM에서 Requirement ID 불러오기`를 넣고 등록 필수 항목으로 했다. 실제 ALM 연동처럼 보이도록 조회 중 표시, Jira 목록 같은 표기(Key·Summary·Status·Assignee·Updated, 상태 배지 APPROVED/IN REVIEW/OBSOLETE 중 APPROVED만 선택 가능, 원본 열기 아이콘), ALM 동기화 시각, 상세·BOM의 요구사항 명 표시, 승인하기 G2 말풍선의 연결 요구 표시를 넣었다(운영자 요청. 실제 ALM 연동 없이 화면과 시연용 데이터만, `docs/integration-contract.md`의 `ALM 요구사항 연결`). 후보는 데이터셋 Feature Registry의 Requirement ID 20건(시연 Feature는 `REQ-CARE-2301`)과 미승인 예시 2건이며, 요구사항 명·상태는 데이터셋에 없어 시연용 값이다. 이미지의 `REQ-CARE-2301-SW1~SW5` 같은 하위 요구 ID는 쓰지 않았다. 시나리오 v0.81 Scene 1 Step 2 입력 항목에는 아직 없다
- Feature 최초 등록의 필수 항목은 Control Plane 기능·아키텍처 사양서 v0.2에 따라 Feature 명, Owner, ASIL, 설명, Requirement ID, 국가, 차종, 트림으로 한다. Tag는 선택이고, Control Point는 최초 등록이 아니라 `APPROVED → DEVELOPING` 진입 전까지 1건 이상 필요하므로 등록 화면에서는 선택 항목으로 둔다. 필수 여부는 항목의 빨간 별표와 등록 버튼 활성화 상태로 표시하며 별도 하단 안내 문구는 두지 않는다(운영자 요청, 2026-10-19).
- Feature 등록의 Tag는 입력창에서 기존 Tag를 검색·선택하거나 Enter·쉼표로 추가하고, 여러 Tag 붙여넣기도 지원한다. Control Point는 Flag·Parameter·Signal·DTC를 다중 선택 드롭다운에서 바로 선택한다(운영자 요청, 2026-10-20).
- UPG-VC·ASIL 입력 주체: Control Plane 사양서 v0.2(표 12, 입력 담당 표)는 UPG-VC를 차량 사양/Variant 담당자가 원천 기준정보에서 조회·연결하고(작성자는 대상 사양 후보 요청만, 정의 승인(G3) 전), ASIL은 기능안전/보안 담당자가 입력(작성자 협의)하도록 한다. 시나리오 v0.81 Scene 1 Step 2는 둘 다 작성자의 등록 입력 항목이라, 시연에서는 등록 화면에서 함께 입력하고 발표자가 실제 입력 주체를 설명한다(운영자 결정, 2026-10-19). UPG-VC는 등록 단계에서는 선택 항목이지만, 승인 요청 후 G3 판정에서는 차량 사양 범위 확인을 위해 최소 1건이 필요하며 없으면 FAIL로 표시한다. 승인 요청 전에는 미판정이다(운영자 결정, 2026-10-26)
- Feature BOM 표시 항목(시나리오 v0.81 Scene 1 Step 6: Function, SW ID·버전, 제어기 P/No 등)은 표시 항목이며, 사양서상 DEVELOPING 단계에서 연결하는 값이라 시연 Feature는 등록 때 연결하지 않으면 비어 보인다
- 정책 화면(정책 목록·정책 상세)의 상품 `Lifecycle`은 연결된 상품의 실제 상태와 관계없이 `RELEASED`로 표시한다(임시 처리, 운영자 결정 2026-11-02). 시연에서는 상품을 APPROVED까지만 진행하는데 정책 배포는 RELEASED 상품에 하는 것이 자연스럽고, 임의 전환은 목업처럼 보인다는 피드백이 있었기 때문이다. 이 때문에 같은 상품이 Catalog 화면에서는 `APPROVED`, 정책 화면에서는 `RELEASED`로 다르게 보이며 화면 상태가 공통 시나리오 상태에서 파생된다는 원칙과도 어긋난다. 정책 배포 자체는 지금도 상품 Lifecycle로 막지 않는다. 확정이 필요한 후보: (1) 2026-10-29 구두 논의 메모의 방안(이미 출시된 `Beginner Care Pass [1일 체험]`을 정책 대상으로 두고 시연 등록은 3일 체험으로 구분; 시연 Feature는 기존 `FEAT-00022 1.0.0 RELEASED`의 새 버전으로 등록하며 이를 위해 Feature 등록 화면에 `기존 Feature의 새 버전` 선택지와 Registry 수정 안내가 필요, 또는 같은 이름의 RELEASED Feature를 미리 두는 간이안), (2) 사양서 v0.6의 `Catalog 구성 → 정책 작성 → 승인 → Unleash 등록 → 출시` 순서와 `개발 환경에 등록한 정책은 출시할 때 운영 환경에도 등록한다`에 따라 APPROVED 상품은 시험(개발) 환경 배포, RELEASED 상품은 운영 환경 배포로 구분. 사양서에 정책 배포를 요청할 수 있는 상품 Lifecycle의 명시 규칙은 없어 사양서 담당자 확인이 필요하다. 확정되면 이 임시 표시를 없앤다.
- Kill Switch 상세의 Feature 상세 정보 `Lifecycle`도 Feature의 실제 상태와 관계없이 `RELEASED`로 표시한다(임시 처리, 운영자 결정 2026-11-02). 시연 Feature(FEAT-00022 등)는 APPROVED까지만 진행하는데 Kill Switch는 출시되어 운영 중인 Feature에 거는 것이 자연스럽기 때문이다. 정책 화면의 상품 Lifecycle 표시와 같은 이유와 한계가 있어(Registry·BOM에서는 실제 상태로 보임, 화면 상태가 시나리오 상태에서 파생된다는 원칙과 어긋남), 위 정책 화면 항목의 후보 방안(출시된 Feature·상품을 미리 두는 방식)이 확정되면 이 표시도 실제 값으로 되돌린다.
