# Operation Web 시나리오 구현 맵

## 출처 및 동기화 기준

| 구분 | 출처 문서 | 반영 범위 |
| --- | --- | --- |
| 주 시나리오 | [`완료보고 Demo 상세 시나리오_기능제어 및 Kill Switch_v0.7.docx`](../../00_자료/03_WP3/Demo%20계획/완료보고%20Demo%20상세%20시나리오_기능제어%20및%20Kill%20Switch_v0.7.docx) | 기능 제어·Kill Switch와 A/B Test의 Scene, Step, 화면, 조작과 표시 결과 |
| 주 데이터셋 | [`Feature_Catalog_BOM_DATASET_v0.7.4.xlsx`](../../00_자료/03_WP3/PoC%20Data%20Set/Feature_Catalog_BOM_DATASET_v0.7.4.xlsx) | Mock에서 사용하는 Feature, Catalog, BOM, 식별자와 매핑 데이터 |
| 주 워크플로우 | [`PoC1_Workflow_v0.33.html`](../../00_자료/03_WP3/Workflow/PoC1_Workflow_v0.33.html) | Scene 이면의 컴포넌트 처리 순서와 분기 참고 |
| 보조 시나리오 | [`Feature_Platform_Demo_진행_계획서_v0.32_의견추가.docx`](../../00_자료/03_WP3/Demo%20계획/Feature_Platform_Demo_진행_계획서_v0.32_의견추가.docx) | v0.7에서 생략된 배경과 Demo 환경을 확인할 때만 참고 |
| 화면 디자인 | [`catalog-feature-mapping-flow-v1.svg`](../design/figma-svg/catalog-feature-mapping-flow-v1.svg) | 기능 제어 Scene 1의 Catalog 등록과 Feature 매핑 화면 |

주 시나리오나 주 데이터셋의 버전 또는 내용이 변경되면 이 문서의 해당 Scene과 Mock 데이터를 함께 수정한다. 새 버전 파일이 생기면 자동으로 교체하지 않고 적용할 버전을 결정한 뒤 이 표의 링크와 버전을 먼저 갱신한다. 문서 간 표현이 다르면 Operation Web의 시연 순서와 화면은 시나리오 v0.7을 따르고, Feature·Catalog·BOM의 구체적인 값과 관계는 데이터셋 v0.7.4를 따른다. 화면에 직접 드러나지 않는 내부 처리만 v0.33 워크플로우를 참고한다. Figma의 데이터가 데이터셋과 다르면 화면 구조는 Figma를 유지하되 표시 값은 데이터셋을 우선한다.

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
| 8 | 상품 속성을 입력하고 포함 Feature 선택 | Beginner Care Pass 정보와 전방 안전거리 3단계·급가속 억제·IC·JC 경로 사전안내 선택 | 상품 구성 완료 |
| 9 | 상품 등록 선택 | 상품 등록 완료 표시 | 등록 결과 생성 |
| 10 | Feature Catalog 목록에서 등록 결과 확인 | Catalog ID, 상품명, 구독 여부, Lifecycle 상태, 국가, 유효기간, Owner | 신규 상품 조회 가능 |
| 11 | Beginner Care Pass 상세 확인 | 정의된 Catalog 전체 속성 | 상세정보 확인 |

Catalog 등록과 Feature 매핑 UI는 연결된 Figma SVG를 시각 기준으로 사용한다. Figma와 v0.7의 입력 항목이 다르면 v0.7에서 요구한 정보가 누락되지 않도록 화면을 보완한다.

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

### Scene 1 A/B 정책 등록 및 배포

| Step | Operator 행동 | Operation Web 화면과 표시 | 완료 조건 |
| --- | --- | --- | --- |
| 1 | 정책 목록에서 `정책 추가` 선택 | A/B 정책 목록과 추가 버튼 | 등록 화면 진입 |
| 2 | A/B 정책 정보 입력 | 대상 Feature, 20대 초보 운전자, A 기존 기능, B 개선 기능, 적용 조건·기간 | 필수 정보 입력 |
| 3 | 정책 등록 선택 | 정책 등록 완료 | 등록 결과 생성 |
| 4 | 등록한 정책 상세 확인 | A/B 정책 상세정보 | 상세정보 확인 |
| 5 | 정책 배포 선택 및 완료 확인 | 정책 배포 완료 | 배포 완료 표시 |

### Scene 2 A/B 기능 비교 시연

| Step | 시연 행동 | Operation Web 화면과 표시 | IVI·영상 결과 |
| --- | --- | --- | --- |
| 1 | A 대상군 정책 적용 후 영상 재생 | 기존 기능 정책 적용 | 기존 UI와 비교용 주행 구간 |
| 2 | A 기능 결과 확인 | 기존 기능 적용 | 기존 UI 상태 변화 |
| 3 | A 시연 종료 후 IVI 초기화 | A 시연 완료, IVI 초기화 | 초기 화면 복귀 |
| 4 | B 대상군 정책 적용 후 동일 영상 재생 | 개선 기능 정책 적용 | 개선 UI와 동일 주행 구간 |
| 5 | B 기능 결과 확인 | 개선 기능 적용 | 개선 UI 상태 변화 |
| 6 | 비교 시연 완료 | A·B 비교 시연 완료 | 주행 기본 화면 복귀 |

### Scene 3 A/B 결과 확인

| Step | Operator 행동 | Operation Web 화면과 표시 | 완료 조건 |
| --- | --- | --- | --- |
| 1 | A/B 대시보드 진입 | 배포 정책 목록과 결과 조회 가능 표시 | 정책 선택 가능 |
| 2 | 대상 정책 선택 | A·B 대상군과 텔레메트리 수집 상태 | 수집 결과 확인 |
| 3 | KPI 비교 | 후보별 KPI 비교 결과 | 비교 결과 표시 |
| 4 | 개선안 B 선택 | 개선안 선택, 정식 반영 대기 | 선택 결과 기록 |

## 데모 제어 요구사항

- 현재 시나리오, Scene과 Step을 확인할 수 있어야 한다.
- Mock 모드에서 외부 시스템 없이 모든 Operation Web 화면을 재현할 수 있어야 한다.
- IVI 연동 전에는 체험권 선택, 활성화 완료, 이상 발생과 Safe Default 완료 결과를 데모 제어로 모사할 수 있어야 한다.
- A/B 비교 전 IVI 초기화와 전체 데모 초기화를 구분한다.
- 초기화 후 동일한 순서로 반복 시연할 수 있어야 한다.
- 시나리오 원문에 없는 승인·Gate 화면을 임의로 추가하지 않는다. 워크플로우는 발표자료 또는 내부 처리 설명에만 사용한다.

## 미결정 사항

- A/B Test 후보 Feature, A·B 차이와 KPI 값
- v0.7 상품 등록 화면의 `F·Version` 표기가 의미하는 정확한 필드명
- 정책 적용 완료와 IVI 체험권 배너 표시를 연결하는 실제 연동 방식
- IVI 상품 활성화 결과를 Operation Web에 전달하는 방식
- 이상 상태 발생 Trigger의 실행 주체와 전달 방식
- Kill·Safe Default의 실제 차량 적용 결과를 Operation Web에 전달하는 방식
- 주행 영상 재생과 IVI 화면 동기화 방식
