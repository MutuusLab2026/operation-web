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
  targetVersion?: string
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
  upgVc: string // 대표(첫 번째) UPG-VC. 데이터셋은 1건이다
  upgVcs?: string[] // 시연 중 등록한 Feature는 연결한 UPG-VC 전체를 그대로 보존한다
  country: string
  vehicleModel: string
  trim: string
  functions: BomFunctionLink[]
  controlPoints: string[]
  relations: BomRelation[]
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

// BOM ID는 `BOM-{5자리 숫자}`다(운영자 요청 2026-11-06, 사양서 `BL-`에서 변경). 접두어 판별·채번은 이 한 곳만 쓴다.
export const BOM_ID_PREFIX = 'BOM'
const BOM_ID_PATTERN = new RegExp(`^${BOM_ID_PREFIX}-(\\d+)$`)
// 발급된 BOM ID인지. 아직 발급 전인 Version은 빈 값이나 `-`다.
export const isBomId = (id?: string): id is string => Boolean(id) && BOM_ID_PATTERN.test(id as string)

// 새 BOM ID는 가장 큰 번호 다음 값을 쓴다. (BOM-{5자리 숫자})
export const getNextBaselineId = (existingIds: string[]) => {
  const max = existingIds.reduce((current, id) => {
    const match = BOM_ID_PATTERN.exec(id)
    return match ? Math.max(current, Number(match[1])) : current
  }, 0)
  return `${BOM_ID_PREFIX}-${String(max + 1).padStart(5, '0')}`
}
