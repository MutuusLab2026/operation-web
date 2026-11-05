// Gate 검증 기준 문장은 데이터셋 원문이 길어 좁은 열에서 두 줄로 깨진다. 화면에는 같은 의미의 짧은 라벨을 쓴다.
const CRITERION_LABELS: Record<string, string> = {
  'Feature ID + Version 유일': 'Feature ID+Version',
  'Owner 지정': 'Owner',
  '필수 속성 입력 완료': '필수 속성',
  '유효한 상위 요구사항 최소 1건 연결': '요구사항',
  '대상 차량 사양이 적용 가능한 사양 범위에 포함': '사양 범위',
}

export const criterionLabel = (criterion: string) => CRITERION_LABELS[criterion] ?? criterion

// Gate 판정에 쓰는 Feature 속성. 승인 패널·승인 처리·Lifecycle history·Gate 작업공간이 같은 입력값으로 판정하도록 한곳에서 고른다.
export type GateAttributeSource = {
  owner?: string
  name?: string
  description?: string
  asil?: string
  country?: string
  vehicleModel?: string
  trim?: string
  requirementId?: string
  hwVcs?: { upgVc: string }[]
}
export const gateAttributesOf = (feature: GateAttributeSource) => ({
  owner: feature.owner,
  name: feature.name,
  description: feature.description,
  asil: feature.asil,
  country: feature.country,
  vehicleModel: feature.vehicleModel,
  trim: feature.trim,
  requirementId: feature.requirementId,
  hwVcs: feature.hwVcs,
})

// Lifecycle 단계별 Gate 묶음에서 화면이 처음 보일 단계를 고른다.
// 기본은 현재 단계에 진입할 때 확인한 이력이다. PROPOSED처럼 진입 Gate가 없는 단계는 다음 진입 Gate가 있는 단계(APPROVED)를 연다.
type GateStageGroup = { state: string; from?: string | null; gates: { gateId: string }[]; autoCondition?: string }
export const defaultGateGroup = <G extends GateStageGroup>(groups: G[], lifecycle: string): G | undefined => {
  const currentGroup = groups.find((group) => group.state === lifecycle)
  const nextGateGroup = groups.find((group) => group.from === lifecycle && group.gates.length > 0)
  return currentGroup && (currentGroup.gates.length > 0 || currentGroup.autoCondition)
    ? currentGroup
    : nextGateGroup ?? currentGroup ?? groups.find((group) => group.gates.length > 0)
}

// `PROPOSED → APPROVED`처럼 보는 단계의 전이 이름. 진입 단계가 없으면 단계 이름만 쓴다.
export const transitionLabelOf = (group: { from?: string | null } | undefined, state: string) => (group?.from ? `${group.from} → ${state}` : state)

// 보는 단계의 Gate 번호 범위(`Gate 1~Gate 3`). Gate가 없으면 `Gate`.
export const gateRangeLabel = (gates: { gateId: string }[]) => {
  const numbers = gates.map((gate) => Number(gate.gateId.slice(1)))
  return numbers.length ? `Gate ${Math.min(...numbers)}~Gate ${Math.max(...numbers)}` : 'Gate'
}
