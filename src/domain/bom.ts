export type BomRelationType = 'REQUIRES' | 'EXCLUDES'

export type BomFunctionLink = {
  functionId: string
  functionName: string
  swId: string
  swVersion: string
  controllerPartNo: string
  purpose?: string
}

export type BomRelation = {
  type: BomRelationType
  targetFeatureId: string
}

export type BomItem = {
  baselineId: string
  featureId: string
  featureName: string
  featureDescription: string
  version: string
  lifecycle: string
  owner: string
  tags: string[]
  asil: string
  requirementId?: string
  upgNo?: string
  upgVc: string
  country: string
  vehicleModel: string
  trim: string
  functions: BomFunctionLink[]
  controlPoints: string[]
  relations: BomRelation[]
}

export type BomFilters = {
  query: string
  owner: string
  tag: string
  lifecycle: string
}

export const DEFAULT_BOM_FILTERS: BomFilters = {
  query: '',
  owner: '',
  tag: '',
  lifecycle: '',
}

export const BOM_LIFECYCLES = [
  'PROPOSED',
  'APPROVED',
  'DEVELOPING',
  'VERIFIED',
  'RELEASED',
  'DEPRECATED',
  'RETIRED',
] as const

export const filterBomItems = (items: BomItem[], filters: BomFilters) => {
  const query = filters.query.trim().toLowerCase()
  const tag = filters.tag.trim().replace(/^#/, '').toLowerCase()

  return items.filter((item) => {
    const matchesQuery = !query || [
      item.featureId,
      item.featureName,
      item.featureDescription,
      item.baselineId,
      item.version,
      item.owner,
    ].join(' ').toLowerCase().includes(query)
    const matchesOwner = !filters.owner || item.owner === filters.owner
    const matchesTag = !tag || item.tags.some((value) => value.toLowerCase().includes(tag))
    const matchesLifecycle = !filters.lifecycle || item.lifecycle === filters.lifecycle
    return matchesQuery && matchesOwner && matchesTag && matchesLifecycle
  })
}

// Figma BOM 목록 필터: Owner·Lifecycle·Tag를 여러 개 선택할 수 있다.
export type BomListFilters = {
  query: string
  owners: string[]
  lifecycles: string[]
  tags: string[]
}

export const DEFAULT_BOM_LIST_FILTERS: BomListFilters = { query: '', owners: [], lifecycles: [], tags: [] }

export const filterBomList = (items: BomItem[], filters: BomListFilters) => {
  const query = filters.query.trim().toLowerCase()
  return items.filter((item) => {
    const matchesQuery = !query || [item.featureId, item.baselineId, item.featureName].join(' ').toLowerCase().includes(query)
    const matchesOwner = !filters.owners.length || filters.owners.includes(item.owner)
    const matchesLifecycle = !filters.lifecycles.length || filters.lifecycles.includes(item.lifecycle)
    const matchesTag = !filters.tags.length || filters.tags.some((tag) => item.tags.includes(tag))
    return matchesQuery && matchesOwner && matchesLifecycle && matchesTag
  })
}

// 새 Baseline ID는 가장 큰 번호 다음 값을 쓴다. (BL-{5자리 숫자})
export const getNextBaselineId = (existingIds: string[]) => {
  const max = existingIds.reduce((current, id) => {
    const match = /^BL-(\d+)$/.exec(id)
    return match ? Math.max(current, Number(match[1])) : current
  }, 0)
  return `BL-${String(max + 1).padStart(5, '0')}`
}
