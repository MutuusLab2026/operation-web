import { addDays, type AbPolicy } from '../domain/abTest'
import { todayText } from '../domain/demoClock'

// A/B Test 목록에 미리 넣어 두는 예시 정책(운영자 요청 2026-11-16: 목록이 비어 보이지 않게).
// - Unleash 없이 Mock으로 띄울 때만 보인다. Unleash가 떠 있으면 목록은 Unleash의 플래그를 그대로 보인다.
// - 모두 비활성으로 둔다. 활성화하면 IVI 9화면이 실제로 그 배분으로 돌기 때문이다.
// - 대상 Feature는 데이터셋(KR · NX4 PE · Premium)에 있는 것 중 기능제어 시연 Feature가 아닌 것을 쓴다.
// - 등록일·적용 기간은 화면을 여는 날을 기준으로 옮긴다. 정책명·대상 그룹·대상군 구성은 시연용 값이다.
// 일련번호는 001~003이므로 시연에서 새로 등록하는 정책은 AB-00004가 된다.
export const createInitialAbPolicies = (): AbPolicy[] => {
  const today = todayText()
  return [
    {
      id: 'AB.FEAT-00002.003',
      name: '주차 충돌방지 보조 경고 표시 방식 A/B 테스트',
      featureId: 'FEAT-00002',
      rollout: 100,
      stickiness: 'userId',
      targetGroup: '40대 일반 운전자',
      conditions: [
        { field: 'ageGroup', operator: 'IN', value: '40대' },
        { field: 'customerGroup', operator: 'IN', value: '일반 운전자' },
      ],
      variants: [
        { key: 'A', group: '표준 대조군', mode: '경고음과 클러스터 경고 표시', weight: 50 },
        { key: 'B', group: '개선 실험군', mode: '경고음과 서라운드 뷰 위 장애물 방향 표시', weight: 50 },
      ],
      validFrom: addDays(today, 7),
      validTo: addDays(today, 20),
      enabled: false,
      createdAt: addDays(today, -3),
    },
    {
      id: 'AB.FEAT-00144.002',
      name: '서라운드 뷰 모니터 기본 시점 A/B 테스트',
      featureId: 'FEAT-00144',
      rollout: 100,
      stickiness: 'userId',
      targetGroup: '초보 운전자',
      conditions: [
        { field: 'customerGroup', operator: 'IN', value: '초보 운전자' },
        { field: 'drivingYears', operator: 'NUM_LT', value: '3' },
      ],
      variants: [
        { key: 'A', group: '표준 대조군', mode: '탑 뷰 + 후방 뷰 (기본 시점)', weight: 70 },
        { key: 'B', group: '시점 변경 실험군', mode: '탑 뷰 + 3D 주변 뷰', weight: 30 },
      ],
      validFrom: addDays(today, 3),
      validTo: addDays(today, 16),
      enabled: false,
      createdAt: addDays(today, -7),
    },
    {
      id: 'AB.FEAT-00145.001',
      name: '스마트 크루즈 컨트롤 차간 거리 안내 방식 A/B 테스트',
      featureId: 'FEAT-00145',
      rollout: 100,
      stickiness: 'userId',
      targetGroup: '30대 일반 운전자',
      conditions: [
        { field: 'ageGroup', operator: 'IN', value: '30대' },
        { field: 'drivingYears', operator: 'NUM_GTE', value: '3' },
      ],
      variants: [
        { key: 'A', group: '표준 대조군', mode: '차간 거리 단계 아이콘 안내', weight: 50 },
        { key: 'B', group: '수치 안내 실험군', mode: '차간 거리 수치(m) 안내', weight: 50 },
      ],
      validFrom: addDays(today, 1),
      validTo: addDays(today, 14),
      enabled: false,
      createdAt: addDays(today, -12),
    },
  ]
}
