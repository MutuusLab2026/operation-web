export type Screen = 'list' | 'create' | 'detail'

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
  salesType: SalesType
  owner: string
  lifecycle: LifecycleState
  catalogType: CatalogType
  validFrom: string
  validTo: string
  features: Feature[]
}

export type CatalogSearchField = 'all' | 'id' | 'name'
export type CatalogListFilters = {
  field: CatalogSearchField
  query: string
  catalogType: CatalogType | 'all'
  lifecycle: LifecycleState | 'all'
}

export type RelationIssueSeverity = 'warning' | 'error'
export type FeatureRelationIssue = {
  key: string
  severity: RelationIssueSeverity
  type: FeatureRelationType
  sourceFeatureId: string
  targetFeatureId: string
}

export const LIFECYCLE_OPTIONS: Exclude<LifecycleState, ''>[] = [
  'PROPOSED',
  'DEVELOPING',
  'VERIFIED',
  'APPROVED',
  'RELEASED',
  'DEPRECATED',
  'RETIRED',
]

// Catalog Lifecycle 전이 흐름. optional은 거치지 않을 수 있는 단계, enabled=false는 표시만 하고 데모에서 진행하지 않는 단계.
export const CATALOG_LIFECYCLE_FLOW: { state: Exclude<LifecycleState, ''>; optional?: boolean; enabled: boolean }[] = [
  { state: 'PROPOSED', enabled: true },
  { state: 'APPROVED', enabled: true },
  { state: 'DEVELOPING', optional: true, enabled: true },
  { state: 'VERIFIED', enabled: true },
  { state: 'RELEASED', enabled: true },
  { state: 'DEPRECATED', enabled: false },
  { state: 'RETIRED', enabled: false },
]

// 승인 버튼으로 진행할 수 있는 시작 단계: RELEASED 이전 단계만 해당한다.
export const canApproveCatalog = (lifecycle: LifecycleState) => {
  const index = CATALOG_LIFECYCLE_FLOW.findIndex((stage) => stage.state === lifecycle)
  const releasedIndex = CATALOG_LIFECYCLE_FLOW.findIndex((stage) => stage.state === 'RELEASED')
  return index >= 0 && index < releasedIndex
}

// 상품 Tag 표기 규칙: 앞의 #과 공백을 정리하고 소문자·하이픈(kebab-case)으로 통일한다. (데이터셋 Tag 표기와 동일)
export const normalizeTag = (text: string) => text.trim().replace(/^#+/, '').trim().toLowerCase().replace(/\s+/g, '-')

// 신규 Catalog 상품은 항상 이 값으로 시작한다. 등록 화면에서 선택할 수 없다.
export const NEW_CATALOG_LIFECYCLE: LifecycleState = 'PROPOSED'
export const NEW_CATALOG_VERSION = '1.0.0'

export const DEFAULT_CATALOG_FILTERS: CatalogListFilters = {
  field: 'all',
  query: '',
  catalogType: 'all',
  lifecycle: 'all',
}

export const isCatalogBaseComplete = (catalog: Catalog) =>
  Boolean(
    catalog.name.trim()
      && catalog.country.trim()
      && catalog.vehicleModel.trim()
      && catalog.trim.trim()
      && catalog.catalogType,
  )

export const isValidDateRange = (catalog: Catalog) =>
  Boolean(catalog.validFrom && catalog.validTo && catalog.validFrom <= catalog.validTo)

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

export const hasBlockingRelationIssue = (features: Feature[]) =>
  getFeatureRelationIssues(features).some((issue) => issue.severity === 'error')

export const isCatalogReadyToSave = (catalog: Catalog) =>
  Boolean(
    isCatalogBaseComplete(catalog)
      && catalog.description.trim()
      && catalog.version.trim()
      && catalog.tags.length
      && catalog.salesType
      && catalog.owner.trim()
      && catalog.lifecycle
      && isValidDateRange(catalog)
      && catalog.features.length
      && !hasBlockingRelationIssue(catalog.features),
  )

export const getNextCatalogId = (catalogs: Catalog[]) => {
  const maxNumericId = catalogs.reduce((max, catalog) => {
    const match = /^CAT-(\d+)$/.exec(catalog.id)
    return match ? Math.max(max, Number(match[1])) : max
  }, 0)

  return `CAT-${String(maxNumericId + 1).padStart(5, '0')}`
}

export const filterCatalogs = (catalogs: Catalog[], filters: CatalogListFilters) => {
  const query = filters.query.trim().toLowerCase()

  return catalogs.filter((catalog) => {
    const searchable = filters.field === 'id'
      ? catalog.id
      : filters.field === 'name'
        ? catalog.name
        : [
            catalog.id,
            catalog.name,
            catalog.country,
            catalog.vehicleModel,
            catalog.trim,
            catalog.catalogType,
            catalog.salesType,
            catalog.owner,
            catalog.lifecycle,
            catalog.tags.join(' '),
          ].join(' ')

    const matchesQuery = !query || searchable.toLowerCase().includes(query)
    const matchesType = filters.catalogType === 'all' || catalog.catalogType === filters.catalogType
    const matchesLifecycle = filters.lifecycle === 'all' || catalog.lifecycle === filters.lifecycle

    return matchesQuery && matchesType && matchesLifecycle
  })
}

export const formatFeatureRelation = (feature: Feature) => {
  if (!feature.relations.length) return '의존관계 없음'
  return feature.relations.map((relation) => `${relation.type} → ${relation.targetFeatureId}`).join(', ')
}

// Figma Catalog 목록 필터: 국가·차종·Lifecycle·Tag를 여러 개 선택할 수 있다.
export type CatalogBrowseFilters = {
  query: string
  countries: string[]
  vehicleModels: string[]
  lifecycles: string[]
  tags: string[]
}

export const DEFAULT_CATALOG_BROWSE_FILTERS: CatalogBrowseFilters = {
  query: '',
  countries: [],
  vehicleModels: [],
  lifecycles: [],
  tags: [],
}

export const filterCatalogBrowse = (catalogs: Catalog[], filters: CatalogBrowseFilters) => {
  const query = filters.query.trim().toLowerCase()
  return catalogs.filter((catalog) => {
    const matchesQuery = !query || `${catalog.id} ${catalog.name}`.toLowerCase().includes(query)
    const matchesCountry = !filters.countries.length || filters.countries.includes(catalog.country)
    const matchesModel = !filters.vehicleModels.length || filters.vehicleModels.includes(catalog.vehicleModel)
    const matchesLifecycle = !filters.lifecycles.length || filters.lifecycles.includes(catalog.lifecycle)
    const matchesTag = !filters.tags.length || filters.tags.some((tag) => catalog.tags.includes(tag))
    return matchesQuery && matchesCountry && matchesModel && matchesLifecycle && matchesTag
  })
}
