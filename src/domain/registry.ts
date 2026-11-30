import type { RequirementLink } from './requirement'
import type { RoleKey } from './navigation'
// Feature의 상태는 상세설계서 v0.81 기준 Lifecycle(PROPOSED~RETIRED)로만 표현한다.

// targetVersion: 관계가 가리키는 대상 Feature의 Version(사양서 표 15·16: 대상은 Feature ID+Version으로 지정). 데이터셋 관계는 대상의 현재 Version으로 보여 준다.
export type RegistryRelation = { type: 'REQUIRES' | 'EXCLUDES'; targetFeatureId: string; targetVersion?: string }
// VC 연결 화면(2026-10-16 전달 이미지)은 UPG VC와 부품 명칭을 보여 준다. 부품 명칭은 데이터셋에 없어 mocks/figmaFixtures.ts의 시연용 값(upgPartName)을 쓴다.
export type RegistryVc = { upgVc: string }
export type RegistrySw = {
  functionId: string
  functionName: string
  swId: string
  swVersion: string
  purpose: string
  controllerPartNo: string
}

export type RegistryItem = {
  key: string
  featureId: string
  name: string
  description: string
  version: string
  lifecycle: string
  baselineId: string
  registrant: string
  approver: string
  registeredAt: string
  owner: string
  asil: string
  tags: string[]
  controlPoints: string[]
  country: string
  vehicleModel: string
  trim: string
  relations: RegistryRelation[]
  requirementId: string
  requirementLinks?: RequirementLink[] // 시연 중 등록한 Feature의 ALM 요구 연결
  hwVcs: RegistryVc[]
  sw: RegistrySw[]
}

export type RegistryDraft = {
  name: string
  owner: string
  asil: string
  description: string
  tags: string[]
  controlPoints: string[]
  requirementLinks: RequirementLink[] // ALM에서 고른 상위 요구사항. G2 Requirement Gate의 판정 근거
  country: string
  vehicleModel: string
  trim: string
  relations: RegistryRelation[]
  hwVcs: RegistryVc[]
  sw: RegistrySw[]
}

// Lifecycle에 따라 Registry 수정 화면에서 열어 둘 항목을 정한다(Control Plane 사양서 v0.2 표 12·13).
// - PROPOSED: SW 연결을 뺀 모든 속성(승인 전에는 작성자가 고칠 수 있다). ASIL은 작성자 화면에서 함께 입력하지만, UPG-VC는 차량 사양 담당자(이사양)가 연결한다(작성자에게는 막는다). SW 연결은 DEVELOPING 단계 구현 담당자 몫이라 작성자에게는 막는다(운영자 요청 2026-11-04).
// - APPROVED: Control Point만(구현 담당자 검토, DEVELOPING 진입 전까지 수정 가능).
// - DEVELOPING: SW 연결만(Function·SW ID·SW 버전·제어기 P/No.). UPG-VC·ASIL은 승인 뒤 변경이라 새 Version.
// - VERIFIED 이후: 없음(변경은 새 Version으로 다시 승인).
export type RegistryEditPermissions = {
  definition: boolean
  asil: boolean
  controlPoints: boolean
  hw: boolean // UPG-VC
  sw: boolean // Function·SW ID·SW 버전·제어기 P/No.
}

const NONE: RegistryEditPermissions = { definition: false, asil: false, controlPoints: false, hw: false, sw: false }

// role: UPG-VC는 차량 사양/Variant 담당자만, PROPOSED의 SW 연결은 마스터 계정만 한다(사양서 표 12·13). 역할을 주지 않으면 Lifecycle 기준만 적용한다.
export const registryEditPermissions = (lifecycle: string, role?: RoleKey): RegistryEditPermissions => {
  if (role === 'variant') return lifecycle === 'PROPOSED' ? { ...NONE, hw: true } : NONE
  if (lifecycle === 'PROPOSED') return { definition: true, asil: true, controlPoints: true, hw: !role || role === 'master', sw: !role || role === 'master' }
  if (lifecycle === 'APPROVED') return { ...NONE, controlPoints: true }
  if (lifecycle === 'DEVELOPING') return { ...NONE, sw: true }
  return NONE
}

export const createEmptyRegistryDraft = (): RegistryDraft => ({
  name: '',
  owner: '',
  asil: '',
  description: '',
  tags: [],
  controlPoints: [],
  requirementLinks: [],
  country: '',
  vehicleModel: '',
  trim: '',
  relations: [],
  hwVcs: [],
  sw: [],
})

export const isRegistryDraftReady = (draft: RegistryDraft) =>
  Boolean(
    draft.name.trim()
      && draft.owner
      && draft.asil
      && draft.description.trim()
      && draft.requirementLinks.length
      && draft.country
      && draft.vehicleModel
      && draft.trim,
  )

// 의존 관계는 같은 적용 범위(국가·차종·트림)의 Feature끼리만 맺는다.
export type RegistryScope = Pick<RegistryDraft, 'country' | 'vehicleModel' | 'trim'>

export const registryScopeText = (scope: RegistryScope) =>
  [scope.country, scope.vehicleModel, scope.trim].filter(Boolean).join(' · ')

export const isFeatureInRegistryScope = (feature: RegistryScope, scope: RegistryScope) => Boolean(
  scope.country
  && scope.vehicleModel
  && scope.trim
  && feature.country === scope.country
  && feature.vehicleModel === scope.vehicleModel
  && feature.trim === scope.trim,
)

export type RegistryRelationScopeViolation = {
  index: number
  relation: RegistryRelation
  targetScope: RegistryScope
}

// 저장 직전 재검증용. 대상 Feature의 적용 범위를 알 수 없으면 기존 데이터를 깨지 않도록 통과시킨다.
export const findRegistryRelationScopeViolations = (
  relations: RegistryRelation[],
  scope: RegistryScope,
  scopeOf: (featureId: string) => RegistryScope | undefined,
) => {
  const violations: RegistryRelationScopeViolation[] = []
  relations.forEach((relation, index) => {
    const targetScope = scopeOf(relation.targetFeatureId)
    if (targetScope && !isFeatureInRegistryScope(targetScope, scope)) violations.push({ index, relation, targetScope })
  })
  return violations
}

// 새 Feature의 ID는 데이터셋과 등록된 항목의 가장 큰 번호 다음 값을 쓴다. (FEAT-{5자리 숫자})
export const getNextFeatureId = (existingIds: string[]) => {
  const max = existingIds.reduce((current, id) => {
    const match = /^FEAT-(\d+)$/.exec(id)
    return match ? Math.max(current, Number(match[1])) : current
  }, 0)
  return `FEAT-${String(max + 1).padStart(5, '0')}`
}
