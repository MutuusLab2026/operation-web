# Feature Platform Operation Web Prototype

Feature Platform PoC 시연을 위한 운영자용 웹 프로토타입이다. Feature와 상품을 구성하고 정책을 전달한 뒤 차량의 적용 결과를 확인하며, 이상 발생 시 Kill Switch와 Safe Default 전환을 수행하는 흐름을 보여준다.

## 프로젝트 위치

이 프로젝트는 `101_Feature_Flag/operation-web`에 위치하며 독립 Git 저장소로 관리한다. 상위 폴더의 자료는 참고 자료이고 이 저장소에 복사하지 않는다.

## 구현 범위

- Feature 등록과 Feature BOM 목록·상세 확인
- Feature Catalog 상품 구성과 Feature 매핑
- 사전 등록된 정책의 구성 확인과 적용 상태 표시
- 체험권 수락 이후 차량 활성화 상태 확인
- 오류 확인과 Kill Switch 실행
- Safe Default 적용과 실제 차량 결과 확인
- A/B 정책 등록·배포, 순차 비교 시연과 KPI 결과 확인
- 전체 시나리오 초기화 및 반복 실행

IVI 화면, 차량 런타임과 RC카 제어 프로그램은 다른 구현물이다. 이 프로젝트는 Mock 모드로 독립 실행하고, 연동 규격이 확정되면 HTTP 명령과 상태 이벤트를 연결한다.

## 문서

- [`AGENTS.md`](AGENTS.md): Codex와 개발자가 따라야 할 작업 규칙
- [`docs/scenario-map.md`](docs/scenario-map.md): 화면, 행동, 상태 전환과 완료 조건
- [`docs/integration-contract.md`](docs/integration-contract.md): IVI·차량 Mock 서버와의 연동 초안

업무 흐름을 변경할 때는 `scenario-map.md`를 먼저 고친다. API나 이벤트를 변경할 때는 `integration-contract.md`와 Mock 동작을 함께 고친다.

Mock 데이터는 상위 자료 폴더의 `00_자료/03_WP3/PoC Data Set/Feature_Catalog_BOM_DATASET_v0.7.4.xlsx`를 기준으로 구현한다. Figma에 포함된 값은 화면 배치와 인터랙션을 이해하기 위한 예시로 사용하고, 값이 다르면 데이터셋을 우선한다.

## 기술 구성

- React 19
- TypeScript 6
- Vite 8
- 브라우저 기반 Mock adapter
- 실제 연동용 HTTP 및 서버 이벤트 adapter

현재는 별도 상태 관리·UI 프레임워크 없이 React 기본 기능과 CSS로 시작한다. IVI 프로젝트와 버전을 동일하게 맞출 필요는 없으며, 연동 메시지의 의미와 형식을 맞춘다.

## 실행 방법

```powershell
npm install
npm run dev
```

프로덕션 빌드 확인:

```powershell
npm run build
```

코드 검사:

```powershell
npm run lint
```

개발 서버의 기본 주소는 `http://127.0.0.1:5173`이다.

## 데모 기본 흐름

1. 전방 안전거리 3단계 Feature를 등록하고 BOM 목록·상세에서 확인한다.
2. Beginner Care Pass를 만들고 3개 Feature를 연결한다.
3. 사전 등록된 정책을 확인하고 적용한다.
4. IVI 체험권 선택과 상품 활성화 결과를 확인한다.
5. 정상 주행 시연 후 전방 안전거리 Feature 이상을 발생시킨다.
6. Kill Switch를 실행하고 Safe Default를 적용한다.
7. 후속 주행과 Driving Report 확인으로 시나리오를 종료한다.
8. 필요하면 A/B 정책 등록·배포와 순차 비교 시연을 진행한다.

현재 구현 상태와 알려진 제한 사항은 개발 시작 후 이 절 아래에 계속 갱신한다.
