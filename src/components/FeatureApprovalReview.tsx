import { useState } from 'react'
import { Modal } from '../components/ui'
import type { RegistryItem } from '../domain/registry'
import { FEATURE_USER } from '../mocks/userFixtures'
import { formatGateDate, type GateView } from '../mocks/gateRecordFixtures'
import { ApprovalSummary } from './ApprovalSummary'
import { approvalFeatureOf } from './approvalFeature'
import { FeatureProperties } from './LifecycleGateWorkspace'
import '../styles/featureApprovalReview.css'

const CRITERION_LABELS: Record<string, string> = {
  'Feature ID + Version 유일': 'Feature ID',
  'Owner 지정': 'Owner',
  '필수 속성 입력 완료': '필수 속성',
  '유효한 상위 요구사항 최소 1건 연결': '요구사항',
  '대상 차량 사양이 적용 가능한 사양 범위에 포함': '사양 범위',
}

const criterionLabel = (criterion: string) => CRITERION_LABELS[criterion] ?? criterion

export function FeatureApprovalReview({ item, requestedAt, gates, onOpenGateDetail, onApprove }: {
  item: RegistryItem
  requestedAt?: string
  gates: GateView[]
  onOpenGateDetail?: (gateId: string) => void
  onApprove: () => void
}) {
  const [confirming, setConfirming] = useState(false)
  const [propsOpen, setPropsOpen] = useState(false)
  const proposed = item.lifecycle === 'PROPOSED'

  return (
    <div className="far-shell">
      <ApprovalSummary
        id={item.featureId}
        version={item.version}
        name={item.name}
        description={item.description}
        requesterName={FEATURE_USER.name}
        requesterTeam={FEATURE_USER.team}
        owner={FEATURE_USER.team}
        status={item.lifecycle}
        requestedAt={requestedAt ?? item.registeredAt}
        current={item.lifecycle}
        target={proposed ? 'APPROVED' : undefined}
      >
        <FeatureProperties feature={approvalFeatureOf(item)} open={propsOpen} onToggle={() => setPropsOpen((open) => !open)} />
      </ApprovalSummary>

      <section className="far-layout" aria-label="Feature 승인 검토">
        <section className="far-history" aria-labelledby="far-gate-history-title">
        <header className="far-history__head">
          <h2 id="far-gate-history-title">Gate 이력</h2>
          <p>Gate 1, Gate 2, Gate 3을 확인 후 Lifecycle을 변경하세요</p>
        </header>

        <div className="far-gates">
          {gates.map((gate) => {
            const judgedAt = formatGateDate(gate.judgedAt || requestedAt || '')
            const basisItems = gate.basisItems ?? []

            return (
              <article className="far-gate" key={gate.gateId}>
                <header className="far-gate__head">
                  <h3>Gate {gate.gateId.slice(1)} : {gate.gateName}</h3>
                  <p className="far-gate__meta">{judgedAt}_{gate.judgeRole}</p>
                </header>

                {basisItems.length > 0 ? (
                  <div className="far-gate__rows">
                    {basisItems.map((basis, index) => {
                      const value = basis.values?.length ? basis.values.join(', ') : basis.value || '-'
                      const status = basis.pass ?? basis.warning ?? '-'
                      const statusTone = basis.pass
                        ? 'far-status--pass'
                        : basis.warning
                          ? 'far-status--warning'
                          : 'far-status--muted'

                      return (
                        <div className="far-gate__row" key={`${basis.criterion}-${index}`}>
                          <span className="far-gate__label">{criterionLabel(basis.criterion)}</span>
                          <span className="far-gate__value">{value}</span>
                          <span className={`far-gate__status far-status ${statusTone}`}>{status}</span>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <p className="far-gate__empty">아직 판정 전입니다.</p>
                )}

                {onOpenGateDetail && (
                  <footer className="far-gate__footer">
                    <button type="button" className="far-gate__detail" onClick={() => onOpenGateDetail(gate.gateId)}>
                      Gate 상세 보기 <span aria-hidden="true">→</span>
                    </button>
                  </footer>
                )}
              </article>
            )
          })}

          {!gates.length && <p className="far-empty">표시할 Gate 이력이 없습니다.</p>}
        </div>
        </section>

        <aside className="far-side">
          <section className="far-card far-conditions" aria-labelledby="far-conditions-title">
            <h2 id="far-conditions-title">Lifecycle 변경 조건</h2>
            <div className="far-conditions__list">
              {gates.map((gate) => {
                const passed = gate.result === 'PASS'
                return (
                  <div className="far-condition" key={gate.gateId}>
                    <span>GATE {gate.gateId.slice(1)}</span>
                    <span className={`far-status ${passed ? 'far-status--pass' : 'far-status--warning'}`}>
                      {passed ? '통과' : '미통과'}
                    </span>
                  </div>
                )
              })}
              {!gates.length && <p className="far-empty">Gate 정보가 없습니다.</p>}
            </div>
          </section>

          <section className="far-card far-change" aria-labelledby="far-change-title">
            <h2 id="far-change-title">APPROVED 변경</h2>
            {proposed ? (
              <button type="button" className="far-change__button" onClick={() => setConfirming(true)}>승인하기</button>
            ) : (
              <p className="far-change__complete">
                {item.lifecycle === 'APPROVED' ? 'APPROVED 승인 완료' : `${item.lifecycle} 승인 완료`}
              </p>
            )}
          </section>
        </aside>
      </section>

      {confirming && (
        <Modal title="Lifecycle 변경" small onClose={() => setConfirming(false)}>
          <div className="far-confirm">
            <p className="far-confirm__body">
              PROPOSED에서 APPROVED로 변경하시겠습니까?<br />
              확인 후 변경은 불가능합니다.
            </p>
            <button
              type="button"
              className="far-confirm__button"
              onClick={() => {
                setConfirming(false)
                onApprove()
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
