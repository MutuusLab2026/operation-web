import { Fragment, useState } from 'react'
import { Breadcrumb } from './ui'
import { RequirementLinkSummary } from './RequirementLinkPicker'
import {
  GATE_CRITERIA,
  GATE_INPUTS,
  buildLifecycleHistory,
  formatGateDate,
  type GateView,
} from '../mocks/gateRecordFixtures'

export type GateFeature = {
  key: string
  id: string
  version: string
  name: string
  requestedAt?: string
  country?: string
  vehicleModel?: string
  trim?: string
  owner?: string
  lifecycle?: string
  registeredAt?: string
}

type StatusTone = 'pass' | 'fail' | 'warning' | 'pending'

const gateStatus = (gate: GateView): { label: string; tone: StatusTone } => {
  if (gate.result === 'PASS') return { label: 'Pass', tone: 'pass' }
  if (gate.result === 'FAIL') return { label: 'Fail', tone: 'fail' }
  if (gate.result === '검토 중') return { label: '검토 중', tone: 'warning' }
  if (gate.result === 'CONDITIONAL') return { label: '조건부', tone: 'warning' }
  return { label: '예정', tone: 'pending' }
}

const appliedText = (feature: GateFeature) =>
  [feature.country, feature.vehicleModel, feature.trim].filter(Boolean).join(' | ') || '-'

// Gate Record가 존재하는 행은 판정이 끝난 행이다. PASS는 행 자체로 드러나므로
// 예외 상태(검토 중·Fail)만 행에 표시한다.
const gateRowStatus = (gate: GateView) => (gate.result === 'PASS' ? null : gateStatus(gate))

// 판정 근거: 기준 문장 대신 이 Feature Version에서 확인한 실제 증거 값을 라벨·칩으로 보여 준다.
// 요구사항(G2)은 ALM 목록과 같은 타입 아이콘·키·상태 배지 표기를 쓴다.
function GateBasis({ gate }: { gate: GateView }) {
  if (!gate.basisItems?.length) return <span className="lh-basis-text">{gate.basis}</span>
  return (
    <div className="lh-basis">
      {gate.basisItems.map((item, index) => (
        <div className="lh-basis-row" key={`${item.criterion}-${index}`}>
          <span className="lh-basis-criterion">{item.criterion}</span>
          <span className="lh-basis-value">
            {item.kind === 'requirement' && item.values?.length ? (
              <RequirementLinkSummary requirementId={item.values.join(',')} showStatus={false} />
            ) : item.values?.length ? (
              item.values.map((value) => <span key={value} className={`lh-basis-chip${item.kind === 'ref' ? ' ref' : ''}`}>{value}</span>)
            ) : item.value ? (
              <span>{item.value}</span>
            ) : null}
            {item.pass && <span className="lh-basis-soft pass">{item.pass}</span>}
            {item.warning && <span className="lh-basis-soft warning">{item.warning}</span>}
          </span>
        </div>
      ))}
    </div>
  )
}

export function GateRecordBox({ features, onOpen }: { features: GateFeature[]; onOpen: (key: string) => void }) {
  return (
    <section className="ma-lifecycle" aria-label="Lifecycle history">
      <div className="lh-section-head">
        <div>
          <h2 className="ma-title">LIFECYCLE HISTORY <span className="ma-count">{features.length}건</span></h2>
          <p className="lh-section-sub">승인 대기 Feature의 Lifecycle 전이와 Gate Record입니다. Step을 누르면 판정 상세를 펼칩니다.</p>
        </div>
        <div className="lh-legend" aria-label="판정 상태 범례">
          <span className="pass">Pass</span>
          <span className="fail">Fail</span>
          <span className="warning">검토 중</span>
          <span className="pending">예정</span>
        </div>
      </div>

      {features.length ? (
        <div className="lh-features">
          {features.map((feature) => <GateHistoryCard key={feature.key} feature={feature} onOpen={onOpen} />)}
        </div>
      ) : (
        <div className="fp-card"><div className="fp-empty">승인 대기 Feature가 없습니다. Feature 승인 요청이 들어오면 Lifecycle history가 표시됩니다.</div></div>
      )}
    </section>
  )
}

// Registry 상세와 Feature 승인 화면에서 같은 Lifecycle/Gate 이력을 쓴다.
// Gate 행만 접고 펼칠 수 있고, 여러 Gate Record를 동시에 열어 둘 수 있다.
export function LifecycleHistoryTable({ feature, requestedAt, className = '' }: {
  feature: GateFeature
  requestedAt?: string
  className?: string
}) {
  const groups = buildLifecycleHistory({
    featureId: feature.id,
    version: feature.version,
    lifecycle: feature.lifecycle ?? 'PROPOSED',
    owner: feature.owner,
    registeredAt: feature.registeredAt,
    requestedAt,
  })
  const [openGates, setOpenGates] = useState<Set<string>>(() => new Set())
  const toggleGate = (key: string) => {
    setOpenGates((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  return (
    <section className={`lh-page-card${className ? ` ${className}` : ''}`} aria-label="Lifecycle history">
      <table className="lh-table lh-table-page">
        <colgroup>
          <col className="lh-col-step" />
          <col className="lh-col-input" />
          <col className="lh-col-criterion" />
          <col className="lh-col-owner" />
          <col className="lh-col-date" />
          <col className="lh-col-status" />
        </colgroup>
        <thead>
          <tr>
            <th>Step</th>
            <th>입력 항목</th>
            <th>기준</th>
            <th>담당자</th>
            <th>판정일</th>
            <th>상태</th>
          </tr>
        </thead>
        <tbody>
          {groups.map((group) => {
            const gates = group.gates.filter((gate) => gate.result !== '예정')
            return (
              <Fragment key={group.state}>
                <tr className={`lh-row lh-row-life${group.reached ? '' : ' pending'}`}>
                  <td>
                    <div className="lh-step">
                      <span className={`lh-badge life${group.reached ? '' : ' pending'}`}>Lifecycle</span>
                      <span className="lh-step-name">{group.state}</span>
                    </div>
                  </td>
                  <td>{group.input}</td>
                  <td>{group.criterion}</td>
                  <td>{group.owner}</td>
                  <td>{group.date}</td>
                  <td><span className={`lh-status ${group.reached ? 'pass' : 'pending'}`}>{group.reached ? 'Pass' : '예정'}</span></td>
                </tr>
                {gates.map((gate, index) => {
                  const gateKey = `${group.state}:${gate.gateId}:${index}`
                  const detailOpen = openGates.has(gateKey)
                  const status = gateRowStatus(gate)
                  return (
                    <Fragment key={gateKey}>
                      <tr className={`lh-row lh-row-gate${detailOpen ? ' open' : ''}`}>
                        <td>
                          <button type="button" className="lh-step lh-child-step lh-gate-toggle" aria-expanded={detailOpen} onClick={() => toggleGate(gateKey)}>
                            <span className={`lh-folder-arrow${detailOpen ? ' open' : ''}`} aria-hidden="true">
                              <svg width="10" height="10" viewBox="0 0 10 10"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </span>
                            <span className="lh-badge gate">Gate {gate.gateId.slice(1)}</span>
                            <span className="lh-step-name">{gate.gateName}</span>
                          </button>
                        </td>
                        <td>{GATE_INPUTS[gate.gateId] ?? '-'}</td>
                        <td>{GATE_CRITERIA[gate.gateId] ?? '-'}</td>
                        <td>{gate.judgeRole}</td>
                        <td>{formatGateDate(gate.judgedAt)}</td>
                        <td>{status && <span className={`lh-status ${status.tone}`}>{status.label}</span>}</td>
                      </tr>
                      {detailOpen && (
                        <tr className="lh-detail lh-detail-page">
                          <td colSpan={6}>
                            <dl className="lh-detail-grid lh-detail-grid-page">
                              <div><dt>판정 주체</dt><dd>Topology</dd></div>
                              <div><dt>판정 근거 확인 책임</dt><dd>{gate.judgeRole}</dd></div>
                              <div><dt>판정 시각</dt><dd>{gate.judgedAt}</dd></div>
                              <div className="wide"><dt>판정 근거</dt><dd><GateBasis gate={gate} /></dd></div>
                            </dl>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  )
                })}
              </Fragment>
            )
          })}
        </tbody>
      </table>
    </section>
  )
}

// Registry 상세의 `Lifecycle history 확인`: 승인 마스터의 기능별 이력 카드와 달리
// 한 Feature의 확정된 판정 기록만 시간 순서대로 펼쳐 보여 준다(2026-10-23 전달 이미지).
export function LifecycleHistoryPage({ feature, requestedAt, onBack, onOpenList, onOpenDetail }: {
  feature: GateFeature
  requestedAt?: string
  onBack: () => void
  onOpenList: () => void
  onOpenDetail: () => void
}) {
  return (
    <main className="fp-main narrow">
      <Breadcrumb
        onBack={onBack}
        items={[{ label: 'Registry', onClick: onOpenList }, { label: 'Registry 상세', onClick: onOpenDetail }, { label: 'Lifecycle history' }]}
      />
      <header className="lh-page-head">
        <div className="lh-page-title">
          <span className="lh-page-id">{feature.id}</span>
          <span className="lh-page-ver">v {feature.version}</span>
        </div>
        <h1 className="lh-page-name">{feature.name}</h1>
        <p className="lh-page-status"><span className="label">Status</span><span className="lh-current">{feature.lifecycle ?? '-'}</span></p>
      </header>

      <LifecycleHistoryTable feature={feature} requestedAt={requestedAt} />
    </main>
  )
}

function GateHistoryCard({ feature, onOpen }: { feature: GateFeature; onOpen: (key: string) => void }) {
  const groups = buildLifecycleHistory({
    featureId: feature.id,
    version: feature.version,
    lifecycle: feature.lifecycle ?? 'PROPOSED',
    owner: feature.owner,
    registeredAt: feature.registeredAt,
    requestedAt: feature.requestedAt,
  })
  // 아직 도달하지 않은 단계는 접어 두고, 현재까지의 판정 이력만 펼쳐 보여 준다. Step을 누르면 Gate Record가 펼쳐진다.
  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set(groups.filter((group) => !group.reached).map((group) => group.state)))
  const [openGates, setOpenGates] = useState<Set<string>>(() => new Set())

  const toggleLifecycle = (state: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev)
      if (next.has(state)) next.delete(state)
      else next.add(state)
      return next
    })
  }

  const toggleGate = (key: string) => {
    setOpenGates((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  return (
    <article className="lh-block">
      <header className="lh-head">
        <div className="lh-head-main">
          <div className="lh-head-title">
            <button type="button" className="lh-head-id" onClick={() => onOpen(feature.key)} title="Registry 상세 열기">{feature.id}</button>
            <span className="lh-head-ver">v {feature.version}</span>
          </div>
          <h3 className="lh-head-name">{feature.name}</h3>
        </div>
        <dl className="lh-meta">
          <div className="lh-meta-applied"><dt>적용 정보</dt><dd>{appliedText(feature)}</dd></div>
          <div><dt>Owner</dt><dd>{feature.owner || '-'}</dd></div>
          <div><dt>현재 상태</dt><dd><span className="lh-current">{feature.lifecycle ?? '-'}</span></dd></div>
        </dl>
      </header>

      <div className="lh-card">
        <table className="lh-table">
          <colgroup>
            <col className="lh-col-step" />
            <col className="lh-col-input" />
            <col className="lh-col-criterion" />
            <col className="lh-col-owner" />
            <col className="lh-col-date" />
            <col className="lh-col-status" />
          </colgroup>
          <thead>
            <tr>
              <th>Step</th>
              <th>입력 항목</th>
              <th>기준</th>
              <th>담당자</th>
              <th>판정일</th>
              <th>상태</th>
            </tr>
          </thead>
          <tbody>
            {groups.map((group) => {
              const groupOpen = !collapsed.has(group.state)
              return (
                <Fragment key={group.state}>
                  <tr className="lh-row lh-row-life">
                    <td>
                      <button
                        type="button"
                        className="lh-step"
                        aria-expanded={groupOpen}
                        disabled={!group.gates.length}
                        onClick={() => toggleLifecycle(group.state)}
                      >
                        {group.gates.length > 0 && <span className={`lh-chev ${groupOpen ? 'open' : ''}`} aria-hidden="true">▸</span>}
                        <span className="lh-badge life">Lifecycle</span>
                        <span className="lh-step-name">{group.state}</span>
                      </button>
                    </td>
                    <td>{group.input}</td>
                    <td>{group.criterion}</td>
                    <td>{group.owner}</td>
                    <td>{group.date}</td>
                    <td><span className={`lh-status ${group.reached ? 'pass' : 'pending'}`}>{group.reached ? 'Pass' : '예정'}</span></td>
                  </tr>
                  {groupOpen && group.gates.map((gate, index) => {
                    const gateKey = `${group.state}:${gate.id}:${index}`
                    const detailOpen = openGates.has(gateKey)
                  const status = gateRowStatus(gate)
                      return (
                      <Fragment key={gateKey}>
                        <tr className="lh-row lh-row-gate">
                          <td>
                            <button type="button" className="lh-step" aria-expanded={detailOpen} onClick={() => toggleGate(gateKey)}>
                              <span className={`lh-chev ${detailOpen ? 'open' : ''}`} aria-hidden="true">▸</span>
                              <span className="lh-badge gate">Gate {gate.gateId.slice(1)}</span>
                              <span className="lh-step-name">{gate.gateName}</span>
                            </button>
                          </td>
                          <td>{GATE_INPUTS[gate.gateId] ?? '-'}</td>
                          <td>{GATE_CRITERIA[gate.gateId] ?? '-'}</td>
                          <td>{gate.judgeRole}</td>
                          <td>{formatGateDate(gate.judgedAt)}</td>
                          <td>{status && <span className={`lh-status ${status.tone}`}>{status.label}</span>}</td>
                        </tr>
                        {detailOpen && (
                          <tr className="lh-detail">
                            <td colSpan={6}>
                              <dl className="lh-detail-grid">
                                <div className="wide"><dt>판정 주체</dt><dd>Topology</dd></div>
                                <div><dt>판정 근거 확인 책임</dt><dd>{gate.judgeRole}</dd></div>
                                <div><dt>판정 시각</dt><dd>{gate.judgedAt}</dd></div>
                                <div className="wide full"><dt>판정 근거</dt><dd><GateBasis gate={gate} /></dd></div>
                              </dl>
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    )
                  })}
                </Fragment>
              )
            })}
          </tbody>
        </table>
      </div>
    </article>
  )
}
