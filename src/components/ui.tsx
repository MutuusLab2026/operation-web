import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useBomNav } from '../bomNav'

// 좁은 칸에서 `…`로 잘린 글자를 가리고 있는 줄에 마우스(또는 키보드 포커스)를 올리면 왼쪽으로 흘려 전체를 보여 준다.
// 잘리지 않은 글자는 움직이지 않고, 줄에서 벗어나면 원래 자리로 돌아간다.
export function MarqueeText({ children, className = '' }: { children: string; className?: string }) {
  const boxRef = useRef<HTMLSpanElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const box = boxRef.current
    const text = textRef.current
    const row = box?.closest<HTMLElement>('.cr-tree-row, button, a')
    if (!box || !text || !row) return
    const slide = () => {
      const distance = text.scrollWidth - box.clientWidth
      if (distance <= 0) return
      box.classList.add('sliding')
      text.style.transition = `transform ${Math.max(distance / 45, 0.8)}s linear`
      text.style.transform = `translateX(-${distance}px)`
    }
    const reset = () => {
      box.classList.remove('sliding')
      text.style.transition = 'transform 0.25s ease'
      text.style.transform = 'translateX(0)'
    }
    row.addEventListener('mouseenter', slide)
    row.addEventListener('mouseleave', reset)
    row.addEventListener('focus', slide)
    row.addEventListener('blur', reset)
    return () => {
      row.removeEventListener('mouseenter', slide)
      row.removeEventListener('mouseleave', reset)
      row.removeEventListener('focus', slide)
      row.removeEventListener('blur', reset)
    }
  }, [children])
  return <span ref={boxRef} className={`marquee ${className}`}><span ref={textRef} className="marquee-text">{children}</span></span>
}

export const TagChips = ({ tags }: { tags: string[] }) => (
  <>{tags.length ? tags.map((tag) => <span className="fp-chip" key={tag}>{tag}</span>) : '-'}</>
)

// 유효한 BOM ID를 눌러 Feature BOM 상세로 이동한다. BOM ID가 없거나 미발급 상태면 글자만 보여준다.
export const BomLink = ({ baselineId, children }: { baselineId?: string; children: ReactNode }) => {
  const nav = useBomNav()
  if (!baselineId || !/^BL-\d+$/.test(baselineId) || !nav) return <>{children}</>
  return <button type="button" className="fp-kv-link" title={`${baselineId} Feature BOM 상세로 이동`} onClick={() => nav.openBom(baselineId)}>{children}</button>
}

// Feature ID와 Version을 한 덩어리로 묶어 그 Version의 BOM 상세로 이동한다. ID는 Version마다 중복될 수 있어 ID만으로는 연결하지 않는다.
// 그 Version의 BOM이 아직 없으면 같은 Version의 Registry 상세로, Registry에도 없으면 링크 없이 글자로만 보인다.
export const FeatureVersionLink = ({ featureId, version }: { featureId: string; version: string }) => {
  const nav = useBomNav()
  const baselineId = nav?.baselineOf(featureId, version)
  const openRegistry = baselineId ? undefined : nav?.openRegistry(featureId, version)
  const label = (
    <>
      <span className="fp-feature-ref__id">{featureId}</span>
      <span className="fp-feature-ref__ver">v{version}</span>
    </>
  )
  if (baselineId && nav) {
    return <button type="button" className="fp-feature-ref link" title={`${featureId} v${version}의 BOM 상세로 이동`} onClick={() => nav.openBom(baselineId)}>{label}</button>
  }
  if (openRegistry) {
    return <button type="button" className="fp-feature-ref link" title={`${featureId} v${version}의 Registry 상세로 이동`} onClick={openRegistry}>{label}</button>
  }
  return <span className="fp-feature-ref">{label}</span>
}

// Feature ID의 최신 BOM 상세로 이동한다.
export const FeatureBomLink = ({ featureId, children }: { featureId: string; children: ReactNode }) => {
  const nav = useBomNav()
  return <BomLink baselineId={nav?.latestBaseline(featureId)}>{children}</BomLink>
}

export const StatusPill = ({ className, label }: { className: string; label: string }) => (
  <span className={`fp-pill ${className}`}><span>{label}</span></span>
)

export type Crumb = { label: string; onClick?: () => void }

export const Breadcrumb = ({ items, onBack }: { items: Crumb[]; onBack?: () => void }) => (
  <nav className="fp-breadcrumb" aria-label="현재 위치">
    {onBack && <button type="button" className="back" aria-label="이전 화면" onClick={onBack}>‹</button>}
    {items.map((item, index) => (
      <span key={item.label} style={{ display: 'contents' }}>
        {index > 0 && <span className="sep">/</span>}
        {item.onClick ? <button type="button" onClick={item.onClick}>{item.label}</button> : <span>{item.label}</span>}
      </span>
    ))}
  </nav>
)

// 화면 위에 떠서 몇 초 뒤 사라지는 toast. 문서 흐름에 끼지 않아 아래 내용을 밀어내지 않는다.
// 요청을 보낸 뒤의 버튼: 회색 비활성 `승인 요청 완료`. 요청자·요청 시점은 상세의 `승인 결과` 카드에서 본다.
export const RequestSentButton = ({ label }: { label: string }) => (
  <span className="fp-request-sent">
    <button type="button" className="fp-btn" disabled>{label}</button>
  </span>
)

export const Notice = ({ message, onClose }: { message: string; onClose: () => void }) => {
  const closeRef = useRef(onClose)
  useEffect(() => { closeRef.current = onClose })
  useEffect(() => {
    // `…`로 끝나는 진행 중 안내(예: RC카에 적용 중…)는 결과로 바뀔 때까지 닫지 않는다.
    if (!message || message.endsWith('…')) return undefined
    const timer = window.setTimeout(() => closeRef.current(), 6000)
    return () => window.clearTimeout(timer)
  }, [message])
  return message ? (
    <div className="fp-notice" role="status">
      <span>{message}</span>
      <button type="button" aria-label="알림 닫기" onClick={onClose}>×</button>
    </div>
  ) : null
}

export const KeyValue = ({ label, children, column }: { label: string; children: ReactNode; column?: boolean }) => (
  <div className="fp-kv-row"><dt>{label}</dt><dd className={column ? 'col' : undefined}>{children}</dd></div>
)

export const Pager = ({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (page: number) => void }) => {
  if (totalPages <= 1) return null
  // 페이지가 많으면 현재 페이지 주변 9개만 보여준다. (Figma 목록은 1~9)
  const windowSize = 9
  const start = Math.min(Math.max(1, page - Math.floor(windowSize / 2)), Math.max(1, totalPages - windowSize + 1))
  const pages = Array.from({ length: Math.min(windowSize, totalPages) }, (_, index) => start + index)
  return (
    <div className="fp-pager">
      <button type="button" disabled={page === 1} aria-label="이전 페이지" onClick={() => onChange(page - 1)}>‹</button>
      {pages.map((value) => (
        <button type="button" key={value} className={value === page ? 'on' : ''} onClick={() => onChange(value)}>{value}</button>
      ))}
      <button type="button" disabled={page === totalPages} aria-label="다음 페이지" onClick={() => onChange(page + 1)}>›</button>
    </div>
  )
}

export const Modal = ({ title, onClose, children, small }: { title: string; onClose: () => void; children: ReactNode; small?: boolean }) => {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="fp-backdrop" role="presentation">
      <div className={`fp-modal${small ? ' sm' : ''}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="fp-modal-head">
          <h2>{title}</h2>
          <button type="button" aria-label="닫기" onClick={onClose}>×</button>
        </div>
        {children}
      </div>
    </div>
  )
}

// 체크박스 목록 + 검색 + 적용 버튼으로 구성된 다중 선택 드롭다운 (Figma 필터의 `차종 선택`, `Tag 선택`)
export const MultiSelectFilter = ({ placeholder, options, value, onChange }: {
  placeholder: string
  options: string[]
  value: string[]
  onChange: (value: string[]) => void
}) => {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<string[]>(value)
  const [query, setQuery] = useState('')
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) setOpen(false)
    }
    window.addEventListener('mousedown', onDown)
    return () => window.removeEventListener('mousedown', onDown)
  }, [open])

  const visible = useMemo(() => options.filter((option) => option.toLowerCase().includes(query.trim().toLowerCase())), [options, query])

  return (
    <div className="fp-multiselect" ref={wrapRef}>
      <button type="button" className="trigger" onClick={() => { setDraft(value); setQuery(''); setOpen((current) => !current) }}>
        <span>{placeholder}</span>
        <svg className="caret" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>
      </button>
      {open && (
        <div className="panel">
          <label className="find"><input placeholder="검색하기" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
          <ul>
            {visible.map((option) => (
              <li key={option}>
                <label>
                  <input
                    type="checkbox"
                    checked={draft.includes(option)}
                    onChange={() => setDraft((current) => (current.includes(option) ? current.filter((item) => item !== option) : [...current, option]))}
                  />
                  {option}
                </label>
              </li>
            ))}
            {!visible.length && <li><label style={{ color: '#90a3bf' }}>검색 결과가 없습니다.</label></li>}
          </ul>
          <button type="button" className="apply" onClick={() => { onChange(draft); setOpen(false) }}>적용</button>
        </div>
      )}
      {value.length > 0 && (
        <div className="fp-selected-chips">
          {value.map((item) => (
            <span key={item}>{item}<button type="button" aria-label={`${item} 선택 해제`} onClick={() => onChange(value.filter((entry) => entry !== item))}>×</button></span>
          ))}
        </div>
      )}
    </div>
  )
}

const pad = (value: number) => String(value).padStart(2, '0')
const toDateText = (year: number, month: number, day: number) => `${year}-${pad(month + 1)}-${pad(day)}`

// Figma 상품 등록의 달력 팝업 (일~토, 2026년 10월 형식)
export const DatePicker = ({ value, placeholder, onChange, min, max, disabled }: {
  disabled?: boolean
  value: string
  placeholder: string
  onChange: (value: string) => void
  min?: string
  max?: string
}) => {
  const initial = value ? new Date(value) : new Date(2026, 9, 1)
  const [open, setOpen] = useState(false)
  const [view, setView] = useState({ year: initial.getFullYear(), month: initial.getMonth() })
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) setOpen(false)
    }
    window.addEventListener('mousedown', onDown)
    return () => window.removeEventListener('mousedown', onDown)
  }, [open])

  const firstDow = new Date(view.year, view.month, 1).getDay()
  const days = new Date(view.year, view.month + 1, 0).getDate()
  const cells: (number | null)[] = [...Array(firstDow).fill(null), ...Array.from({ length: days }, (_, index) => index + 1)]

  const moveMonth = (delta: number) => {
    const next = new Date(view.year, view.month + delta, 1)
    setView({ year: next.getFullYear(), month: next.getMonth() })
  }
  const openCalendar = () => {
    const selected = value ? new Date(value) : new Date(2026, 9, 1)
    setView({ year: selected.getFullYear(), month: selected.getMonth() })
    setOpen(true)
  }

  return (
    <div className="fp-datepicker" ref={wrapRef}>
      <button type="button" className={`field${value ? ' has' : ''}`} disabled={disabled} onClick={() => { if (open) setOpen(false); else openCalendar() }}>
        <span>{value || placeholder}</span><span aria-hidden>▢</span>
      </button>
      {open && (
        <div className="fp-calendar" role="dialog" aria-label="날짜 선택">
          <div className="bar">
            <button type="button" aria-label="이전 달" onClick={() => moveMonth(-1)}>‹</button>
            <span>{view.year}년 {view.month + 1}월</span>
            <button type="button" aria-label="다음 달" onClick={() => moveMonth(1)}>›</button>
          </div>
          <div className="grid">
            {['일', '월', '화', '수', '목', '금', '토'].map((label) => <div className="dow" key={label}>{label}</div>)}
            {cells.map((day, index) => {
              if (day === null) return <div key={`blank-${index}`} />
              const text = toDateText(view.year, view.month, day)
              const blocked = Boolean((min && text < min) || (max && text > max))
              return (
                <button
                  type="button"
                  key={text}
                  className={`day${text === value ? ' sel' : ''}`}
                  disabled={blocked}
                  onClick={() => { onChange(text); setOpen(false) }}
                >
                  {day}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

// 검색 돋보기 아이콘(글자 크기에 맞춤). 특수문자 `⌕`는 글꼴에 따라 다른 글자처럼 보여 SVG로 그린다.
export const SearchGlyph = () => (
  <svg width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" style={{ verticalAlign: '-0.15em' }}>
    <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
    <path d="m15.5 15.5 5 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
)
