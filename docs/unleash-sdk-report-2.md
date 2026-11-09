# Unleash SDK 2차 검증 보고서 — Feature별 Flag 제어

> 1차 A/B 연동 위에 시나리오 1의 Feature별 안내 게이트를 추가했다. 이 문서는 2026-11-06(KST) 로컬 검증 결과다.

- 저장소: Operation Web, IVI-Navigation
- 브랜치: `feature/unleash-sdk-ab` (양쪽)
- push/PR: 하지 않음 (로컬 커밋만)

## 1. 한눈 요약

**미확인 항목**: S1·S2의 브라우저 육안 확인, S7의 실제 Unleash 정지 상태 브라우저 통합, S8·S9의 전체 화면 통합은 이번에 실행하지 못했다. API 상태와 단위 테스트로 확인한 범위는 아래에 적었다.

| # | 판정 | 근거 / 남은 확인 |
|---|---|---|
| S1 | 통과(API·9초) | `care_00022_signal` OFF → p1 `FEAT-00022:false`(1.76초), 9초 뒤에도 `state=driving`. `distance-alert` 직접 요청은 p1 409. 경고 카드·색상 게이트는 코드 확인. 브라우저 육안 미확인 |
| S2 | 통과(서버·코드) | `ivi_00024_guide` OFF → p1 `FEAT-00024:false`. `icjc`·`icjc-progress`는 p1 409 `FEATURE_DISABLED`. 클라이언트 `icjcEnabled` 게이트 확인. 브라우저 육안 미확인 |
| S3 | 통과(API) | `care_00023_flag` OFF → p1 `FEAT-00023:false`, `state=driving` 유지 |
| S4 | 통과(API) | `care_00022_signal` ON → p1 `FEAT-00022:true`(2.11초), `state=driving` 유지 |
| S5 | 통과(API) | 주행 중 `deactivate` → 409 `INVALID_STATE`(기존 규칙 유지) |
| S6 | 통과(API) | 웹 조작 없이 Unleash 관리 API만 변경. p1 반영 1.76~2.11초 |
| S7 | 미확인(통합) | 코드·단위: Unleash 불가 시 웹은 `feature` 직접 전달, SDK 불가 시 힌트/기본 ON. 실제 Unleash 정지 상태 브라우저 통합은 미실행 |
| S8 | 통과(단위·로그) | `IVI_UNLEASH_MODE=off`에서 기존 응답 필드 유지, 3개 Feature가 `source=default reason=sdk-off`로 ON. 전체 브라우저는 미실행 |
| S9 | 통과(단위) | A/B 5:4·6:3 배정, bootstrap, 폴백 테스트 통과. 9화면 실제 통합은 미실행 |

## 2. 브랜치와 커밋

| 저장소 | 1차 | 2차 |
|---|---|---|
| Operation Web | `ed25052` A/B SDK 배정, `1e0a598` 1차 보고서 | `8232ac5` 매핑·계약 문서, `57ac098` Feature별 Flag 연동 (HEAD) |
| IVI-Navigation | `f2dfd73`, `41b4e94`, `91c595b`, `7696fe7` | `01fb103`, `5d2ca9a`, `216838c`, `75df371` (HEAD) |

1차 커밋은 수정·rebase·amend 하지 않았다.

## 3. 직접 확인해 볼 것

```powershell
# 1) IVI p1 + dispatcher
cd "C:\Users\USER\Desktop\100_Ongoing_Projects\101_Feature_Flag\001_IVI\IVI-Navigation"
npm.cmd run build
.\RUN.cmd

# 2) Operation Web (Unleash 프록시 포함)
cd "C:\Users\USER\Desktop\100_Ongoing_Projects\101_Feature_Flag\000_WEB UI\operation-web"
npm.cmd run dev
```

- 웹 `http://127.0.0.1:5173`에서 배포된 정책의 `적용 Feature` Flag를 하나씩 끈다.
- 기대 결과: FEAT-00022만 끄면 전방 안전거리 경고·색만 사라지고 주행·일반 안내는 유지된다. FEAT-00024만 끄면 IC·JC 친절 안내 대신 일반 내비 안내가 나온다. FEAT-00023은 화면 변화 없이 상태만 바뀐다.
- `Invoke-RestMethod http://127.0.0.1:4200/health`의 `features`와 `Invoke-RestMethod http://127.0.0.1:4176/health`의 `features`를 비교한다.
- 수동 확인: `Invoke-RestMethod -Method Post http://127.0.0.1:4176/mock/trigger -ContentType application/json -Body '{"event":"feature","featureId":"FEAT-00022","enabled":false}'`
- 주의: 이 직접 POST는 **힌트**다. Unleash Flag가 ON이면 약 3초 뒤 SDK 값으로 다시 ON이 된다. 지속 OFF는 웹 토글 또는 Unleash 화면에서 Flag를 바꿔야 한다.

Unleash 화면: `http://localhost:4242/unleash` 또는 웹의 `/unleash`. 이번에 만든 Flag 3개는 `production`에서 ON으로 남겨 두었다.

## 4. 검증 결과

| 항목 | 결과 |
|---|---|
| Web `npm.cmd run build` | 통과 |
| Web `npm.cmd run lint` | 통과 |
| IVI `npm.cmd run build` | 통과 |
| IVI `npm.cmd run test:unleash` | 23/23 통과 |
| 통합 S1~S6 | 통과(위 표의 API 근거) |
| 브라우저 육안 | 미확인 |
| 토큰(현재 HEAD·작업 트리) | 0건 |

통합 중 p1은 기능이 꺼진 `distance-alert`·`icjc` 요청에 409 `FEATURE_DISABLED`를 반환했다. dispatcher를 경유한 수동 요청은 기존 전달 실패 래핑 때문에 HTTP 502 `DELIVERY_FAILED`로 보였지만, 내부 p1 응답은 409였다. 웹의 정상 토글은 `feature` 이벤트만 사용하므로 이 래핑과 무관하다.

## 5. 결정 로그

- 정책 전체 Flag와 Feature Flag 동작을 분리했다. 정책이 켜져 있는 동안 개별 토글은 `deactivate`·`policy`를 보내지 않고 `feature` 한 건만 보낸다.
- 정책 전체 OFF는 기존 `deactivate`를 유지하고, Unleash의 Feature Flag 3개를 OFF로 맞춘다(실패는 무시).
- 정책이 꺼져 있을 때의 개별 토글은 기존 정책 단위 동작을 유지한다.
- `care_00023_flag`는 플랫폼 시드에 없는 **제안 이름**이다.
- `reset`은 기능 상태를 바꾸지 않는다. dispatcher가 SDK/힌트/기본값으로 다시 맞추는 쪽이 상태 머신과 기능 상태를 분리해 단순하다.
- SDK를 쓸 수 없으면 마지막 힌트, 힌트도 없으면 ON을 쓴다. SDK가 준비됐다가 끊기면 마지막 SDK 값을 유지해 시연 중 기능이 갑자기 꺼지지 않게 했다. (※ 이 보고서 시점의 규칙이다. 2026-11-09에 "끊겨도 웹이 마지막으로 보낸 값을 따른다"로 바꿨다. `UNLEASH-SDK.md`의 "값 결정 규칙과 PoC 범위" 참고.)
- 웹 힌트 뒤 3초 동안은 SDK의 늦은 반대값을 무시해 화면 깜빡임을 막는다.
- 웹 화면에는 flagKey를 노출하지 않고 운영자용 Feature 이름만 보여 준다.
- 브라우저에는 Unleash SDK·토큰을 넣지 않고 Vite 관리 API 프록시만 쓴다.

## 6. 1차 개선 내역

1. **SDK 로직 중복**: `evaluateFeature`는 `client.isEnabled` 결과를 단일 진실로 쓴다. Segment·constraint를 직접 해석하던 평가 경로는 제거했다. A/B 변형 탐색 전 `hasOnlyUserIdStickiness` 확인만 남아 있다(시드 탐색 전제).
2. **캐시 무효화**: `Changed` 이벤트에서 A/B 시드 캐시를 비우고 리스너에 알린다.
3. **웹 육안 확인**: 이번에도 브라우저 자동화를 실행하지 못해 미확인으로 남겼다. 위 §3 절차로 확인한다.
4. **메트릭**: Admin metrics 경로는 여전히 404여서 노출 수를 확인하지 못했다. “SDK가 메트릭을 보고한다”고 주장하지 않는다.
5. **종료 정리**: `dispatcher.close()` → `evaluator.close()` → `client.destroy()` 경로를 확인했다.

## 7. 한계와 주의

- Flag는 정책과 무관하게 **Feature 단위**다. 데모는 활성 정책이 하나라는 전제다.
- `FEAT-00022` OFF는 경고·색 표시를 끄고, 서버의 `distance-alert`도 409로 거절한다. 주행 중 자동 타이머는 상태를 바꾸지 않는다.
- `FEAT-00024` OFF는 친절한 IC·JC 사전 안내만 끄고 일반 내비게이션 안내는 유지한다.
- 운전 리포트의 IC·JC 횟수는 아직 상수다. 기능 OFF 구간의 리포트 표시는 미결정이다.
- Kill Switch와 Feature Flag의 상호작용, 활성화 배너의 기능 카드 흐림은 이번 범위 밖이다.
- 참고 플랫폼의 fail-closed와 달리 이 데모는 시연 안정성을 위해 “알 수 없으면 ON”을 쓴다.
- **보안 주의**: 현재 HEAD와 작업 트리에는 관리자 토큰이 없지만, 이번 작업 이전 커밋 `a6b39cf`·`08139db`의 `unleash/docker-compose.yml`·`vite.config.ts`에 토큰 문자열이 남은 이력이 있다. 1차 커밋 보존·이력 재작성 금지 규칙에 따라 이번에 고치지 않았다. 저장소 공유 전 토큰 회전과 이력 정리가 필요하다.

## 8. 되돌리는 법

```powershell
git revert <보고서 커밋>
```

- SDK만 끄려면 IVI `.env.local`의 `IVI_UNLEASH_MODE=off`로 바꾸거나 변수를 지운다.
- 만든 Flag를 지우려면 Unleash 관리 화면에서 `care_00022_signal`, `care_00023_flag`, `ivi_00024_guide`를 삭제한다.
- 웹의 개별 토글을 되돌리려면 같은 Feature Flag를 다시 ON으로 바꾸면 다음 경고 시점부터 다시 동작한다.
