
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
  salesType: SalesType // 상품 유형(구매·구독·체험). `판매 유형`은 catalogType(Package/Single)
  billingCycle?: string // 구독의 결제 주기(예: 월간)
  trialPeriod?: string // 체험 기간(일 단위 숫자, 예: 1)
  owner: string
  lifecycle: LifecycleState
  catalogType: CatalogType
  validFrom: string
  validTo: string
  registeredAt?: string // 등록일(시연 중 등록 시 기록, 데이터셋 상품은 없음)
  releasedAt?: string // 고객 출시 승인일(시연 중 출시 전환 시 기록)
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

// Catalog Lifecycle 전이 순서. Catalog에는 Gate가 없고, 구성 Feature의 Lifecycle이 전이 조건이 된다.
export const CATALOG_LIFECYCLE_ORDER = ['PROPOSED', 'APPROVED', 'DEVELOPING', 'VERIFIED', 'RELEASED'] as const
export type CatalogLifecycleStep = (typeof CATALOG_LIFECYCLE_ORDER)[number]

// 이력 화면에는 진행 단계 뒤의 종료 상태까지 모두 보여 준다.
export const CATALOG_LIFECYCLE_HISTORY_ORDER = [...CATALOG_LIFECYCLE_ORDER, 'DEPRECATED', 'RETIRED'] as const
export type CatalogLifecycleHistoryStep = (typeof CATALOG_LIFECYCLE_HISTORY_ORDER)[number]

// 신규 상품 구성에 연결할 수 있는 Feature Lifecycle. BOM에 올라온 Feature는 APPROVED 이상이므로 PROPOSED·종료 상태는 제외한다.
export const CATALOG_COMPOSABLE_FEATURE_STATES: LifecycleState[] = ['APPROVED', 'DEVELOPING', 'VERIFIED', 'RELEASED']

export const catalogLifecycleRank = (state: LifecycleState): number =>
  CATALOG_LIFECYCLE_ORDER.indexOf(state as CatalogLifecycleStep)

// 구성 Feature 중 RELEASED가 아닌 Feature가 있으면 Catalog는 DEVELOPING까지만 진행할 수 있다.
// 구성 Feature가 없으면 이 조건으로는 제한하지 않는다.
export const catalogLifecycleLimit = (features: Pick<Feature, 'lifecycle'>[]): LifecycleState =>
  features.some((feature) => feature.lifecycle !== 'RELEASED') ? 'DEVELOPING' : 'RELEASED'

// 진행 가능 단계: 구성 Feature가 모두 RELEASED면 RELEASED, 하나라도 RELEASED가 아니면 DEVELOPING, 구성할 수 없는 상태가 있거나 없으면 `-`
export const catalogProgressStage = (states: string[]) => {
  if (states.length === 0) return '-'
  if (states.some((state) => !CATALOG_COMPOSABLE_FEATURE_STATES.includes(state as LifecycleState))) return '-'
  return states.every((state) => state === 'RELEASED') ? 'RELEASED' : 'DEVELOPING'
}

// 구성 Feature 중 아직 RELEASED가 아닌 Feature. 화면에서 제한 사유를 설명할 때 쓴다.
export const catalogLifecycleLimiters = (features: Pick<Feature, 'id' | 'lifecycle'>[]) =>
  features.filter((feature) => feature.lifecycle !== 'RELEASED')

// 저장된 Catalog Lifecycle과 구성 Feature 제한 중 더 낮은 단계를 실제 진행 가능한 상태로 본다.
// DEPRECATED/RETIRED는 전이 순서 밖의 종료 상태이므로 그대로 유지한다.
export const effectiveCatalogLifecycle = (catalog: Pick<Catalog, 'lifecycle' | 'features'>): LifecycleState => {
  const stored = catalog.lifecycle
  if (stored === 'DEPRECATED' || stored === 'RETIRED' || stored === '') return stored

  const storedRank = catalogLifecycleRank(stored)
  if (storedRank < 0) return stored

  const limit = catalogLifecycleLimit(catalog.features)
  return storedRank <= catalogLifecycleRank(limit) ? stored : limit
}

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

export const isTrialPeriodValid = (value?: string) => /^0*[1-9]\d*$/.test(value?.trim() ?? '') // `01`처럼 앞의 0은 허용한다(Number로 읽으면 1)

// 상품 상세의 체험 기간 표기: `1` -> `1일`
export const trialPeriodLabel = (value?: string) => {
  const period = value?.trim()
  if (!period) return '-'
  return /^\d+$/.test(period) ? `${Number(period)}일` : period
}

// 상품명 꼬리표: 체험은 `[n일 체험]`, 구독은 `[월간 구독]`처럼 상품명 뒤에 자동으로 붙는다. 구매는 `[구매]`가 붙고, 구독·체험은 조건(주기·기간)이 아직 없으면 붙지 않는다.
export const catalogNameSuffix = (catalog: Pick<Catalog, 'salesType' | 'billingCycle' | 'trialPeriod'>) => {
  if (catalog.salesType === '구매') return '[구매]'
  if (catalog.salesType === '구독' && catalog.billingCycle) return `[${catalog.billingCycle} 구독]`
  if (catalog.salesType === '체험' && isTrialPeriodValid(catalog.trialPeriod)) return `[${Number(catalog.trialPeriod?.trim())}일 체험]`
  return ''
}

// 입력한 상품명에 직접 적은 꼬리표(`[…구독]`·`[…체험]`·`[구매]`)가 있으면 떼어 낸다.
export const stripCatalogNameSuffix = (name: string) => name.replace(/\s*\[[^\]]*(구독|체험|구매)\]\s*$/, '').trim()

// 등록되는 최종 상품명 = 입력한 상품명 + 꼬리표
export const catalogFullName = (name: string, catalog: Pick<Catalog, 'salesType' | 'billingCycle' | 'trialPeriod'>) => {
  const base = stripCatalogNameSuffix(name)
  const suffix = catalogNameSuffix(catalog)
  return suffix ? `${base} ${suffix}` : base
}

// 상품 유형이 조건까지 채워졌는지: 구독은 결제 주기, 체험은 체험 기간이 필요하다.
export const isSalesConditionComplete = (catalog: Catalog) =>
  catalog.salesType === '구매'
  || (catalog.salesType === '구독' && Boolean(catalog.billingCycle))
  || (catalog.salesType === '체험' && isTrialPeriodValid(catalog.trialPeriod))

// 구성 Feature의 의존관계 위반을 Feature별 안내 문구로 모은다(승인 화면·Lifecycle history의 구성 Feature 검증 표).
export const relationNotesByFeature = (issues: FeatureRelationIssue[]): Map<string, string[]> => {
  const notes = new Map<string, string[]>()
  issues.forEach((issue) => {
    const note = issue.type === 'REQUIRES' ? `${issue.targetFeatureId} 함께 구성 필요` : `${issue.targetFeatureId}와(과) 동시 구성 불가`
    new Set([issue.sourceFeatureId, issue.targetFeatureId]).forEach((featureId) => {
      notes.set(featureId, [...(notes.get(featureId) ?? []), note])
    })
  })
  return notes
}
