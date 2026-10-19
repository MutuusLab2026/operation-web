
export type CatalogType = 'PACKAGE' | 'SINGLE' | ''
export type SalesType = '구매' | '구독' | '체험' | ''
export type LifecycleState =
  | 'PROPOSED'
  | 'DEVELOPING'
  | 'VERIFIED'
  | 'APPROVED'
  | 'RELEASED'
  | 'DEPRECATED'
  | 'RETIRED'
  | ''

export type FeatureRelationType = 'REQUIRES' | 'EXCLUDES'

export type FeatureRelation = {
  type: FeatureRelationType
  targetFeatureId: string
}

export type Feature = {
  id: string
  name: string
  description: string
  country: string
  vehicleModel: string
  trim: string
  version: string
  lifecycle: LifecycleState
  owner: string
  tags: string[]
  controlPoints: string[]
  relations: FeatureRelation[]
}

export type Catalog = {
  id: string
  name: string
  description: string
  country: string
  vehicleModel: string
  trim: string
  version: string
  tags: string[]
  salesType: SalesType // 상품 유형(구매·구독·체험)
  billingCycle?: string // 구독의 결제 주기(예: 월간)
  trialPeriod?: string // 체험 기간(예: 1회 주행, 7일)
  owner: string
  lifecycle: LifecycleState
  catalogType: CatalogType
  validFrom: string
  validTo: string
  features: Feature[]
}

export type RelationIssueSeverity = 'warning' | 'error'
export type FeatureRelationIssue = {
  key: string
  severity: RelationIssueSeverity
  type: FeatureRelationType
  sourceFeatureId: string
  targetFeatureId: string
}

// 신규 Catalog 상품은 항상 이 값으로 시작한다. 등록 화면에서 선택할 수 없다.
export const NEW_CATALOG_LIFECYCLE: LifecycleState = 'PROPOSED'
export const NEW_CATALOG_VERSION = '1.0.0'

export const getFeatureRelationIssues = (features: Feature[]): FeatureRelationIssue[] => {
  const selectedIds = new Set(features.map((feature) => feature.id))
  const issues: FeatureRelationIssue[] = []
  const seen = new Set<string>()

  features.forEach((feature) => {
    feature.relations.forEach((relation) => {
      if (relation.type === 'REQUIRES' && !selectedIds.has(relation.targetFeatureId)) {
        const key = `REQUIRES:${feature.id}:${relation.targetFeatureId}`
        if (!seen.has(key)) {
          seen.add(key)
          issues.push({
            key,
            severity: 'warning',
            type: relation.type,
            sourceFeatureId: feature.id,
            targetFeatureId: relation.targetFeatureId,
          })
        }
      }

      if (relation.type === 'EXCLUDES' && selectedIds.has(relation.targetFeatureId)) {
        const pair = [feature.id, relation.targetFeatureId].sort()
        const key = `EXCLUDES:${pair[0]}:${pair[1]}`
        if (!seen.has(key)) {
          seen.add(key)
          issues.push({
            key,
            severity: 'error',
            type: relation.type,
            sourceFeatureId: feature.id,
            targetFeatureId: relation.targetFeatureId,
          })
        }
      }
    })
  })

  return issues
}

// 상품 구성에서는 상품과 Feature의 적용 범위(국가·차종·트림)가 모두 같아야 한다.
export const isFeatureInCatalogScope = (
  feature: Pick<Feature, 'country' | 'vehicleModel' | 'trim'>,
  catalog: Pick<Catalog, 'country' | 'vehicleModel' | 'trim'>,
) => Boolean(
  catalog.country
  && catalog.vehicleModel
  && catalog.trim
  && feature.country === catalog.country
  && feature.vehicleModel === catalog.vehicleModel
  && feature.trim === catalog.trim,
)

export const getNextCatalogId = (catalogs: Catalog[]) => {
  const maxNumericId = catalogs.reduce((max, catalog) => {
    const match = /^CAT-(\d+)$/.exec(catalog.id)
    return match ? Math.max(max, Number(match[1])) : max
  }, 0)

  return `CAT-${String(maxNumericId + 1).padStart(5, '0')}`
}

// 상품 유형 선택지(상품 등록의 `상품 유형`, 2026-10-19 전달 이미지)
export const SALES_TYPE_OPTIONS: { value: Exclude<SalesType, ''>; desc: string }[] = [
  { value: '구매', desc: '일회성 구매' },
  { value: '구독', desc: '정기 결제로 지속 사용' },
  { value: '체험', desc: '체험 기간 설정' },
]
export const BILLING_CYCLES = ['월간', '분기', '연간']

// 상품 유형이 조건까지 채워졌는지: 구독은 결제 주기, 체험은 체험 기간이 필요하다.
export const isSalesConditionComplete = (catalog: Catalog) =>
  catalog.salesType === '구매'
  || (catalog.salesType === '구독' && Boolean(catalog.billingCycle))
  || (catalog.salesType === '체험' && Boolean(catalog.trialPeriod?.trim()))

// 상품 상세의 판매 유형 표기: `체험 · 1회 주행`, `구독 · 월간`
export const salesTypeLabel = (catalog: Catalog) => {
  if (!catalog.salesType) return '-'
  if (catalog.salesType === '구독' && catalog.billingCycle) return `구독 · ${catalog.billingCycle}`
  if (catalog.salesType === '체험' && catalog.trialPeriod?.trim()) return `체험 · ${catalog.trialPeriod.trim()}`
  return catalog.salesType
}
