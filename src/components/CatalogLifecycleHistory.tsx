import { useState } from 'react'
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
import { PRODUCT_USER } from '../mocks/userFixtures'
import { ApprovalSummary } from './ApprovalSummary'
import { CatalogApprovalProperties } from './CatalogApprovalReview'
import '../styles/featureApprovalReview.css'
import '../styles/catalogLifecycle.css'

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
  const [propsOpen, setPropsOpen] = useState(false)

  const effective = effectiveCatalogLifecycle(catalog)
  const terminal = effective === 'DEPRECATED' || effective === 'RETIRED'
  const effectiveRank = catalogLifecycleHistoryRank(effective)
  const limiters = catalogLifecycleLimiters(catalog.features)
  const releasedCount = catalog.features.filter((feature) => feature.lifecycle === 'RELEASED').length
  const maxReachable = catalog.features.length === 0
    ? '-'
    : limiters.length === 0
      ? 'RELEASED'
      : 'DEVELOPING'
  const transitionState = terminal ? effective : maxReachable

  const dateOf = (step: CatalogLifecycleHistoryStep) => {
    if (step === 'DEPRECATED' || step === 'RETIRED') return '-'
    if (step === 'APPROVED') return approvedAt ? formatDate(approvedAt) : '-'
    if (step === 'RELEASED') return releasedAt ? formatDate(releasedAt) : '-'
    return '-'
  }

  const ownerOf = (step: CatalogLifecycleHistoryStep) => {
    if (step === 'PROPOSED') return catalog.owner || '-'
    if (step === 'APPROVED' || step === 'RELEASED' || step === 'DEPRECATED') return DEFAULT_APPROVER
    if (step === 'RETIRED') return `시스템 · ${DEFAULT_APPROVER}`
    return '시스템(Catalog)'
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

      <div className="far-shell">
        <ApprovalSummary
          id={catalog.id}
          version={catalog.version}
          name={catalog.name}
          description={catalog.description}
          requesterName={PRODUCT_USER.name}
          requesterTeam={PRODUCT_USER.team}
          owner={catalog.owner || '-'}
          status={effective || '-'}
          requestedAt={undefined}
          current={effective || '-'}
        >
          <CatalogApprovalProperties catalog={catalog} open={propsOpen} onToggle={() => setPropsOpen((open) => !open)} />
        </ApprovalSummary>

        <section className="far-layout" aria-label="Catalog Lifecycle 이력">
          <section className="far-history" aria-labelledby="clh-history-title">
            <header className="far-history__head">
              <h2 id="clh-history-title">Lifecycle 이력</h2>
              <p>Catalog는 Gate를 판정하지 않고, 구성 Feature의 Lifecycle을 전이 조건으로 확인합니다.</p>
            </header>

            <div className="clh-table" role="table" aria-label="Catalog Lifecycle 이력">
              <div className="clh-row clh-row--head" role="row">
                <span role="columnheader">Lifecycle</span>
                <span role="columnheader">전이 기준</span>
                <span role="columnheader">담당자</span>
                <span role="columnheader">판정일</span>
                <span role="columnheader">상태</span>
              </div>
              {CATALOG_LIFECYCLE_HISTORY_ORDER.map((step, index) => {
                const reached = index <= effectiveRank
                const isCurrent = step === effective
                const owner = ownerOf(step)
                const judgedAt = reached ? dateOf(step) : '-'

                return (
                  <div
                    key={step}
                    role="row"
                    className={`clh-row${reached ? '' : ' clh-row--pending'}${isCurrent ? ' clh-row--current' : ''}`}
                  >
                    <span className="clh-row__step" role="cell">
                      <span className={`cl-status-pill clh-row__pill ${statusModifier(step)}`}>{step}</span>
                    </span>
                    <span className="clh-row__criterion" role="cell">{STEP_CRITERIA[step]}</span>
                    <span className="clh-row__owner" role="cell">{owner}</span>
                    <span className="clh-row__date" role="cell">{judgedAt}</span>
                    <span className="clh-row__status" role="cell">
                      <span className={`far-status ${reached ? 'far-status--pass' : 'far-status--muted'}`}>
                        {isCurrent ? '현재' : reached ? 'Pass' : '예정'}
                      </span>
                    </span>
                  </div>
                )
              })}
            </div>
          </section>

          <aside className="far-side">
            <section className="far-card clh-card" aria-labelledby="clh-feature-title">
              <header className="clh-card__head">
                <h2 id="clh-feature-title">구성 Feature 상태</h2>
                <p className="clh-card__meta">전체 {catalog.features.length} · RELEASED {releasedCount}</p>
              </header>

              {catalog.features.length > 0 ? (
                <ul className="clh-feature-list">
                  {catalog.features.map((feature) => {
                    const released = feature.lifecycle === 'RELEASED'
                    return (
                      <li className="clh-feature" key={`${feature.id}-${feature.version}`}>
                        <span className="clh-feature__id">{feature.id}</span>
                        <span className={`cl-status-pill clh-feature__chip ${statusModifier(feature.lifecycle)}`}>
                          {feature.lifecycle || '-'}
                        </span>
                        <span className={`far-status clh-feature__flag ${released ? 'far-status--pass' : 'far-status--muted'}`}>
                          {released ? 'RELEASED' : '미출시'}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              ) : (
                <p className="far-empty">구성 Feature가 없습니다.</p>
              )}
            </section>

            <section className="far-card clh-card" aria-labelledby="clh-transition-title">
              <header className="clh-card__head">
                <h2 id="clh-transition-title">전이 가능 상태</h2>
              </header>
              <div className="clh-transition">
                <span className={`cl-status-pill clh-transition__pill ${statusModifier(transitionState)}`}>
                  {transitionState || '-'}
                </span>
              </div>
              {!terminal && limiters.length > 0 && (
                <p className="cl-constraint clh-limit">
                  {limiters.slice(0, 3).map((feature) => `${feature.id}(${feature.lifecycle})`).join(', ')}
                  {limiters.length > 3 ? ` 외 ${limiters.length - 3}건` : ''}이 RELEASED가 아니어서
                  Catalog는 최대 DEVELOPING까지 진행할 수 있습니다.
                </p>
              )}
            </section>
          </aside>
        </section>
      </div>
    </main>
  )
}
