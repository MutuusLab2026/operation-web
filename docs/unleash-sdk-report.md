# Unleash SDK A/B 연동 보고서

- 작성일: 2026-11-06 (KST)
- 저장소: Operation Web
- 브랜치: `feature/unleash-sdk-ab`
- 기준 커밋: `c8ad1b2` (`feature/poc-demo-screens`)
- push/PR: 하지 않음 (로컬 커밋만)

## 1. 한눈 요약

- P0~P5와 P7을 완료했다. P6(선택: A/B 상세의 별도 배정 결과 카드)은 생략했다.
- 웹에는 Unleash SDK와 클라이언트 토큰을 넣지 않았다. IVI dispatcher가 `/health`의 `capabilities`에 `ab-flag`를 알릴 때만 정책 ID를 `flag`로 함께 보낸다.
- dispatcher가 SDK로 화면별 Variant를 평가하고, 웹은 기존 완료 문구 뒤에 `IVI 9대 배정: A 5 · B 4 (Unleash SDK 평가|비율 배정)`를 덧붙인다.
- SDK가 꺼졌거나 준비되지 않았거나 Flag·Segment·Variant를 평가할 수 없으면 dispatcher가 기존 `ratio` 배정으로 폴백한다. 기존 이벤트·필드·화면 흐름은 유지했다.
- 통합 검증에서 `assignment.source=sdk`, A 5·B 4, 9대 전달 성공을 확인했다. 없는 Flag는 `reason=flag-missing`으로 6:3 ratio 폴백, `off` 모드는 기존 응답 필드를 모두 유지했다.

## 2. 브랜치와 커밋

| 저장소 | 브랜치 | 기준 | 커밋 |
| --- | --- | --- | --- |
| Operation Web | `feature/unleash-sdk-ab` | `c8ad1b2` | `ed25052` feat: A/B 정책 활성화에 Unleash SDK 배정 결과를 연동 |
| IVI | `feature/unleash-sdk-ab` | `4a7c1df` | `f2dfd73`, `41b4e94`, `91c595b` |

- 이 문서와 IVI의 `UNLEASH-SDK.md`는 각 저장소의 별도 보고서 커밋에 포함한다.
- 원격 push는 하지 않았다. 아침에 확인한 뒤 직접 push하면 된다.

## 3. 아침에 해 볼 것

### 3.1 Unleash

```powershell
cd "C:\Users\USER\Desktop\100_Ongoing_Projects\101_Feature_Flag\000_WEB UI\operation-web\unleash"
docker compose --env-file ../.env up -d
Invoke-RestMethod http://localhost:4242/unleash/health
# health: GOOD
```

### 3.2 IVI SDK 모드

IVI의 `.env.local`에는 SDK 설정이 들어 있다. 토큰 값은 파일에만 있고 저장소·보고서에는 없다. IVI 루트에서:

```powershell
cd "C:\Users\USER\Desktop\100_Ongoing_Projects\101_Feature_Flag\001_IVI\IVI-Navigation"
npm.cmd run build
.\RUN-AB.cmd
```

다른 창에서 준비 상태를 확인한다.

```powershell
Invoke-RestMethod http://127.0.0.1:4176/health | ConvertTo-Json -Depth 6
# capabilities: ab-flag
# unleash.mode: server, unleash.ready: true
```

화면은 `http://127.0.0.1:4176/`에서 3×3으로 확인한다.

### 3.3 웹에서 A/B 활성화

```powershell
cd "C:\Users\USER\Desktop\100_Ongoing_Projects\101_Feature_Flag\000_WEB UI\operation-web"
npm run dev
```

`http://localhost:5173/ab-test`에서 정책을 열고 `정책 활성화`를 누른다. 완료 문구 뒤에 다음이 붙으면 SDK 경로다.

```text
IVI 9대 배정: A 5 · B 4 (Unleash SDK 평가)
```

`(비율 배정)`이 붙으면 SDK가 아닌 기존 ratio 폴백으로 동작한 것이다. 이때는 `/health`의 `unleash.ready`와 `lastError`를 확인한다.

### 3.4 서버 없이 bootstrap으로 확인

Unleash 서버를 띄우지 않고 같은 평가기를 시험하려면 PowerShell에서 모드를 바꿔 실행한다.

```powershell
$env:IVI_UNLEASH_MODE = "bootstrap"
.\RUN-AB.cmd
Remove-Item Env:IVI_UNLEASH_MODE
```

## 4. 검증 결과

| 구분 | 명령/시나리오 | 결과 | 비고 |
| --- | --- | --- | --- |
| 웹 빌드 | `npm run build` | 통과 | TypeScript + Vite |
| 웹 린트 | `npm run lint` | 통과 | ESLint |
| IVI 빌드 | `npm.cmd run build` | 통과 | tsc + Vite |
| IVI 단위 테스트 | `npm.cmd run test:unleash` | 통과 10/10 | 평가기 7 + dispatcher 3 |
| 통합 SDK | `ab` + `flag=AB.FEAT-99999.1`, 50:50 | 통과 | `source=sdk`, A 5·B 4, `delivered=9`, `failed=0`, `AAAAABBBB` |
| 통합 health | `GET /health` | 통과 | `capabilities=["ab-flag"]`, `mode=server`, `ready=true`, `lastAbAssignment.source=sdk` |
| 없는 Flag | `flag=AB.FEAT-99999.404`, 70:30 | 통과 | `source=ratio`, `reason=flag-missing`, A 6·B 3, `delivered=9` |
| off 회귀 | `IVI_UNLEASH_MODE=off`, 70:30 | 통과 | 기존 필드(`ok`~`results`) 모두 존재, A 6·B 3, `assignment.source=ratio` |
| 토큰 확인 | 새 백엔드 토큰으로 Client API 조회 | 통과 | HTTP 200, 기능 2건 |
| Unleash 메트릭 | Admin metrics API | 건너뜀 | 조회 경로가 404여서 이번 검증에서는 제외 |
| 웹 육안 확인 | 브라우저에서 정책 활성화 | 건너뜀 | 빌드·린트·코드 검토로 대체. 필요하면 §3.3으로 확인 |

## 5. 결정 로그

1. **P6 생략**: P4에서 기존 완료 문구 뒤에 배정 결과를 이미 표시한다. 별도 카드/패널을 추가하면 화면 변경 범위가 넓어지고 기존 A/B 상세의 회귀 위험이 있어, 선택 단계는 건너뛰고 보고서에만 남겼다.
2. **Flag 이름은 `policy.id`**: `src/domain/abTest.ts`와 `abTestAdapter.ts`에서 정책 ID가 Unleash Flag 이름(`AB.<Feature ID>.<번호>`)임을 확인했다. 별도 매핑을 만들지 않았다.
3. **Capability 확인**: 구버전 IVI는 모르는 `flag` 필드를 400으로 거절한다. 따라서 `flag`를 보낼 때만 `/health`를 1초 타임아웃으로 한 번 확인하고, `ab-flag`가 없으면 기존 payload를 그대로 보낸다.
4. **응답 호환**: `ab` 응답에는 `assignment`를 추가하되 기존 `ok, event, internalEvent, target, requested, delivered, failed, results`는 그대로 둔다. `off`에서도 `assignment`는 `source=ratio`로 내려가 화면이 안전하게 동작한다.
5. **SDK 위치**: 웹에는 SDK를 넣지 않고 dispatcher 한 곳에서만 평가한다. 브라우저에 클라이언트 토큰이 노출되지 않고, 9대 화면 서버에 SDK 연결을 9개 만들지 않기 위해서다.
6. **기본값 off**: `IVI_UNLEASH_MODE`가 없으면 SDK를 만들지 않는다. 기존 시연과 구버전 IVI가 그대로 동작한다.
7. **테스트 Flag/Segment**: `AB.FEAT-99999.1`, `seg.AB.FEAT-99999.1`(id 25)을 사용했다. 기존 웹 정책 Flag는 수정·삭제하지 않았다. 테스트 자원은 사용자가 판단할 수 있게 남겨 두었다.
8. **토큰 회전**: IVI가 쓰는 클라이언트 토큰을 새 백엔드 토큰 `ivi-ccs-gateway-2`로 교체해 `.env.local`만 갱신했다. 기존 `ivi-ccs-gateway`는 지침에 따라 삭제하지 않았다. 검증 중 로컬 도구 출력에 기존 로컬 토큰 문자열이 일시 노출되었으나, 값은 저장소·보고서·커밋에 없다. 공유/운영 환경으로 옮길 때는 관리자 토큰도 재발급하는 편이 안전하다.
9. **메트릭 생략**: Admin metrics 조회가 404여서 SDK 노출 수 검증은 건너뛰었다. SDK의 `disableMetrics`는 끄지 않았으므로 서버가 살아 있으면 계속 전송된다.
10. **웹 육안 확인 생략**: 사용자가 자는 시간에 브라우저 조작까지 하지 않았다. 빌드·타입 검사·린트와 통합 API 검증으로 대체하고, 아침 확인 절차를 §3에 적었다.

## 6. 한계와 주의

- **시드 탐색은 시연용 장치**다. 같은 입력에서 5:4를 정확히 맞추기 위해 `ivi-<화면ID>-<시드번호>`를 찾는다. 운영에서는 실제 차량 사용자 ID의 해시 분포를 써야 한다.
- 기본 Context는 `20대`, `drivingYears=0`, `customerGroup=""`이다. 실제 Segment 조건이 바뀌면 `config/unleash-context.json`을 맞춰야 한다.
- 평가 지점은 dispatcher 한 곳이다. dispatcher가 꺼져 있으면 웹은 기존처럼 IVI 연결 실패로 처리하고 시연 흐름은 계속된다.
- 시나리오 1(기능제어·Kill Switch)의 `offer`/`notification`/`deactivate` 경로는 바꾸지 않았다.
- Unleash의 테스트 Flag·Segment·토큰은 삭제하지 않았다. `.env`와 `.env.local`은 Git에 포함되지 않는다.
- 메트릭 노출 수와 웹 화면의 육안 확인은 이번 검증 범위에서 빠졌다.
- 로컬 PoC의 관리자 토큰은 `.env`에만 있다. 저장소를 공유하거나 운영 환경으로 옮길 때는 새 토큰으로 교체하고 기존 토큰을 폐기해야 한다.

## 7. 제안 (범위 밖)

- OpenFeature 도입 또는 화면별 SDK는 실제 차량 런타임 요구가 확정될 때 검토한다.
- 시나리오 1의 Feature Flag와 정책 Flag를 Unleash로 이전하는 작업은 이번 범위에서 제외했다.
- Unleash 메트릭/대시보드로 Variant 노출 수를 보여 주는 화면은 별도 작업으로 추가하는 것이 좋다.
- 운영 환경에서는 시드 탐색을 제거하고 실제 사용자 ID 기반 평가로 바꾼다.

## 8. 되돌리는 법

```powershell
# 웹
cd "C:\Users\USER\Desktop\100_Ongoing_Projects\101_Feature_Flag\000_WEB UI\operation-web"
git switch feature/poc-demo-screens

# IVI
cd "C:\Users\USER\Desktop\100_Ongoing_Projects\101_Feature_Flag\001_IVI\IVI-Navigation"
git switch main
```

- SDK만 끄려면 IVI `.env.local`에서 `IVI_UNLEASH_MODE=off`로 바꾸거나 변수를 지운다.
- 테스트 자원을 정리하려면 Unleash에서 `AB.FEAT-99999.1`, `seg.AB.FEAT-99999.1`, `ivi-ccs-gateway-2`를 삭제한다. 기존 `ivi-ccs-gateway`는 다른 작업이 참조할 수 있으므로 먼저 확인한다.
- 보고서 커밋을 되돌릴 때는 `git revert <보고서 커밋>`으로 새 커밋을 만든다.
