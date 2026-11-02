import '../styles/catalogApprovalReview.css'
import { useState } from 'react'
import { BomLink, Modal, TagChips } from '../components/ui'
import { useBomNav } from '../bomNav'
import { CATALOG_COMPOSABLE_FEATURE_STATES, getFeatureRelationIssues, trialPeriodLabel, type Catalog, type LifecycleState } from '../domain/catalog'
import { PRODUCT_USER } from '../mocks/userFixtures'
import { ApprovalDecisionPanel, RejectConfirmModal } from './ApprovalDecision'
import type { ApprovalResultView } from '../domain/approvalResult'
import { ApprovalSummary } from './ApprovalSummary'

export type CatalogApprovalFeature = { id: string; name: string; state: string }

// 구성 Feature 검증 표의 한 줄(승인 상세와 Lifecycle history가 같이 쓴다)
export type CatalogFeatureRow = { id: string; version: string; state: string; bomId: string; issues: string[] }

export function CatalogFeatureValidationCard({ rows }: { rows: CatalogFeatureRow[] }) {
  return (
    <section className="car-validation-card" aria-labelledby="car-composition-title">
      <h3 className="car-card-title" id="car-composition-title">구성 Feature 검증</h3>
      <div className="car-table-wrap">
        <table className="car-feature-table">
          <thead>
            <tr>
              <th scope="col">BOM ID</th>
              <th scope="col">Feature ID</th>
              <th scope="col">Version</th>
              <th scope="col">Lifecycle</th>
              <th scope="col">의존관계 검증</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td className="car-table-empty" colSpan={5}>구성 Feature가 없습니다.</td>
              </tr>
            ) : rows.map(({ id, version, state, issues, bomId }) => (
              <tr key={`${id}-${version}`}>
                <td><BomLink baselineId={bomId === '-' ? undefined : bomId}>{bomId}</BomLink></td>
                <td>{id}</td>
                <td>{version || '-'}</td>
                <td className="car-lifecycle">{state || '-'}</td>
                <td>
                  <span className={statusClass(issues.length === 0)}>
                    {issues.length === 0 ? '통과' : '확인 필요'}
                  </span>
                  {issues.map((note, index) => (
                    <span className="car-relation-note" key={`${note}-${index}`}>{note}</span>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export function CatalogConditionsCard({ featureCount, relationOk, stage, stageNote }: { featureCount: number; relationOk: boolean; stage: string; stageNote?: string }) {
  return (
    <section className="car-side-card" aria-labelledby="car-conditions-title">
      <h3 className="car-side-title" id="car-conditions-title">Lifecycle 전이 조건</h3>
      <dl className="car-condition-list">
        <div className="car-condition-row">
          <dt className="car-condition-label">구성 Feature</dt>
          <dd className="car-condition-count">{featureCount}건</dd>
        </div>
        <div className="car-condition-row">
          <dt className="car-condition-label">의존관계 검증</dt>
          <dd className={statusClass(relationOk)}>{relationOk ? '통과' : '확인'}</dd>
        </div>
        <div className="car-condition-row car-condition-row--stage">
          <dt className="car-condition-label">진행 가능 단계</dt>
          <dd className="car-condition-stage">
            {stage}
            {stageNote && <span className="car-condition-note">{stageNote}</span>}
          </dd>
        </div>
      </dl>
    </section>
  )
}

const statusClass = (pass: boolean) => `car-status ${pass ? 'car-status-pass' : 'car-status-warn'}`

const ChevronIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <path d="m3 5 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export function CatalogApprovalProperties({ catalog, open, onToggle }: { catalog: Catalog; open: boolean; onToggle: () => void }) {
  return (
    <section className="lgw-props">
      {!open && (
        <button type="button" className="lgw-props-open" aria-expanded={false} onClick={onToggle}>
          상품 속성 <span className="lgw-props-chev"><ChevronIcon /></span>
        </button>
      )}
      {open && (
        <div className="lgw-props-body">
          <div className="car-props-grid">
            <section className="lgw-prop-card">
              <h4>상품 정보</h4>
              <dl className="car-prop-list">
                <div className="car-prop-row"><dt>상품 유형</dt><dd>{catalog.catalogType || '-'}</dd></div>
                <div className="car-prop-row"><dt>판매 유형</dt><dd>{catalog.salesType || '-'}</dd></div>
                <div className="car-prop-row"><dt>결제 주기</dt><dd>{catalog.billingCycle || '-'}</dd></div>
                <div className="car-prop-row"><dt>체험 기간</dt><dd>{trialPeriodLabel(catalog.trialPeriod)}</dd></div>
                <div className="car-prop-row"><dt>Tag</dt><dd><span className="car-prop-tags"><TagChips tags={catalog.tags} /></span></dd></div>
              </dl>
            </section>
            <div className="car-props-stack">
              <section className="lgw-prop-card">
                <h4>적용 정보</h4>
                <dl className="car-prop-list">
                  <div className="car-prop-row"><dt>국가</dt><dd>{catalog.country || '-'}</dd></div>
                  <div className="car-prop-row"><dt>차종</dt><dd>{catalog.vehicleModel || '-'}</dd></div>
                  <div className="car-prop-row"><dt>트림</dt><dd>{catalog.trim || '-'}</dd></div>
                  <div className="car-prop-row"><dt>유효 기간</dt><dd>{catalog.validFrom} ~ {catalog.validTo}</dd></div>
                </dl>
              </section>
              <section className="lgw-prop-card">
                <h4>구성 정보</h4>
                <dl className="car-prop-list">
                  <div className="car-prop-row"><dt>구성 Feature</dt><dd>{catalog.features.length}개</dd></div>
                  <div className="car-prop-row"><dt>Feature 목록</dt><dd>{catalog.features.map((feature) => feature.id).join(', ') || '-'}</dd></div>
                </dl>
              </section>
            </div>
          </div>
          <button type="button" className="lgw-props-close" onClick={onToggle}>닫기 <ChevronIcon /></button>
        </div>
      )}
    </section>
  )
}

export function CatalogApprovalReview({ catalog, history, requestedAt, features, onOpenDetail, onApprove, onReject }: {
  catalog: Catalog
  history?: ApprovalResultView[]
  requestedAt?: string
  features: CatalogApprovalFeature[]
  onOpenDetail?: () => void
  onApprove: (reason: string) => void
  onReject?: (reason: string) => void
}) {
  const [confirming, setConfirming] = useState(false)
  const [rejecting, setRejecting] = useState(false)
  // 처리 카드에 적은 사유(확인 창에서 보여 주고 처리할 때 함께 보낸다)
  const [decisionReason, setDecisionReason] = useState('')
  const [propsOpen, setPropsOpen] = useState(false)
  const bomNav = useBomNav()

  const blockedFeatures = features.filter((feature) => !CATALOG_COMPOSABLE_FEATURE_STATES.includes(feature.state as LifecycleState))
  const stageLimiters = features.filter((feature) => feature.state !== 'RELEASED')
  const stage = features.length === 0 || blockedFeatures.length > 0 ? '-' : stageLimiters.length === 0 ? 'RELEASED' : 'DEVELOPING'
  const stageReason = features.length === 0
    ? '구성 Feature가 없습니다.'
    : blockedFeatures.length > 0
      ? `${blockedFeatures.slice(0, 3).map((feature) => `${feature.id}(${feature.state || '상태 없음'})`).join(', ')}${blockedFeatures.length > 3 ? ` 외 ${blockedFeatures.length - 3}건` : ''}는 승인 가능한 Lifecycle이 아닙니다.`
      : ''
  const relationIssues = getFeatureRelationIssues(catalog.features)
  const relationOk = relationIssues.length === 0
  const issuesByFeature = new Map<string, string[]>()
  relationIssues.forEach((issue) => {
    const note = issue.type === 'REQUIRES'
      ? `${issue.targetFeatureId} 함께 구성 필요`
      : `${issue.targetFeatureId}와(과) 동시 구성 불가`
    new Set([issue.sourceFeatureId, issue.targetFeatureId]).forEach((featureId) => {
      issuesByFeature.set(featureId, [...(issuesByFeature.get(featureId) ?? []), note])
    })
  })
  const featureRows = catalog.features.map((feature) => {
    const approvalFeature = features.find((item) => item.id === feature.id)
    const issues = issuesByFeature.get(feature.id) ?? []
    const bomId = bomNav?.baselineOf(feature.id, feature.version) ?? '-'
    return { feature, state: approvalFeature?.state ?? feature.lifecycle, issues, bomId }
  })
  const approvalBlockReason = features.length === 0
    ? '구성 Feature가 없어 승인할 수 없습니다.'
    : blockedFeatures.length > 0
      ? '승인 가능한 Lifecycle이 아닌 구성 Feature가 있어 승인할 수 없습니다.'
      : !relationOk
        ? '의존관계 검증을 통과하지 못해 승인할 수 없습니다.'
        : ''
  const canApprove = !approvalBlockReason
  // 승인할 수 없는 이유를 줄마다 보인다(상품에는 Gate가 없어 구성 Feature와 의존관계가 조건이다).
  const blockerLines = [
    ...(features.length === 0 ? ['구성 Feature - 연결된 Feature가 없습니다'] : []),
    ...blockedFeatures.slice(0, 3).map((feature) => `${feature.id} ${feature.name} - ${feature.state || '상태 없음'} 상태는 구성할 수 없습니다`),
    ...(blockedFeatures.length > 3 ? [`구성 Feature - 외 ${blockedFeatures.length - 3}건`] : []),
    ...(!relationOk ? [`의존관계 검증 - 확인 필요 ${relationIssues.length}건`] : []),
  ]
  const proposed = catalog.lifecycle === 'PROPOSED'
  const approvalDoneLabel = `${catalog.lifecycle || 'APPROVED'} 승인 완료`

  return (
    <div
      className="car-shell"
      aria-label={requestedAt ? `상품 승인 검증, 요청일 ${requestedAt}` : '상품 승인 검증'}
    >
      <ApprovalSummary
        id={catalog.id}
        version={catalog.version}
        name={catalog.name}
        description={catalog.description}
        requesterName={PRODUCT_USER.name}
        requesterTeam={PRODUCT_USER.team}
        owner={PRODUCT_USER.team}
        status={catalog.lifecycle}
        requestedAt={requestedAt}
        current={catalog.lifecycle}
        target={proposed ? 'APPROVED' : undefined}
        history={history}
      >
        <CatalogApprovalProperties catalog={catalog} open={propsOpen} onToggle={() => setPropsOpen((open) => !open)} />
      </ApprovalSummary>

      <div className="car-layout">
        <div className="car-main">
          <header className="car-head">
            <h2 className="car-heading">상품 승인 검증</h2>
            <p className="car-subtitle">구성 Feature와 의존관계 검증 결과를 확인한 후 Lifecycle을 변경하세요</p>
          </header>

          <CatalogFeatureValidationCard rows={featureRows.map(({ feature, state, issues, bomId }) => ({ id: feature.id, version: feature.version, state, issues, bomId }))} />

          {onOpenDetail && (
            <div className="car-detail-footer">
              <button type="button" className="car-detail-link" onClick={onOpenDetail}>
                Lifecycle 상세 보기 <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </div>

        <aside className="car-sidebar" aria-label="Lifecycle 승인 조건과 변경">
          <CatalogConditionsCard featureCount={features.length} relationOk={relationOk} stage={stage} stageNote={stageReason} />

          <section className="car-side-card" aria-labelledby="car-approved-title">
            <h3 className="car-side-title" id="car-approved-title">APPROVED 변경</h3>
            {proposed ? (
              <ApprovalDecisionPanel
                placeholder="승인 또는 반려 사유를 입력해주세요"
                blockedPlaceholder="구성 Feature가 모두 승인 가능한 상태이고 의존관계 검증을 통과해야 승인할 수 있습니다."
                blockers={blockerLines}
                canApprove={canApprove}
                onApprove={(reason) => { setDecisionReason(reason); setConfirming(true) }}
                onReject={onReject ? (reason) => { setDecisionReason(reason); setRejecting(true) } : undefined}
              />
            ) : (
              <p className="car-approval-done">{approvalDoneLabel}</p>
            )}
          </section>
        </aside>
      </div>

      {rejecting && onReject && (
        <RejectConfirmModal
          subject={`${catalog.id} ${catalog.name}`}
          reason={decisionReason}
          onClose={() => setRejecting(false)}
          onConfirm={() => {
            setRejecting(false)
            onReject(decisionReason)
          }}
        />
      )}

      {confirming && (
        <Modal title="Lifecycle 변경" small onClose={() => setConfirming(false)}>
          <div className="car-modal-body">
            <dl className="car-modal-list">
              <div><dt>상품</dt><dd>{catalog.id} {catalog.name} <span>v {catalog.version}</span></dd></div>
              <div><dt>현재 상태</dt><dd>{catalog.lifecycle}</dd></div>
              <div><dt>검증 결과</dt><dd>구성 Feature {features.length}건 · 의존관계 {relationOk ? '통과' : '확인 필요'}</dd></div>
              {decisionReason && <div><dt>승인 사유</dt><dd>{decisionReason}</dd></div>}
            </dl>
            <p className="car-modal-copy">승인 시 PROPOSED → APPROVED로 상태가 변경됩니다.<br />이 승인은 취소할 수 없습니다.</p>
            <button
              type="button"
              className="car-modal-confirm"
              onClick={() => {
                setConfirming(false)
                onApprove(decisionReason)
                setDecisionReason('')
              }}
            >
              확인
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}
