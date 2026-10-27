import { useEffect, useRef, useState } from 'react'
import { findAlmRequirement, searchAlmRequirements } from '../adapters/requirementAdapter'
import { isLinkableRequirement, type Requirement, type RequirementLink, type RequirementStatus } from '../domain/requirement'
import { SearchGlyph } from './ui'

// ALM 화면(Jira) 같은 표기: 상태는 대문자 배지, 요구 ID는 링크 색과 `원본 열기` 아이콘, 유형 아이콘.
const STATUS_CLASS: Record<RequirementStatus, string> = { APPROVED: 'done', 'IN REVIEW': 'progress', OBSOLETE: 'gray' }

export const RequirementStatusBadge = ({ status }: { status: RequirementStatus }) => <span className={`alm-lozenge ${STATUS_CLASS[status]}`}>{status}</span>

// 이슈 유형 아이콘: Jira의 Task(파란 바탕에 흰 체크) 모양
const TypeIcon = () => (
  <span className="alm-type" title="Task" aria-hidden>
    <svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 5.2 4.1 7.3 8 3" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
  </span>
)

const OpenIcon = () => (
  <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M5 2H2v8h8V7M7 2h3v3M10 2 5.5 6.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

// 요구 ID: 링크처럼 보이지만 시연에서는 ALM을 열지 않는다.
const RequirementKey = ({ id }: { id: string }) => (
  <span className="alm-key" title="ALM에서 열기 (시연에서는 열리지 않습니다)">{id}<OpenIcon /></span>
)

const RefreshIcon = () => (
  <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9M13.5 2.5v3h-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

// Feature 등록의 Requirement ID: ALM에서 요구사항을 조회해 고른다(APPROVED만).
export default function RequirementLinkPicker({ value, onChange, disabled = false }: {
  value: RequirementLink[]
  onChange: (value: RequirementLink[]) => void
  disabled?: boolean
}) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [rows, setRows] = useState<Requirement[] | null>(null)
  const [syncedAt, setSyncedAt] = useState('')
  const [picked, setPicked] = useState<string[]>([])
  const wrapRef = useRef<HTMLDivElement>(null)
  const searchSeq = useRef(0)

  useEffect(() => {
    if (!open) return
    const onDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) setOpen(false)
    }
    window.addEventListener('mousedown', onDown)
    return () => window.removeEventListener('mousedown', onDown)
  }, [open])

  const search = (text: string) => {
    const seq = ++searchSeq.current
    setLoading(true)
    void searchAlmRequirements(text).then((result) => {
      if (seq !== searchSeq.current) return
      setRows(result.rows)
      setSyncedAt(result.syncedAt)
      setLoading(false)
    })
  }

  const openPanel = () => {
    if (disabled) return
    if (open) { setOpen(false); return }
    setPicked(value.map((link) => link.id))
    setQuery('')
    setOpen(true)
    search('')
  }

  const toggle = (id: string) => setPicked((current) => (current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id]))

  const apply = () => {
    onChange(picked.map((id) => value.find((link) => link.id === id)
      ?? { id, title: findAlmRequirement(id)?.title ?? '' }))
    setOpen(false)
  }

  return (
    <div className={`alm-picker${disabled ? ' is-disabled' : ''}`} ref={wrapRef}>
      <button type="button" className="alm-trigger" disabled={disabled} aria-expanded={open} onClick={openPanel}>
        <span>ALM에서 Requirement ID 불러오기</span><SearchGlyph />
      </button>
      {!disabled && open && (
        <div className="alm-panel" role="dialog" aria-label="ALM 요구사항 조회">
          <div className="alm-panel-head"><b>ALM 요구사항 조회</b><span>APPROVED 상태의 요구만 연결할 수 있습니다</span></div>
          <form className="alm-search" onSubmit={(event) => { event.preventDefault(); search(query) }}>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Key 또는 Summary 검색" aria-label="요구사항 검색" autoFocus />
            <button type="submit" aria-label="조회"><SearchGlyph /></button>
          </form>
          <div className="alm-results" aria-busy={loading}>
            <div className="alm-row head" aria-hidden><span /><span>Key</span><span>Summary</span><span>Status</span><span>Assignee</span><span>Updated</span></div>
            {loading && <p className="alm-state">ALM에서 조회하는 중…</p>}
            {!loading && rows && rows.length === 0 && <p className="alm-state">ALM에서 찾을 수 없습니다. 검색어를 바꿔 다시 조회하세요.</p>}
            {!loading && rows && rows.map((requirement) => {
              const linkable = isLinkableRequirement(requirement)
              return (
                <label key={requirement.id} className={`alm-row${linkable ? '' : ' disabled'}`} title={linkable ? undefined : `${requirement.status} 상태의 요구는 연결할 수 없습니다`}>
                  <input type="checkbox" disabled={!linkable} checked={picked.includes(requirement.id)} onChange={() => toggle(requirement.id)} />
                  <span className="key-cell"><TypeIcon /><RequirementKey id={requirement.id} /></span>
                  <span className="summary">{requirement.title}</span>
                  <span><RequirementStatusBadge status={requirement.status} /></span>
                  <span className="muted">{requirement.assignee}</span>
                  <span className="muted">{requirement.updated}</span>
                </label>
              )
            })}
          </div>
          <div className="alm-panel-foot">
            <button type="button" className="alm-sync" disabled={loading} onClick={() => search(query)}>
              <RefreshIcon />{syncedAt ? `Last synced ${syncedAt.slice(11)} · ${rows?.length ?? 0} items` : 'Sync'}
            </button>
            <button type="button" className="apply" disabled={loading} onClick={apply}>적용{picked.length ? ` (${picked.length})` : ''}</button>
          </div>
        </div>
      )}
      {value.length > 0 && (
        <table className="alm-links">
          <thead><tr><th>Key</th><th>Summary</th><th>Status</th><th aria-label="연결 해제" /></tr></thead>
          <tbody>
            {value.map((link) => {
              const requirement = findAlmRequirement(link.id)
              return (
                <tr key={link.id}>
                  <td><span className="key-cell"><TypeIcon /><RequirementKey id={link.id} /></span></td>
                  <td>{link.title}</td>
                  <td>{requirement && <RequirementStatusBadge status={requirement.status} />}</td>
                  <td>{!disabled && <button type="button" className="fp-icon-btn" aria-label={`${link.id} 연결 해제`} onClick={() => onChange(value.filter((entry) => entry.id !== link.id))}>×</button>}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </div>
  )
}

// 상세·BOM 화면의 Requirement ID: 요구 ID(링크 표기)·상태·요구사항 명을 한 줄씩 보여 준다.
export function RequirementLinkSummary({ requirementId, links, showStatus = true }: { requirementId: string; links?: RequirementLink[]; showStatus?: boolean }) {
  const ids = links?.length ? links.map((link) => link.id) : requirementId.split(',').map((id) => id.trim()).filter((id) => id && id !== '-')
  if (!ids.length) return <>-</>
  return (
    <span className="alm-summary">
      {ids.map((id) => {
        const requirement = findAlmRequirement(id)
        const link = links?.find((entry) => entry.id === id)
        return (
          <span key={id} className="alm-summary-row">
            <span className="key-cell"><TypeIcon /><RequirementKey id={id} /></span>
            {showStatus && requirement && <RequirementStatusBadge status={requirement.status} />}
            <span className="summary">{link?.title || requirement?.title}</span>
          </span>
        )
      })}
    </span>
  )
}
