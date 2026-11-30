# operation-web — Feature Platform 운영자 웹 프로토타입

Figma `Feature-Flag-Platform`의 `Demo` 섹션(Registry, BOM, Catalog, Policy, Kill Switch)을 기준으로 구현한 Operation Web입니다. 모든 데이터는 Mock이며 외부 시스템 없이 반복 시연할 수 있습니다.

## 실행

```bash
npm install
npm run dev     # http://127.0.0.1:5173
npm run build   # 타입 검사 + 빌드
```

fixture를 다시 만들려면 `python scripts/generate_mock_fixtures.py "<데이터셋 xlsx 경로>"`를 실행합니다. (openpyxl 필요)

화면 이동은 브라우저 주소와 연결되어 있어 뒤로가기·앞으로가기, 주소 직접 입력이 됩니다. (`/registry`, `/registry/<key>`, `/bom/<BOM ID>`, `/catalog/<Catalog ID>`, `/policy`, `/kill-switch/<key>` 등) 시연 데이터는 메모리에만 있어 새로고침하면 처음 상태가 되고, 없는 항목의 주소는 해당 메뉴의 목록 화면으로 돌아갑니다.

상단 사용자 메뉴의 `설정`에서 `데모 초기화`를 누르면 모든 Mock 상태가 처음으로 돌아가고, 실행 중인 IVI 화면(dispatcher `4176`)도 처음 상태로 돌아갑니다.

## 로그인 (시연 계정)

창을 처음 열면 로그인 화면이 나옵니다. 실제 인증은 없고 `src/mocks/loginFixtures.ts`의 시연 계정만 확인합니다(공통 비밀번호 `1234`). 사번 칸을 누르면 계정 목록(`10000001 (김피처)`)이 뜨고 고르면 비밀번호까지 채워집니다. 로그인하면 그 계정의 대표 화면으로 이동하고, 사용자 메뉴의 `로그아웃`으로 돌아옵니다. 창을 처음 열면 항상 로그인부터 시작합니다(승인 창 주소 `?approval`로 열어도 마찬가지입니다). 계정은 `설정` > `계정 변경`으로 바꿉니다.

| 사번 | 계정 |
| --- | --- |
| 10000001 | 김피처(Feature 작성자) |
| 10000002 | 김상품(상품 작성자) |
| 10000003 | 박승인(승인자) |
| 10000004 | 김정책(정책 운영) |
| 10000005 | 김긴급(Kill Switch 운영) |
| 10000006 | 김운영(A/B Test 운영) |
| 10000007 | 이사양(차량 사양 담당자, UPG-VC 연결) |

## 화면 구성

| 메뉴 | 화면 |
| --- | --- |
| Registry | 목록(이전 UI 포맷: 왼쪽 Search·Owner·Lifecycle·Tag·초기화, 오른쪽 표, 데이터셋의 모든 Feature), 상세, Feature 등록(VC·SW 연결 팝업) → `등록하기` → 상세 화면의 `승인 요청` → 승인자(박승인) 시점의 `승인하기` 화면(Gate 통과 여부 확인 → `승인하기` → 확인 창, 이후 작성자의 `BOM 등록 요청` → 승인자의 BOM 승인 화면(`BOM 등록`)으로 BOM ID 발급·BOM 반영) |
| BOM | Feature BOM 목록(Owner·Lifecycle·Tag 필터), Feature 상세(SW/HW 탭) |
| Catalog | 조회는 이전 UI 포맷의 한 화면(왼쪽 Catalog 패널의 필터·검색·트리, 상품 선택 시 오른쪽에 상세), 하단 `상품 등록`을 누르면 Figma 상품 등록 화면(기본 정보·적용 정보·판매 유형·Feature 연결, `관계 검증` 열) → `Feature 불러오기`의 매핑 관계 검증 팝업(상품 유형·의존관계 확인 팝업 포함) → `등록하기` → 조회 화면의 `승인 요청` → 확인 팝업 → 승인자 계정으로 전환(`설정` > `계정 변경`) → MY APPROVAL 대시보드(요청한 상품이 첫 카드) → 카드를 눌러 `승인하기`(구성 Feature 상태 확인) → `승인하기` → `APPROVED`(구성 승인) |
| Policy | 정책 목록(Search·Owner·상태·Tag 필터) → 정책 상세(Policy·구성 Feature 탭, 정책 유형 카드 없음) → `정책 배포 승인 요청` → `배포완료`(Flag는 꺼진 채로 두고, 발표자가 Flag를 켤 때 RC카·IVI 이벤트를 보낸다). Catalog 정보는 대상 상품이 등록되면 그 상품의 현재 값을 보여 준다 |
| Kill Switch | 메인(이상 감지·승인 요청 카드와 표, 배포 중, 위험도 분포), Feature 이상 감지 상세(진행 현황) → 승인자 선택 → `Kill Switch 요청` → 확인 팝업. 첫 줄은 시나리오 대상인 시연 Feature `FEAT-00189 전방 안전거리 3단계` |

`A/B Test`는 우리 화면(목록·등록·상세)으로 만들고 저장·실행은 Unleash가 맡습니다(아래 `A/B Test (Unleash)` 절). Figma·시나리오와 다른 지점은 [`docs/scenario-map.md`](docs/scenario-map.md)의 `Figma 기준 화면 구성`과 `미결정 사항`에 정리했습니다.

## 폴더

- `src/pages`: 메뉴별 화면 (`LoginPage`, `RegistryPages`, `BomPages`, `CatalogPages`, `CatalogRegisterPage`, `PolicyPages`, `KillSwitchPages`, `AbTestPages`, `MyApprovalPage`, `UnleashConsolePage`)
- `src/components`: 공통 UI(`ui.tsx`), 상단 메뉴(`AppHeader.tsx`), RC카·IVI 연결 설정 팝업
- `src/domain`: 화면 상태·필터·검증 규칙
- `src/mocks`: Mock fixture. BOM·Catalog·Registry는 `Feature_Catalog_BOM_DATASET_v0.81.xlsx`에서 `scripts/generate_mock_fixtures.py`로 생성하고, 데이터셋에 없는 값은 Figma·시나리오 값을 별도 fixture로 둔다
- `src/adapters`: 외부 연동 adapter (RC카, IVI 트리거, Unleash, 승인 창 동기화. 연동이 없으면 Mock)
- `src/display`: RC카 디스플레이 화면(`display.html`)
- `scripts`: 데이터셋 fixture·Gate Record 생성(`generate_mock_fixtures.py`, `generate_gate_records.py`), 배포(`deploy.sh`), 압축(`pack.bat`), 디스플레이 단독 파일 생성 스크립트
- `design/figma-png`: 구현 기준으로 받은 Figma 화면 이미지
- `design/figma-svg`: 이전 초안 Figma SVG(보관용)
- `design/previous-ui`: Catalog 화면의 이전 UI 디자인 이미지

이전 Scene 1B 구현과 승인 진행 모달 등 지금 화면에서 쓰지 않는 코드는 2026-10-19에 지웠다(git 기록에 남아 있음).

## 데이터 기준

- 시연 순서와 화면은 [`docs/scenario-map.md`](docs/scenario-map.md), Feature·Catalog·BOM의 값과 관계는 데이터셋 v0.81을 따른다.
- 시연 중 처음 등록하는 Feature는 시나리오의 `FEAT-00189`, 처음 등록하는 상품은 `CAT-00064`를 받는다(이름과 관계없음). 두 번째부터는 가장 큰 번호 다음 값을 받는다. 리허설로 먼저 등록했다면 데모 초기화 후 시연한다.
- Feature 등록은 Requirement ID를 1개 이상 연결해야 한다. `ALM에서 Requirement ID 불러오기`는 ALM 조회처럼 보이게 꾸민 화면이며, 웹 안의 시연용 데이터(`src/mocks/requirementFixtures.ts`)에서 APPROVED 상태의 요구를 고른다(실제 ALM 연동 없음).
- 신규 Feature는 버전 `1.0.0`, `PROPOSED`로, 신규 상품은 Catalog 버전 `1.0.0`, `PROPOSED`로 만들어진다.
- Registry와 Catalog의 Owner는 각 화면의 로그인 사용자 팀으로 고정한다(Registry: `ADAS상품기획팀`, Catalog: `선행상품기획팀`).
- 상품 등록은 Catalog 화면 오른쪽에 열리며, 상품명·Owner·설명·국가·차종·트림·Type·유효기간(시작일 ≤ 종료일)·상품 유형(구매 / 구독+결제 주기 / 체험+기간)과 구성 Feature 1개 이상이 있어야 한다. 상품 Tag는 따로 입력하지 않고 구성 Feature의 Tag를 모아 넣는다. 구성 Feature의 `EXCLUDES` 충돌은 등록을 막고, `REQUIRES` 대상이 빠지면 경고만 한다. Type은 구성 Feature 수(1개 단일, 2개 이상 패키지)에 맞춰 바뀐다.
- 상품 구성 승인은 구성 Feature가 모두 APPROVED~RELEASED일 때만 할 수 있다.
- 새 Feature의 승인(Gate 3)에는 UPG-VC 연결이 필요한데 김피처는 연결할 수 없다. 김피처 등록 → 이사양이 `Feature 정보 수정`에서 VC 연결·저장 → 김피처 `승인 요청` → 박승인 승인 순서로 진행한다(이사양의 수정 저장은 이미 보낸 승인 요청을 취소한다. 이사양도 `승인 요청`을 보낼 수 있어, VC 연결 직후 이사양이 요청하면 계정 전환을 한 번 줄일 수 있다). 자세한 순서는 `docs/scenario-map.md`의 `Feature 승인 순서`를 본다.

## 검증 명령

```bash
npm run lint
```

```bash
npm run build
```

Windows PowerShell에서 실행 정책 때문에 `npm.ps1`이 차단되면 `npm.cmd`로 실행한다.

## RC카 연동

RC카(Jetson)의 LED 이벤트 연동은 기본으로 꺼져 있다. 상단 사용자 메뉴의 `설정`의 `RC카 연결 설정`에서 Jetson IP를 입력해 켜거나 바꾼다(Wi-Fi 환경이 달라졌을 때의 안내가 팝업에 있다). 주소 끝에 `?rc` 또는 `?rc=on`(기본 주소) 또는 `?rc=주소:포트`(예: `?rc=192.168.0.10:8080`)를 붙여 열어도 켜지고, `?rc=off`로 끈다. 설정은 이 브라우저에 저장된다. RC카가 실제로 동작할 때만 `connected`로 본다(예전에 화면 왼쪽 아래에 보이던 `RC카 연결됨` 배지는 2026-11-11에 없앴다. 상태는 `RC카 연결 설정`의 `연결 확인`에서 본다). 연동을 켜거나 다시 닿을 때 `reset`으로 끝까지 동작하는지 확인하며, 서버가 응답해도 이벤트가 실패(예: HTTP 502)하면 `connected`가 아니다(서버 응답은 5초마다 확인). 켜고 `connected`이면 정책 Flag 켜기는 `policy`(그 앞에 Feature 값은 `feature`), 끄기는 `deactivate`, Feature별 켜기·끄기는 `feature`, Kill Switch 승인 요청 확인은 `kill`, 데모 초기화는 `reset`을 RC카로 보낸다. `connected`가 아니면 IVI dispatcher로 직접 보낸다. 규격과 연결 내용은 [`docs/integration-contract.md`](docs/integration-contract.md)의 `RC카 LED 이벤트` 절에 있다. 브라우저가 호출하므로 Web UI를 `http://`로 열고 RC카와 같은 네트워크에 있어야 한다.

### 기능제어의 RC카 중계 (2026-11-10)

RC카가 연결되면 기능제어(시나리오 1)의 모든 이벤트(정책 Flag 켜기·Kill Switch·정책 Flag 끄기·Feature별 켜기/끄기)가 RC카를 거쳐 IVI로 간다. 켜기·Kill은 지금처럼 LED 연출 뒤 약 20초에 도착하고, 끄기는 즉시 중계하고 LED를 모두 끄며(`RESET`), Feature별 켜기·끄기는 LED 없이 즉시 중계한다. RC카가 연결되지 않으면 지금처럼 웹이 IVI dispatcher로 직접 보낸다. A/B Test는 RC카를 쓰지 않는다. 기능제어는 Unleash를 쓰지 않고 웹이 정한 값을 이벤트로 전달한다. RC카 서버의 추가 이벤트·필드(`deactivate`, `feature`, `kill`의 Feature 필드)는 아직 RC카 담당자가 반영하기 전이다. 옛 RC카 서버에서는 웹이 알아서 직접 전송으로 돌아가고, RC카에 IVI가 연결돼 있지 않아도 같다. 자세한 내용은 [`docs/integration-contract.md`](docs/integration-contract.md)의 `기능제어의 RC카 중계`와 [`docs/scenario-map.md`](docs/scenario-map.md)를 본다.

### RC카 디스플레이 화면

Jetson은 요청을 7초가량 처리한 뒤 응답을 한 번만 보내므로, 그동안 RC카에 연결된 디스플레이에 신호가 전달되는 과정을 보여 주는 화면을 `display.html`로 따로 만들었다(Operation Web 코드와 공유하지 않는 독립 화면). 웹은 이 화면을 띄우지 않는다(운영자 요청, 2026-10-19). `http://localhost:5173/display.html`을 같은 브라우저에서 직접 열어 두면 정책 Flag를 켤 때(`policy`)·Kill Switch 승인 요청(`kill`) 때 실제 RC카 배치(가운데 Jetson, 앞뒤 RPi, 앞뒤 끝 Arduino 2대씩)를 위에서 본 그림에서 신호 점이 Jetson → RPi → Arduino로 한 구간씩 이동하는 모습을 보여 주고, 실제 응답(마지막 ACK)이 오면 차체 LED 스트립이 이벤트 색(정책 초록, Kill 주황)으로 켜지며, 데모 초기화(`reset`)에서는 대기 화면으로 돌아간다. 중간 단계는 소요 시간에 맞춘 표시이고, 완료와 장치별 결과(ACK)는 Jetson의 실제 응답으로만 확정한다. 응답이 실패하거나 일부 장치의 ACK가 없으면 해당 장치를 `응답 없음`으로 표시한다. RC카가 연결되지 않으면(연동이 꺼져 있거나 `connected`가 아니면) `RC카 미연동 시연`으로 약 7초 동안 끝까지 진행한다. 두 창은 같은 브라우저(같은 주소)여야 하며 BroadcastChannel로 연결된다. 디스플레이를 실제 장치로 옮길 때는 `src/display/protocol.ts`의 메시지는 그대로 두고 전달 방식만 바꾼다.

주소 끝에 `?demo`를 붙여 `display.html`을 열면 Operation Web 없이 정책 → Kill Switch 과정을 반복 재생한다. 디스플레이 담당자에게 전달할 때는 `node scripts/build-display-standalone.mjs`로 서버 없이 더블클릭으로 열리는 시연용 파일 하나(`dist-display/rc-display-demo.html`)를 만든다.

> 디스플레이를 실제 장치로 옮길 때는 전달 방식(BroadcastChannel, `src/adapters/rcDisplayChannel.ts`)만 실제 디스플레이가 메시지를 받는 방식으로 바꾸고, 메시지 규격(`src/display/protocol.ts`)은 그대로 쓴다.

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
- 등록 화면은 정책명·대상 Feature·대상 그룹·조건(조건 항목·비교 기준·기준값, 추가·삭제 가능)·대상군(이름·적용 내용·배분 비율)·적용 기간을 입력한다. 시나리오 v0.81 Scene 1 예시 값(20대 초보 운전자, A 표준 대조군 2D 내비게이션, B 비기너 맞춤형 실험군 3D 내비게이션 등)이 기본값으로 채워져 있고, 제공 비율 100%·고객 ID 기준 배정으로 비활성 등록한다.
- 활성화는 상세 화면의 `정책 활성화`로 따로 한다(Scene 2). 이때 A/B 정책의 `variants[].weight`를 dispatcher 단일 포트(기본 `http://127.0.0.1:4176/mock/trigger`)로 `{"event":"ab","ratio":{"a":70,"b":30}}`로 보낸다. IVI dispatcher가 9대에 A/B를 배정하고 A는 2D, B는 3D로 동시에 출발시킨다. 이미 주행 중이면 먼저 reset한다. 기능제어 이벤트와 A/B 요청은 모두 `4176`을 사용하며, 서버 주소는 `RC카 연결 설정`의 `IVI Dispatcher 주소`에서 바꾼다(`docs/integration-contract.md`). 활성화해도 RC카에는 이벤트를 보내지 않고 디스플레이 화면에도 표시하지 않는다.
- IVI dispatcher가 Unleash SDK 모드(`IVI_UNLEASH_MODE=server|bootstrap`)로 실행 중이면 웹은 `/health`의 `ab-flag` capability를 먼저 확인하고 정책 ID를 `flag`로 함께 보낸다. dispatcher 한 곳에서 화면별 Variant를 평가하고, 웹은 응답의 배정 결과를 화면 문구에 덧붙이지 않고 콘솔에만 남긴다(운영자 요청, 2026-11-11). SDK가 꺼졌거나 서버·Flag·Segment·Variant를 평가할 수 없으면 dispatcher가 기존 ratio로 폴백하므로 웹 시연은 그대로 진행된다. 웹에는 SDK와 클라이언트 토큰을 넣지 않으며, IVI 쪽 실행법과 폴백 사유의 전체 목록은 IVI 저장소의 `README.md`·`UNLEASH-SDK.md`를 따른다.
- Unleash가 꺼져 있으면 같은 동작의 시연용 데이터(Mock)로 진행한다. 미연결 안내 배지는 표시하지 않으며 데모 초기화로 예시 정책 3건만 남은 처음 상태로 돌아간다.
- 기능제어(시나리오 1)의 `적용 Feature` Flag는 Feature 단위로 동작하며 **Unleash를 쓰지 않는다.** 웹은 정한 값을 IVI에 `feature` 이벤트로 보내고 IVI는 해당 안내만 끈다. 정책 전체 Flag를 끌 때만 기존 `deactivate`를 보낸다. 데모 초기화를 하면 IVI의 Feature는 모두 켜진 상태로 돌아간다. 세부 계약과 폴백은 `docs/integration-contract.md`를 따른다.
- Unleash 원본 관리 화면의 처음 로그인은 `admin` / `unleash4all`(Unleash 기본값)이다. Unleash가 꺼져 있으면 원본 관리 화면에 실행 방법과 `다시 연결` 버튼이 나온다.
- 정책 상세의 `정책 삭제`는 Unleash에서 플래그를 보관(archive)한 뒤 완전히 삭제하고 대상 그룹 Segment(`seg.<Policy ID>`)도 지운다. 되돌릴 수 없다.
- 상단 메뉴 `데모 초기화`는 Unleash의 `AB.`로 시작하는 정책(보관함 포함)과 그 Segment를 모두 지운다. Unleash에 닿지 않으면 나머지는 초기화하고 안내 문구로 알린다.
- 그 밖의 Unleash 데이터(Context 필드, 관리자 계정 등)는 Docker 볼륨 `ff-poc_db`에 남는다. 모두 지우려면 `docker compose down -v`.
- 시연 PC에도 Docker와 이 compose가 있어야 한다.

## BOM ID 발급과 상품 출시

- BOM ID는 사용자 메뉴의 시연용 메뉴가 아니라 업무 흐름으로 발급한다. 정의 승인(APPROVED)을 받은 Feature의 작성자가 `BOM 등록 요청`을 보내면 승인자의 BOM 승인 화면에서 `BOM 등록`으로 채번하고 BOM에 반영한다(처음 1건은 데이터셋의 `BOM-00230`, 그다음은 가장 큰 번호 다음 값). 승인 결과는 같은 브라우저에서 열어 둔 다른 창에도 반영된다.
- 시연 상품(CAT-00064)을 RELEASED로 바꾸는 화면 수단은 지금 없다(`docs/scenario-map.md` 미결정 사항).

## MY APPROVAL (임시)

헤더의 종 아이콘은 알림이다(승인 요청은 승인자에게, 승인·반려 결과는 요청자에게 간다. 계정별로 보이고 누르면 관련 화면으로 이동, 자세한 규칙은 `docs/scenario-map.md`). 승인 화면 오른쪽 아래 카드는 사유 입력칸과 `반려`·`승인` 버튼으로 Feature·BOM·상품 승인이 같은 모양이다.

2026-10-16 전달 이미지의 `MY APPROVAL` 화면(`/my-approval`)을 화면만 먼저 추가했다. 상단 메뉴 `Audit & Governance`의 `Approvals`로 연다(승인자 계정). `NEW APPROVAL` 카드는 실제로 `승인 요청`을 보낸 건만(최근 요청이 앞, 시연 중 등록한 건은 `New`) 보여 주고(PROPOSED라고 해서 승인 요청된 것은 아님, 운영자 요청 2026-10-16), Registry 상세의 `승인 요청`은 방금 요청한 건을 이 대시보드의 첫 카드로 둔다(승인 화면을 새 창으로 열지는 않는다, 2026-11-16). 카드를 누르면 승인자 시점의 `승인하기` 화면(`/my-approval/<키>`, Registry 상세 위에 승인 패널)이 열린다. G1 Feature·G2 Requirement·G3 Variant Gate 통과 여부를 확인하고 `승인하기` → 확인 창(Feature 명칭·현재 상태·Gate 통과 요약, "승인 시 PROPOSED → APPROVED로 상태가 변경됩니다")에서 `확인`을 누르면 Lifecycle이 APPROVED로 바뀌고, 정의 승인 후 BOM ID가 없는 Feature는 Registry 상세에서 작성자가 `BOM 등록 요청`을 보내야 NEW APPROVAL에 `BOM 승인` 카드(승인자는 임시로 박승인)로 나오고, BOM 승인 화면의 `BOM 등록`으로 BOM ID를 확정해 BOM에 반영한다(Lifecycle은 그대로). NEW APPROVAL 카드와 RECENT APPROVAL 표는 대상(Feature/Catalog)과 승인 종류(Lifecycle/BOM)를 색으로 구분하고, 오른쪽에 `승인 대기 현황`(전체·Lifecycle·BOM 건수)을 둔다(2026-10-27 전달 이미지, Gate는 별도 승인이 없어 제외). 승인한 건은 `RECENT APPROVAL` 맨 앞에 남는다(데모 초기화로 되돌림). `RECENT APPROVAL`(데이터셋의 RELEASED Catalog·Feature, 날짜는 오늘이 가장 최근이 되도록 옮김)과 `WEEKLY APPROVAL`(이미지 값, 오늘까지 최근 7일에 시연 중 승인 건수를 더함), Gate 통과일(이미지 값)은 `src/mocks/approvalFixtures.ts`에 있다. `전체보기`는 목록 화면이 없어 비활성이다.
