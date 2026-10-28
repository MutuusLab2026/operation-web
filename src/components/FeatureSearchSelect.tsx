import { useEffect, useMemo, useRef, useState } from 'react'
import type { Feature } from '../domain/catalog'
import { SearchGlyph, TagChips } from './ui'

// Feature 하나를 검색해 고르는 칸(Registry 등록의 의존 관계 대상 등).
// Catalog `Feature 불러오기` 팝업과 같은 기준(Feature ID·명칭·Tag)으로 찾고, 행을 누르면 그 Feature ID가 선택된다.
export default function FeatureSearchSelect({ value, features, onChange, placeholder = '대상 Feature를 검색해 선택해주세요', excludeIds = [], disabled = false, selectedFeature }: {
  value: string // 선택한 Feature ID(없으면 '')
  features: Feature[]
  onChange: (featureId: string) => void
  placeholder?: string
  excludeIds?: string[] // 고를 수 없게 뺄 Feature(예: 이미 다른 행에서 고른 대상)
  disabled?: boolean
  selectedFeature?: Feature // 후보 목록에 없더라도 이미 선택된 Feature를 보여 준다(적용 범위가 달라 후보에서 빠진 경우)
}) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const wrapRef = useRef<HTMLDivElement>(null)
  const selected = features.find((feature) => feature.id === value) ?? (selectedFeature?.id === value ? selectedFeature : undefined)

  useEffect(() => {
    if (!open) return
    const onDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) setOpen(false)
    }
    window.addEventListener('mousedown', onDown)
    return () => window.removeEventListener('mousedown', onDown)
  }, [open])

  const rows = useMemo(() => {
    const text = query.trim().toLowerCase()
    return features.filter((feature) => !excludeIds.includes(feature.id)
      && (!text || `${feature.id} ${feature.name} ${feature.country} ${feature.vehicleModel} ${feature.trim} ${feature.tags.join(' ')}`.toLowerCase().includes(text)))
  }, [features, excludeIds, query])

  const pick = (featureId: string) => { onChange(featureId); setOpen(false) }

  return (
    <div className={`fs-select${disabled ? ' is-disabled' : ''}`} ref={wrapRef}>
      <button type="button" className={`fs-trigger${selected ? ' has' : ''}`} disabled={disabled} aria-expanded={open} onClick={() => { setQuery(''); setOpen((current) => !current) }}>
        {selected
          ? <span className="fs-value"><b>{selected.id}</b>{selected.name}<small>{selected.country} · {selected.vehicleModel} · {selected.trim}</small></span>
          : <span className="fs-placeholder">{placeholder}</span>}
        <SearchGlyph />
      </button>
      {!disabled && open && (
        <div className="fs-panel" role="dialog" aria-label="Feature 검색">
          <input className="fs-search" value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === 'Escape') setOpen(false); if (event.key === 'Enter' && rows[0]) pick(rows[0].id) }} placeholder="Feature ID, 명칭, 국가·차종·트림, Tag 검색" aria-label="Feature 검색어" autoFocus />
          <div className="fs-list" role="listbox">
            <div className="fs-row head" aria-hidden><span>Feature ID</span><span>Feature 명</span><span>버전</span><span>적용 범위</span><span>Tag</span></div>
            {rows.map((feature) => (
              <button type="button" role="option" aria-selected={feature.id === value} key={feature.id} className={`fs-row${feature.id === value ? ' on' : ''}`} onClick={() => pick(feature.id)}>
                <span className="id">{feature.id}</span>
                <span className="name">{feature.name}</span>
                <span className="muted">{feature.version}</span>
                <span className="muted">{feature.country} · {feature.vehicleModel} · {feature.trim}</span>
                <span className="chips"><TagChips tags={feature.tags.slice(0, 2)} /></span>
              </button>
            ))}
            {!rows.length && <p className="fs-empty">검색 결과가 없습니다.</p>}
          </div>
          <p className="fs-foot">{rows.length}건{value && <button type="button" onClick={() => pick('')}>선택 해제</button>}</p>
        </div>
      )}
    </div>
  )
}
