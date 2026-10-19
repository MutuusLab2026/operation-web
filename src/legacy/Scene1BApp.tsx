import { useMemo, useState } from 'react'
import FeatureMappingModal from '../components/FeatureMappingModal'
import BomListPage from '../components/BomListPage'
import BomDetailPage from '../components/BomDetailPage'
import CatalogApprovalModal from '../components/CatalogApprovalModal'
import OwnerTeamSelect from '../components/OwnerTeamSelect'
import ProductTagSelect from '../components/ProductTagSelect'
import type { BomItem } from '../domain/bom'
import { bomItems } from './bomFixtures.v077'
import {
  DEFAULT_CATALOG_FILTERS,
  LIFECYCLE_OPTIONS,
  NEW_CATALOG_LIFECYCLE,
  NEW_CATALOG_VERSION,
  canApproveCatalog,
  filterCatalogs,
  formatFeatureRelation,
  getFeatureRelationIssues,
  getNextCatalogId,
  isCatalogBaseComplete,
  isCatalogReadyToSave,
  type Catalog,
  type CatalogListFilters,
  type CatalogType,
  type LifecycleState,
  type SalesType,
  type Screen,
} from '../domain/catalog'
import { availableFeatures, createEmptyCatalog, initialCatalogs } from './catalogFixtures.v077'
import { productTagNames } from '../mocks/tagFixtures'
import { teamNames } from '../mocks/teamFixtures'

const PAGE_SIZE = 5

const uniqueSorted = (values: string[]) => [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b))

function Scene1BApp() {
  const [activeModule, setActiveModule] = useState<'bom' | 'catalog'>('catalog')
  const [bomDetail, setBomDetail] = useState<BomItem | null>(null)
  const [screen, setScreen] = useState<Screen>('list')
  const [catalogs, setCatalogs] = useState<Catalog[]>(initialCatalogs)
  const [form, setForm] = useState<Catalog>(createEmptyCatalog)
  const [selectedCatalog, setSelectedCatalog] = useState<Catalog>(initialCatalogs[0])
  const [mappingOpen, setMappingOpen] = useState(false)
  const [approvalOpen, setApprovalOpen] = useState(false)
  const [mappedRowSelection, setMappedRowSelection] = useState<string[]>([])
  const [notice, setNotice] = useState('')
  const [filterDraft, setFilterDraft] = useState<CatalogListFilters>(DEFAULT_CATALOG_FILTERS)
  const [appliedFilters, setAppliedFilters] = useState<CatalogListFilters>(DEFAULT_CATALOG_FILTERS)
  const [currentPage, setCurrentPage] = useState(1)
  // 등록 화면에서 직접 추가한 Tag. 다음 등록부터 선택 목록에 함께 나온다.
  const [customTags, setCustomTags] = useState<string[]>([])

  const tagOptions = useMemo(() => [...new Set([...productTagNames, ...customTags])].sort((a, b) => a.localeCompare(b)), [customTags])
  const isCreating = form.id === '-'
  const requiredBaseComplete = isCatalogBaseComplete(form)
  const dateOrderInvalid = Boolean(form.validFrom && form.validTo && form.validFrom > form.validTo)
  const relationIssues = getFeatureRelationIssues(form.features)
  const blockingRelationIssues = relationIssues.filter((issue) => issue.severity === 'error')
  const relationWarnings = relationIssues.filter((issue) => issue.severity === 'warning')
  const canSave = isCatalogReadyToSave(form)

  const countries = useMemo(() => uniqueSorted(availableFeatures.map((feature) => feature.country)), [])
  const vehicleModels = useMemo(
    () => uniqueSorted(availableFeatures.filter((feature) => !form.country || feature.country === form.country).map((feature) => feature.vehicleModel)),
    [form.country],
  )
  const trims = useMemo(
    () => uniqueSorted(availableFeatures.filter((feature) => (!form.country || feature.country === form.country) && (!form.vehicleModel || feature.vehicleModel === form.vehicleModel)).map((feature) => feature.trim)),
    [form.country, form.vehicleModel],
  )

  const featureNameById = useMemo(
    () => new Map(availableFeatures.map((feature) => [feature.id, feature.name])),
    [],
  )

  const filteredCatalogs = useMemo(
    () => filterCatalogs(catalogs, appliedFilters),
    [catalogs, appliedFilters],
  )

  const totalPages = Math.max(1, Math.ceil(filteredCatalogs.length / PAGE_SIZE))
  const safeCurrentPage = Math.min(currentPage, totalPages)
  const pagedCatalogs = filteredCatalogs.slice(
    (safeCurrentPage - 1) * PAGE_SIZE,
    safeCurrentPage * PAGE_SIZE,
  )

  const updateForm = <K extends keyof Catalog>(key: K, value: Catalog[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const updateScopeField = (key: 'country' | 'vehicleModel' | 'trim', value: string) => {
    setForm((current) => {
      if (key === 'country') return { ...current, country: value, vehicleModel: '', trim: '', features: [] }
      if (key === 'vehicleModel') return { ...current, vehicleModel: value, trim: '', features: [] }
      return { ...current, trim: value, features: [] }
    })
    setMappedRowSelection([])
  }

  const updateFilterDraft = <K extends keyof CatalogListFilters>(key: K, value: CatalogListFilters[K]) => {
    setFilterDraft((current) => ({ ...current, [key]: value }))
  }

  const resetTransientFormState = () => {
    setMappedRowSelection([])
    setMappingOpen(false)
  }

  const goCreate = () => {
    setForm(createEmptyCatalog())
    resetTransientFormState()
    setScreen('create')
    setNotice('')
  }

  const goEdit = (catalog: Catalog) => {
    setForm({ ...catalog, tags: [...catalog.tags], features: [...catalog.features] })
    resetTransientFormState()
    setScreen('create')
    setNotice('')
  }

  const openDetail = (catalog: Catalog) => {
    setSelectedCatalog(catalog)
    setScreen('detail')
    setNotice('')
  }

  const completeApproval = () => {
    const released: Catalog = { ...selectedCatalog, lifecycle: 'RELEASED' }
    setCatalogs((current) => current.map((catalog) => (catalog.id === released.id ? released : catalog)))
    setSelectedCatalog(released)
    setApprovalOpen(false)
    setNotice(`${released.name} 상품이 승인되어 RELEASED 상태가 되었습니다.`)
  }

  const openMapping = () => {
    if (!requiredBaseComplete) return
    setMappingOpen(true)
  }

  const removeMappedRows = () => {
    if (!mappedRowSelection.length) return
    updateForm('features', form.features.filter((feature) => !mappedRowSelection.includes(feature.id)))
    setMappedRowSelection([])
  }

  const applyListFilters = () => {
    setAppliedFilters(filterDraft)
    setCurrentPage(1)
  }

  const resetListFilters = () => {
    setFilterDraft(DEFAULT_CATALOG_FILTERS)
    setAppliedFilters(DEFAULT_CATALOG_FILTERS)
    setCurrentPage(1)
  }

  const saveCatalog = () => {
    if (!canSave) return

    // 직접 추가한 Tag는 저장할 때 선택 목록에 등록한다. (저장하지 않고 취소하면 목록에 남지 않는다.)
    const addedTags = form.tags.filter((tag) => !tagOptions.includes(tag))
    if (addedTags.length) setCustomTags((current) => [...current, ...addedTags])

    if (form.id === '-') {
      const created: Catalog = {
        ...form,
        id: getNextCatalogId(catalogs),
        version: NEW_CATALOG_VERSION,
        lifecycle: NEW_CATALOG_LIFECYCLE,
        tags: [...form.tags],
        features: [...form.features],
      }
      setCatalogs((current) => [created, ...current])
      setSelectedCatalog(created)
      setNotice(`${created.name} 상품이 등록되었습니다.`)
      setFilterDraft(DEFAULT_CATALOG_FILTERS)
      setAppliedFilters(DEFAULT_CATALOG_FILTERS)
      setCurrentPage(1)
      setScreen('list')
      return
    }

    const updated: Catalog = { ...form, tags: [...form.tags], features: [...form.features] }
    setCatalogs((current) => current.map((catalog) => (catalog.id === updated.id ? updated : catalog)))
    setSelectedCatalog(updated)
    setNotice(`${updated.name} 상품 정보가 저장되었습니다.`)
    setScreen('detail')
  }

  const renderTopbar = () => (
    <header className="app-header">
      <div className="brand">Feature Platform</div>
      <nav>
        <button className={activeModule === 'bom' ? 'active' : ''} type="button" onClick={() => { setActiveModule('bom'); setBomDetail(null); setNotice('') }}>BOM</button>
        <button className={activeModule === 'catalog' ? 'active' : ''} type="button" onClick={() => { setActiveModule('catalog'); setBomDetail(null); setNotice('') }}>Catalog</button>
        <button type="button" disabled>Policy</button>
        <button type="button" disabled>Kill Switch</button>
        <button type="button" disabled>A/B Test</button>
      </nav>
      <div className="user-area"><span className="bell">●</span><span>김진원</span><span className="avatar">K</span></div>
    </header>
  )

  const renderLifecycleBadge = (lifecycle: LifecycleState) => (
    <i className={`lifecycle-status ${lifecycle.toLowerCase()}`}>{lifecycle || '-'}</i>
  )

  return (
    <div className="app-shell">
      {renderTopbar()}

      {activeModule === 'bom' && !bomDetail && (
        <BomListPage items={bomItems} onOpenDetail={setBomDetail} />
      )}

      {activeModule === 'bom' && bomDetail && (
        <BomDetailPage item={bomDetail} allItems={bomItems} onBack={() => setBomDetail(null)} />
      )}

      {activeModule === 'catalog' && screen === 'list' && (
        <main className="page-wrap">
          <div className="page-title-row">
            <div><h1>Catalog 상품 관리</h1><p>등록된 Catalog 상품을 조회하고 관리합니다.</p></div>
            <button className="primary-btn" type="button" onClick={goCreate}>+ 상품 추가</button>
          </div>

          {notice && (
            <div className="success-banner">
              <b>✓</b><span>{notice}</span><button type="button" aria-label="알림 닫기" onClick={() => setNotice('')}>×</button>
            </div>
          )}

          <section className="panel search-panel">
            <div className="search-row">
              <label>검색</label>
              <select value={filterDraft.field} onChange={(event) => updateFilterDraft('field', event.target.value as CatalogListFilters['field'])}>
                <option value="all">전체</option><option value="id">Catalog ID</option><option value="name">상품명</option>
              </select>
              <input
                value={filterDraft.query}
                onChange={(event) => updateFilterDraft('query', event.target.value)}
                onKeyDown={(event) => { if (event.key === 'Enter') applyListFilters() }}
                placeholder="검색어를 입력하세요."
              />
              <select value={filterDraft.catalogType} onChange={(event) => updateFilterDraft('catalogType', event.target.value as CatalogListFilters['catalogType'])}>
                <option value="all">Catalog Type 전체</option><option value="PACKAGE">PACKAGE</option><option value="SINGLE">SINGLE</option>
              </select>
              <select value={filterDraft.lifecycle} onChange={(event) => updateFilterDraft('lifecycle', event.target.value as CatalogListFilters['lifecycle'])}>
                <option value="all">Lifecycle 전체</option>{LIFECYCLE_OPTIONS.map((state) => <option key={state}>{state}</option>)}
              </select>
              <div className="search-actions">
                <button className="secondary-btn" type="button" onClick={resetListFilters}>초기화</button>
                <button className="primary-btn" type="button" onClick={applyListFilters}>조회</button>
              </div>
            </div>
          </section>

          <section className="panel list-panel">
            <div className="panel-heading"><div><h2>Catalog 목록</h2><span>총 {filteredCatalogs.length}건</span></div></div>
            <div className="catalog-table">
              <div className="catalog-row catalog-head"><span>Catalog ID</span><span>상품명</span><span>Catalog Type</span><span>판매 유형</span><span>국가</span><span>Lifecycle 상태</span><span>연결 Feature</span></div>
              {pagedCatalogs.length ? pagedCatalogs.map((catalog) => (
                <button className={`catalog-row catalog-body ${catalog.id === selectedCatalog.id && notice ? 'new-row' : ''}`} type="button" key={catalog.id} onClick={() => openDetail(catalog)}>
                  <span className="link-text">{catalog.id}</span><span>{catalog.name}</span><span>{catalog.catalogType}</span><span>{catalog.salesType}</span><span>{catalog.country}</span><span>{renderLifecycleBadge(catalog.lifecycle)}</span><span>{catalog.features.length}건</span>
                </button>
              )) : <div className="empty-state">조회 조건에 해당하는 Catalog 상품이 없습니다.</div>}
            </div>

            {totalPages > 1 && (
              <div className="pager">
                <button type="button" disabled={safeCurrentPage === 1} onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}>‹</button>
                {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                  <button type="button" className={page === safeCurrentPage ? 'current' : ''} key={page} onClick={() => setCurrentPage(page)}>{page}</button>
                ))}
                <button type="button" disabled={safeCurrentPage === totalPages} onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}>›</button>
              </div>
            )}
          </section>
        </main>
      )}

      {activeModule === 'catalog' && screen === 'detail' && (
        <main className="page-wrap detail-page">
          <div className="breadcrumb"><button type="button" onClick={() => setScreen('list')}>Catalog 상품 관리</button><span>›</span><b>상세</b></div>
          <div className="page-title-row">
            <div><h1>{selectedCatalog.name}</h1><p>{selectedCatalog.id}</p></div>
            <div className="title-actions"><button className="secondary-btn" type="button" onClick={() => setScreen('list')}>목록</button><button className="primary-btn" type="button" onClick={() => goEdit(selectedCatalog)}>수정</button><button className="primary-btn approve-btn" type="button" disabled={!canApproveCatalog(selectedCatalog.lifecycle)} title={canApproveCatalog(selectedCatalog.lifecycle) ? undefined : '이미 RELEASED 이후 상태라 승인 요청 대상이 아닙니다.'} onClick={() => setApprovalOpen(true)}>승인 요청</button></div>
          </div>

          {notice && (
            <div className="success-banner">
              <b>✓</b><span>{notice}</span><button type="button" aria-label="알림 닫기" onClick={() => setNotice('')}>×</button>
            </div>
          )}

          <section className="panel detail-panel">
            <div className="section-title">Catalog 기본 정보 {renderLifecycleBadge(selectedCatalog.lifecycle)}</div>
            <div className="detail-grid">
              <div className="field-label">Catalog ID</div><div>{selectedCatalog.id}</div>
              <div className="field-label">상품명</div><div>{selectedCatalog.name}</div>
              <div className="field-label">상품 설명</div><div className="detail-span-3">{selectedCatalog.description}</div>
              <div className="field-label">국가</div><div>{selectedCatalog.country}</div>
              <div className="field-label">차종</div><div>{selectedCatalog.vehicleModel}</div>
              <div className="field-label">트림</div><div>{selectedCatalog.trim}</div>
              <div className="field-label">Catalog 버전</div><div>{selectedCatalog.version}</div>
              <div className="field-label">Catalog Type</div><div>{selectedCatalog.catalogType}</div>
              <div className="field-label">판매 유형</div><div>{selectedCatalog.salesType}</div>
              <div className="field-label">상품 Tag</div><div>{selectedCatalog.tags.join(', ') || '-'}</div>
              <div className="field-label">Owner 팀</div><div>{selectedCatalog.owner}</div>
              <div className="field-label">Lifecycle 상태</div><div>{selectedCatalog.lifecycle}</div>
              <div className="field-label">유효기간</div><div>{selectedCatalog.validFrom} ~ {selectedCatalog.validTo}</div>
            </div>
          </section>

          <section className="panel detail-panel">
            <div className="section-title">연결 Feature <span>총 {selectedCatalog.features.length}건</span></div>
            <div className="simple-table feature-detail-table">
              <div className="simple-head"><span>Feature ID</span><span>Feature 명칭</span><span>Feature Tag</span><span>Control Point</span><span>Feature 간 의존관계</span></div>
              {selectedCatalog.features.length ? selectedCatalog.features.map((feature) => (
                <div className="simple-row" key={feature.id}><span className="link-text">{feature.id}</span><span>{feature.name}</span><span>{feature.tags.join(', ')}</span><span>{feature.controlPoints.join(' / ')}</span><span>{formatFeatureRelation(feature)}</span></div>
              )) : <div className="empty-state">연결된 Feature가 없습니다.</div>}
            </div>
          </section>
        </main>
      )}

      {activeModule === 'catalog' && screen === 'create' && (
        <main className="page-wrap create-page">
          <div className="breadcrumb"><button type="button" onClick={() => setScreen('list')}>Catalog 상품 관리</button><span>›</span><b>{form.id === '-' ? '신규 등록' : '수정'}</b></div>
          <div className="page-title-row"><div><h1>Catalog 상품 {form.id === '-' ? '등록' : '수정'}</h1><p>v0.77 데이터셋의 Catalog 속성과 구성 Feature를 설정합니다.</p></div></div>

          <section className="panel form-panel">
            <div className="section-title">Catalog 정보 입력</div>
            <div className="form-grid">
              <label className="required">상품명</label><div className="field-span"><input value={form.name} onChange={(event) => updateForm('name', event.target.value)} placeholder="상품명을 입력하세요." /></div>
              <label>Catalog ID</label><div className="field-span readonly">{form.id}<small className="inline-help">{isCreating ? `Catalog ID, 버전(${NEW_CATALOG_VERSION}), Lifecycle 상태(${NEW_CATALOG_LIFECYCLE})는 저장 시 자동으로 생성됩니다.` : ''}</small></div>
              <label className="required">상품 설명</label><div className="field-span"><textarea maxLength={500} value={form.description} onChange={(event) => updateForm('description', event.target.value)} placeholder="Catalog에 대한 설명을 입력하세요." /><small className="counter">{form.description.length}/500</small></div>
              <label className="required">국가</label><div><select value={form.country} onChange={(event) => updateScopeField('country', event.target.value)}><option value="">국가를 선택하세요.</option>{countries.map((value) => <option key={value}>{value}</option>)}</select></div>
              <label className="required">차종</label><div><select value={form.vehicleModel} disabled={!form.country} onChange={(event) => updateScopeField('vehicleModel', event.target.value)}><option value="">차종을 선택하세요.</option>{vehicleModels.map((value) => <option key={value}>{value}</option>)}</select></div>
              <label className="required">트림</label><div><select value={form.trim} disabled={!form.vehicleModel} onChange={(event) => updateScopeField('trim', event.target.value)}><option value="">트림을 선택하세요.</option>{trims.map((value) => <option key={value}>{value}</option>)}</select></div>
              {!isCreating && <><label className="required">Catalog 버전</label><div><input value={form.version} onChange={(event) => updateForm('version', event.target.value)} placeholder="예: 1.1.0" /></div></>}
              <label className="required">Catalog Type</label><div><select value={form.catalogType} onChange={(event) => updateForm('catalogType', event.target.value as CatalogType)}><option value="">선택</option><option value="PACKAGE">PACKAGE</option><option value="SINGLE">SINGLE</option></select></div>
              <label className="required">판매 유형</label><div><select value={form.salesType} onChange={(event) => updateForm('salesType', event.target.value as SalesType)}><option value="">선택</option><option>구매</option><option>구독</option><option>체험</option></select></div>
              <label className="required">상품 Tag</label><div><ProductTagSelect value={form.tags} options={tagOptions} onChange={(tags) => updateForm('tags', tags)} /></div>
              <label className="required">Owner 팀</label><div><OwnerTeamSelect value={form.owner} options={teamNames} onChange={(team) => updateForm('owner', team)} /></div>
              {!isCreating && <><label className="required">Lifecycle 상태</label><div><select value={form.lifecycle} onChange={(event) => updateForm('lifecycle', event.target.value as LifecycleState)}><option value="">선택</option>{LIFECYCLE_OPTIONS.map((state) => <option key={state}>{state}</option>)}</select></div></>}
              <label className="required">유효기간</label><div className="date-range"><input className={dateOrderInvalid ? 'invalid-field' : ''} type="date" value={form.validFrom} onChange={(event) => updateForm('validFrom', event.target.value)} /><span>~</span><input className={dateOrderInvalid ? 'invalid-field' : ''} type="date" value={form.validTo} onChange={(event) => updateForm('validTo', event.target.value)} /></div>
            </div>
            {dateOrderInvalid && <div className="validation-message">유효 종료일은 유효 시작일보다 빠를 수 없습니다.</div>}
          </section>

          <section className="panel feature-panel">
            <div className="panel-heading">
              <div><h2>Feature 연결</h2><span>총 {form.features.length}건</span></div>
              <div className="feature-toolbar"><button className="secondary-btn danger-outline" type="button" disabled={!mappedRowSelection.length} onClick={removeMappedRows}>선택 삭제</button><button className="primary-btn" type="button" disabled={!requiredBaseComplete} onClick={openMapping}>+ Feature 추가</button></div>
            </div>
            {!requiredBaseComplete && <div className="helper-text">상품명, 국가, 차종, 트림, Catalog Type을 입력하면 Feature를 연결할 수 있습니다.</div>}
            <div className="simple-table selectable feature-connect-table">
              <div className="feature-head"><span><input type="checkbox" aria-label="전체 Feature 선택" disabled={!form.features.length} checked={Boolean(form.features.length) && mappedRowSelection.length === form.features.length} onChange={(event) => setMappedRowSelection(event.target.checked ? form.features.map((feature) => feature.id) : [])} /></span><span>Feature ID</span><span>Feature 명칭</span><span>Feature Tag</span><span>Control Point</span><span>Feature 간 의존관계</span></div>
              {form.features.length ? form.features.map((feature) => (
                <div className="feature-row" key={feature.id}><span><input type="checkbox" aria-label={`${feature.name} 선택`} checked={mappedRowSelection.includes(feature.id)} onChange={() => setMappedRowSelection((current) => current.includes(feature.id) ? current.filter((id) => id !== feature.id) : [...current, feature.id])} /></span><span className="link-text">{feature.id}</span><span>{feature.name}</span><span>{feature.tags.join(', ')}</span><span>{feature.controlPoints.join(' / ')}</span><span>{formatFeatureRelation(feature)}</span></div>
              )) : <div className="empty-state large"><div className="empty-icon">▱</div><b>연결된 Feature가 없습니다.</b><span>Catalog 적용 범위를 입력한 뒤 Feature 추가 버튼을 눌러 구성 Feature를 선택하세요.</span></div>}
            </div>

            {relationWarnings.length > 0 && (
              <div className="relation-summary warning-summary">
                <strong>의존관계 확인</strong>
                {relationWarnings.map((issue) => <div key={issue.key}>⚠ {issue.sourceFeatureId} → REQUIRES {issue.targetFeatureId} {featureNameById.get(issue.targetFeatureId) ? `(${featureNameById.get(issue.targetFeatureId)})` : ''} — Catalog 외 기준 Feature 충족 여부를 확인하세요.</div>)}
              </div>
            )}
            {blockingRelationIssues.length > 0 && (
              <div className="relation-summary error-summary">
                <strong>Feature 충돌</strong>
                {blockingRelationIssues.map((issue) => <div key={issue.key}>⛔ {issue.sourceFeatureId} ↔ {issue.targetFeatureId} — EXCLUDES 관계로 동시에 구성할 수 없습니다.</div>)}
              </div>
            )}
          </section>

          <div className="bottom-actions">
            <button className="secondary-btn wide-btn" type="button" onClick={() => setScreen(form.id === '-' ? 'list' : 'detail')}>취소</button>
            <button className="primary-btn wide-btn" type="button" disabled={!canSave} onClick={saveCatalog}>{form.id === '-' ? '등록' : '저장'}</button>
          </div>
        </main>
      )}

      {activeModule === 'catalog' && screen === 'detail' && approvalOpen && (
        <CatalogApprovalModal
          catalogName={selectedCatalog.name}
          startLifecycle={selectedCatalog.lifecycle}
          onCancel={() => setApprovalOpen(false)}
          onComplete={completeApproval}
        />
      )}

      {activeModule === 'catalog' && mappingOpen && (
        <FeatureMappingModal
          availableFeatures={availableFeatures}
          initialFeatures={form.features}
          catalogScope={{ country: form.country, vehicleModel: form.vehicleModel, trim: form.trim }}
          onCancel={() => setMappingOpen(false)}
          onConfirm={(features) => {
            updateForm('features', features)
            setMappedRowSelection([])
            setMappingOpen(false)
          }}
        />
      )}
    </div>
  )
}

export default Scene1BApp
