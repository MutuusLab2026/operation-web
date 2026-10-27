import { Breadcrumb } from './ui'
import {
  CATALOG_LIFECYCLE_HISTORY_ORDER,
  catalogLifecycleHistoryRank,
  catalogLifecycleLimiters,
  effectiveCatalogLifecycle,
  type Catalog,
  type CatalogLifecycleHistoryStep,
} from '../domain/catalog'
import { DEFAULT_APPROVER } from '../mocks/figmaFixtures'

// Catalog에는 Gate가 없다. 각 단계의 전이 조건만 보여 주고, 구성 Feature의 Lifecycle이
// 그 조건을 제한하는 경우에는 제한 Feature를 함께 밝힌다.
const STEP_CRITERIA: Record<CatalogLifecycleHistoryStep, string> = {
  PROPOSED: '상품 등록·구성 검토',
  APPROVED: '상품 구성 승인',
  DEVELOPING: '구성 Feature 출시 대기',
  VERIFIED: '구성 Feature 전체 RELEASED + 상품 검증 완료',
  RELEASED: '고객 출시 승인',
  DEPRECATED: '제공 종료 결정 또는 구성 Feature DEPRECATED · 신규 판매 중단',
  RETIRED: '유효 종료일 경과 · 제공 종료(이력 보존)',
}

const formatDate = (value?: string) => {
  if (!value || value === '-') return '-'
  const iso = /^(\d{4}-\d{2}-\d{2})/.exec(value)?.[1]
  return iso ? iso.replace(/-/g, '.') : value
}

const statusModifier = (state: string) => {
  switch (state) {
    case 'PROPOSED': return 'is-proposed'
    case 'APPROVED': return 'is-approved'
    case 'DEVELOPING': return 'is-developing'
    case 'VERIFIED': return 'is-verified'
    case 'RELEASED': return 'is-released'
    case 'DEPRECATED': return 'is-deprecated'
    case 'RETIRED': return 'is-retired'
    default: return 'is-default'
  }
}

export function CatalogLifecycleHistoryPage({ catalog, approvedAt, releasedAt, origin = 'catalog', onBack, onOpenList, onOpenDetail }: {
  catalog: Catalog
  approvedAt?: string
  releasedAt?: string
  origin?: 'catalog' | 'approval'
  onBack: () => void
  onOpenList: () => void
  onOpenDetail: () => void
}) {
  const effective = effectiveCatalogLifecycle(catalog)
  const terminal = effective === 'DEPRECATED' || effective === 'RETIRED'
  const effectiveRank = catalogLifecycleHistoryRank(effective)
  const limiters = catalogLifecycleLimiters(catalog.features)

  const dateOf = (step: CatalogLifecycleHistoryStep) => {
    if (step === 'DEPRECATED' || step === 'RETIRED') return '-'
    if (step === 'APPROVED') return approvedAt ? formatDate(approvedAt) : '-'
    if (step === 'RELEASED') return releasedAt ? formatDate(releasedAt) : '-'
    return '-'
  }

  return (
    <main className="fp-main narrow">
      <Breadcrumb
        onBack={onBack}
        items={origin === 'approval'
          ? [
            { label: 'MY APPROVAL', onClick: onOpenList },
            { label: 'Catalog 상세', onClick: onOpenDetail },
            { label: 'Lifecycle history' },
          ]
          : [
            { label: 'Catalog', onClick: onOpenList },
            { label: 'Catalog 상세', onClick: onOpenDetail },
            { label: 'Lifecycle history' },
          ]}
      />

      <header className="lh-page-head">
        <div className="lh-page-title">
          <span className="lh-page-id">{catalog.id}</span>
          <span className="lh-page-ver">v {catalog.version}</span>
        </div>
        <h1 className="lh-page-name">{catalog.name}</h1>
        <p className="lh-page-status">
          <span className="label">Status</span>
          <span className={`lh-current cl-status-pill ${statusModifier(effective)}`}>{effective || '-'}</span>
        </p>
      </header>

      <section className="lh-page-card cl-page-card" aria-label="Catalog Lifecycle history">
        <p className="cl-note">
          Catalog는 Gate를 다시 판정하지 않고, 구성 Feature의 Lifecycle을 전이 조건으로 확인합니다.
        </p>
        {!terminal && limiters.length > 0 && (
          <p className="cl-constraint">
            구성 Feature {limiters.map((feature) => `${feature.id}(${feature.lifecycle})`).join(', ')}이 RELEASED 전이라
            Catalog는 최대 DEVELOPING까지 진행할 수 있습니다.
          </p>
        )}

        <table className="lh-table lh-table-page cl-table">
          <colgroup>
            <col className="cl-col-step" />
            <col className="cl-col-criterion" />
            <col className="cl-col-owner" />
            <col className="cl-col-date" />
            <col className="cl-col-status" />
          </colgroup>
          <thead>
            <tr>
              <th>Step</th>
              <th>기준</th>
              <th>담당자</th>
              <th>판정일</th>
              <th>상태</th>
            </tr>
          </thead>
          <tbody>
            {CATALOG_LIFECYCLE_HISTORY_ORDER.map((step, index) => {
              const reached = index <= effectiveRank
              const owner = step === 'PROPOSED'
                ? (catalog.owner || '-')
                : step === 'APPROVED' || step === 'RELEASED' || step === 'DEPRECATED'
                  ? DEFAULT_APPROVER
                  : step === 'RETIRED'
                    ? `시스템 · ${DEFAULT_APPROVER}`
                    : '시스템(Catalog)'
              return (
                <tr key={step} className={`lh-row lh-row-life${reached ? '' : ' pending'}`}>
                  <td>
                    <div className="lh-step">
                      <span className={`lh-badge life${reached ? '' : ' pending'}`}>Lifecycle</span>
                      <span className="lh-step-name">{step}</span>
                    </div>
                  </td>
                  <td>{STEP_CRITERIA[step]}</td>
                  <td>{owner}</td>
                  <td>{reached ? dateOf(step) : '-'}</td>
                  <td><span className={`lh-status ${reached ? 'pass' : 'pending'}`}>{reached ? 'Pass' : '예정'}</span></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </section>
    </main>
  )
}
