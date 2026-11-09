import { policySegmentsForCatalog, type Policy } from '../domain/policy'
import type { Catalog, Feature } from '../domain/catalog'
import { availableFeatures, defaultValidity, initialCatalogs } from './catalogFixtures'
import { DEMO_FEATURE_DESCRIPTION, DEMO_FEATURE_ID, DEMO_FEATURE_NAME, DEMO_FEATURE_TAGS, DEMO_FEATURE_VERSION } from './registryFixtures'
import { FEATURE_USER } from './userFixtures'

// 정책은 데이터셋(v0.81)에 없다. 그래서 값은 두 가지로 나뉜다.
//  - 시연 정책 `PL-00025`: Figma Demo > Policy 상세 화면의 값. Catalog 정보는 데이터셋 CAT-00019 행의 값이고, 상품명은 등록 때 붙는 꼬리표를 포함해 `Beginner Care Pass [1일 체험]`이다.
//  - 목록의 나머지 정책: 데이터셋 Catalog마다 하나씩 만든다. 정책명·Catalog·Owner·Tag·유효기간은 해당 Catalog의 값이고,
//    세그먼트는 상품 화면의 국가·차종·트림·상품명과 판매 유형으로 만든다.
// 상태(`미배포`/`배포완료`)는 Catalog Lifecycle이 RELEASED이면 `배포완료`로 둔다.

const DEMO_POLICY_ID = 'PL-00025'
// 시연 상품(CAT-00019)을 구성하기 전에 정책에 보이는 구성 Feature 기본값: 시연 Feature(FEAT-00022)와 데이터셋의 FEAT-00023·FEAT-00024
const demoDefaultFeatures = (): Feature[] => [
  // 시연 Feature는 등록 전에도 구성 Feature 탭에 값이 채워져 보인다(Owner는 Feature 작성자의 팀, 설명·Tag는 시연용 기본값).
  { id: DEMO_FEATURE_ID, name: DEMO_FEATURE_NAME, description: DEMO_FEATURE_DESCRIPTION, country: 'KR', vehicleModel: 'NX4 PE', trim: 'Premium', version: DEMO_FEATURE_VERSION, lifecycle: 'APPROVED', owner: FEATURE_USER.team, tags: DEMO_FEATURE_TAGS, controlPoints: [], relations: [] },
  ...availableFeatures.filter((feature) => feature.id === 'FEAT-00023' || feature.id === 'FEAT-00024'),
]
// 정책 배포 승인자(데이터셋에 없어 별도 시연용 값으로 둔다. 운영자 요청 2026-10-19)
export const POLICY_APPROVER = '박지원 책임연구원'

// 정책명은 `국가 + 배포 비율`이다(전체는 `100% 배포`, 단계 배포는 `단계 배포 30%`). 상품명은 목록의 상품명 열과 상세 제목 아래에 따로 보이므로 되풀이하지 않고, 체험 여부도 상품명 꼬리표로 드러난다.
const policyNameFor = (catalog: Catalog) => `${catalog.country} 100% 배포`

const featureFlagsFor = (catalog: Catalog, enabled: boolean) => (
  enabled ? Object.fromEntries(catalog.features.map((feature) => [feature.id, true])) : {}
)

const fromCatalog = (catalog: Catalog, index: number): Policy => {
  const deployed = catalog.lifecycle === 'RELEASED'
  return {
    id: `PL-${String(index + 1).padStart(5, '0')}`,
    name: policyNameFor(catalog),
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
    name: 'KR 100% 배포',
    deployState: '미배포',
    enabled: false,
    featureFlags: {},
    defaultFeatures: demoDefaultFeatures(),
    approver: '--',
    deployedAt: '',
    catalogId: 'CAT-00019',
    catalogName: 'Beginner Care Pass [1일 체험]',
    catalogVersion: '1.0.0',
    owner: '선행상품기획팀',
    tags: ['care', 'safety', 'highway'],
    // 정책 화면은 상품의 실제 상태와 관계없이 RELEASED로 보인다(임시 처리). 상품 등록 전 기본값도 같게 둔다.
    lifecycle: 'RELEASED',
    segments: policySegmentsForCatalog({ name: 'Beginner Care Pass [1일 체험]', country: 'KR', vehicleModel: 'NX4 PE', trim: 'Premium', salesType: '체험', tags: ['care', 'safety', 'highway'], description: '' }),
    provisionRule: '조건 충족 대상',
    provisionRate: 100,
    // 시연 상품을 등록하기 전에 보이는 유효기간. 등록하면 그 상품의 유효기간을 따른다.
    ...defaultValidity(),
  }
  // 한 상품에 정책이 여러 개 붙을 수 있음을 보이기 위해 CAT-00013에는 단계 배포 정책을 하나 더 둔다.
  const phased = initialCatalogs.find((catalog) => catalog.id === 'CAT-00013')
  const extra: Policy[] = phased
    ? [{ ...fromCatalog(phased, 25), id: 'PL-00026', name: `${phased.country} 단계 배포 30%`, deployState: '미배포', enabled: false, featureFlags: {}, approver: '--', deployedAt: '', provisionRate: 30 }]
    : []
  return [...initialCatalogs.map(fromCatalog), demo, ...extra].sort((a, b) => a.id.localeCompare(b.id))
}

