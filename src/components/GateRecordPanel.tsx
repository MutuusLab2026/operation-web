import { Fragment, useEffect, useState } from 'react'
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
  description?: string
  asil?: string
  requirementId?: string
  hwVcs?: { upgVc: string }[]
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

// Gate Record가 존재하는 행은 판정이 끝난 행이다. PASS는 행 자체로 드러나므로
// 예외 상태(검토 중·Fail)만 행에 표시한다.
const gateRowStatus = (gate: GateView) => (gate.result === 'PASS' ? null : gateStatus(gate))

// G3 기준 문장은 데이터셋 원문이 길어 좁은 열에서 두 줄로 깨진다. 화면에는 같은 의미의 짧은 문구를 쓴다.
export const criterionLabel = (gateId: string, criterion: string) =>
  gateId === 'G3' && criterion.startsWith('대상 차량 사양이 적용 가능한 사양 범위에 포함')
    ? '차량 사양이 UPG-VC 적용 범위에 포함'
    : criterion

// 판정 근거: 기준 문장 대신 이 Feature Version에서 확인한 실제 증거 값을 라벨·칩으로 보여 준다.
// 요구사항(G2)은 ALM 목록과 같은 타입 아이콘·키·상태 배지 표기를 쓴다.
function GateBasis({ gate }: { gate: GateView }) {
  if (!gate.basisItems?.length) return <span className="lh-basis-text">{gate.basis}</span>
  return (
    <div className="lh-basis">
      {gate.basisItems.map((item, index) => (
        <div className="lh-basis-row" key={`${item.criterion}-${index}`}>
          <span className="lh-basis-criterion">{criterionLabel(gate.gateId, item.criterion)}</span>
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

// Registry 상세와 Feature 승인 화면에서 같은 Lifecycle/Gate 이력을 쓴다.
// Gate 행만 접고 펼칠 수 있고, 여러 Gate Record를 동시에 열어 둘 수 있다.
export function LifecycleHistoryTable({ feature, requestedAt, className = '', onOpenGateDetail }: {
  feature: GateFeature
  requestedAt?: string
  className?: string
  onOpenGateDetail?: (gateId: string) => void
}) {
  const groups = buildLifecycleHistory({
    featureId: feature.id,
    version: feature.version,
    lifecycle: feature.lifecycle ?? 'PROPOSED',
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
  const openStateKey = `lifecycle:open:${feature.id}:${feature.version}`
  const scrollStateKey = `lifecycle:scroll:${feature.id}:${feature.version}`
  const [openGates, setOpenGates] = useState<Set<string>>(() => {
    const saved = window.sessionStorage.getItem(openStateKey)
    if (!saved) return new Set()
    try {
      const parsed: unknown = JSON.parse(saved)
      if (Array.isArray(parsed)) return new Set(parsed.filter((value): value is string => typeof value === 'string'))
    } catch {
      // 이전 버전에서 한 건만 저장한 값과도 호환한다.
    }
    return new Set([saved])
  })
  useEffect(() => {
    const savedScroll = window.sessionStorage.getItem(scrollStateKey)
    window.sessionStorage.removeItem(openStateKey)
    if (savedScroll === null) return
    window.sessionStorage.removeItem(scrollStateKey)
    const top = Number(savedScroll)
    if (Number.isFinite(top)) window.requestAnimationFrame(() => window.scrollTo(0, top))
  }, [openStateKey, scrollStateKey])

  const toggleGate = (key: string) => {
    setOpenGates((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }
  const openGateDetail = (gateId: string, gateKey: string) => {
    // 상세를 보고 돌아왔을 때 펼쳐 둔 Gate를 모두 복원한다.
    const expanded = new Set(openGates)
    expanded.add(gateKey)
    window.sessionStorage.setItem(openStateKey, JSON.stringify(Array.from(expanded)))
    window.sessionStorage.setItem(scrollStateKey, String(window.scrollY))
    onOpenGateDetail?.(gateId)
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
            // 아직 판정 전인 Gate도 단계와 기준을 확인할 수 있도록 모두 표시한다.
            const gates = group.gates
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
                      <tr className={`lh-row lh-row-gate${gate.result === '예정' ? ' pending' : ''}${detailOpen ? ' open' : ''}`}>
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
                            {onOpenGateDetail && (
                              <div className="lh-gate-detail-link">
                                <button type="button" onClick={() => openGateDetail(gate.gateId, gateKey)}>
                                  Gate 상세 보기 <span aria-hidden="true">→</span>
                                </button>
                              </div>
                            )}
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

// Registry·BOM 상세의 `Lifecycle history 확인`: 승인 마스터의 기능별 이력 카드와 달리
// 한 Feature의 확정된 판정 기록만 시간 순서대로 펼쳐 보여 준다(2026-10-23 전달 이미지).
export function LifecycleHistoryPage({ feature, requestedAt, origin = 'registry', onBack, onOpenList, onOpenDetail, onOpenGateDetail }: {
  feature: GateFeature
  requestedAt?: string
  origin?: 'registry' | 'bom'
  onBack: () => void
  onOpenList: () => void
  onOpenDetail: () => void
  onOpenGateDetail?: (gateId: string) => void
}) {
  return (
    <main className="fp-main narrow">
      <Breadcrumb
        onBack={onBack}
        items={origin === 'bom'
          ? [{ label: 'BOM', onClick: onOpenList }, { label: 'Feature 상세', onClick: onOpenDetail }, { label: 'Lifecycle history' }]
          : [{ label: 'Registry', onClick: onOpenList }, { label: 'Registry 상세', onClick: onOpenDetail }, { label: 'Lifecycle history' }]}
      />
      <header className="lh-page-head">
        <div className="lh-page-title">
          <span className="lh-page-id">{feature.id}</span>
          <span className="lh-page-ver">v {feature.version}</span>
        </div>
        <h1 className="lh-page-name">{feature.name}</h1>
        <p className="lh-page-status"><span className="label">Status</span><span className="lh-current">{feature.lifecycle ?? '-'}</span></p>
      </header>

      <LifecycleHistoryTable feature={feature} requestedAt={requestedAt} onOpenGateDetail={onOpenGateDetail} />
    </main>
  )
}

