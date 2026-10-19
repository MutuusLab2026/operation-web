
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

export const getNextCatalogId = (catalogs: Catalog[]) => {
  const maxNumericId = catalogs.reduce((max, catalog) => {
    const match = /^CAT-(\d+)$/.exec(catalog.id)
    return match ? Math.max(max, Number(match[1])) : max
  }, 0)

  return `CAT-${String(maxNumericId + 1).padStart(5, '0')}`
}

