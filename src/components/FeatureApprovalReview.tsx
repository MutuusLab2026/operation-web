import { useState } from 'react'
import { BomLink, Modal } from '../components/ui'
import type { RegistryItem } from '../domain/registry'
import { FEATURE_USER, type UserPersona } from '../mocks/userFixtures'
import { approvalGateBlockers, buildLifecycleHistory, formatGateDate, type GateView } from '../mocks/gateRecordFixtures'
import { ApprovalReasonField, RejectModal } from './ApprovalDecision'
import { ApprovalSummary } from './ApprovalSummary'
import { LifecycleGateConditions } from './LifecycleGateConditions'
import { approvalFeatureOf } from './approvalFeature'
import { FeatureProperties } from './LifecycleGateWorkspace'
import '../styles/featureApprovalReview.css'

const CRITERION_LABELS: Record<string, string> = {
  'Feature ID + Version 유일': 'Feature ID+Version',
  'Owner 지정': 'Owner',
  '필수 속성 입력 완료': '필수 속성',
  '유효한 상위 요구사항 최소 1건 연결': '요구사항',
  '대상 차량 사양이 적용 가능한 사양 범위에 포함': '사양 범위',
}

const criterionLabel = (criterion: string) => CRITERION_LABELS[criterion] ?? criterion

// variant 'bom': 정의 승인 뒤 BOM ID를 발급하는 BOM 승인. Lifecycle 승인과 같은 구성이고,
// 오른쪽 카드가 `BOM 등록`이며 Gate 이력 아래에 Lifecycle 이력이 더 있고 확인 창이 BOM ID 발급 내용을 보인다.
export function FeatureApprovalReview({ item, requestedAt, gates, onOpenGateDetail, onApprove, onReject, variant = 'lifecycle', nextBaselineId = '', summaryRequestedAt, previousBaselineId, requester = FEATURE_USER }: {
  requester?: UserPersona // 승인 요청을 보낸 계정
  item: RegistryItem
  requestedAt?: string
  summaryRequestedAt?: string // 요약 헤더의 요청일(BOM 승인은 BOM 요청일)
  gates: GateView[]
  onOpenGateDetail?: (gateId: string) => void
  onApprove: (reason: string) => void
  onReject?: (reason: string) => void // 반려 사유와 함께 요청을 돌려보낸다
  previousBaselineId?: string // BOM 승인: 같은 Feature의 이전 Baseline(없으면 최초 발급)
  variant?: 'lifecycle' | 'bom'
  nextBaselineId?: string
}) {
  const bom = variant === 'bom'
  const hasBaseline = item.baselineId.startsWith('BL-')
  const [confirming, setConfirming] = useState(false)
  const [rejecting, setRejecting] = useState(false)
  const [approvalReason, setApprovalReason] = useState('')
  const [propsOpen, setPropsOpen] = useState(false)
  const proposed = item.lifecycle === 'PROPOSED'
  const [viewStage, setViewStage] = useState<string | null>(null)
  const approvalBlockers = approvalGateBlockers(gates)
  const canApprove = approvalBlockers.length === 0

  // 승인 대상 Gate는 기본으로 보여 주고, Lifecycle 단계를 누르면 그 단계의 진입 이력으로 바꾼다.
  const groups = buildLifecycleHistory({
    featureId: item.featureId,
    version: item.version,
    lifecycle: item.lifecycle,
    owner: item.owner,
    registeredAt: item.registeredAt,
    requestedAt,
    name: item.name,
    description: item.description,
    asil: item.asil,
    country: item.country,
    vehicleModel: item.vehicleModel,
    trim: item.trim,
    requirementId: item.requirementId,
    hwVcs: item.hwVcs,
  })
  const lifecycleHistory = groups.filter((group) => group.reached && group.state !== 'PROPOSED')
  // BOM 승인자가 확인하는 항목(사양서 표 22)의 현재 상태. 값을 고치는 화면이 아니라 읽기 전용 요약이다.
  const gateOf = (gateId: string) => gates.find((gate) => gate.gateId === gateId)
  const gatesPass = ['G1', 'G2', 'G3'].every((gateId) => gateOf(gateId)?.result === 'PASS')
  // 해당하는 것만 보인다: 의존관계·구현 연결은 있을 때만, 이전 Baseline·변경 영향은 같은 Feature의 이전 Baseline이 있는 새 Version일 때만(최초 발급은 비교·영향 대상이 없다).
  const bomCheckItems: { label: string; value: string; tone: 'ok' | 'warn' | 'muted' }[] = [
    { label: '속성 입력', value: gateOf('G1')?.result === 'PASS' ? '필수 속성 입력 완료' : '필수 속성 보완 필요', tone: gateOf('G1')?.result === 'PASS' ? 'ok' : 'warn' },
    { label: '적용 범위', value: `${[item.country, item.vehicleModel, item.trim].filter(Boolean).join(' · ') || '-'} · UPG-VC ${item.hwVcs.length}건`, tone: gateOf('G3')?.result === 'PASS' ? 'ok' : 'warn' },
    ...(item.relations.length ? [{ label: '의존관계 검증', value: `REQUIRES/EXCLUDES ${item.relations.length}건 확인`, tone: 'ok' as const }] : []),
    ...(item.sw.length ? [{ label: '구현 연결', value: `Function→SW→제어기 ${item.sw.length}건`, tone: 'ok' as const }] : []),
    { label: 'Gate Record', value: gatesPass ? 'G1~G3 PASS' : 'G1~G3 미통과 있음', tone: gatesPass ? 'ok' : 'warn' },
    ...(previousBaselineId ? [
      { label: '이전 Baseline', value: `${previousBaselineId}과(와) 비교 필요`, tone: 'warn' as const },
      { label: '변경 영향', value: '이전 Baseline을 쓰는 상품 확인 필요', tone: 'warn' as const },
    ] : []),
  ]
  const currentGroup = groups.find((group) => group.state === item.lifecycle)
  const nextGateGroup = groups.find((group) => group.from === item.lifecycle && group.gates.length > 0)
  const defaultGroup =
    currentGroup && (currentGroup.gates.length > 0 || currentGroup.autoCondition)
      ? currentGroup
      : nextGateGroup ?? currentGroup ?? groups.find((group) => group.gates.length > 0)
  const viewGroup = viewStage ? groups.find((group) => group.state === viewStage) : defaultGroup
  const shownGates = viewGroup?.gates ?? gates
  const shownState = viewGroup?.state ?? 'PROPOSED'
  const transitionLabel = viewGroup?.from ? `${viewGroup.from} → ${shownState}` : shownState
  const gateNumbers = shownGates.map((gate) => Number(gate.gateId.slice(1)))
  const gateRange = gateNumbers.length
    ? `Gate ${Math.min(...gateNumbers)}~Gate ${Math.max(...gateNumbers)}`
    : 'Gate'

  return (
    <div className="far-shell">
      <ApprovalSummary
        id={item.featureId}
        version={item.version}
        name={item.name}
        description={item.description}
        requesterName={requester.name}
        requesterTeam={requester.team}
        owner={item.owner}
        status={item.lifecycle}
        requestedAt={bom ? summaryRequestedAt ?? requestedAt ?? item.registeredAt : requestedAt}
        current={item.lifecycle}
        target={proposed ? 'APPROVED' : undefined}
        selectedStage={shownState}
        onSelectStage={setViewStage}
      >
        <FeatureProperties feature={approvalFeatureOf(item)} open={propsOpen} onToggle={() => setPropsOpen((open) => !open)} />
      </ApprovalSummary>

      <section className="far-layout" aria-label={bom ? 'BOM 승인 검토' : 'Feature 승인 검토'}>
        <div className="far-column">
        <section className="far-history" aria-labelledby="far-gate-history-title">
        <header className="far-history__head">
          <h2 id="far-gate-history-title">Gate 이력</h2>
          <p>
              {shownGates.length
                ? `${transitionLabel} 전이를 위한 ${gateRange} 판정 결과입니다.${!bom && viewGroup?.state === 'APPROVED' ? ' 승인 요청 후 승인까지 완료되어야 전이됩니다.' : ''}`
              : viewGroup?.autoCondition
                ? `${transitionLabel} 전이는 Gate 없이, ${viewGroup.autoCondition}되면 자동으로 진행됩니다.`
                : viewGroup?.description ?? `${shownState} 단계는 Gate 판정 대상이 아닙니다.`}
          </p>
        </header>

        <div className="far-gates">
          {shownGates.map((gate) => {
            // 판정 전 Gate는 요청일을 판정일처럼 보여 주지 않고 `예정`으로 표시한다.
            const unjudged = gate.result === '예정'
            const judgedAt = unjudged ? '예정' : formatGateDate(gate.judgedAt || requestedAt || '')
            const basisItems = gate.basisItems ?? []
            const metaText = [judgedAt === '-' ? '' : judgedAt, gate.judgeRole].filter(Boolean).join(' · ')

            return (
              <article className="far-gate" key={gate.gateId}>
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
                  <p className="far-gate__empty">{gate.result === '예정' && gate.basis.startsWith('앞선 Gate') ? gate.basis : '아직 판정 전입니다.'}</p>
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

          {!shownGates.length && <p className="far-empty">이 단계에서 확인할 Gate 기록이 없습니다.</p>}
        </div>
        </section>

        {bom && (
          <section className="far-history" aria-labelledby="far-life-history-title">
            <header className="far-history__head">
              <h2 id="far-life-history-title">Lifecycle 이력</h2>
            </header>
            <div className="far-gates">
              {lifecycleHistory.map((group) => (
                <article className="far-gate" key={group.state}>
                  <header className="far-gate__head">
                    <h3>Lifecycle</h3>
                    <p className="far-gate__meta">{[group.date, group.owner].filter(Boolean).join(' · ')}</p>
                  </header>
                  <div className="far-gate__rows">
                    <div className="far-gate__row">
                      <span className="far-gate__label">변경</span>
                      <span className="far-gate__value">{group.state}</span>
                      <span className="far-gate__status" />
                    </div>
                  </div>
                  {(group.state === 'DEVELOPING' || group.state === 'DEPRECATED' || group.state === 'RETIRED') && group.description && (
                    <p className="far-gate__note">{group.description}</p>
                  )}
                </article>
              ))}
              {!lifecycleHistory.length && <p className="far-empty">아직 Lifecycle 이력이 없습니다.</p>}
            </div>
          </section>
        )}
        </div>

        <aside className="far-side">
          <section className="far-card far-conditions" aria-labelledby="far-conditions-title">
            <h2 id="far-conditions-title">Lifecycle 전이 조건</h2>
            <LifecycleGateConditions
              from={viewGroup?.from}
              state={shownState}
              gates={shownGates}
              description={viewGroup?.description}
              autoCondition={viewGroup?.autoCondition}
              approvalRequired={!bom && shownState === 'APPROVED'}
              empty={viewGroup ? '별도 Gate 판정이 없습니다.' : 'Gate 판정 대상이 아닙니다.'}
            />
          </section>

          {bom && (
            <section className="far-card" aria-labelledby="far-checks-title">
              <h2 id="far-checks-title">확인 항목</h2>
              <ul className="ad-checks">
                {bomCheckItems.map((check) => (
                  <li key={check.label}>
                    <span className="label">{check.label}</span>
                    <span className={`value ${check.tone}`}>{check.value}</span>
                  </li>
                ))}
              </ul>
              <p className="note">BOM 승인 전에 확인하는 항목의 현재 상태입니다.</p>
            </section>
          )}

          {bom ? (
            <section className="far-card far-change" aria-labelledby="far-change-title">
              <h2 id="far-change-title">BOM 등록</h2>
              {hasBaseline ? (
                <p className="far-change__complete">
                  등록 완료 · <BomLink baselineId={item.baselineId}>{item.baselineId}</BomLink>
                </p>
              ) : (
                <div className="far-change__actions">
                  {onReject && <button type="button" className="far-change__button far-change__button--secondary" onClick={() => setRejecting(true)}>반려</button>}
                  <button type="button" className="far-change__button" onClick={() => setConfirming(true)}>등록</button>
                </div>
              )}
            </section>
          ) : (
          <section className="far-card far-change" aria-labelledby="far-change-title">
            <h2 id="far-change-title">APPROVED 변경</h2>
            {proposed && approvalBlockers.length > 0 && (
              <div className="far-change__blockers" role="status">
                <p className="far-change__blockers-title">G1~G3 Gate를 모두 통과해야 승인할 수 있습니다.</p>
                <ul className="far-change__blockers-list">
                  {approvalBlockers.map(({ gate, reason }) => (
                    <li key={gate.gateId}>
                      <span>Gate {Number(gate.gateId.slice(1))} {gate.gateName}</span>
                      <b>{reason}</b>
                    </li>
                  ))}
                </ul>
                <p className="far-change__blockers-hint">요청자에게 수정 또는 증거 제출을 요청한 뒤 다시 검토해 주세요.</p>
              </div>
            )}
            {proposed ? (
              <div className="far-change__actions">
                {onReject && <button type="button" className="far-change__button far-change__button--secondary" onClick={() => setRejecting(true)}>반려</button>}
                <button
                  type="button"
                  className="far-change__button"
                  disabled={!canApprove}
                  title={canApprove ? undefined : 'G1~G3 Gate를 모두 통과해야 승인할 수 있습니다.'}
                  onClick={() => setConfirming(true)}
                >
                  승인하기
                </button>
              </div>
            ) : (
              <p className="far-change__complete">
                {item.lifecycle === 'APPROVED' ? 'APPROVED 승인 완료' : `${item.lifecycle} 승인 완료`}
              </p>
            )}
          </section>
          )}
        </aside>
      </section>

      {rejecting && onReject && (
        <RejectModal
          subject={`${item.featureId} ${item.name}`}
          onClose={() => setRejecting(false)}
          onConfirm={(reason) => {
            setRejecting(false)
            onReject(reason)
          }}
        />
      )}

      {confirming && (
        <Modal title={bom ? 'BOM 등록' : 'Lifecycle 변경'} small onClose={() => setConfirming(false)}>
          <div className="far-confirm">
            <dl className="far-confirm__list">
              <div><dt>Feature</dt><dd>{item.featureId} {item.name} <span>v {item.version}</span></dd></div>
              <div><dt>현재 상태</dt><dd>{item.lifecycle}</dd></div>
              {bom ? (
                <div><dt>BOM ID</dt><dd>{item.baselineId} → <b>{nextBaselineId}</b></dd></div>
              ) : (
                <div><dt>Gate 결과</dt><dd>{gates.filter((gate) => ['G1', 'G2', 'G3'].includes(gate.gateId)).map((gate) => `${gate.gateId} ${gate.result === 'PASS' ? 'PASS' : 'FAIL'}`).join(' · ')}</dd></div>
              )}
            </dl>
            <ApprovalReasonField value={approvalReason} onChange={setApprovalReason} />
            <p className="far-confirm__body">
              {bom ? 'BOM ID를 발급하고 BOM 목록에 반영합니다. Feature Lifecycle은 변경되지 않습니다.' : '승인 시 PROPOSED → APPROVED로 상태가 변경됩니다.'}<br />
              이 승인은 취소할 수 없습니다.
            </p>
            <button
              type="button"
              className="far-confirm__button"
              onClick={() => {
                setConfirming(false)
                onApprove(approvalReason.trim())
                setApprovalReason('')
              }}
            >
              {bom ? '등록' : '확인'}
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}
