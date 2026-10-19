// ALM(요구관리) 요구사항과 Feature의 연결. Control Plane 사양서 v0.2 IF-01(요구–Feature 연결 reqLink) 기준.
// - 요구 ID는 ALM이 발행한 값을 그대로 쓰고 플랫폼이 만들지 않는다.
// - 연결 한 건은 요구 ID와 Feature ID로 이뤄진다. 사양서의 연결 종류(충족·파생·검증)는 시연에서 고르지 않는다(Feature가 요구를 충족하는 관계로 본다).
// - G2 Requirement Gate는 연결된 요구 중 ALM에서 유효한(승인된) 상위 요구가 1건 이상인지 확인한다.
// ALM 도구(Jira 등)처럼 영문 상태 이름을 쓴다.
export type RequirementStatus = 'APPROVED' | 'IN REVIEW' | 'OBSOLETE'

export type Requirement = {
  id: string
  title: string
  status: RequirementStatus
  assignee: string // ALM 담당자(시연용 값)
  updated: string // ALM 최종 수정일(시연용 값)
}

export type RequirementLink = {
  id: string
  title: string
}

// Feature에 연결할 수 있는 요구: ALM에서 승인된 요구만(검토중·폐기는 G2 판정 근거가 될 수 없음)
export const isLinkableRequirement = (requirement: Requirement) => requirement.status === 'APPROVED'
