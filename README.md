# operation-web — Feature Platform 운영자 웹 프로토타입

Figma `Feature-Flag-Platform`의 `Demo` 섹션(Registry, BOM, Catalog, Policy, Kill Switch)을 기준으로 구현한 Operation Web입니다. 모든 데이터는 Mock이며 외부 시스템 없이 반복 시연할 수 있습니다.

## 실행

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # 타입 검사 + 빌드
```

fixture를 다시 만들려면 `python scripts/generate_mock_fixtures.py "<데이터셋 xlsx 경로>"`를 실행합니다. (openpyxl 필요)

화면 이동은 브라우저 주소와 연결되어 있어 뒤로가기·앞으로가기, 주소 직접 입력이 됩니다. (`/registry`, `/registry/<key>`, `/bom/<Baseline ID>`, `/catalog/<Catalog ID>`, `/policy`, `/kill-switch/<key>` 등) 시연 데이터는 메모리에만 있어 새로고침하면 처음 상태가 되고, 없는 항목의 주소는 해당 메뉴의 목록 화면으로 돌아갑니다.

상단 사용자 메뉴의 `설정`에서 `데모 초기화`를 누르면 모든 Mock 상태가 처음으로 돌아갑니다.

## 화면 구성

| 메뉴 | 화면 |
| --- | --- |
| Registry | 목록(이전 UI 포맷: 왼쪽 Search·Owner·Lifecycle·Tag·초기화, 오른쪽 표, 데이터셋의 모든 Feature), 상세, Feature 등록(VC·SW 연결 팝업) → `등록하기` → 상세 화면의 `승인 요청` → 승인자(박승인) 시점의 `승인하기` 화면(Gate 통과 여부 확인 → `승인하기` → 확인 창, 이후 Baseline 확정·BOM 반영은 `시연 Feature Baseline 확정`(사용자 메뉴의 시연용 백도어)) |
| BOM | Feature BOM 목록(Owner·Lifecycle·Tag 필터), Feature 상세(SW/HW 탭) |
| Catalog | 조회는 이전 UI 포맷의 한 화면(왼쪽 Catalog 패널의 필터·검색·트리, 상품 선택 시 오른쪽에 상세), 하단 `상품 등록`을 누르면 Figma 상품 등록 화면(기본 정보·적용 정보·판매 유형·Feature 연결, `관계 검증` 열) → `Feature 불러오기`의 매핑 관계 검증 팝업(상품 유형·의존관계 확인 팝업 포함) → `등록하기` → 조회 화면의 `승인 요청` → 확인 팝업 → MY APPROVAL 대시보드 새 창(요청한 상품이 첫 카드) → 카드를 눌러 `승인하기`(구성 Feature 상태 확인) → `승인하기` → `APPROVED`(구성 승인) |
| Policy | 정책 목록(Search·Owner·상태·Tag 필터) → 정책 상세(Policy·구성 Feature 탭) → `정책 배포 승인 요청` → `배포완료` |
| Kill Switch | 메인(이상 감지·승인 요청 카드와 표, 배포 중, 위험도 분포), Feature 이상 감지 상세(진행 현황) → 승인자 선택 → `Kill Switch 요청` → 확인 팝업 |

`A/B Test`는 우리 화면(목록·등록·상세)으로 만들고 저장·실행은 Unleash가 맡습니다(아래 `A/B Test (Unleash)` 절). Figma와 시나리오 v0.8이 다른 지점은 [`docs/scenario-map.md`](docs/scenario-map.md)의 `Figma 기준 화면 구성`과 `미결정 사항`에 정리했습니다.

## 폴더

- `src/pages`: 메뉴별 화면 (`RegistryPages`, `BomPages`, `CatalogPages`, `PolicyPages`, `KillSwitchPages`)
- `src/components`: 공통 UI(`ui.tsx`)와 상단 메뉴(`AppHeader.tsx`)
- `src/domain`: 화면 상태·필터 규칙
- `src/mocks`: Mock fixture. BOM·Catalog·Registry는 `Feature_Catalog_BOM_DATASET_v0.81.xlsx`에서 `scripts/generate_mock_fixtures.py`로 생성하고, 데이터셋에 없는 값은 Figma 값
- `scripts`: 데이터셋 fixture 생성 스크립트
- `src/adapters`: 외부 연동 adapter (현재 Mock)
- `design/figma-png`: 구현 기준으로 받은 Figma 화면 이미지
- `design/previous-ui`: Catalog 등록 화면의 이전 UI 디자인 이미지
- `src/legacy`: 이전 Scene 1B 구현과 v0.77 fixture (화면에 연결하지 않음)

---

## 이전 문서: Scene1B Catalog Prototype

Catalog 화면의 구조와 주요 인터랙션은 전달된 Figma/SVG를 유지하고, 화면의 속성명·식별자·Mock 데이터·Feature 관계 검증은 `Feature_Catalog_BOM_DATASET_v0.77.xlsx` 기준으로 정렬한 Operation Web 프로토타입입니다.

## Scene1B 반영 범위
- Catalog 상품 목록 / 조회 조건 / 페이지 이동
- Catalog 상세
- Catalog 상품 신규 등록 및 기존 상품 수정
- Feature 연결 팝업
- Feature 검색 → 선택 적용 → 관계 검증 → 연결 완료
- 구성 Feature 선택 / 삭제
- Catalog 등록 후 목록 반영 및 상세 확인

## v0.77 데이터 정합성 원칙
- 초기 Catalog 목록은 v0.77의 `CAT-00001`~`CAT-00012` 실제 데이터를 사용합니다.
- Scene1B 신규 등록 시 다음 ID는 `CAT-00013`으로 생성되며, 데이터셋의 `Beginner Care Pass` 결과와 같은 식별자 순서를 재현합니다.
- Feature 검색 데이터는 v0.77 `Feature 속성` 시트에서 안정 Feature ID별 최신 버전 행을 사용합니다.
- Scene1B 핵심 Feature는 `FEAT-00022 전방 안전거리 3단계`, `FEAT-00023 급가속 억제`, `FEAT-00024 IC·JC 경로 사전안내`입니다.
- `Control Point`는 Feature의 제어 속성으로만 표시합니다.
- `REQUIRES`는 Catalog 화면만으로 차량/BOM 기준 충족 여부를 확정할 수 없어 확인 경고로 표시합니다.
- `EXCLUDES` 대상 Feature가 동시에 선택된 경우에만 실제 구성 충돌로 판단하고 `연결 완료`/최종 저장을 차단합니다.

## Catalog 등록 필드
v0.77 `Feature_Catalog` 시트 기준으로 다음 속성을 사용합니다.
- Catalog ID
- 상품명
- 상품 설명
- 국가
- 차종
- 트림
- Catalog 버전
- 상품 Tag
- 판매 유형
- 유효 시작일 / 유효 종료일
- Owner
- Lifecycle 상태
- Catalog Type
- 연결 Feature ID

`Depth`, `상위 상품`, `일반/FoD`, `세그먼트` 등 v0.77 Catalog 속성과 직접 대응하지 않는 기존 Mock 필드는 Scene1B 등록 화면에서 제거했습니다.

## 주요 동작 규칙
- 신규 등록 화면에는 Catalog 버전과 Lifecycle 상태 입력칸이 없으며, 저장 시 각각 `1.0.0`, `PROPOSED`로 생성됩니다. (기존 상품 수정 화면은 종전대로 표시·편집 가능)
- Catalog 상세 화면의 `승인 요청`(PROPOSED 상품만)은 Feature와 같은 흐름입니다. 확인 팝업에서 승인자(상품 상세의 `승인자`)에게 요청을 보내면 승인하기 화면이 새 창으로 열리고, 구성 Feature가 모두 APPROVED~RELEASED이면 `승인하기` → 확인 창으로 `PROPOSED → APPROVED`(상품 구성 승인)가 됩니다. 고객 출시 승인(RELEASED)은 별도 승인이라 여기서 하지 않습니다.
- 상품 Tag는 이미 등록된 Tag를 검색해 여러 개 선택하거나, 목록에 없으면 입력해서 직접 추가합니다. (Enter 또는 쉼표로 확정, 표기는 소문자·하이픈으로 통일) 선택 목록은 `src/mocks/tagFixtures.ts`이며 v0.82 데이터셋의 상품 Tag 값으로 만든 임시 목록입니다. 직접 추가한 Tag는 상품을 저장하면 다음 등록부터 목록에 나옵니다.
- `Owner 팀`은 팀명을 검색해 기존 팀 목록에서만 선택할 수 있습니다. 팀 목록은 `src/mocks/teamFixtures.ts`이며 v0.82 데이터셋의 Owner 값으로 만든 임시 목록입니다.
- 상품명, 국가, 차종, 트림, Catalog Type을 입력해야 `Feature 추가` 버튼이 활성화됩니다.
- 국가·차종·트림을 변경하면 기존 Feature 연결을 초기화하여 적용 범위가 다른 Feature가 남지 않도록 합니다.
- Feature 연결 팝업은 현재 Catalog의 국가·차종·트림과 일치하는 Feature만 검색합니다.
- 검색어가 있어야 `조회`할 수 있습니다.
- `선택 적용` 전 체크 상태와 오른쪽 적용 결과를 분리합니다.
- 팝업에서 `취소`, X, 배경 클릭, ESC를 사용하면 임시 변경을 버리고 기존 연결 상태를 유지합니다.
- `REQUIRES` 경고는 연결 완료를 막지 않으며, `EXCLUDES` 충돌은 연결 완료를 차단합니다.
- 유효 종료일이 유효 시작일보다 빠르면 최종 저장할 수 없습니다.
- 최종 `등록/저장`은 v0.77 필수 입력, 유효기간, Feature 연결, EXCLUDES 충돌 없음 조건을 모두 만족해야 활성화됩니다.
- 기존 상품 수정은 동일 Catalog ID의 데이터를 갱신하며 중복 상품을 만들지 않습니다.

## 코드 구조
- `src/domain/catalog.ts`: v0.77 Catalog/Feature 타입, 검증, 관계 판정, 검색/ID 생성 규칙
- `src/mocks/catalogFixtures.ts`: v0.77 기반 Catalog/Feature Mock fixture
- `src/mocks/teamFixtures.ts`: Owner 선택용 임시 팀 마스터 (v0.82 기반)
- `src/mocks/tagFixtures.ts`: 상품 Tag 선택용 임시 Tag 목록 (v0.82 기반)
- `src/components/OwnerTeamSelect.tsx`: 팀명 검색·선택 입력
- `src/components/ProductTagSelect.tsx`: 상품 Tag 선택·직접 추가 입력
- `src/components/CatalogApprovalModal.tsx`: Lifecycle 전이 시각 효과 모달
- `src/components/FeatureMappingModal.tsx`: Feature 검색·선택·REQUIRES/EXCLUDES 검증·임시 매핑 상태
- `src/App.tsx`: 목록/상세/등록 화면 전환과 Catalog 편집 상태

## 실행
```bash
npm install
npm run dev
```

Windows PowerShell에서 실행 정책 때문에 `npm.ps1`이 차단되면:
```powershell
npm.cmd install
npm.cmd run dev
```

## 검증 명령
```bash
npm run lint
npm run build
```


## 현재 구현 범위

- Catalog 목록/상세/등록 및 Feature 연결
- Feature BOM 목록: v0.77 `BOM_Item`의 Baseline 행을 버전별로 표시
- Feature BOM 상세: Baseline/적용정보/SW/UPG/Control Point/Feature 의존관계 표시
- 상단 `BOM` / `Catalog` 탭 전환

BOM 화면의 레이아웃은 `design/figma-svg/bom-list-v1.svg`, `bom-detail-v1.svg`를 기준으로 하며, 표시 값은 `Feature_Catalog_BOM_DATASET_v0.77.xlsx`를 기준으로 한다. 데이터셋에 없는 `등록 날짜`는 임의 생성하지 않고 `-`로 표시한다.

## RC카 연동

RC카(Jetson)의 LED 이벤트 연동은 기본으로 꺼져 있다. 상단 사용자 메뉴의 `설정`의 `RC카 연결 설정`에서 Jetson IP를 입력해 켜거나 바꾼다(Wi-Fi 환경이 달라졌을 때의 안내가 팝업에 있다). 주소 끝에 `?rc`(기본 주소) 또는 `?rc=주소:포트`(예: `?rc=192.168.0.10:8080`)를 붙여 열어도 켜지고, `?rc=off`로 끈다. 설정은 이 브라우저에 저장된다. 화면 왼쪽 아래의 `RC카 연결됨` 배너는 RC카가 실제로 동작할 때만 보인다. 연동을 켜거나 다시 닿을 때 `reset`으로 끝까지 동작하는지 확인하며, 서버가 응답해도 이벤트가 실패(예: HTTP 502)하면 보이지 않는다(서버 응답은 5초마다 확인). 켜면 정책 배포 완료는 `policy`, Kill Switch 승인 요청 확인은 `kill`, 데모 초기화는 `reset`을 보낸다. 규격과 연결 내용은 [`docs/integration-contract.md`](docs/integration-contract.md)의 `RC카 LED 이벤트` 절에 있다. 브라우저가 호출하므로 Web UI를 `http://`로 열고 RC카와 같은 네트워크에 있어야 한다.

### RC카 디스플레이 화면

Jetson은 요청을 7초가량 처리한 뒤 응답을 한 번만 보내므로, 그동안 RC카에 연결된 디스플레이에 신호가 전달되는 과정을 보여 주는 화면을 `display.html`로 따로 만들었다(Operation Web 코드와 공유하지 않는 독립 화면). 정책 배포 승인 요청·Kill Switch 승인 요청 버튼을 누르면 별도 창이 자동으로 열리고(이미 열려 있으면 그대로 사용, `RC카 연결 설정`의 체크박스로 자동 열기를 끌 수 있으며 설정은 이 브라우저에 저장), `RC카 연결 설정` 팝업의 `디스플레이 창 열기`나 `http://localhost:5173/display.html` 직접 열기로 미리 띄워 둘 수도 있다. 띄워 두면 정책 배포 완료(`policy`)·Kill Switch 승인 요청(`kill`) 때 실제 RC카 배치(가운데 Jetson, 앞뒤 RPi, 앞뒤 끝 Arduino 2대씩)를 위에서 본 그림에서 신호 점이 Jetson → RPi → Arduino로 한 구간씩 이동하는 모습을 보여 주고, 실제 응답(마지막 ACK)이 오면 차체 LED 스트립이 이벤트 색(정책 초록, Kill 주황)으로 켜지며, 데모 초기화(`reset`)에서는 대기 화면으로 돌아간다. 중간 단계는 소요 시간에 맞춘 표시이고, 완료와 장치별 결과(ACK)는 Jetson의 실제 응답으로만 확정한다. 응답이 실패하거나 일부 장치의 ACK가 없으면 해당 장치를 `응답 없음`으로 표시한다. RC카 연동을 켜지 않으면 `RC카 미연동 시연`으로 약 7초 동안 끝까지 진행한다. 두 창은 같은 브라우저(같은 주소)여야 하며 BroadcastChannel로 연결된다. 디스플레이를 실제 장치로 옮길 때는 `src/display/protocol.ts`의 메시지는 그대로 두고 전달 방식만 바꾼다.

주소 끝에 `?demo`를 붙여 `display.html`을 열면 Operation Web 없이 정책 → Kill Switch 과정을 반복 재생한다. 디스플레이 담당자에게 전달할 때는 `node scripts/build-display-standalone.mjs`로 서버 없이 더블클릭으로 열리는 시연용 파일 하나(`dist-display/rc-display-demo.html`)를 만든다.

> **실제 디스플레이 연동 시 지울 것 (`[디스플레이 임시]`로 검색)**
> 지금은 디스플레이 장치 대신 PC의 별도 브라우저 창으로 띄운다. 실제 디스플레이에 연결하면 아래를 지운다.
> - `src/adapters/rcDisplayChannel.ts`의 `openRcDisplayWindow`(창 열기와 준비될 때까지 메시지를 모아 두는 처리)와 자동 열기 설정(`autoOpenRcDisplayWindow`, `setRcDisplayAutoOpen`, `useRcDisplayAutoOpen`)
> - `src/App.tsx`의 정책 배포 요청(`requestPolicyDeploy`)·Kill Switch 요청(`submitKillRequest`) 첫 줄의 `autoOpenRcDisplayWindow()` 호출
> - `src/components/RcCarSettingsModal.tsx`의 자동 열기 체크박스, 디스플레이 창 안내 문구와 `디스플레이 창 열기` 버튼
> - 전달 방식(BroadcastChannel)은 실제 디스플레이가 메시지를 받는 방식으로 바꾸고, 메시지 규격(`src/display/protocol.ts`)은 그대로 쓴다.

## A/B Test (Unleash)

A/B Test 메뉴는 Policy 화면과 같은 구성의 목록·등록·상세 화면이고, 정책 저장과 대상군 배정은 Unleash 관리 API로 한다(Unleash 코드는 수정하지 않음, Apache-2.0). Unleash와의 대응은 [`docs/integration-contract.md`](docs/integration-contract.md)의 `A/B Test (Unleash)` 절에 있다. Unleash는 `unleash/docker-compose.yml`(compose 이름 `ff-poc`, Unleash 7.6.3과 전용 PostgreSQL)로 띄운다.

먼저 프로젝트 루트에서 `.env.example`을 `.env`로 복사하고 토큰·DB 비밀번호를 채운다(`.env`는 깃허브에 올리지 않는다). Unleash와 Operation Web 서버가 모두 이 `.env`를 읽는다.

```bash
cp .env.example .env
```

```bash
cd unleash && docker compose --env-file ../.env up -d
```

- Unleash는 `http://localhost:4242/unleash`에서 돈다. Operation Web 서버(`npm run dev`, `vite preview` 모두)가 `/unleash-api`(관리 API, `.env`의 `UNLEASH_ADMIN_TOKEN`을 서버에서 붙임)와 `/unleash`(원본 관리 화면)를 Unleash로 넘긴다(`vite.config.ts`의 proxy).
- 화면: `/ab-test`(목록), `/ab-test/new`(등록, 시나리오 Scene 1 예시 값이 채워져 있음), `/ab-test/<Policy ID>`(상세, 활성화·비활성화, 삭제), `/ab-test/unleash`(Unleash 원본 관리 화면, 관리자 확인용. 상단 사용자 메뉴의 `설정`의 `Unleash 관리 화면`으로 연다).
- 등록 화면은 시나리오 v0.81 Scene 1대로 정책명·대상 Feature·대상 그룹·조건 항목별 기준값·대상군별 배분 비율·적용 기간만 입력한다. 조건 항목·비교 기준과 대상군(A 표준 대조군 2D 내비게이션, B 비기너 맞춤형 실험군 3D 내비게이션)은 고정해서 보여 주고, 제공 비율 100%·고객 ID 기준 배정으로 비활성 등록한다.
- 활성화는 상세 화면의 `정책 활성화`로 따로 한다(Scene 2). 이때 IVI 서버(기본 `http://127.0.0.1:4174/mock/trigger`, `RC카 연결 설정`의 `IVI 서버 주소`에서 변경)에 `{"event":"ab"}`도 보낸다(IVI 2026-10-15 전달본 이후 지원, `docs/integration-contract.md`). 활성화하면 RC카 연동이 켜져 있을 때 `policy`를 보내고, 디스플레이 화면에 `A/B Test 정책` 수신 흐름을 보여 준다.
- Unleash가 꺼져 있으면 같은 동작의 시연용 데이터(Mock)로 진행하며 화면에 `시연용 데이터(Unleash 미연결)`가 표시된다. 데모 초기화로 비워진다.
- Unleash 원본 관리 화면의 처음 로그인은 `admin` / `unleash4all`(Unleash 기본값)이다. Unleash가 꺼져 있으면 원본 관리 화면에 실행 방법과 `다시 연결` 버튼이 나온다.
- 정책 상세의 `정책 삭제`는 Unleash에서 플래그를 보관(archive)한 뒤 완전히 삭제하고 대상 그룹 Segment(`seg.<Policy ID>`)도 지운다. 되돌릴 수 없다.
- 상단 메뉴 `데모 초기화`는 Unleash의 `AB.`로 시작하는 정책(보관함 포함)과 그 Segment를 모두 지운다. Unleash에 닿지 않으면 나머지는 초기화하고 안내 문구로 알린다.
- 그 밖의 Unleash 데이터(Context 필드, 관리자 계정 등)는 Docker 볼륨 `ff-poc_db`에 남는다. 모두 지우려면 `docker compose down -v`.
- 시연 PC에도 Docker와 이 compose가 있어야 한다.

## 시연용 백도어 (사용자 메뉴)

- `시연 Feature Baseline 확정`: 시연 중 등록해 정의 승인(APPROVED)까지 받은 Feature에 Baseline ID를 채번해 BOM에 반영한다. BOM 승인자의 Baseline 확정 승인(정의 승인과 별도)을 거친 것으로 가정하며 Lifecycle은 바꾸지 않는다. 대상이 없으면 안내만 띄운다.
- `시연 상품 출시 전환`: 아래 설명 참고.

사용자 메뉴의 `시연 상품 출시 전환`을 누르면 시연 중 등록해 구성 승인(APPROVED)까지 받은 `Beginner Care Pass 1회 체험`이 RELEASED로 바뀐다. 사양서상 필요한 Feature 출시·상품 출시 승인은 거친 것으로 가정하는 시연용 백도어이며, APPROVED가 아니면 바꾸지 않고 안내만 띄운다. 열린 다른 창(승인 창)에도 함께 반영된다.

## MY APPROVAL (임시)

2026-10-16 전달 이미지의 `MY APPROVAL` 화면(`/my-approval`)을 화면만 먼저 추가했다. 헤더 메뉴에는 아직 넣지 않았고 상단 사용자 메뉴의 `승인 마스터 바로가기`로 연다. `NEW APPROVAL` 카드는 실제로 `승인 요청`을 보낸 건만(최근 요청이 앞, 시연 중 등록한 건은 `New`) 보여 주고(PROPOSED라고 해서 승인 요청된 것은 아님, 운영자 요청 2026-10-16), Registry 상세의 `승인 요청`은 이 대시보드를 새 창으로 열고 방금 요청한 건을 첫 카드로 둔다. 카드를 누르면 승인자 시점의 `승인하기` 화면(`/my-approval/<키>`, Registry 상세 위에 승인 패널)이 열린다. G1 Feature·G2 Requirement·G3 Variant Gate 통과 여부를 확인하고 `승인하기` → 확인 창(Feature 명칭·현재 상태·Gate 통과 요약, "승인 시 PROPOSED → APPROVED로 상태가 변경됩니다")에서 `확인`을 누르면 Lifecycle이 APPROVED로 바뀌고, Baseline 확정·BOM 반영은 `시연 Feature Baseline 확정`(사용자 메뉴의 시연용 백도어)으로 한다(Lifecycle은 그대로). 승인한 건은 `RECENT APPROVAL` 맨 앞에 남는다(데모 초기화로 되돌림). Feature의 진행 바 승인 모달은 없앴다. `RECENT APPROVAL`(데이터셋의 RELEASED Catalog·Feature, 날짜는 시연용)과 `WEEKLY APPROVAL`(이미지 값, 이번주 Feature에 시연 중 승인 건수를 더함), Gate 통과일(이미지 값)은 `src/mocks/approvalFixtures.ts`에 있다. `전체보기`는 목록 화면이 없어 비활성이다.

## 개발자용 시연 모달 조작

주소 끝에 `?dev`를 붙여 접속하면(예: `/registry?dev`, 탭을 닫을 때까지 유지, `?dev=off`로 해제) Feature·Catalog 승인 시연 모달에서 `Space`(일시정지·재개), `←`/`→`(이전·다음 단계)를 쓸 수 있다. 켜지 않으면 화면과 키 입력에 영향이 없다.
