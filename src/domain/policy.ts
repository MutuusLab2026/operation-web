// Figma Demo > Policy 기준(2026-10-13 재구성 시안). 상태 표기는 Figma 문구(`미배포`, `배포완료`)를 사용한다.
export type PolicyDeployState = '미배포' | '배포완료'

export type PolicySegmentOperator = '≤' | '=' | '≥' | '≠'

// 세그먼트: 정책을 적용할 대상 조건 한 줄(조건 유형, 조건 항목, 연산, 값)
export type PolicySegment = {
  type: string
  item: string
  operator: PolicySegmentOperator
  value: string
}

export type Policy = {
  id: string
  name: string
  deployState: PolicyDeployState
  approver: string
  deployedAt: string
  catalogId: string
  catalogName: string
  catalogVersion: string
  owner: string
  tags: string[]
  lifecycle: string
  segments: PolicySegment[]
  policyType: string
  policyDetail: string
  provisionRule: string
  provisionRate: number
  validFrom: string
  validTo: string
}
