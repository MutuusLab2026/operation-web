import { catalogFullName, type Catalog } from '../domain/catalog'

// 데이터셋 v0.81의 Feature_Catalog에는 구독의 결제 주기와 체험 기간 열이 없다.
// 상품명 꼬리표([월간 구독]·[30일 체험])를 보이기 위해 필요한 값만 시연용으로 보완하고, 데이터셋 값과 섞이지 않게 여기에 따로 둔다.
// baseName: 이름에 기간이 이미 들어 있는 상품은 꼬리표를 뗀 상품명을 따로 적는다.
type SalesFixture = { billingCycle?: string; trialPeriod?: string; baseName?: string }

const CATALOG_SALES_FIXTURES: Record<string, SalesFixture> = {
  'CAT-00007': { billingCycle: '월간' },
  'CAT-00034': { billingCycle: '연간' },
  'CAT-00013': { billingCycle: '월간' },
  'CAT-00014': { billingCycle: '분기' },
  'CAT-00015': { billingCycle: '월간' },
  'CAT-00016': { billingCycle: '연간' },
  'CAT-00017': { trialPeriod: '30', baseName: '원격 주차 보조' },
  // 데이터셋의 `주말 체험`은 이틀로 본다(운영자 결정 2026-10-29).
  'CAT-00018': { trialPeriod: '2', baseName: '고속도로 주행 보조' },
}

// 데이터셋 상품에 보완 값과 꼬리표를 적용한다. 목록에 없는 상품은 보완 값 없이 꼬리표만 붙는다(구매 `[구매]`).
export const withSalesFixture = (catalog: Catalog): Catalog => {
  const fixture = CATALOG_SALES_FIXTURES[catalog.id] ?? {}
  const next = { ...catalog, billingCycle: fixture.billingCycle ?? catalog.billingCycle, trialPeriod: fixture.trialPeriod ?? catalog.trialPeriod }
  return { ...next, name: catalogFullName(fixture.baseName ?? catalog.name, next) }
}
