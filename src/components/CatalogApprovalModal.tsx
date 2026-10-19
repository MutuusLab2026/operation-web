import { useEffect, useState } from 'react'
import { DevPausedBadge, useDevStepControl } from './devStepControl'
import { CATALOG_LIFECYCLE_FLOW, type LifecycleState } from '../domain/catalog'

type CatalogApprovalModalProps = {
  catalogName: string
  startLifecycle: LifecycleState
  onCancel: () => void
  onComplete: () => void
}

// 단계 사이를 넘어가는 시간(ms). RELEASED에 도달하면 사용자가 닫기를 누를 때까지 결과를 보여준다.
const STEP_MS = 1800

// 문구는 상세설계서 v0.81 표 17(Catalog Lifecycle 전이 조건과 승인 주체)을 따른다.
const STAGE_CAPTION: Record<string, string> = {
  PROPOSED: '제안',
  APPROVED: '구성 승인',
  DEVELOPING: '출시 대기 (선택)',
  VERIFIED: '상품 검증',
  RELEASED: '고객 출시 승인',
  DEPRECATED: '사용 중단 예정',
  RETIRED: '운영 종료',
}

const STAGE_MESSAGE: Record<string, string> = {
  PROPOSED: '상품 제안이 접수되었습니다.',
  APPROVED: 'Topology의 구성 검증(REQUIRES/EXCLUDES, 적용 범위, 중복, 유효기간)을 확인하고 상품 승인자가 구성을 승인했습니다.',
  DEVELOPING: '구성 Feature 중 아직 출시되지 않은 Version이 있으면 시스템이 모두 RELEASED될 때까지 대기합니다.',
  VERIFIED: '선택한 모든 Feature Version이 RELEASED이고 상품 자체 검증이 완료되었습니다.',
  RELEASED: '구성 승인과 별도로 상품 승인자가 고객 출시를 승인했습니다.',
}

const releasedIndex = CATALOG_LIFECYCLE_FLOW.findIndex((stage) => stage.state === 'RELEASED')

/**
 * 승인 버튼을 눌렀을 때 Lifecycle이 RELEASED까지 흘러가는 모습을 보여주는 시연용 모달.
 * 실제 검증·승인 절차는 수행하지 않으며, RELEASED에 도달하면 onComplete로 결과 반영을 요청한다.
 */
export default function CatalogApprovalModal({ catalogName, startLifecycle, onCancel, onComplete }: CatalogApprovalModalProps) {
  const startIndex = Math.max(0, CATALOG_LIFECYCLE_FLOW.findIndex((stage) => stage.state === startLifecycle))
  const [step, setStep] = useState(startIndex)
  const finished = step >= releasedIndex

  const { dev, paused } = useDevStepControl(() => setStep((value) => Math.min(value + 1, releasedIndex)), () => setStep((value) => Math.max(value - 1, startIndex)))

  useEffect(() => {
    if (paused) return undefined
    if (step >= releasedIndex) return undefined
    const timer = window.setTimeout(() => setStep(step + 1), STEP_MS)
    return () => window.clearTimeout(timer)
  }, [step, paused])

  // 끝까지 진행해도 자동으로 닫지 않는다. 닫기(또는 Esc)를 눌러야 결과가 반영되며 닫힌다.
  const close = finished ? onComplete : onCancel
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') close() }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [close])

  const current = CATALOG_LIFECYCLE_FLOW[Math.min(step, releasedIndex)]

  return (
    <div className="modal-backdrop">
      <section className="approval-modal" role="dialog" aria-modal="true" aria-label="상품 승인 진행">
        <header className="modal-header">
          <DevPausedBadge dev={dev} paused={paused} />
          <div><h2>상품 승인 · 출시</h2><p>{catalogName}</p></div>
          <button className="icon-button" type="button" aria-label="닫기" onClick={close}>×</button>
        </header>

        <div className="approval-body">
          <ol className="lifecycle-flow" aria-label="Catalog Lifecycle 전이 흐름">
            {CATALOG_LIFECYCLE_FLOW.map((stage, index) => {
              const disabled = !stage.enabled
              const status = disabled ? 'disabled' : index < step ? 'done' : index === step ? (index === releasedIndex ? 'released' : 'active') : 'pending'
              const isLast = index === CATALOG_LIFECYCLE_FLOW.length - 1
              const nextDisabled = !isLast && !CATALOG_LIFECYCLE_FLOW[index + 1].enabled
              return (
                <li
                  key={stage.state}
                  className={`flow-node ${status} ${stage.optional ? 'optional' : ''}`}
                  aria-current={status === 'active' || status === 'released' ? 'step' : undefined}
                  title={disabled ? '데모에서는 RELEASED까지만 진행합니다.' : undefined}
                >
                  {!isLast && (
                    <span className={`flow-link ${nextDisabled || disabled ? 'disabled' : ''} ${index === step - 1 ? 'latest' : ''}`} aria-hidden="true">
                      <span className={`flow-link-fill ${!nextDisabled && !disabled && index < step ? 'filled' : ''}`} />
                    </span>
                  )}
                  <span className="flow-dot" aria-hidden="true">{status === 'done' || status === 'released' ? '✓' : index + 1}</span>
                  <b className="flow-name">{stage.optional ? `(${stage.state})` : stage.state}</b>
                  <small className="flow-caption">{disabled ? '비활성' : STAGE_CAPTION[stage.state]}</small>
                </li>
              )
            })}
          </ol>

          <div className={`approval-status ${finished ? 'released' : ''}`} role="status" aria-live="polite">
            <i className={`lifecycle-status ${current.state.toLowerCase()}`}>{current.state}</i>
            <span>{STAGE_MESSAGE[current.state]}</span>
          </div>
        </div>

        <footer className="modal-actions approval-actions">
          <small>데모용 시각효과입니다. 구성 승인과 고객 출시 승인(각각 상품 승인자)이 완료되어 RELEASED가 된 것으로 가정합니다. Catalog에는 Gate를 다시 부여하지 않습니다.</small>
          <button className={finished ? 'primary-btn' : 'secondary-btn'} type="button" onClick={close}>닫기</button>
        </footer>
      </section>
    </div>
  )
}
