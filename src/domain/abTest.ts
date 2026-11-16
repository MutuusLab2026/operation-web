// A/B Test 정책. 저장과 실행은 Unleash가 맡고(adapters/abTestAdapter.ts), 화면은 이 형태로만 다룬다.
// 시나리오 v0.81 Scene 1(A/B Test 정책 등록) Step 2의 입력 항목을 따른다:
// 정책명, 대상 Feature, 대상 그룹, 조건 항목별 기준값, 대상군별 배분 비율, 적용 기간.
// 조건 항목·비교 기준·대상군 이름·적용 내용도 입력할 수 있고, 시나리오 예시 값을 기본값으로 채운다(운영자 요청, 2026-10-19).
// 제공 비율(100%)·대상군 배정 기준(고객 ID)은 고정값이고, 활성화는 등록과 분리한다(Scene 2).

export type AbOperator = 'IN' | 'NOT_IN' | 'NUM_EQ' | 'NUM_LT' | 'NUM_LTE' | 'NUM_GT' | 'NUM_GTE'

export type AbCondition = { field: string; operator: AbOperator; value: string }

export type AbVariant = {
  key: 'A' | 'B'
  group: string // 대상군 이름 (예: 표준 대조군)
  mode: string // 적용 내용 (예: 표준 안내 모드)
  weight: number // 배분 비율(%)
}

export type AbStickiness = 'userId' | 'sessionId' | 'random'

export type AbPolicy = {
  id: string // Unleash 플래그 이름 (예: AB.FEAT-00022.001). 화면에는 abDisplayId로 AB-00001 형식을 보인다
  name: string
  featureId: string
  rollout: number // 제공 비율(%)
  stickiness: AbStickiness
  targetGroup: string
  conditions: AbCondition[]
  variants: [AbVariant, AbVariant]
  validFrom: string // YYYY-MM-DD
  validTo: string // YYYY-MM-DD
  enabled: boolean
  createdAt: string // YYYY-MM-DD
}

export type AbDraft = Omit<AbPolicy, 'id' | 'enabled' | 'createdAt'>

// 대상 그룹 조건에 쓰는 항목. Unleash의 Context 필드로 만들어 쓴다.
// CRM 연계 전이라 시연용 항목만 둔다(시나리오: 향후 CRM 고객 데이터 기반 대상 그룹 구성으로 확장).
export const AB_FIELDS: { name: string; label: string; values?: string[] }[] = [
  { name: 'ageGroup', label: '연령대', values: ['10대', '20대', '30대', '40대', '50대 이상'] },
  { name: 'drivingYears', label: '운전 경력(년)' },
  { name: 'customerGroup', label: 'CRM 고객 그룹', values: ['초보 운전자', '일반 운전자', '우수 운전자'] },
]

export const AB_OPERATORS: { value: AbOperator; label: string; numeric: boolean }[] = [
  { value: 'IN', label: '포함', numeric: false },
  { value: 'NOT_IN', label: '제외', numeric: false },
  { value: 'NUM_EQ', label: '=', numeric: true },
  { value: 'NUM_LT', label: '<', numeric: true },
  { value: 'NUM_LTE', label: '≤', numeric: true },
  { value: 'NUM_GT', label: '>', numeric: true },
  { value: 'NUM_GTE', label: '≥', numeric: true },
]

export const fieldLabel = (name: string) => AB_FIELDS.find((field) => field.name === name)?.label ?? name
export const operatorLabel = (operator: AbOperator) => AB_OPERATORS.find((entry) => entry.value === operator)?.label ?? operator
export const isNumericField = (name: string) => !AB_FIELDS.find((field) => field.name === name)?.values

const pad = (value: number) => String(value).padStart(2, '0')
export const toDateText = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
export const addDays = (text: string, days: number) => {
  const [year, month, day] = text.split('-').map(Number)
  return toDateText(new Date(year, month - 1, day + days))
}

// 등록 초기값. 정책명과 대상 Feature는 운영자가 직접 입력·선택하도록 비워 두고(시연 요청 2026-11-16),
// 나머지는 시나리오 Scene 1의 예시 값으로 채운다. (Step 2: 20대 초보 운전자 안내 방식 A/B 테스트)
// 대상군은 v0.81 표 7: A = 표준 대조군(2D 내비게이션), B = 비기너 맞춤형 실험군(3D 내비게이션). 순수 대조군은 시연 제외.
export const createAbDraft = (today: string): AbDraft => ({
  name: '',
  featureId: '',
  rollout: 100,
  stickiness: 'userId',
  targetGroup: '20대 초보 운전자',
  conditions: [
    { field: 'ageGroup', operator: 'IN', value: '20대' },
    { field: 'drivingYears', operator: 'NUM_LT', value: '1' },
  ],
  variants: [
    { key: 'A', group: '표준 대조군', mode: '2D 내비게이션 (표준 경로·거리 안내)', weight: 50 },
    { key: 'B', group: '비기너 맞춤형 실험군', mode: '3D 내비게이션 (경로·차선 시각화)', weight: 50 },
  ],
  validFrom: today,
  validTo: addDays(today, 6),
})

// 등록 버튼을 켜기 전에 확인할 항목. 비어 있으면 등록할 수 있다.
export const abDraftProblems = (draft: AbDraft): string[] => {
  const problems: string[] = []
  if (!draft.name.trim()) problems.push('정책명')
  if (!draft.featureId) problems.push('대상 Feature')
  if (!(draft.rollout > 0 && draft.rollout <= 100)) problems.push('제공 비율(1~100%)')
  if (!draft.targetGroup.trim()) problems.push('대상 그룹')
  if (!draft.conditions.length || draft.conditions.some((condition) => !condition.value.trim() || (isNumericField(condition.field) && Number.isNaN(Number(condition.value))))) problems.push('조건(기준값)')
  if (draft.variants.some((variant) => !variant.group.trim() || !variant.mode.trim())) problems.push('대상군 이름·적용 내용')
  if (draft.variants[0].weight + draft.variants[1].weight !== 100) problems.push('배분 비율 합계 100%')
  if (!draft.validFrom || !draft.validTo || draft.validTo < draft.validFrom) problems.push('적용 기간')
  return problems
}

// 화면에 보이는 A/B 정책 ID. 플래그 이름(`AB.<Feature ID>.<일련번호>`)은 Unleash·차량으로 보내는 기술 이름이라
// 운영자 화면에는 일련번호만 `AB-00001` 형식으로 보인다. 형식에 맞지 않으면 그대로 보인다.
export const abDisplayId = (id: string) => {
  const match = /^AB\.[^.]+\.(\d+)$/.exec(id)
  return match ? `AB-${match[1].padStart(5, '0')}` : id
}
