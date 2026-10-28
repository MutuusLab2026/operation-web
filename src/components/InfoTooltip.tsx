import { useEffect, useId, useRef, useState, type ReactNode } from 'react'

// 라벨 옆 ⓘ 버튼. 호버·클릭·키보드 포커스로 열리고, 바깥을 누르거나 Esc를 누르면 닫힌다.
export default function InfoTooltip({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [pinned, setPinned] = useState(false)
  const wrapRef = useRef<HTMLSpanElement>(null)
  const tooltipId = useId()

  const close = () => {
    setPinned(false)
    setOpen(false)
  }

  // 클릭으로 고정해 둔 툴팁은 바깥을 누르면 닫는다.
  useEffect(() => {
    if (!pinned) return undefined
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) close()
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [pinned])

  return (
    <span
      ref={wrapRef}
      className="fp-info-tooltip"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => {
        if (!pinned) setOpen(false)
      }}
      onFocus={() => setOpen(true)}
      onBlur={(event) => {
        if (!wrapRef.current?.contains(event.relatedTarget as Node)) close()
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return
        event.stopPropagation()
        close()
      }}
    >
      <button
        type="button"
        className="fp-info-btn"
        aria-label={`${label} 안내`}
        aria-expanded={open}
        aria-describedby={open ? tooltipId : undefined}
        onClick={() => {
          if (pinned) close()
          else {
            setPinned(true)
            setOpen(true)
          }
        }}
      >
        <svg className="fp-info-glyph" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" focusable="false">
          <circle cx="8" cy="8" r="6.7" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="8" cy="4.6" r="0.95" fill="currentColor" />
          <path d="M8 6.8v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      {open && (
        <span className="fp-info-pop" id={tooltipId} role="tooltip">
          <span>{children}</span>
        </span>
      )}
    </span>
  )
}
