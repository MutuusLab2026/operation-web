import type { Policy, PolicySegment } from '../domain/policy'
import type { Catalog } from '../domain/catalog'
import { initialCatalogs } from './catalogFixtures'

// 정책은 데이터셋(v0.81)에 없다. 그래서 값은 두 가지로 나뉜다.
//  - 시연 정책 `PL-00025`: Figma Demo > Policy 상세 화면의 값. Catalog 정보는 데이터셋 CAT-00019 `Beginner Care Pass 1회 체험` 행의 값이다.
//  - 목록의 나머지 정책: 데이터셋 Catalog마다 하나씩 만든다. 정책명·Catalog·Owner·Tag·유효기간은 해당 Catalog의 값이고,
//    세그먼트·정책 유형·활성화 비율은 Figma 시안에 한 종류만 있어 시연 정책의 값을 그대로 쓴다.
// 상태(`미배포`/`배포완료`)는 Catalog Lifecycle이 RELEASED이면 `배포완료`로 둔다.

const SAMPLE_SEGMENTS: PolicySegment[] = [
  { type: '고객 유형', item: '고객 연령대', operator: '≤', value: '29' },
  { type: '고객 유형', item: '고객 구분', operator: '=', value: '개인' },
  { type: '차량 정보', item: '차량 구매 이력', operator: '=', value: 'false' },
  { type: '차량 정보', item: '차량 구매일', operator: '≥', value: '2026-07-10' },
  { type: '서비스 이용', item: '체험권 보유 여부', operator: '≠', value: 'Beginner Care Pass 구매' },
]

const DEMO_POLICY_ID = 'PL-00025'
const APPROVER = '김현대 책임연구원'

const salesTypeLabel = (catalog: Catalog) => (catalog.salesType === '구독' ? '구독권' : catalog.salesType === '체험' ? '체험권' : '구매')

const fromCatalog = (catalog: Catalog, index: number): Policy => ({
  id: `PL-${String(index + 1).padStart(5, '0')}`,
  name: `${catalog.name} ${salesTypeLabel(catalog)}`,
  deployState: catalog.lifecycle === 'RELEASED' ? '배포완료' : '미배포',
  approver: catalog.lifecycle === 'RELEASED' ? APPROVER : '--',
  deployedAt: catalog.lifecycle === 'RELEASED' ? '2026-10-02' : '',
  catalogId: catalog.id,
  catalogName: catalog.name,
  catalogVersion: catalog.version,
  owner: catalog.owner,
  tags: catalog.tags,
  lifecycle: catalog.lifecycle,
  segments: SAMPLE_SEGMENTS,
  policyType: catalog.salesType === '체험' ? '체험' : catalog.salesType,
  policyDetail: catalog.salesType === '체험' ? '횟수형 : 1회' : '-',
  provisionRule: '조건 충족 대상',
  provisionRate: 100,
  validFrom: catalog.validFrom,
  validTo: catalog.validTo,
})

export const createInitialPolicies = (): Policy[] => {
  const demo: Policy = {
    id: DEMO_POLICY_ID,
    name: 'Beginner Care Pass 1회 체험권',
    deployState: '미배포',
    approver: '--',
    deployedAt: '',
    catalogId: 'CAT-00019',
    catalogName: 'Beginner Care Pass 1회 체험',
    catalogVersion: '1.0.0',
    owner: '선행상품기획팀',
    tags: ['care', 'safety', 'highway'],
    lifecycle: 'APPROVED',
    segments: SAMPLE_SEGMENTS,
    policyType: '체험',
    policyDetail: '횟수형 : 1회',
    provisionRule: '조건 충족 대상',
    provisionRate: 100,
    validFrom: '2026-09-22',
    validTo: '2027-08-31',
  }
  return [...initialCatalogs.map(fromCatalog), demo].sort((a, b) => a.id.localeCompare(b.id))
}

// Figma의 배포 완료 화면에 표시된 날짜. Mock 모드는 같은 입력에 같은 결과를 내야 하므로 고정값을 쓴다.
export const POLICY_DEPLOYED_DATE = '2026-10-02'
export const DEMO_POLICY = DEMO_POLICY_ID
