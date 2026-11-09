import type { Catalog, Feature } from './catalog'

// Figma Demo > Policy 기준(2026-10-13 재구성 시안). 상태 표기는 Figma 문구(`미배포`, `배포완료`)를 사용한다.
export type PolicyDeployState = '미배포' | '배포완료'

export type PolicySegmentOperator = '<' | '≤' | '=' | '≥' | '≠'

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
  enabled: boolean
  featureFlags: Record<string, boolean>
  defaultFeatures?: Feature[] // 대상 상품이 아직 없을 때 구성 Feature 기본값(시연에서 구성할 값)
  approver: string
  deployedAt: string
  catalogId: string
  catalogName: string
  catalogVersion: string
  owner: string
  tags: string[]
  lifecycle: string
  segments: PolicySegment[]
  provisionRule: string
  provisionRate: number
  validFrom: string
  validTo: string
}

// 정책 원본 데이터가 없어, 상품의 범위 정보(국가·차종·트림)와 판매 유형·Tag·설명으로 세그먼트 예시를 만든다.
// 국가·차종·트림은 모든 정책에 넣고, 나머지 조건은 상품의 성격에 맞춰 정한다(시연용 예시, 운영자 결정 2026-11-09).
// 차량 부품(센서·디스플레이·통신 모듈 등)은 UPG-VC와 G3가 이미 다루므로 정책 조건에 다시 넣지 않고,
// 고객·계약·동의 같은 사용 조건만 쓴다.
//  - Beginner Care Pass(`care` Tag): 시나리오의 대상 "20대 초보 운전자"(A/B 정책의 대상 그룹과 같은 조건)
type ExtraCondition = { item: string; value: string }
const EXTRA_USAGE_CONDITIONS: { tag: string; conditions: (catalog: Pick<Catalog, 'description'>) => ExtraCondition[] }[] = [
  { tag: 'digital-service', conditions: () => [{ item: '디지털 키 등록', value: '완료' }, { item: '베타 프로그램', value: '동의' }] },
  { tag: 'parking', conditions: () => [{ item: '주차 보조 이용 약관', value: '동의' }] },
  { tag: 'adas', conditions: () => [{ item: '운전자 보조 기능 이용 약관', value: '동의' }] },
  { tag: 'energy', conditions: () => [{ item: '충전 앱 연동', value: '완료' }] },
  {
    tag: 'rear-seat',
    conditions: (catalog) => (catalog.description.includes('기존 고객')
      ? [{ item: '후석 엔터테인먼트 Gen1 이용 이력', value: '있음' }]
      : [{ item: '구매 후 활성화 상태', value: '미활성' }]),
  },
  { tag: 'emergency-call', conditions: () => [{ item: '원격 시동 이용 이력', value: '있음' }] },
]

export const policySegmentsForCatalog = (catalog: Pick<Catalog, 'name' | 'country' | 'vehicleModel' | 'trim' | 'salesType' | 'tags' | 'description'>): PolicySegment[] => {
  const isCare = catalog.tags.includes('care')
  const segments: PolicySegment[] = []
  if (isCare) {
    segments.push({ type: '고객 유형', item: '고객 연령대', operator: '=', value: '20대' })
    segments.push({ type: '고객 유형', item: '운전 경력', operator: '<', value: '1년' })
  }
  segments.push({ type: '고객 유형', item: '고객 구분', operator: '=', value: '개인' })
  if (catalog.country) segments.push({ type: '차량 정보', item: '판매 국가', operator: '=', value: catalog.country })
  if (catalog.vehicleModel) segments.push({ type: '차량 정보', item: '차종', operator: '=', value: catalog.vehicleModel })
  if (catalog.trim) segments.push({ type: '차량 정보', item: '트림', operator: '=', value: catalog.trim })
  if (catalog.salesType === '체험') {
    // 체험권은 1회만 쓸 수 있으므로 지금 체험 중인지가 아니라 체험한 적이 있는지로 대상을 가른다.
    segments.push({ type: '서비스 이용', item: '체험 이용 이력', operator: '=', value: '없음' })
  } else if (catalog.name) {
    const usageItem = catalog.salesType === '구독' ? '구독 중인 상품'
      : catalog.salesType === '구매' ? '보유한 구매 상품'
        : '이용 중인 상품'
    // 구독·구매 상품의 정책은 그 상품을 구독 중이거나 보유한 고객이 대상이다(서비스는 가입해야 쓸 수 있다).
    segments.push({ type: '서비스 이용', item: usageItem, operator: '=', value: catalog.name })
  }
  // 상품 성격에 맞는 사용 조건 (Beginner Care Pass는 고객 조건으로 충분하다).
  const extra = isCare ? undefined : EXTRA_USAGE_CONDITIONS.find((entry) => catalog.tags.includes(entry.tag))
  extra?.conditions(catalog).forEach((condition) => segments.push({ type: '서비스 이용', item: condition.item, operator: '=', value: condition.value }))
  return segments
}
