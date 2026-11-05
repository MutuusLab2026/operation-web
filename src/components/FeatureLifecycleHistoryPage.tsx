import { defaultGateGroup, gateAttributesOf, gateRangeLabel, transitionLabelOf } from '../domain/gate'
import type { ApprovalResultView } from '../domain/approvalResult'
import { useState } from 'react'
import { Breadcrumb } from './ui'
import { FEATURE_USER } from '../mocks/userFixtures'
import { DEFAULT_APPROVER } from '../mocks/figmaFixtures'
import {
  GATE_STAGE_LABELS,
  buildLifecycleHistory,
  formatGateDate,
} from '../mocks/gateRecordFixtures'
import type { GateFeature } from './GateRecordPanel'
import { ApprovalSummary } from './ApprovalSummary'
import { LifecycleGateConditions } from './LifecycleGateConditions'
import { FeatureProperties, type WorkspaceFeature } from './LifecycleGateWorkspace'
import { GateBasisRows } from './GateBasisRows'
import '../styles/featureApprovalReview.css'
import '../styles/featureLifecycleHistory.css'

export function FeatureLifecycleHistoryPage({ feature, history, requestedAt, origin = 'registry', backLabel, onBack, onOpenList, onOpenDetail, onOpenGateDetail }: {
  feature: GateFeature
  history?: ApprovalResultView[] // `승인 이력 보기` 팝업의 이력
  requestedAt?: string
  origin?: 'registry' | 'bom'
  backLabel?: string
  onBack: () => void
  onOpenList: () => void
  onOpenDetail: () => void
  onOpenGateDetail?: (gateId: string) => void
}) {
  const [propsOpen, setPropsOpen] = useState(false)
  const [viewStage, setViewStage] = useState<string | null>(null)
  const lifecycle = feature.lifecycle ?? 'PROPOSED'
  const detailLabel = backLabel ?? (origin === 'bom' ? 'Feature 상세' : 'Registry 상세')

  const groups = buildLifecycleHistory({
    featureId: feature.id,
    version: feature.version,
    lifecycle,
    registeredAt: feature.registeredAt,
    requestedAt,
    ...gateAttributesOf(feature),
  })

  const defaultGroup = defaultGateGroup(groups, lifecycle)
  const selectedGroup = viewStage ? groups.find((group) => group.state === viewStage) : defaultGroup
  const gates = selectedGroup?.gates ?? []
  const stageState = selectedGroup?.state ?? viewStage ?? lifecycle
  const transitionLabel = transitionLabelOf(selectedGroup, stageState)
  const gateRange = gateRangeLabel(gates)

  const workspaceFeature: WorkspaceFeature = {
    ...feature,
    baselineId: (feature as WorkspaceFeature).baselineId ?? (origin === 'bom' ? feature.key : undefined),
    approver: (feature as WorkspaceFeature).approver ?? DEFAULT_APPROVER,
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
          requesterLabel="등록자"
          requestedLabel="등록일"
          requestedValue={feature.registeredAt ? formatGateDate(feature.registeredAt) : '-'}
          owner={feature.owner ?? '-'}
          status={lifecycle}
          requestedAt={requestedAt}
          current={lifecycle}
          selectedStage={stageState}
          onSelectStage={setViewStage}
          history={history}
        >
          <FeatureProperties feature={workspaceFeature} open={propsOpen} onToggle={() => setPropsOpen((open) => !open)} />
        </ApprovalSummary>

        <section className="far-layout" aria-label="Feature Lifecycle history">
          <section className="far-history" aria-labelledby="flh-history-title">
            <header className="far-history__head">
              <h2 id="flh-history-title">Gate 이력</h2>
              <p>
                {gates.length
                  ? `${transitionLabel} 전이를 위한 ${gateRange} 판정 결과입니다.${selectedGroup?.state === 'APPROVED' ? ' 승인 요청 후 승인까지 완료되어야 전이됩니다.' : ''}`
                  : selectedGroup?.autoCondition
                    ? `${transitionLabel} 전이는 Gate 없이, ${selectedGroup.autoCondition}되면 자동으로 진행됩니다.`
                    : selectedGroup?.description ?? `${stageState} 단계는 Gate 판정 대상이 아닙니다.`}
              </p>
            </header>

            <div className="far-gates">
              {gates.map((gate) => {
                const judgedAt = formatGateDate(gate.judgedAt || requestedAt || '')
                const basisItems = gate.basisItems ?? []
                const pending = gate.result === '예정'
                const stageLabel = GATE_STAGE_LABELS[gate.gateId]
                const metaText = [judgedAt === '-' ? '' : judgedAt, gate.judgeRole, stageLabel ? `${stageLabel} 단계` : ''].filter(Boolean).join(' · ')

                return (
                  <article className={`far-gate${pending ? ' flh-gate--pending' : ''}`} key={`${stageState}:${gate.gateId}`}>
                    <header className="far-gate__head">
                      <h3>Gate {gate.gateId.slice(1)} : {gate.gateName}</h3>
                      <p className="far-gate__meta">{metaText}</p>
                    </header>

                    {basisItems.length > 0 ? (
                      <GateBasisRows items={basisItems} />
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

              {!gates.length && <p className="far-empty">이 단계에서 확인할 Gate 기록이 없습니다.</p>}
            </div>

          </section>

          <aside className="far-side">
            <section className="far-card far-conditions" aria-labelledby="flh-conditions-title">
              <h2 id="flh-conditions-title">Lifecycle 전이 조건</h2>
              <LifecycleGateConditions
                from={selectedGroup?.from}
                state={stageState}
                gates={gates}
                description={selectedGroup?.description}
                autoCondition={selectedGroup?.autoCondition}
                approvalRequired={stageState === 'APPROVED'}
                empty={selectedGroup ? '별도 Gate 판정이 없습니다.' : 'Gate 판정 대상이 아닙니다.'}
              />
            </section>
          </aside>
        </section>
      </div>
    </main>
  )
}
