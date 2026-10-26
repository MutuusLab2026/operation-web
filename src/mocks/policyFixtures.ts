import { policySegmentsForCatalog, type Policy } from '../domain/policy'
import type { Catalog } from '../domain/catalog'
import { initialCatalogs } from './catalogFixtures'

// 정책은 데이터셋(v0.81)에 없다. 그래서 값은 두 가지로 나뉜다.
//  - 시연 정책 `PL-00025`: Figma Demo > Policy 상세 화면의 값. Catalog 정보는 데이터셋 CAT-00019 `Beginner Care Pass 1회 체험` 행의 값이다.
//  - 목록의 나머지 정책: 데이터셋 Catalog마다 하나씩 만든다. 정책명·Catalog·Owner·Tag·유효기간은 해당 Catalog의 값이고,
//    세그먼트는 상품 화면의 국가·차종·트림·상품명과 판매 유형으로 만든다.
// 상태(`미배포`/`배포완료`)는 Catalog Lifecycle이 RELEASED이면 `배포완료`로 둔다.

const DEMO_POLICY_ID = 'PL-00025'
// 정책 배포 승인자(데이터셋에 없어 시연용 값, Feature 승인자와 같은 사람으로 둔다. 운영자 요청 2026-10-19)
export const POLICY_APPROVER = '박지원 책임연구원'

const salesTypeLabel = (catalog: Catalog) => (catalog.salesType === '구독' ? '구독권' : catalog.salesType === '체험' ? '체험권' : '구매')

const featureFlagsFor = (catalog: Catalog, enabled: boolean) => (
  enabled ? Object.fromEntries(catalog.features.map((feature) => [feature.id, true])) : {}
)

const fromCatalog = (catalog: Catalog, index: number): Policy => {
  const deployed = catalog.lifecycle === 'RELEASED'
  return {
    id: `PL-${String(index + 1).padStart(5, '0')}`,
    name: `${catalog.name} ${salesTypeLabel(catalog)}`,
    deployState: deployed ? '배포완료' : '미배포',
    enabled: deployed,
    featureFlags: featureFlagsFor(catalog, deployed),
    approver: deployed ? POLICY_APPROVER : '--',
    deployedAt: deployed ? '2026-10-02' : '',
    catalogId: catalog.id,
    catalogName: catalog.name,
    catalogVersion: catalog.version,
    owner: catalog.owner,
    tags: catalog.tags,
    lifecycle: catalog.lifecycle,
    segments: policySegmentsForCatalog(catalog),
    provisionRule: '조건 충족 대상',
    provisionRate: 100,
    validFrom: catalog.validFrom,
    validTo: catalog.validTo,
  }
}

export const createInitialPolicies = (): Policy[] => {
  const demo: Policy = {
    id: DEMO_POLICY_ID,
    name: 'Beginner Care Pass 1회 체험권',
    deployState: '미배포',
    enabled: false,
    featureFlags: {},
    approver: '--',
    deployedAt: '',
    catalogId: 'CAT-00019',
    catalogName: 'Beginner Care Pass 1회 체험',
    catalogVersion: '1.0.0',
    owner: '선행상품기획팀',
    tags: ['care', 'safety', 'highway'],
    lifecycle: 'APPROVED',
    segments: policySegmentsForCatalog({ name: 'Beginner Care Pass 1회 체험', country: 'KR', vehicleModel: 'NX4 PE', trim: 'Premium', salesType: '체험' }),
    provisionRule: '조건 충족 대상',
    provisionRate: 100,
    validFrom: '2026-10-01',
    validTo: '2026-10-31',
  }
  return [...initialCatalogs.map(fromCatalog), demo].sort((a, b) => a.id.localeCompare(b.id))
}

