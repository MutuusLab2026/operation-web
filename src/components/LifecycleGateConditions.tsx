import type { GateView } from '../mocks/gateRecordFixtures'

type Props = {
  from?: string | null
  state: string
  gates: GateView[]
  description?: string
  autoCondition?: string
  approvalRequired?: boolean
  empty: string
}

const conditionStatus = (gate: GateView) => {
  if (gate.result === 'PASS') return { label: 'PASS', tone: 'far-status--pass' }
  if (gate.result === '예정') return { label: '미판정', tone: 'far-status--muted' }
  return { label: 'FAIL', tone: 'far-status--fail' }
}

// 승인 마스터와 Registry/BOM 이력 화면이 같은 전이 조건 카드를 쓰도록 맞춘다.
export function LifecycleGateConditions({ from, state, gates, description, autoCondition, approvalRequired = false, empty }: Props) {
  const transition = from ? `${from} → ${state}` : state
  const mode = gates.length
    ? approvalRequired ? 'Gate 판정 + 승인' : 'Gate 판정'
    : autoCondition ? '자동 판정' : from ? 'Gate 없음' : '초기 상태'

  return (
    <div className="far-conditions__list">
      <div className="far-condition far-condition--transition">
        <span>{transition}</span>
        <span className="far-status">{mode}</span>
      </div>
      {gates.map((gate) => {
        const status = conditionStatus(gate)
        return (
          <div className="far-condition" key={`condition:${gate.gateId}`}>
            <span>GATE {gate.gateId.slice(1)}</span>
            <span className={`far-status ${status.tone}`}>{status.label}</span>
          </div>
        )
      })}
      {autoCondition && (
        <div className="far-condition far-condition--auto">
          <span>자동 전이 조건</span>
          <span className="far-condition__value">{autoCondition}</span>
        </div>
      )}
      {approvalRequired && (
        <div className="far-condition far-condition--auto">
          <span>승인</span>
          <span className="far-condition__value">승인 요청 후 승인 완료 필요</span>
        </div>
      )}
      {!gates.length && description && <p className="far-condition__note">{description}</p>}
      {!gates.length && !autoCondition && !description && <p className="far-empty">{empty}</p>}
    </div>
  )
}
