import type { ReactNode } from 'react'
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

function ApprovalLifecycleProgress({ current, target }: { current: string; target?: string }) {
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
            return (
              <li key={state} className={`lgw-life-step${reached ? ' reached' : ''}${active ? ' active' : ''}`}>
                <span className="lgw-life-node">
                  {reached && !active ? <CheckIcon /> : active ? <span className="lgw-life-current-dot" /> : index + 1}
                </span>
                <span className="lgw-life-copy"><span className="lgw-life-title">{state}</span></span>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export function ApprovalSummary({ id, version, name, description, requesterName, requesterTeam, owner, status, requestedAt, current, target, children }: {
  id: string
  version: string
  name: string
  description: string
  requesterName: string
  requesterTeam: string
  owner: string
  status: string
  requestedAt?: string
  current: string
  target?: string
  children: ReactNode
}) {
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
          <dl className="lgw-hero-meta aps-meta">
            <div><dt>요청자</dt><dd>{requesterName}<span>{requesterTeam}</span></dd></div>
            <div><dt>요청일</dt><dd>{formatRequestedAt(requestedAt)}</dd></div>
            <div><dt>Owner</dt><dd>{owner}</dd></div>
            <div><dt>Status</dt><dd><span className={`lgw-life-badge ${status}`}>{status}</span></dd></div>
          </dl>
        </div>
        <ApprovalLifecycleProgress current={current} target={target} />
      </header>
      {children}
    </section>
  )
}
