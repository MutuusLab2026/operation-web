import { useState, type ReactNode } from 'react'
import type { ApprovalResultView } from '../domain/approvalResult'
import { Modal } from './ui'
import '../styles/approvalSummary.css'

const APPROVAL_LIFECYCLE_STEPS = [
  'PROPOSED',
  'APPROVED',
  'DEVELOPING',
  'VERIFIED',
  'RELEASED',
  'DEPRECATED',
  'RETIRED',
] as const

const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path
      d="M2.2 6.1 4.8 8.7 9.8 3.2"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const formatRequestedAt = (value?: string) => {
  if (!value) return '-'
  const match = /^(\d{4})[-.](\d{2})[-.](\d{2})(?:[T\s](\d{2}):(\d{2}))?/.exec(value)
  if (!match) return value
  return `${match[1]}.${match[2]}.${match[3]}${match[4] ? ` ${match[4]}:${match[5]}` : ''}`
}

function ApprovalLifecycleProgress({ current, target, selected, onSelect }: {
  current: string
  target?: string
  selected?: string
  onSelect?: (state: string) => void
}) {
  const currentIndex = Math.max(0, APPROVAL_LIFECYCLE_STEPS.findIndex((state) => state === current))
  const targetIndex = target
    ? Math.max(currentIndex, APPROVAL_LIFECYCLE_STEPS.findIndex((state) => state === target))
    : currentIndex
  const progress = targetIndex / (APPROVAL_LIFECYCLE_STEPS.length - 1)

  return (
    <section className="aps-lifecycle" aria-label="Lifecycle 진행">
      <div className="lgw-lifecycle-wrap">
        <div className="lgw-life-track" aria-hidden="true"><span style={{ width: `${progress * 100}%` }} /></div>
        <ol className="lgw-lifecycle">
          {APPROVAL_LIFECYCLE_STEPS.map((state, index) => {
            const reached = index <= currentIndex
            const active = index === targetIndex && targetIndex > currentIndex
            const isSelected = state === selected
            const node = reached && !active ? <CheckIcon /> : active ? <span className="lgw-life-current-dot" /> : index + 1

            return (
              <li
                key={state}
                className={`lgw-life-step${reached ? ' reached' : ''}${active ? ' active' : ''}${isSelected ? ' selected' : ''}${onSelect ? ' selectable' : ''}`}
              >
                {onSelect ? (
                  <button
                    type="button"
                    className="lgw-life-node"
                    onClick={() => onSelect(state)}
                    aria-label={`${state} 단계`}
                    aria-pressed={isSelected}
                    aria-current={isSelected ? 'step' : undefined}
                  >
                    {node}
                  </button>
                ) : (
                  <span className="lgw-life-node">{node}</span>
                )}
                <span className="lgw-life-copy"><span className="lgw-life-title">{state}</span></span>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export function ApprovalSummary({ history, id, version, name, description, requesterName, requesterTeam, requesterLabel = '요청자', requestedLabel = '요청일', requestedValue, owner, status, requestedAt, current, target, selectedStage, onSelectStage, children }: {
  id: string
  version: string
  name: string
  description: string
  requesterName: string
  requesterTeam: string
  requesterLabel?: string
  requestedLabel?: string
  requestedValue?: string
  owner: string
  status: string
  requestedAt?: string
  current: string
  target?: string
  selectedStage?: string
  onSelectStage?: (state: string) => void
  history?: ApprovalResultView[] // 있으면 오른쪽 아래에 `승인 이력 보기` 링크를 두고 팝업으로 보인다(최근이 위)
  children: ReactNode
}) {
  const [historyOpen, setHistoryOpen] = useState(false)
  return (
    <section className="lgw-top-card aps-card">
      <header className="lgw-hero aps-hero">
        <div className="lgw-hero-top">
          <div className="lgw-hero-copy">
            <div className="lgw-hero-title">
              <span className="lgw-hero-id">{id}</span>
              <span className="lgw-hero-version">v{version}</span>
            </div>
            <h1>{name}</h1>
            <p>{description || '설명이 없습니다.'}</p>
          </div>
          {history ? (
            // Feature 화면: 등록자·요청일·Owner·Status 대신 `승인 이력 보기` 링크만 둔다(요청자·시점은 팝업에서 본다).
            <div className="aps-history-link">
              <button type="button" onClick={() => setHistoryOpen(true)}>승인 이력 보기</button>
            </div>
          ) : (
            <dl className="lgw-hero-meta aps-meta">
              <div><dt>{requesterLabel}</dt><dd>{requesterName}<span>{requesterTeam}</span></dd></div>
              <div><dt>{requestedLabel}</dt><dd>{requestedValue ?? formatRequestedAt(requestedAt)}</dd></div>
              <div><dt>Owner</dt><dd>{owner}</dd></div>
              <div><dt>Status</dt><dd><span className={`lgw-life-badge ${status}`}>{status}</span></dd></div>
            </dl>
          )}
        </div>
        <ApprovalLifecycleProgress current={current} target={target} selected={selectedStage} onSelect={onSelectStage} />
      </header>
      {children}
      {historyOpen && history && (
        <Modal title="승인이력" onClose={() => setHistoryOpen(false)}>
          <table className="fp-table compact rg-history">
            <thead><tr><th>구분</th><th>요청자</th><th>요청시점</th><th>승인자</th><th>처리시점</th><th>결과</th><th>사유</th></tr></thead>
            <tbody>
              {history.length ? history.map((row) => (
                <tr key={`${row.title}-${row.requestedAt}`}>
                  <td>{row.title}</td>
                  <td>{row.requester}</td>
                  <td>{row.requestedAt || '-'}</td>
                  <td>{row.decidedAt ? row.approver : '-'}</td>
                  <td>{row.decidedAt || '-'}</td>
                  <td><span className={`rg-result ${row.result.toLowerCase()}`}>{row.result === 'REJECTED' ? '반려' : row.result === 'APPROVED' ? '승인' : '승인 대기'}</span></td>
                  <td>{row.reason || '-'}</td>
                </tr>
              )) : <tr><td colSpan={7}>승인 이력이 없습니다.</td></tr>}
            </tbody>
          </table>
        </Modal>
      )}
    </section>
  )
}
