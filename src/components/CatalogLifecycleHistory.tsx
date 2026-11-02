import { useState } from 'react'
import { Breadcrumb } from './ui'
import { useBomNav } from '../bomNav'
import {
  catalogProgressStage,
  effectiveCatalogLifecycle,
  getFeatureRelationIssues,
  type Catalog,
} from '../domain/catalog'
import { PRODUCT_USER } from '../mocks/userFixtures'
import type { ApprovalResultView } from '../domain/approvalResult'
import { ApprovalSummary } from './ApprovalSummary'
import { CatalogApprovalProperties, CatalogConditionsCard, CatalogFeatureValidationCard, type CatalogFeatureRow } from './CatalogApprovalReview'
import '../styles/featureApprovalReview.css'
import '../styles/catalogLifecycle.css'

const formatDate = (value?: string) => {
  if (!value || value === '-') return '-'
  const iso = /^(\d{4}-\d{2}-\d{2})/.exec(value)?.[1]
  return iso ? iso.replace(/-/g, '.') : value
}

export function CatalogLifecycleHistoryPage({ catalog, history, origin = 'catalog', onBack, onOpenList, onOpenDetail }: {
  catalog: Catalog
  history?: ApprovalResultView[]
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
  const bomNav = useBomNav()
  // 승인 상세와 같은 구성 Feature 검증·변경 조건(진행 가능 단계는 종료 상태면 그 상태)
  const relationIssues = getFeatureRelationIssues(catalog.features)
  const issuesByFeature = new Map<string, string[]>()
  relationIssues.forEach((issue) => {
    const note = issue.type === 'REQUIRES' ? `${issue.targetFeatureId} 함께 구성 필요` : `${issue.targetFeatureId}와(과) 동시 구성 불가`
    new Set([issue.sourceFeatureId, issue.targetFeatureId]).forEach((featureId) => {
      issuesByFeature.set(featureId, [...(issuesByFeature.get(featureId) ?? []), note])
    })
  })
  const featureRows: CatalogFeatureRow[] = catalog.features.map((feature) => ({
    id: feature.id,
    version: feature.version,
    state: feature.lifecycle,
    issues: issuesByFeature.get(feature.id) ?? [],
    bomId: bomNav?.baselineOf(feature.id, feature.version) ?? '-',
  }))
  const transitionState = terminal ? effective : catalogProgressStage(catalog.features.map((feature) => feature.lifecycle))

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
          requesterLabel="등록자"
          requestedLabel="등록일"
          requestedValue={catalog.registeredAt ? formatDate(catalog.registeredAt) : '-'}
          owner={catalog.owner || '-'}
          status={effective || '-'}
          requestedAt={undefined}
          current={effective || '-'}
          history={history}
        >
          <CatalogApprovalProperties catalog={catalog} open={propsOpen} onToggle={() => setPropsOpen((open) => !open)} />
        </ApprovalSummary>

        <div className="car-layout" aria-label="Catalog Lifecycle history">
          <div className="car-main">
            <header className="car-head">
              <h2 className="car-heading">상품 승인 검증</h2>
              <p className="car-subtitle">구성 Feature와 의존관계 검증 결과를 확인한 후 Lifecycle을 변경하세요</p>
            </header>
            <CatalogFeatureValidationCard rows={featureRows} />
          </div>
          <aside className="car-sidebar" aria-label="Lifecycle 전이 조건">
            <CatalogConditionsCard featureCount={catalog.features.length} relationOk={relationIssues.length === 0} stage={transitionState || '-'} />
          </aside>
        </div>
      </div>
    </main>
  )
}
