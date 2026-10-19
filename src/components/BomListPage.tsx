import { useMemo, useState } from 'react'
import {
  BOM_LIFECYCLES,
  DEFAULT_BOM_FILTERS,
  filterBomItems,
  type BomFilters,
  type BomItem,
} from '../domain/bom'

const PAGE_SIZE = 10

const uniqueSorted = (values: string[]) => [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b))

type Props = {
  items: BomItem[]
  onOpenDetail: (item: BomItem) => void
}

export default function BomListPage({ items, onOpenDetail }: Props) {
  const [filters, setFilters] = useState<BomFilters>(DEFAULT_BOM_FILTERS)
  const [page, setPage] = useState(1)

  const owners = useMemo(() => uniqueSorted(items.map((item) => item.owner)), [items])
  const filtered = useMemo(() => filterBomItems(items, filters), [items, filters])
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, pageCount)
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const update = <K extends keyof BomFilters>(key: K, value: BomFilters[K]) => {
    setFilters((current) => ({ ...current, [key]: value }))
    setPage(1)
  }

  const pageNumbers = useMemo(() => {
    const start = Math.max(1, Math.min(safePage - 4, Math.max(1, pageCount - 8)))
    return Array.from({ length: Math.min(9, pageCount) }, (_, index) => start + index)
  }, [safePage, pageCount])

  return (
    <main className="bom-page-wrap">
      <section className="bom-list-card">
        <div className="bom-list-title-row">
          <h1>Feature BOM</h1>
          <button className="primary-btn bom-create-btn" type="button" disabled title="Feature 등록 화면 디자인이 제공되면 연결합니다.">Feature 생성하기</button>
        </div>

        <div className="bom-filter-row">
          <input
            className="bom-search-input"
            value={filters.query}
            onChange={(event) => update('query', event.target.value)}
            placeholder="검색어를 입력해주세요"
          />
          <select className="bom-filter-select" value={filters.owner} onChange={(event) => update('owner', event.target.value)}>
            <option value="">Owner</option>
            {owners.map((owner) => <option key={owner} value={owner}>{owner}</option>)}
          </select>
          <input className="bom-tag-input" value={filters.tag} onChange={(event) => update('tag', event.target.value)} placeholder="Tag" />
          <div className="lifecycle-filter" aria-label="Lifecycle 필터">
            {BOM_LIFECYCLES.map((state) => (
              <button
                className={filters.lifecycle === state ? 'active' : ''}
                key={state}
                type="button"
                onClick={() => update('lifecycle', filters.lifecycle === state ? '' : state)}
              >
                {state}
              </button>
            ))}
          </div>
        </div>

        <div className="bom-table">
          <div className="bom-table-head bom-table-grid">
            <span>Feature Name</span>
            <span>Feature 설명</span>
            <span>Feature 명칭</span>
            <span>버전</span>
            <span>Owner</span>
            <span>Lifecycle 상태</span>
            <span>Feature Tag</span>
          </div>
          {pageItems.length ? pageItems.map((item) => (
            <button className="bom-table-row bom-table-grid" key={item.baselineId} type="button" onClick={() => onOpenDetail(item)}>
              <span className="bom-id-link">{item.featureId}</span>
              <span>{item.featureDescription}</span>
              <span>{item.featureName}</span>
              <span>{item.version}</span>
              <span>{item.owner}</span>
              <span>{item.lifecycle}</span>
              <span className="bom-tag-cell">{item.tags.map((tag) => <i key={tag}>{tag}</i>)}</span>
            </button>
          )) : (
            <div className="bom-empty">조건에 맞는 BOM 항목이 없습니다.</div>
          )}
        </div>

        <div className="bom-pagination">
          <button type="button" disabled={safePage === 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>‹</button>
          {pageNumbers.map((number) => (
            <button className={safePage === number ? 'active' : ''} type="button" key={number} onClick={() => setPage(number)}>{number}</button>
          ))}
          <button type="button" disabled={safePage === pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))}>›</button>
        </div>
      </section>
    </main>
  )
}
