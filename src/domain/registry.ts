import type { RequirementLink } from './requirement'
// Feature의 상태는 상세설계서 v0.81 기준 Lifecycle(PROPOSED~RETIRED)로만 표현한다.

export type RegistryRelation = { type: 'REQUIRES' | 'EXCLUDES'; targetFeatureId: string }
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
      && draft.tags.length
      && draft.controlPoints.length
      && draft.requirementLinks.length
      && draft.country
      && draft.vehicleModel
      && draft.trim,
  )

// 새 Feature의 ID는 데이터셋과 등록된 항목의 가장 큰 번호 다음 값을 쓴다. (FEAT-{5자리 숫자})
export const getNextFeatureId = (existingIds: string[]) => {
  const max = existingIds.reduce((current, id) => {
    const match = /^FEAT-(\d+)$/.exec(id)
    return match ? Math.max(current, Number(match[1])) : current
  }, 0)
  return `FEAT-${String(max + 1).padStart(5, '0')}`
}
