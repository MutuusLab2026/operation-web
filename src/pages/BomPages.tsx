import { useMemo, useState } from 'react'
import { RequirementLinkSummary } from '../components/RequirementLinkPicker'
import { Breadcrumb, FeatureBomLink, KeyValue, MultiSelectFilter, Pager, SearchGlyph, TagChips } from '../components/ui'
import { BOM_LIFECYCLES, DEFAULT_BOM_LIST_FILTERS, filterBomList, type BomItem, type BomListFilters } from '../domain/bom'
import { DEFAULT_APPROVER, upgPartName } from '../mocks/figmaFixtures'
import { relationTargetVersion } from '../mocks/registryFixtures'

const PAGE_SIZE = 15
const uniqueSorted = (values: string[]) => [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b))

// ---------- 목록 ----------
export function BomListPage({ items, teams, filters, onFiltersChange, onOpen }: {
  items: BomItem[]
  teams: string[]
  filters: BomListFilters
  onFiltersChange: (filters: BomListFilters) => void
  onOpen: (baselineId: string) => void
}) {
  const [page, setPage] = useState(1)
  const owners = useMemo(() => uniqueSorted([...teams, ...items.map((item) => item.owner)]), [items, teams])
  const ownerCounts = useMemo(() => new Map(owners.map((owner) => [owner, items.filter((item) => item.owner === owner).length])), [items, owners])
  const tagOptions = useMemo(() => uniqueSorted(items.flatMap((item) => item.tags)), [items])
  const filtered = useMemo(() => filterBomList(items, filters), [items, filters])
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const rows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const change = (patch: Partial<BomListFilters>) => { onFiltersChange({ ...filters, ...patch }); setPage(1) }
  const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((item) => item !== value) : [...list, value])

  return (
    <main className="fp-main wide">
      <div className="fp-split">
        <aside className="fp-filter" aria-label="Feature 필터">
          <section>
            <h3>Search</h3>
            <label className="search-box">
              <input value={filters.query} onChange={(event) => change({ query: event.target.value })} placeholder="Feature/BOM ID, 명칭 검색" aria-label="Feature 검색" />
              <span aria-hidden><SearchGlyph /></span>
            </label>
          </section>
          <section>
            <h3>Owner</h3>
            <div className="fp-facet-scroll">
              {owners.map((owner) => (
                <label className="fp-check-row" key={owner}>
                  <input type="checkbox" checked={filters.owners.includes(owner)} onChange={() => change({ owners: toggle(filters.owners, owner) })} />
                  {owner}<span className="count">{ownerCounts.get(owner)}</span>
                </label>
              ))}
            </div>
          </section>
          <section>
            <h3>Lifecycle</h3>
            <div className="fp-lifecycle-chips">
              {BOM_LIFECYCLES.map((state) => {
                const disabled = state === 'PROPOSED'
                return (
                  <button
                    type="button"
                    key={state}
                    disabled={disabled}
                    className={filters.lifecycles.includes(state) ? 'on' : ''}
                    aria-pressed={filters.lifecycles.includes(state)}
                    onClick={() => change({ lifecycles: toggle(filters.lifecycles, state) })}
                  >{state}</button>
                )
              })}
            </div>
          </section>
          <section>
            <h3>Tag</h3>
            <MultiSelectFilter placeholder="Tag 선택" options={tagOptions} value={filters.tags} onChange={(tags) => change({ tags })} />
          </section>
          <section>
            <button type="button" className="fp-reset" onClick={() => { onFiltersChange(DEFAULT_BOM_LIST_FILTERS); setPage(1) }}>초기화</button>
          </section>
        </aside>

        <section className="fp-table-card">
          <div className="head"><h2>Feature BOM</h2></div>
          <table className="fp-table bom">
            <thead><tr><th>BOM ID</th><th>Feature ID</th><th>Feature 명칭</th><th>버전</th><th>Owner</th><th>Lifecycle 상태</th><th>Feature Tag</th></tr></thead>
            <tbody>
              {rows.map((item) => (
                <tr key={item.baselineId}>
                  <td><button type="button" className="link-btn" onClick={() => onOpen(item.baselineId)}>{item.baselineId}</button></td>
                  <td>{item.featureId}</td>
                  <td>{item.featureName}</td><td>{item.version}</td><td>{item.owner}</td><td>{item.lifecycle}</td>
                  <td><div className="chips"><TagChips tags={item.tags} /></div></td>
                </tr>
              ))}
              {!rows.length && <tr><td colSpan={7} className="muted" style={{ textAlign: 'center', padding: 48 }}>조건에 해당하는 Feature가 없습니다.</td></tr>}
            </tbody>
          </table>
          <Pager page={safePage} totalPages={totalPages} onChange={setPage} />
        </section>
      </div>
    </main>
  )
}

// ---------- 상세 ----------
export function BomDetailPage({ item, onBack, onOpenLifecycle }: { item: BomItem; onBack: () => void; onOpenLifecycle: () => void }) {
  const [tab, setTab] = useState<'SW' | 'HW'>('SW')
  const swRows = item.functions
  const hwRows = (item.upgVcs ?? (item.upgVc ? [item.upgVc] : [])).map((upgVc) => ({ upgVc }))
  const total = tab === 'SW' ? swRows.length : hwRows.length

  return (
    <main className="fp-main narrow">
      <Breadcrumb onBack={onBack} items={[{ label: 'BOM', onClick: onBack }, { label: 'Feature 목록', onClick: onBack }, { label: 'Feature 상세' }]} />
      <div className="fp-detail-box">
      <h1 className="fp-detail-id">{item.featureId}</h1>
      <p className="fp-detail-name">{item.featureName}</p>
      <p className="fp-detail-desc">{item.featureDescription}</p>
      <div className="fp-two-col">
        <section className="fp-card">
          <h2 className="fp-card-title">상세 정보</h2>
          <dl className="fp-kv">
            <KeyValue label="Feature 버전">{item.version}</KeyValue>
            <KeyValue label="BOM ID">{item.baselineId}</KeyValue>
            <KeyValue label="Owner">{item.owner}</KeyValue>
            <KeyValue label="Tag"><TagChips tags={item.tags} /></KeyValue>
            <KeyValue label="Lifecycle">{item.lifecycle}</KeyValue>
            <KeyValue label="BOM 승인자">{DEFAULT_APPROVER}</KeyValue>
            <KeyValue label="ASIL">{item.asil || '-'}</KeyValue>
            <KeyValue label="Control Point">{item.controlPoints.join(', ') || '-'}</KeyValue>
          </dl>
        </section>
        <div className="stack">
          <section className="fp-card">
            <h2 className="fp-card-title">적용 정보</h2>
            <dl className="fp-kv">
              <KeyValue label="국가">{item.country}</KeyValue>
              <KeyValue label="차종">{item.vehicleModel}</KeyValue>
              <KeyValue label="트림">{item.trim}</KeyValue>
            </dl>
          </section>
          <section className="fp-card">
            <h2 className="fp-card-title">Topology</h2>
            <dl className="fp-kv">
              <KeyValue label="Feature간 의존 관계" column>
                {item.relations.length ? item.relations.map((relation) => (
                  <span className="fp-relation" key={`${relation.type}-${relation.targetFeatureId}`}>
                    <span className="type">{relation.type}</span><span className="fp-arrow">→</span><span><FeatureBomLink featureId={relation.targetFeatureId}>{relation.targetFeatureId}</FeatureBomLink> <span className="fp-relation-version">v{relationTargetVersion(relation)}</span></span>
                  </span>
                )) : '의존관계 없음'}
              </KeyValue>
              <KeyValue label="Requirement ID"><RequirementLinkSummary requirementId={item.requirementId ?? ''} /></KeyValue>
            </dl>
          </section>
        </div>
      </div>
      <div className="rg-lifecycle-link">
        <button type="button" onClick={onOpenLifecycle}>Lifecycle history 확인</button>
      </div>
      </div>
      <section className="fp-card" style={{ marginTop: 28 }}>
        <div className="fp-section-bar">
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 500 }}>SW/HW</h2>
          <span className="fp-total" style={{ margin: 0 }}>Total {total}</span>
        </div>
        <div className="fp-tabs sm" role="tablist" style={{ marginTop: 14 }}>
          <button type="button" role="tab" aria-selected={tab === 'SW'} className={tab === 'SW' ? 'on' : ''} onClick={() => setTab('SW')}>SW</button>
          <button type="button" role="tab" aria-selected={tab === 'HW'} className={tab === 'HW' ? 'on' : ''} onClick={() => setTab('HW')}>HW</button>
        </div>
        {tab === 'SW' ? (
          <table className="fp-table compact">
            <thead><tr><th>Function ID</th><th>Function 명</th><th>SW ID</th><th>SW 버전</th><th>목적</th><th>제어기 P/NO</th></tr></thead>
            <tbody>
              {swRows.length ? swRows.map((row) => (
                <tr key={row.functionId}><td className="link">{row.functionId}</td><td>{row.functionName}</td><td>{row.swId}</td><td>{row.swVersion}</td><td>{row.purpose || '-'}</td><td>{row.controllerPartNo}</td></tr>
              )) : <tr><td colSpan={6}>연결된 SW가 없습니다.</td></tr>}
            </tbody>
          </table>
        ) : (
          <table className="fp-table compact">
            <thead><tr><th>UPG VC</th><th>부품 명칭</th></tr></thead>
            <tbody>
              {hwRows.length ? hwRows.map((row) => <tr key={row.upgVc}><td>{row.upgVc}</td><td>{upgPartName(row.upgVc)}</td></tr>) : <tr><td colSpan={2}>연결된 VC가 없습니다.</td></tr>}
            </tbody>
          </table>
        )}
      </section>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 22 }}>
        <button type="button" className="fp-btn light lg" disabled title="Feature 버전 변경 동작은 Figma에 정의되어 있지 않습니다.">Feature 버전 변경</button>
      </div>
    </main>
  )
}
