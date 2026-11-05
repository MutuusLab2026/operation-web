import { useState, type ReactNode } from 'react'
import { Modal, Pager, SearchGlyph } from './ui'

export const MODAL_PAGE_SIZE = 7

export type PickerColumn<T> = { header: string; cell: (row: T) => ReactNode }

// 목록에서 항목을 검색·체크해 고르는 연결 팝업(Registry의 VC·SW 연결).
// paged=false: VC 연결 팝업(2026-10-16 전달 이미지)처럼 검색 결과 전체를 한 목록으로 보이는 작은 팝업.
// paged=true: SW 연결 팝업처럼 페이지로 나눠 보이는 넓은 팝업. 전체 선택은 보이는 줄에만 적용한다.
export function ItemPickerModal<T>({ title, kind, paged = false, items, keyOf, searchText, placeholder, columns, initialKeys, onCancel, onConfirm }: {
  title: string
  kind: string // `선택한 {kind}`, 검색창 접근성 이름에 쓴다
  paged?: boolean
  items: T[]
  keyOf: (row: T) => string
  searchText: (row: T) => string
  placeholder: string
  columns: PickerColumn<T>[]
  initialKeys: string[]
  onCancel: () => void
  onConfirm: (rows: T[]) => void
}) {
  const [query, setQuery] = useState('')
  const [applied, setApplied] = useState('')
  const [picked, setPicked] = useState<string[]>(initialKeys)
  const [page, setPage] = useState(1)
  const rows = items.filter((row) => !applied || searchText(row).toLowerCase().includes(applied.toLowerCase()))
  const totalPages = Math.max(1, Math.ceil(rows.length / MODAL_PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const visible = paged ? rows.slice((safePage - 1) * MODAL_PAGE_SIZE, safePage * MODAL_PAGE_SIZE) : rows
  const allChecked = visible.length > 0 && visible.every((row) => picked.includes(keyOf(row)))

  const toggle = (key: string) => setPicked((current) => (current.includes(key) ? current.filter((item) => item !== key) : [...current, key]))
  const toggleAll = () => setPicked((current) => (allChecked
    ? current.filter((key) => !visible.some((row) => keyOf(row) === key))
    : [...new Set([...current, ...visible.map(keyOf)])]))
  const search = () => { setApplied(query); setPage(1) }

  return (
    <Modal title={title} onClose={onCancel} small={!paged}>
      <div className={paged ? 'fp-modal-search' : 'fp-modal-search vc'}>
        <span className="count">총 {rows.length}개</span>
        <input className="fp-input" style={paged ? { width: 460 } : undefined} value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') search() }} placeholder={placeholder} aria-label={`${kind} 검색`} />
        <button type="button" className="fp-btn search" onClick={search}>검색 {paged ? <SearchGlyph /> : <span aria-hidden><SearchGlyph /></span>}</button>
      </div>
      <div className={paged ? 'fp-modal-page' : 'vc-list'}>
        <table className="fp-modal-table">
          <thead>
            <tr>
              <th className="chk"><input type="checkbox" aria-label={paged ? '현재 페이지 전체 선택' : '검색 결과 전체 선택'} checked={allChecked} onChange={toggleAll} /></th>
              {columns.map((column) => <th key={column.header}>{column.header}</th>)}
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => {
              const key = keyOf(row)
              return (
                <tr key={key}>
                  <td className="chk"><input type="checkbox" aria-label={`${key} 선택`} checked={picked.includes(key)} onChange={() => toggle(key)} /></td>
                  {columns.map((column) => <td key={column.header}>{column.cell(row)}</td>)}
                </tr>
              )
            })}
            {!rows.length && <tr><td colSpan={columns.length + 1} style={{ color: '#90a3bf' }}>검색 결과가 없습니다.</td></tr>}
          </tbody>
        </table>
      </div>
      {paged && <Pager page={safePage} totalPages={totalPages} onChange={setPage} />}
      <div className="fp-picked">
        <div className="label">선택한 {kind}<b>{picked.length}개</b></div>
        <div className="chips">
          {picked.map((key) => <span key={key}>{key}<button type="button" aria-label={`${key} 선택 해제`} onClick={() => toggle(key)}>×</button></span>)}
        </div>
      </div>
      <div className="fp-modal-actions">
        <button type="button" className={paged ? 'fp-btn primary' : 'fp-btn dark vc-connect'} disabled={!picked.length} onClick={() => onConfirm(items.filter((row) => picked.includes(keyOf(row))))}>연결하기</button>
      </div>
    </Modal>
  )
}
