import type { ApprovalResultView } from '../domain/approvalResult'
import { useState } from 'react'
import { Breadcrumb } from './ui'
import { FEATURE_USER } from '../mocks/userFixtures'
import {
  GATE_STAGE_LABELS,
  buildLifecycleHistory,
  formatGateDate,
  isGateReached,
} from '../mocks/gateRecordFixtures'
import type { GateFeature } from './GateRecordPanel'
import { ApprovalSummary } from './ApprovalSummary'
import { LifecycleGateConditions } from './LifecycleGateConditions'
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

  // 기본은 현재 단계에 진입할 때 확인한 이력을 보여 준다.
  // PROPOSED처럼 진입 Gate가 없는 단계는 다음 진입 Gate가 있는 단계(APPROVED)를 기본으로 연다.
  const currentGroup = groups.find((group) => group.state === lifecycle)
  const nextGateGroup = groups.find((group) => group.from === lifecycle && group.gates.length > 0)
  const defaultGroup =
    currentGroup && (currentGroup.gates.length > 0 || currentGroup.autoCondition)
      ? currentGroup
      : nextGateGroup ?? currentGroup ?? groups.find((group) => group.gates.length > 0)
  const selectedGroup = viewStage ? groups.find((group) => group.state === viewStage) : defaultGroup
  const gates = selectedGroup?.gates ?? []
  const stageState = selectedGroup?.state ?? viewStage ?? lifecycle
  const transitionLabel = selectedGroup?.from ? `${selectedGroup.from} → ${stageState}` : stageState
  const gateNumbers = gates.map((gate) => Number(gate.gateId.slice(1)))
  const gateRange = gateNumbers.length
    ? `Gate ${Math.min(...gateNumbers)}~Gate ${Math.max(...gateNumbers)}`
    : 'Gate'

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
                      <div className="far-gate__rows">
                        {basisItems.map((basis, index) => {
                          const value = basis.values?.length ? basis.values.join(', ') : basis.value || '-'
                          const status = basis.pass ?? basis.warning ?? '-'
                          const statusTone = basis.pass
                            ? 'far-status--pass'
                            : basis.warning
                              ? 'far-status--fail'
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
                        <button type="button" className="far-gate__detail" disabled={!isGateReached(gate, groups.flatMap((group) => group.gates))} title={isGateReached(gate, groups.flatMap((group) => group.gates)) ? undefined : '아직 도달하지 않은 Gate입니다.'} onClick={() => onOpenGateDetail(gate.gateId)}>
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
