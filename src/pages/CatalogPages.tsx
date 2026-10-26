import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { BomLink, Breadcrumb, KeyValue, Modal, Notice, SearchGlyph, StatusPill, TagChips } from '../components/ui'
import { useBomNav } from '../bomNav'
import { catalogLifecycleLimiters, effectiveCatalogLifecycle, trialPeriodLabel, type Catalog, type Feature } from '../domain/catalog'
import type { Policy } from '../domain/policy'
import { bomItems } from '../mocks/bomFixtures'
import { DEFAULT_APPROVER } from '../mocks/figmaFixtures'

const uniqueSorted = (values: string[]) => [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b))
const findBaselineId = (feature: Feature) =>
  bomItems.find((item) => item.featureId === feature.id && item.version === feature.version)?.baselineId ?? '-'

// ---------- 상세 (재사용 조각) ----------
export function CatalogInfoCards({ catalog, policies, onOpenPolicy, onOpenLifecycle }: {
  catalog: Catalog
  policies: Policy[]
  onOpenPolicy: (id: string) => void
  onOpenLifecycle?: () => void
}) {
  const linkedPolicies = policies.filter((policy) => policy.catalogId === catalog.id).sort((left, right) => left.id.localeCompare(right.id))
  const effectiveLifecycle = effectiveCatalogLifecycle(catalog)
  const limitingFeatures = catalogLifecycleLimiters(catalog.features)
  const limitingStates = [...new Set(limitingFeatures.map((feature) => feature.lifecycle))]
  const constrained = effectiveLifecycle !== catalog.lifecycle && effectiveLifecycle !== 'DEPRECATED' && effectiveLifecycle !== 'RETIRED'
  return (
    <>
    <div className="fp-two-col">
      <div className="stack">
        <section className="fp-card">
          <h2 className="fp-card-title">상세 정보</h2>
          <dl className="fp-kv">
            <KeyValue label="Catalog 버전">{catalog.version}</KeyValue>
            <KeyValue label="Owner">{catalog.owner || '-'}</KeyValue>
            <KeyValue label="Tag"><TagChips tags={catalog.tags} /></KeyValue>
            <KeyValue label="Lifecycle">{effectiveLifecycle || '-'}</KeyValue>
            <KeyValue label="승인자">{DEFAULT_APPROVER}</KeyValue>
          </dl>
        </section>
        <section className="fp-card">
          <h2 className="fp-card-title">연결된 정책</h2>
          {linkedPolicies.length ? (
            <ul className="catalog-policy-list">
              {linkedPolicies.map((policy) => (
                <li key={policy.id}>
                  <button type="button" className="fp-kv-link" title={`${policy.name} 정책 상세로 이동`} onClick={() => onOpenPolicy(policy.id)}>{policy.id}</button>
                  <StatusPill className={policy.deployState === '배포완료' ? 'deployed' : 'undeployed'} label={policy.deployState} />
                </li>
              ))}
            </ul>
          ) : <p className="catalog-policy-empty">연결된 정책이 없습니다.</p>}
        </section>
      </div>
      <div className="stack">
        <section className="fp-card">
          <h2 className="fp-card-title">적용 정보</h2>
          <dl className="fp-kv">
            <KeyValue label="국가">{catalog.country}</KeyValue>
            <KeyValue label="차종">{catalog.vehicleModel}</KeyValue>
            <KeyValue label="트림">{catalog.trim}</KeyValue>
          </dl>
        </section>
        <section className="fp-card">
          <h2 className="fp-card-title">판매 유형</h2>
          <dl className="fp-kv">
            <KeyValue label="Type">
              <span style={{ display: 'inline-flex', gap: 4 }}>
                <span className="fp-chip" style={{ height: 26, padding: '0 14px', borderRadius: 13, background: catalog.catalogType === 'PACKAGE' ? '#3563e9' : '#e3eaf9', color: catalog.catalogType === 'PACKAGE' ? '#fff' : '#b9c7e3', fontSize: 14 }}>Package</span>
                <span className="fp-chip" style={{ height: 26, padding: '0 14px', borderRadius: 13, background: catalog.catalogType === 'SINGLE' ? '#3563e9' : '#e3eaf9', color: catalog.catalogType === 'SINGLE' ? '#fff' : '#b9c7e3', fontSize: 14 }}>Single</span>
              </span>
            </KeyValue>
            <KeyValue label="유효기간">
              <span style={{ display: 'inline-grid', gridTemplateColumns: 'auto auto', gap: '2px 40px', textAlign: 'right' }}>
                <span style={{ color: '#596780', fontSize: 13 }}>시작일</span><span>{catalog.validFrom || '-'}</span>
                <span style={{ color: '#596780', fontSize: 13 }}>종료일</span><span>{catalog.validTo || '-'}</span>
              </span>
            </KeyValue>
          </dl>
        </section>
        <section className="fp-card">
          <h2 className="fp-card-title">상품 유형</h2>
          <dl className="fp-kv">
            <KeyValue label="유형">{catalog.salesType || '-'}</KeyValue>
            {catalog.salesType === '체험' && (
              <KeyValue label="값">
                <span className="cr-type-answer">
                  <span className="label">기간</span>
                  <span className="value">{trialPeriodLabel(catalog.trialPeriod)}</span>
                </span>
              </KeyValue>
            )}
            {catalog.salesType === '구독' && (
              <KeyValue label="값">
                <span className="cr-type-answer">
                  <span className="label">결제 주기</span>
                  <span className="value">{catalog.billingCycle || '-'}</span>
                </span>
              </KeyValue>
            )}
          </dl>
        </section>
      </div>
    </div>
    {constrained && (
      <p className="cl-constraint">
        구성 Feature 중 {limitingStates.join('·')} 단계가 있어 최대 {effectiveLifecycle}까지 진행할 수 있습니다.
      </p>
    )}
    {onOpenLifecycle && (
      <div className="rg-lifecycle-link cl-lifecycle-link">
        <button type="button" onClick={onOpenLifecycle}>Lifecycle history 확인</button>
      </div>
    )}
    </>
  )
}

export function CatalogFeatureCards({ features, title }: { features: Feature[]; title: string }) {
  const nav = useBomNav()
  return (
    <section className="fp-card" style={{ marginTop: 28 }}>
      <h2 className="fp-card-title lg">{title}</h2>
      <div style={{ marginTop: 20 }}>
        {features.length ? features.map((feature) => {
          const baselineId = nav?.baselineOf(feature.id, feature.version) ?? findBaselineId(feature)
          const linkable = baselineId !== '-' ? baselineId : undefined
          return (
            <div className="fp-feature-card" key={feature.id}>
              <dl>
                <dt>Feature ID</dt><dd>{feature.id}</dd>
                <dt>Feature 명</dt><dd>{feature.name}</dd>
                <dt>Feature 설명</dt><dd>{feature.description}</dd>
                <dt>BOM ID</dt>
                <dd><BomLink baselineId={linkable}>{baselineId}</BomLink></dd>
                <dt>Version</dt><dd>{feature.version}</dd>
                <dt>Lifecycle</dt><dd>{feature.lifecycle}</dd>
                <dt>Owner</dt><dd>{feature.owner}</dd>
              </dl>
            </div>
          )
        }) : <div className="fp-empty">연결된 Feature가 없습니다.</div>}
      </div>
    </section>
  )
}

// ---------- 이전 디자인 포맷의 Catalog 등록 ----------
// 레이아웃은 이전 UI(design/previous-ui)를 따르고, 데이터와 속성은 현재 구현을 쓴다.
const FolderIcon = () => (
  <svg width="22" height="18" viewBox="0 0 22 18" aria-hidden="true" style={{ flex: 'none' }}><path d="M1.5 3.2c0-.9.7-1.7 1.7-1.7h4.6l2 2.2h8.9c.9 0 1.6.8 1.6 1.7v8.6c0 .9-.7 1.7-1.6 1.7H3.2c-1 0-1.7-.8-1.7-1.7V3.2z" fill="none" stroke="#3a4558" strokeWidth="1.4" strokeLinejoin="round" /></svg>
)
const Chevron = ({ open }: { open: boolean }) => (
  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" style={{ transform: open ? 'rotate(90deg)' : undefined, transition: 'transform .15s' }}><path d="M5 3l4 4-4 4" fill="none" stroke="#3a4558" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
)
const DocIcon = () => (
  <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true" style={{ flex: 'none' }}><path d="M3.5 1.5h7l4 4v11.3c0 .6-.5 1.2-1.2 1.2H3.5c-.7 0-1.2-.6-1.2-1.2V2.7c0-.7.5-1.2 1.2-1.2z" fill="none" stroke="#3a4558" strokeWidth="1.4" strokeLinejoin="round" /><path d="M10.5 1.7v3.8h3.8" fill="none" stroke="#3a4558" strokeWidth="1.4" strokeLinejoin="round" /></svg>
)

// Catalog 조회 패널: 이전 UI 디자인(design/previous-ui/catalog-lookup-*.webp)을 따른다.
// 왼쪽에서 필터·검색·트리로 상품을 고르고, 오른쪽에 조회 결과(또는 등록 입력)를 보여준다.
function CatalogLookupPanel({ catalogs, activeId, onSelect, onAddProduct }: { catalogs: Catalog[]; activeId?: string; onSelect: (id: string) => void; onAddProduct: () => void }) {
  const [filters, setFilters] = useState({ country: '', model: '', tag: '', lifecycle: '', owner: '', query: '' })
  const [open, setOpen] = useState<string[]>([])
  const nav = useBomNav()
  const countries = useMemo(() => uniqueSorted(catalogs.map((catalog) => catalog.country)), [catalogs])
  const models = useMemo(() => uniqueSorted(catalogs.map((catalog) => catalog.vehicleModel)), [catalogs])
  const tagOptions = useMemo(() => uniqueSorted(catalogs.flatMap((catalog) => catalog.tags)), [catalogs])
  const lifecycles = useMemo(() => uniqueSorted(catalogs.map((catalog) => effectiveCatalogLifecycle(catalog))), [catalogs])
  const owners = useMemo(() => uniqueSorted(catalogs.map((catalog) => catalog.owner)), [catalogs])
  const query = filters.query.trim().toLowerCase()
  const visible = catalogs.filter((catalog) => (
    (!filters.country || catalog.country === filters.country)
    && (!filters.model || catalog.vehicleModel === filters.model)
    && (!filters.tag || catalog.tags.includes(filters.tag))
    && (!filters.lifecycle || effectiveCatalogLifecycle(catalog) === filters.lifecycle)
    && (!filters.owner || catalog.owner === filters.owner)
    && (!query || `${catalog.id} ${catalog.name}`.toLowerCase().includes(query))
  ))
  const set = (key: keyof typeof filters, value: string) => setFilters((current) => ({ ...current, [key]: value }))
  const toggle = (id: string) => setOpen((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))

  return (
    <aside className="cr-panel cr-lookup" aria-label="Catalog 조회">
      <div className="cr-lookup-head">
        <h2 className="cr-lookup-title">Catalog</h2>
        <button type="button" className="cr-add-top" onClick={onAddProduct}>상품 등록</button>
      </div>
      <div className="cr-filter-row">
        <select className="cr-select" aria-label="국가 선택" value={filters.country} onChange={(event) => set('country', event.target.value)}><option value="">국가 선택</option>{countries.map((value) => <option key={value}>{value}</option>)}</select>
        <select className="cr-select" aria-label="차종 선택" value={filters.model} onChange={(event) => set('model', event.target.value)}><option value="">차종 선택</option>{models.map((value) => <option key={value}>{value}</option>)}</select>
      </div>
      <div className="cr-filter-row three">
        <select className="cr-select" aria-label="Tag" value={filters.tag} onChange={(event) => set('tag', event.target.value)}><option value="">Tag</option>{tagOptions.map((value) => <option key={value}>{value}</option>)}</select>
        <select className="cr-select" aria-label="Lifecycle" value={filters.lifecycle} onChange={(event) => set('lifecycle', event.target.value)}><option value="">Lifecycle</option>{lifecycles.map((value) => <option key={value}>{value}</option>)}</select>
        <select className="cr-select" aria-label="Owner" value={filters.owner} onChange={(event) => set('owner', event.target.value)}><option value="">Owner</option>{owners.map((value) => <option key={value}>{value}</option>)}</select>
      </div>
      <label className="cr-search">
        <input value={filters.query} onChange={(event) => set('query', event.target.value)} placeholder="Catalog ID, 상품명 검색" aria-label="Catalog 검색" />
        <span aria-hidden="true"><SearchGlyph /></span>
      </label>
      <div className="cr-tree" role="tree">
        {visible.map((catalog) => {
          const expandable = catalog.features.length > 0
          const expanded = open.includes(catalog.id)
          return (
            <div key={catalog.id}>
              <div className={`cr-tree-line${catalog.id === activeId ? ' active' : ''}`}>
                {expandable
                  ? <button type="button" className="cr-tri-btn" aria-label={expanded ? '접기' : '펼치기'} aria-expanded={expanded} onClick={() => toggle(catalog.id)}><Chevron open={expanded} /></button>
                  : <span className="cr-tri-btn" aria-hidden="true" />}
                {/* 상품(폴더)을 누르면 선택하고 펼친다. 이미 선택해 펼쳐진 상품을 한 번 더 누르면 접는다. */}
                <button type="button" className="cr-tree-row" role="treeitem" aria-selected={catalog.id === activeId} onClick={() => { onSelect(catalog.id); if (expandable && (!expanded || catalog.id === activeId)) toggle(catalog.id) }}>
                  {expandable ? <FolderIcon /> : <DocIcon />}
                  <span className="nm" title={`${catalog.name} (${catalog.id})`}>{catalog.name}</span>
                </button>
              </div>
              {expanded && (
                <div className="cr-tree-children">
                  {catalog.features.map((feature) => {
                    const baselineId = nav?.baselineOf(feature.id, feature.version)
                    return baselineId
                      ? <button type="button" className="cr-tree-row child" role="treeitem" key={`${catalog.id}-${feature.id}`} title={`${baselineId} Feature BOM 상세로 이동`} onClick={() => nav?.openBom(baselineId)}><DocIcon /><span>{feature.name}</span></button>
                      : <div className="cr-tree-row child" role="treeitem" key={`${catalog.id}-${feature.id}`}><DocIcon /><span>{feature.name}</span></div>
                  })}
                </div>
              )}
            </div>
          )
        })}
        {!visible.length && <div className="cr-tree-row muted">조건에 해당하는 상품이 없습니다.</div>}
      </div>
    </aside>
  )
}

// Catalog 메뉴의 기본 화면.
// - empty: 상품을 선택하기 전(`상품 조회` 안내) / view: 선택한 상품의 상세 / create: 상품 등록 입력
export type CatalogWorkspaceMode = 'empty' | 'view' | 'register'

export function CatalogWorkspacePage({ mode, catalogs, selected, policies, notice, onCloseNotice, onSelect, onAdd, onRequestApproval, onOpenPolicy, onOpenLifecycle, registerForm }: {
  mode: CatalogWorkspaceMode
  registerForm?: ReactNode // mode가 register일 때 오른쪽에 여는 상품 등록 양식
  catalogs: Catalog[]
  selected: Catalog | null
  policies: Policy[]
  notice: string
  onCloseNotice: () => void
  onSelect: (id: string) => void
  onAdd: () => void
  onRequestApproval: (id: string) => void // 확인 팝업의 `확인`: 승인자 시점의 승인하기 화면을 새 창으로 연다
  onOpenPolicy: (id: string) => void
  onOpenLifecycle?: (id: string) => void
}) {
  const [confirmingRequest, setConfirmingRequest] = useState(false)

  return (
    <main className="fp-main cr">
      <div className="cr-layout">
        <CatalogLookupPanel catalogs={catalogs} activeId={mode === 'view' ? selected?.id : undefined} onSelect={onSelect} onAddProduct={onAdd} />

        {mode === 'register' && (
          <div className="cr-detail">
            <Notice message={notice} onClose={onCloseNotice} />
            {registerForm}
          </div>
        )}

        {mode === 'empty' && (
          <section className="cr-panel cr-empty-view">
            <h2>상품 조회</h2>
            <div className="msg"><p>조회된 상품이 없습니다</p><p>상품을 선택해주세요</p></div>
          </section>
        )}

        {mode === 'view' && selected && (
          <div className="cr-detail">
            <Notice message={notice} onClose={onCloseNotice} />
            <div className="fp-detail-box">
              <p className="cr-detail-label">상품 조회</p>
              <div className="fp-detail-head">
                <div>
                  <h1 className="fp-detail-id">{selected.id}</h1>
                  <p className="fp-detail-name">{selected.name}</p>
                  <p className="fp-detail-desc">{selected.description}</p>
                </div>
                {selected.lifecycle === 'PROPOSED' && <button type="button" className="fp-btn primary" onClick={() => setConfirmingRequest(true)}>승인 요청</button>}
              </div>
              <CatalogInfoCards catalog={selected} policies={policies} onOpenPolicy={onOpenPolicy} onOpenLifecycle={onOpenLifecycle ? () => onOpenLifecycle(selected.id) : undefined} />
            </div>
            <CatalogFeatureCards title="구성 Feature" features={selected.features} />
          </div>
        )}
      </div>

      {confirmingRequest && selected && (
        <Modal title="승인 요청" small onClose={() => setConfirmingRequest(false)}>
          <p className="rg-request-text"><b>{DEFAULT_APPROVER}</b>님에게 <b>{selected.name}</b>({selected.id}) 승인 요청을 보내시겠습니까?</p>
          <div className="fp-modal-actions">
            <button type="button" className="fp-btn light" onClick={() => setConfirmingRequest(false)}>취소</button>
            <button type="button" className="fp-btn primary" onClick={() => { setConfirmingRequest(false); onRequestApproval(selected.id) }}>확인</button>
          </div>
        </Modal>
      )}
    </main>
  )
}

// MY APPROVAL의 Catalog 승인하기: 승인 패널(`panel`) 아래에 상품 상세(정보·구성 Feature)를 보여 준다.
export function CatalogApprovalView({ catalog, policies, notice, onCloseNotice, onBack, onOpenPolicy, onOpenLifecycle, panel }: {
  catalog: Catalog
  policies: Policy[]
  notice: string
  onCloseNotice: () => void
  onBack: () => void
  onOpenPolicy: (id: string) => void
  onOpenLifecycle?: (id: string) => void
  panel: ReactNode
}) {
  return (
    <main className="fp-main narrow">
      <Breadcrumb onBack={onBack} items={[{ label: 'MY APPROVAL', onClick: onBack }, { label: 'Catalog 상세' }]} />
      <Notice message={notice} onClose={onCloseNotice} />
      {panel}
      <div className="fp-detail-box">
        <div className="fp-detail-head">
          <div>
            <h1 className="fp-detail-id">{catalog.id}</h1>
            <p className="fp-detail-name">{catalog.name}</p>
            <p className="fp-detail-desc">{catalog.description}</p>
          </div>
        </div>
        <CatalogInfoCards catalog={catalog} policies={policies} onOpenPolicy={onOpenPolicy} onOpenLifecycle={onOpenLifecycle ? () => onOpenLifecycle(catalog.id) : undefined} />
      </div>
      <CatalogFeatureCards title="구성 Feature" features={catalog.features} />
    </main>
  )
}
