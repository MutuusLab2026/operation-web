import { useEffect, useState, type CSSProperties } from 'react'
import { DevPausedBadge, useDevStepControl } from './devStepControl'

// Feature Lifecycle 전이, 9 Gate 판정, 그리고 별도 과정인 BOM Baseline 확정 승인을 보여주는 시연용 모달.
// 근거: Feature_Flag_통합_상세설계서 v0.81 표 6(거버넌스 역할별 작업 권한과 승인 분리), 2.5절(Gate 판정 흐름),
//       2.6절·표 13(Baseline ID 부여 절차), 데이터셋 v0.81 Topology_Gate Record(Gate 명칭).
// 실제 Gate 판정·승인은 수행하지 않는다. Gate 판정은 Topology가 하고 근거는 Gate Record에 남는다.
// Baseline 확정 승인은 Lifecycle 단계가 아니라 별도 승인이며 Lifecycle 상태를 바꾸지 않는다.

type Gate = { id: string; name: string; check: string }

const GATES: Gate[] = [
  { id: 'G1', name: 'Feature Gate', check: 'Feature ID 유일 여부, Owner 지정, 필수 속성 입력' },
  { id: 'G2', name: 'Requirement Gate', check: '유효한 상위 요구사항(ALM) 최소 1건 연결' },
  { id: 'G3', name: 'Variant Gate', check: '대상 차량 사양(UPG-VC)이 적용 가능 범위에 포함되는지' },
  { id: 'G4', name: 'Control Gate', check: '제어점별 안전 기본값(Safe Default)·복구(Rollback)·차단(Kill) 설정' },
  { id: 'G5', name: 'Verification Gate', check: '시험 증거 최소 1건, 필수 Test Case 누락 없음, HW/SW 형상 일치' },
  { id: 'G6', name: 'Supplier Gate', check: '협력사 SBOM 제출, Function ID 매핑 100%' },
  { id: 'G7', name: 'Safety/Security Gate', check: 'ASIL 등급별 필수 안전·보안 검증 완료' },
  { id: 'G8', name: 'OTA Gate', check: '배포 서명, 무결성, 대상 차량 적합, Rollback 계획' },
  { id: 'G9', name: 'Operations Gate', check: '감사 로그 완결성, 관측 지표·경보, 운영 대응 계획' },
]

const STAGES = [
  { state: 'PROPOSED', caption: '제안', enabled: true },
  { state: 'APPROVED', caption: '정의 승인', enabled: true },
  { state: 'DEVELOPING', caption: '개발', enabled: true },
  { state: 'VERIFIED', caption: '검증', enabled: true },
  { state: 'RELEASED', caption: '출시 승인', enabled: true },
  { state: 'DEPRECATED', caption: '비활성', enabled: false },
  { state: 'RETIRED', caption: '비활성', enabled: false },
]

// 표 13 Baseline ID 부여 절차(변경 알림은 기존 Baseline이 있는 Feature에 새 Version이 생길 때만 해당해 이 시연에서는 생략)
const BASELINE_STEPS = [
  { name: '반영 자격 조회', role: '시스템(BOM)' },
  { name: '별도 승인 요청', role: 'Feature 작성자' },
  { name: '확정 승인', role: 'BOM 승인자' },
  { name: '채번·Snapshot 저장', role: '시스템(BOM/형상관리)' },
  { name: '조회 제공·이벤트 발행', role: '시스템(BOM)' },
]

type Step = { stage: number; passed: number; running: number | null; justPassed: number | null; baselineDone: number; baselineRunning: number | null; baselineActive: boolean; text: string; ms: number }

// Gate 말풍선에서 확인 항목을 하나씩 확인한 뒤 PASS로 이어진다. 항목 수에 따라 판정 시간이 늘어난다.
const ITEM_MS = 650
const PASS_MS = 1500
const checkItems = (gate: Gate) => gate.check.split(/,\s*/)
const MOVE_MS = 1700
const BASELINE_MS = 1600
const HOLD_MS = 2600

// Gate별 확인 내용(check)은 상세설계서 v0.81 표 11(9 Gate별 입력과 판정 기준)을 따르며 Gate 위 말풍선에 보여준다.
const gateText = (index: number) => `Topology가 ${GATES[index].id} ${GATES[index].name}를 판정합니다.`

const passText = (index: number) => `${GATES[index].id} ${GATES[index].name}가 PASS입니다.`

const lifecycle = (stage: number, passed: number, running: number | null, text: string, ms: number, justPassed: number | null = null): Step => ({ stage, passed, running, justPassed, baselineDone: 0, baselineRunning: null, baselineActive: false, text, ms })
// Gate 하나는 `판정 중`과 `PASS` 두 단계로 보여준다. 말풍선이 각 단계를 해당 Gate 위에 붙어서 알려준다.
const gate = (stage: number, index: number): Step[] => [
  lifecycle(stage, index, index, gateText(index), 700 + checkItems(GATES[index]).length * ITEM_MS),
  lifecycle(stage, index + 1, null, passText(index), PASS_MS, index),
]
const baseline = (done: number, running: number | null, text: string, ms: number): Step => ({ stage: 4, passed: 9, running: null, justPassed: null, baselineDone: done, baselineRunning: running, baselineActive: true, text, ms })

const buildSteps = (baselineId: string): Step[] => [
  lifecycle(0, 0, null, 'Feature가 등록되었습니다. Registry가 Feature ID와 초기 Version을 채번하고 PROPOSED로 시작합니다.', MOVE_MS),
  ...gate(0, 0), ...gate(0, 1), ...gate(0, 2),
  lifecycle(1, 3, null, 'G1~G3가 PASS입니다. Feature 승인자가 Gate Record를 확인하고 정의를 승인했습니다. (PROPOSED → APPROVED)', MOVE_MS),
  lifecycle(2, 3, null, 'Control Point가 입력되어 있어 Registry가 DEVELOPING으로 전이합니다. Function·SW·제어기를 연결합니다.', MOVE_MS),
  ...gate(2, 3), ...gate(2, 4), ...gate(2, 5), ...gate(2, 6),
  lifecycle(3, 7, null, 'G4~G7이 모두 PASS입니다. 별도 승인자 없이 Registry가 VERIFIED로 전이합니다. (DEVELOPING → VERIFIED)', MOVE_MS),
  ...gate(3, 7), ...gate(3, 8),
  lifecycle(4, 9, null, 'G8~G9가 PASS입니다. Feature 출시 담당자가 출시를 승인했습니다. (VERIFIED → RELEASED) 여기까지가 Lifecycle 전이입니다.', MOVE_MS + 300),
  baseline(0, 0, 'BOM 시스템이 반영 자격을 조회합니다. Feature Version 상태가 APPROVED 이상(RELEASED)이면 가능하고, PROPOSED는 불가합니다.', BASELINE_MS),
  baseline(1, 1, 'Feature 작성자가 고정할 Feature ID와 Version을 지정해 Baseline 확정 승인을 요청합니다. (Lifecycle 전이와 별도)', BASELINE_MS),
  baseline(2, 2, 'BOM 승인자(정의 승인자와 분리)가 속성, 적용 범위, Topology 결과를 확인하고 확정 승인합니다.', BASELINE_MS),
  baseline(3, 3, `시스템(BOM/형상관리)이 ${baselineId}을 채번하고 Lifecycle을 제외한 속성의 내용 해시와 함께 Snapshot을 저장한 뒤 Registry의 baseline_id에 반영합니다.`, BASELINE_MS),
  baseline(5, null, `Catalog와 Registry가 ${baselineId}을 조회할 수 있도록 BOM이 갱신하고 이벤트를 발행했습니다. Baseline 확정은 상태를 바꾸지 않아 Lifecycle은 RELEASED 그대로입니다.`, HOLD_MS),
]


const FLOW_STATES = [
  { state: 'PROPOSED', caption: '제안' },
  { state: 'APPROVED', caption: '정의 승인' },
  { state: 'DEVELOPING', caption: '개발' },
  { state: 'VERIFIED', caption: '검증' },
  { state: 'RELEASED', caption: '출시 승인' },
]

function StateBox({ index, stage, cell }: { index: number; stage: number; cell: string }) {
  const item = FLOW_STATES[index]
  const status = index < stage ? 'done' : index === stage ? (index === 4 ? 'released' : 'active') : 'pending'
  return (
    <div className={`fl-state ${status} ${cell}`} aria-current={status === 'active' || status === 'released' ? 'step' : undefined}>
      <b>{item.state}</b><small>{item.caption}</small>
    </div>
  )
}

// 두 상태 사이에서 Gate(◇)를 차례로 통과하는 구간. Gate 상태는 전이 단계에서 파생한다.
function GateRun({ from, to, current, cell }: { from: number; to: number; current: Step; cell: string }) {
  const gates = GATES.slice(from, to)
  return (
    <div className={`fl-gates ${cell}`} role="list" aria-label="Gate 판정">
      {gates.map((gate, offset) => {
        const index = from + offset
        const state = index < current.passed ? 'pass' : index === current.running ? 'running' : 'pending'
        const bubble = current.running === index ? 'running' : current.justPassed === index ? 'pass' : null
        return (
          <span className="fl-gate-wrap" role="listitem" key={gate.id}>
            <span className={`fl-line ${index <= current.passed - 1 || index === current.running ? 'on' : ''}`} aria-hidden="true" />
            <span className="fl-gate-box" data-tip={bubble ? undefined : `${gate.id} ${gate.name}
${gate.check}`}>
              <span className={`fl-gate ${state}`}><i>{gate.id}</i></span>
              {bubble && (
                <span className={`fl-bubble ${bubble}`} role="status">
                  <small>{gate.id} {gate.name}</small>
                  <ul>{checkItems(gate).map((item, order) => <li key={item} style={{ '--i': order } as CSSProperties}><span className="tick" aria-hidden="true">✓</span>{item}</li>)}</ul>
                  <b>{bubble === 'pass' ? 'PASS ✓' : '판정 중…'}</b>
                </span>
              )}
            </span>
          </span>
        )
      })}
      <span className={`fl-line tail ${to <= current.passed ? 'on' : ''}`} aria-hidden="true" />
    </div>
  )
}

type Props = { featureName: string; baselineId: string; onCancel: () => void; onComplete: () => void }

export default function FeatureApprovalModal({ featureName, baselineId, onCancel, onComplete }: Props) {
  const [steps] = useState(() => buildSteps(baselineId))
  const [step, setStep] = useState(0)
  const last = steps.length - 1
  const finished = step >= last
  const current = steps[step]

  const { dev, paused } = useDevStepControl(() => setStep((value) => Math.min(value + 1, last)), () => setStep((value) => Math.max(value - 1, 0)))

  useEffect(() => {
    if (paused) return undefined
    if (step >= last) return undefined
    const timer = window.setTimeout(() => setStep(step + 1), current.ms)
    return () => window.clearTimeout(timer)
  }, [step, last, current.ms, paused])

  // 끝까지 진행해도 자동으로 닫지 않는다. 닫기(또는 Esc)를 눌러야 결과가 반영되며 닫힌다.
  const close = finished ? onComplete : onCancel
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') close() }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [close])

  return (
    <div className="modal-backdrop">
      <section className="approval-modal wide" role="dialog" aria-modal="true" aria-label="Feature 승인 진행">
        <header className="modal-header">
          <DevPausedBadge dev={dev} paused={paused} />
          <div><h2>Feature 승인 · 출시</h2><p>{featureName}</p></div>
          <button className="icon-button" type="button" aria-label="닫기" onClick={close}>×</button>
        </header>

        <div className="approval-body">
          <div className={`approval-status ${finished ? 'released' : ''}${current.baselineActive ? ' baseline' : ''}`} role="status" aria-live="polite">
            <i className={`lifecycle-status ${current.baselineActive ? 'baseline' : STAGES[current.stage].state.toLowerCase()}`}>{current.baselineActive ? 'BASELINE' : STAGES[current.stage].state}</i>
            <span>{current.text}</span>
          </div>

          <div className="track-label"><b>① Lifecycle 전이</b><span>승인자와 Gate 판정 결과에 따라 Registry가 상태를 전환합니다. Gate(◇)는 Topology가 판정하고 근거는 Gate Record에 기록됩니다.</span></div>
          <div className="fl-diagram" aria-label="Feature Lifecycle 전이와 9 Gate">
            <StateBox index={0} stage={current.stage} cell="c1 r1" />
            <GateRun from={0} to={3} current={current} cell="c2 r1" />
            <StateBox index={1} stage={current.stage} cell="c3 r1" />
            <div className={`fl-elbow ${current.stage >= 2 ? 'done' : ''}`} aria-hidden="true"><em>개발 착수</em></div>
            <StateBox index={2} stage={current.stage} cell="c1 r3" />
            <GateRun from={3} to={7} current={current} cell="c2 r3" />
            <StateBox index={3} stage={current.stage} cell="c3 r3" />
            <GateRun from={7} to={9} current={current} cell="c4 r3" />
            <StateBox index={4} stage={current.stage} cell="c5 r3" />
            <div className="fl-elbow later" aria-hidden="true"><em>신규 제공 제한</em></div>
            <div className="fl-disabled c3 r5" title="데모에서는 RELEASED까지만 진행합니다."><b>DEPRECATED</b></div>
            <span className="fl-line off c4 r5" aria-hidden="true" />
            <div className="fl-disabled c5 r5" title="데모에서는 RELEASED까지만 진행합니다."><b>RETIRED</b></div>
          </div>
          <p className="fl-legend">G1~G3: PROPOSED → APPROVED · G4~G7: DEVELOPING → VERIFIED · G8~G9: VERIFIED → RELEASED · 검증 실패 시 DEVELOPING 재작업</p>

          <div className={`baseline-panel${current.baselineActive ? ' active' : ''}`}>
            <div className="track-label baseline"><b>② BOM Baseline 확정 승인</b><em>별도 과정 · Lifecycle 전이 아님</em><span>정의 승인과 별도의 승인 사건이며 Feature의 Lifecycle 상태를 바꾸지 않습니다.</span></div>
            <ol className="baseline-steps" aria-label="Baseline 확정 승인 절차">
              {BASELINE_STEPS.map((item, index) => {
                const state = index < current.baselineDone ? 'done' : index === current.baselineRunning ? 'running' : 'pending'
                return (
                  <li key={item.name} className={`baseline-step ${state}`}>
                    <span className="baseline-dot" aria-hidden="true">{state === 'done' ? '✓' : index + 1}</span>
                    <b>{item.name}</b>
                    <small>{item.role}</small>
                  </li>
                )
              })}
            </ol>
            <div className="baseline-id">Baseline ID <b>{current.baselineDone >= 4 ? baselineId : '미발급'}</b></div>
          </div>

        </div>

        <footer className="modal-actions approval-actions">
          <small>데모용 시각효과입니다. 실제 Gate 판정과 승인은 수행하지 않습니다.</small>
          <button className={finished ? 'primary-btn' : 'secondary-btn'} type="button" onClick={close}>닫기</button>
        </footer>
      </section>
    </div>
  )
}
