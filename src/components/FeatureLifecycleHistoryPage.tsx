import { useState } from 'react'
import { Breadcrumb } from './ui'
import { FEATURE_USER } from '../mocks/userFixtures'
import {
  GATE_STAGE_LABELS,
  buildLifecycleHistory,
  formatGateDate,
  type GateView,
} from '../mocks/gateRecordFixtures'
import type { GateFeature } from './GateRecordPanel'
import { ApprovalSummary } from './ApprovalSummary'
import { FeatureProperties, type WorkspaceFeature } from './LifecycleGateWorkspace'
import '../styles/featureApprovalReview.css'
import '../styles/featureLifecycleHistory.css'

const CRITERION_LABELS: Record<string, string> = {
  'Feature ID + Version 유일': 'Feature ID+Version',
  'Owner 지정': 'Owner',
  '필수 속성 입력 완료': '필수 속성',
  '유효한 상위 요구사항 최소 1건 연결': '요구사항',
  '대상 차량 사양이 적용 가능한 사양 범위에 포함': '사양 범위',
}

const criterionLabel = (criterion: string) => CRITERION_LABELS[criterion] ?? criterion

const NEXT_LIFECYCLE_STATE: Record<string, string> = {
  PROPOSED: 'APPROVED',
  APPROVED: 'DEVELOPING',
  DEVELOPING: 'VERIFIED',
  VERIFIED: 'RELEASED',
  RELEASED: '최종 상태',
}

// Gate 판정 결과는 승인 마스터와 같이 통과·미통과·예정 세 가지로만 표기한다.
const gateConditionStatus = (gate: GateView) => {
  if (gate.result === 'PASS') return { label: '통과', tone: 'far-status--pass' }
  if (gate.result === '예정') return { label: '예정', tone: 'far-status--muted' }
  return { label: '미통과', tone: 'far-status--warning' }
}

export function FeatureLifecycleHistoryPage({ feature, requestedAt, origin = 'registry', backLabel, onBack, onOpenList, onOpenDetail, onOpenGateDetail }: {
  feature: GateFeature
  requestedAt?: string
  origin?: 'registry' | 'bom'
  backLabel?: string
  onBack: () => void
  onOpenList: () => void
  onOpenDetail: () => void
  onOpenGateDetail?: (gateId: string) => void
}) {
  const [propsOpen, setPropsOpen] = useState(false)
  const lifecycle = feature.lifecycle ?? 'PROPOSED'
  const detailLabel = backLabel ?? (origin === 'bom' ? 'Feature 상세' : 'Registry 상세')

  const groups = buildLifecycleHistory({
    featureId: feature.id,
    version: feature.version,
    lifecycle,
    owner: feature.owner,
    registeredAt: feature.registeredAt,
    requestedAt,
    name: feature.name,
    description: feature.description,
    asil: feature.asil,
    country: feature.country,
    vehicleModel: feature.vehicleModel,
    trim: feature.trim,
    requirementId: feature.requirementId,
    hwVcs: feature.hwVcs,
  })

  // 승인 마스터처럼 현재 Lifecycle 전이에 해당하는 Gate만 펼친다.
  // 이전 단계의 판정 기록은 Gate 상세의 단계 탐색에서 확인한다.
  const stageGroup =
    groups.find((group) => group.state === lifecycle && group.gates.length > 0) ??
    [...groups].reverse().find((group) => group.gates.length > 0 && group.reached)
  const gates = stageGroup?.gates ?? []
  const stageState = stageGroup?.state ?? lifecycle
  const nextState = NEXT_LIFECYCLE_STATE[stageState] ?? '최종 상태'
  const gateNumbers = gates.map((gate) => Number(gate.gateId.slice(1)))
  const gateRange = gateNumbers.length
    ? `Gate ${Math.min(...gateNumbers)}~Gate ${Math.max(...gateNumbers)}`
    : 'Gate'
  const earlierGateStages = groups.filter(
    (group) => group.reached && group.gates.length > 0 && group.state !== stageState,
  ).length

  const passCount = gates.filter((gate) => gate.result === 'PASS').length
  const pendingCount = gates.filter((gate) => gate.result === '예정').length
  const failCount = gates.length - passCount - pendingCount

  const workspaceFeature: WorkspaceFeature = {
    ...feature,
    baselineId: (feature as WorkspaceFeature).baselineId ?? (origin === 'bom' ? feature.key : undefined),
    registrantTeam: (feature as WorkspaceFeature).registrantTeam ?? FEATURE_USER.team,
    approver: (feature as WorkspaceFeature).approver ?? FEATURE_USER.team,
  }

  return (
    <main className="fp-main narrow">
      <Breadcrumb
        onBack={onBack}
        items={origin === 'bom'
          ? [{ label: 'BOM', onClick: onOpenList }, { label: detailLabel, onClick: onOpenDetail }, { label: 'Lifecycle history' }]
          : [{ label: 'Registry', onClick: onOpenList }, { label: detailLabel, onClick: onOpenDetail }, { label: 'Lifecycle history' }]}
      />

      <div className="far-shell">
        <ApprovalSummary
          id={feature.id}
          version={feature.version}
          name={feature.name}
          description={feature.description ?? ''}
          requesterName={FEATURE_USER.name}
          requesterTeam={FEATURE_USER.team}
          owner={feature.owner ?? '-'}
          status={lifecycle}
          requestedAt={requestedAt}
          current={lifecycle}
        >
          <FeatureProperties feature={workspaceFeature} open={propsOpen} onToggle={() => setPropsOpen((open) => !open)} />
        </ApprovalSummary>

        <section className="far-layout" aria-label="Feature Lifecycle history">
          <section className="far-history" aria-labelledby="flh-history-title">
            <header className="far-history__head">
              <h2 id="flh-history-title">Gate 이력</h2>
              <p>
                {gates.length
                  ? `${stageState} → ${nextState} 전이를 위한 ${gateRange} 판정 결과입니다.`
                  : '표시할 Gate 판정 기록이 없습니다.'}
              </p>
            </header>

            <div className="far-gates">
              {gates.map((gate) => {
                const judgedAt = formatGateDate(gate.judgedAt || requestedAt || '')
                const basisItems = gate.basisItems ?? []
                const pending = gate.result === '예정'

                return (
                  <article className={`far-gate${pending ? ' flh-gate--pending' : ''}`} key={`${stageState}:${gate.gateId}`}>
                    <header className="far-gate__head">
                      <h3>Gate {gate.gateId.slice(1)} : {gate.gateName}</h3>
                      <p className="far-gate__meta">{judgedAt}_{gate.judgeRole} · {GATE_STAGE_LABELS[gate.gateId] ?? '-'} 단계</p>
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

              {!gates.length && <p className="far-empty">표시할 Gate 판정 기록이 없습니다.</p>}
            </div>

            {earlierGateStages > 0 && onOpenGateDetail && (
              <p className="flh-note">이전 단계의 Gate 기록은 Gate 상세에서 단계별로 확인할 수 있습니다.</p>
            )}
          </section>

          <aside className="far-side">
            <section className="far-card far-conditions" aria-labelledby="flh-conditions-title">
              <h2 id="flh-conditions-title">Lifecycle 전이 조건</h2>
              <div className="far-conditions__list">
                <div className="far-condition">
                  <span>{stageState}</span>
                  <span className="far-status far-status--muted">→ {nextState}</span>
                </div>
                {gates.map((gate) => {
                  const status = gateConditionStatus(gate)
                  return (
                    <div className="far-condition" key={`condition:${gate.gateId}`}>
                      <span>GATE {gate.gateId.slice(1)}</span>
                      <span className={`far-status ${status.tone}`}>{status.label}</span>
                    </div>
                  )
                })}
                {!gates.length && <p className="far-empty">Gate 정보가 없습니다.</p>}
              </div>
            </section>

            <section className="far-card" aria-labelledby="flh-summary-title">
              <h2 id="flh-summary-title">판정 현황</h2>
              <div className="far-conditions__list">
                <div className="far-condition">
                  <span>통과</span>
                  <span className="far-status far-status--pass">{passCount}</span>
                </div>
                <div className="far-condition">
                  <span>미통과</span>
                  <span className="far-status far-status--warning">{failCount}</span>
                </div>
                <div className="far-condition">
                  <span>예정</span>
                  <span className="far-status far-status--muted">{pendingCount}</span>
                </div>
              </div>
              <div className="flh-side-meta">
                <div className="flh-meta-row">
                  <span>Feature 등록일</span>
                  <span>{formatGateDate(feature.registeredAt ?? '')}</span>
                </div>
                <div className="flh-meta-row">
                  <span>최초 요청일</span>
                  <span>{formatGateDate(requestedAt ?? '')}</span>
                </div>
              </div>
            </section>
          </aside>
        </section>
      </div>
    </main>
  )
}