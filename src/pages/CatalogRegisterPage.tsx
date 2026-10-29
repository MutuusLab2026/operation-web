import { useMemo, useState } from 'react'
import { DatePicker, Modal, Notice, Pager, SearchGlyph, TagChips } from '../components/ui'
import {
  catalogFullName,
  catalogNameSuffix,
  isSalesConditionComplete,
  SALES_TYPE_OPTIONS,
  BILLING_CYCLES,
  CATALOG_COMPOSABLE_FEATURE_STATES,
  getFeatureRelationIssues,
  isFeatureInCatalogScope,
  type Catalog,
  type CatalogType,
  type Feature,
} from '../domain/catalog'
import { CATALOG_OWNER, availableFeatures } from '../mocks/catalogFixtures'

// Figma `상품 등록` 화면(기본 정보 입력, 적용 정보 입력, 판매 유형, Feature 연결)과 `매핑 관계 검증` 팝업.
const MODAL_PAGE_SIZE = 7
const uniqueSorted = (values: string[]) => [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b))
const TYPE_LABEL: Record<Exclude<CatalogType, ''>, string> = { PACKAGE: '패키지', SINGLE: '단일 상품' }
type DefinedType = Exclude<CatalogType, ''>

const relationText = (issue: ReturnType<typeof getFeatureRelationIssues>[number]) => (issue.type === 'REQUIRES'
  ? `${issue.sourceFeatureId} REQUIRES → ${issue.targetFeatureId}`
  : `${issue.sourceFeatureId} EXCLUDES ↔ ${issue.targetFeatureId}`)

// ---------- 매핑 관계 검증 팝업 ----------
function MappingVerifyModal({ initial, candidates, catalogType, onCancel, onConfirm }: {
  initial: Feature[]
  candidates: Feature[]
  catalogType: CatalogType
  onCancel: () => void
  onConfirm: (features: Feature[], catalogType?: DefinedType) => void
}) {
  const [field, setField] = useState<'name' | 'id' | 'tag'>('name')
  const [query, setQuery] = useState('')
  const [applied, setApplied] = useState('')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<Feature[]>(initial)
  const [confirming, setConfirming] = useState(false)

  const rows = useMemo(() => {
    const text = applied.trim().toLowerCase()
    return candidates.filter((feature) => {
      if (!text) return true
      const target = field === 'id' ? feature.id : field === 'tag' ? feature.tags.join(' ') : feature.name
      return target.toLowerCase().includes(text)
    })
  }, [candidates, applied, field])
  const totalPages = Math.max(1, Math.ceil(rows.length / MODAL_PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pageRows = rows.slice((safePage - 1) * MODAL_PAGE_SIZE, safePage * MODAL_PAGE_SIZE)

  const isSelected = (id: string) => selected.some((feature) => feature.id === id)
  const toggle = (feature: Feature) => setSelected((current) => (isSelected(feature.id) ? current.filter((entry) => entry.id !== feature.id) : [...current, feature]))
  const allChecked = pageRows.length > 0 && pageRows.every((feature) => isSelected(feature.id))
  const toggleAll = () => setSelected((current) => (allChecked
    ? current.filter((entry) => !pageRows.some((feature) => feature.id === entry.id))
    : [...current, ...pageRows.filter((feature) => !current.some((entry) => entry.id === feature.id))]))
  const search = () => { setApplied(query); setPage(1) }

  const issues = useMemo(() => getFeatureRelationIssues(selected), [selected])
  const blocking = issues.some((issue) => issue.severity === 'error')
  const warnings = issues.filter((issue) => issue.severity === 'warning')
  // 패키지는 Feature 2개 이상, 단일 상품은 1개. 맞지 않거나 REQUIRES 대상이 구성에 없으면 등록 전에 알리고 확인을 받는다.
  const expectedType: DefinedType = selected.length === 1 ? 'SINGLE' : 'PACKAGE'
  const typeMismatch = Boolean(catalogType && catalogType !== expectedType)
  const nameOf = (id: string) => { const found = selected.find((feature) => feature.id === id) ?? candidates.find((feature) => feature.id === id); return found ? `${found.name}(${id})` : id }
  const register = () => { if (typeMismatch || warnings.length) setConfirming(true); else onConfirm(selected) }

  return (
    <Modal title="매핑 관계 검증" onClose={() => { if (confirming) setConfirming(false); else onCancel() }}>
      <div className="cv-grid">
        <section className="cv-panel">
          <h3>Feature 검색</h3>
          <div className="cv-search">
            <select className="fp-select" aria-label="검색 조건" value={field} onChange={(event) => setField(event.target.value as typeof field)}>
              <option value="name">Feature 명</option><option value="id">Feature ID</option><option value="tag">Tag</option>
            </select>
            <input className="fp-input" value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') search() }} placeholder="검색어를 입력해주세요" aria-label="Feature 검색어" />
            <button type="button" className="fp-btn search" onClick={search}>조회 <SearchGlyph /></button>
          </div>
          <div className="cv-table-box">
            <table className="fp-modal-table">
              <thead><tr><th className="chk"><input type="checkbox" aria-label="현재 페이지 전체 선택" checked={allChecked} onChange={toggleAll} /></th><th>Feature ID</th><th>Feature 명</th><th>Version</th><th>tag</th></tr></thead>
              <tbody>
                {pageRows.map((feature) => (
                  <tr key={feature.id}>
                    <td className="chk"><input type="checkbox" aria-label={`${feature.name} 선택`} checked={isSelected(feature.id)} onChange={() => toggle(feature)} /></td>
                    <td>{feature.id}</td><td>{feature.name}</td><td>{feature.version}</td>
                    <td><div className="chips"><TagChips tags={feature.tags} /></div></td>
                  </tr>
                ))}
                {!rows.length && <tr><td colSpan={5} style={{ color: '#90a3bf' }}>상품의 국가·차종·트림에 해당하는 Feature가 없습니다.</td></tr>}
              </tbody>
            </table>
          </div>
          <Pager page={safePage} totalPages={totalPages} onChange={setPage} />
        </section>

        <div className="cv-right">
          <section className="cv-panel">
            <h3>선택 Feature 관계 검증</h3>
            <div className="cv-table-box short">
              <table className="fp-modal-table">
                <thead><tr><th>Feature ID</th><th>Feature 명</th><th>Version</th><th>tag</th><th style={{ width: 56 }}>삭제</th></tr></thead>
                <tbody>
                  {selected.map((feature) => (
                    <tr key={feature.id}>
                      <td>{feature.id}</td><td>{feature.name}</td><td>{feature.version}</td>
                      <td><div className="chips"><TagChips tags={feature.tags} /></div></td>
                      <td><button type="button" className="fp-icon-btn" aria-label={`${feature.name} 삭제`} onClick={() => toggle(feature)}>×</button></td>
                    </tr>
                  ))}
                  {!selected.length && <tr><td colSpan={5} style={{ color: '#90a3bf' }}>왼쪽에서 Feature를 선택해주세요.</td></tr>}
                </tbody>
              </table>
            </div>
          </section>
          {issues.length > 0 && (
            <section className="cv-panel reason" aria-live="polite">
              <h3>충돌사유</h3>
              <ol>
                {issues.map((issue) => <li key={issue.key}>{relationText(issue)}<span>{issue.severity === 'error' ? ' (함께 구성할 수 없습니다)' : ' (구성에 대상 Feature가 없습니다)'}</span></li>)}
              </ol>
            </section>
          )}
        </div>
      </div>
      <div className="fp-modal-actions">
        <button type="button" className={`fp-btn ${selected.length && !blocking ? 'primary' : 'light'}`} disabled={!selected.length || blocking} onClick={register}>등록하기</button>
      </div>

      {confirming && (
        <div className="cm-confirm-backdrop" role="presentation">
          <div className="cm-confirm" role="alertdialog" aria-modal="true" aria-labelledby="cv-confirm-title">
            <h3 id="cv-confirm-title">등록 전에 확인해 주세요</h3>
            {typeMismatch && catalogType && (
              <section>
                <h4>상품 유형과 Feature 수가 맞지 않습니다</h4>
                <dl>
                  <div><dt>선택한 상품 유형</dt><dd>{TYPE_LABEL[catalogType]}</dd></div>
                  <div><dt>연결하려는 Feature</dt><dd>{selected.length}개</dd></div>
                </dl>
                <ul>
                  <li><b>패키지</b> 상품은 Feature를 <b>2개 이상</b> 연결해야 합니다.</li>
                  <li><b>단일 상품</b>은 Feature를 <b>1개</b>만 연결해야 합니다.</li>
                </ul>
                <p className="change">이대로 등록하면 상품 유형이 <b>{expectedType === 'SINGLE' ? '단일 상품' : '패키지'}</b>{expectedType === 'SINGLE' ? '으로' : '로'} 변경됩니다.</p>
              </section>
            )}
            {warnings.length > 0 && (
              <section>
                <h4>의존관계 문제가 있습니다</h4>
                <ul>
                  {warnings.map((issue) => <li key={issue.key}><b>{nameOf(issue.sourceFeatureId)}</b> → 필요한 Feature(REQUIRES)가 구성에 없음: <b>{nameOf(issue.targetFeatureId)}</b></li>)}
                </ul>
                <p className="change">이대로 등록은 할 수 있지만, REQUIRES 대상 Feature가 같은 상품 구성에 없으면 구성 승인(APPROVED)이 보류됩니다. 대상 Feature를 함께 연결하는 것을 권장합니다.</p>
              </section>
            )}
            <div className="cm-confirm-actions">
              <button type="button" className="cm-btn" onClick={() => setConfirming(false)}>Feature 다시 선택</button>
              <button type="button" className="cm-btn primary wide" onClick={() => onConfirm(selected, typeMismatch ? expectedType : undefined)}>이대로 등록</button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  )
}

// ---------- 상품 등록 ----------
// Catalog 화면 오른쪽에 여는 상품 등록 양식(왼쪽 Catalog 패널은 그대로, 2026-10-19 전달 이미지)
export function CatalogRegisterForm({ draft, extraFeatures, onChange, onSubmit }: {
  draft: Catalog
  extraFeatures: Feature[]
  onChange: (draft: Catalog) => void
  onSubmit: () => void
}) {
  const [mappingOpen, setMappingOpen] = useState(false)
  const [page, setPage] = useState(1)
  const update = <K extends keyof Catalog>(key: K, value: Catalog[K]) => onChange({ ...draft, [key]: value })
  const featureOptions = useMemo(
    () => [...availableFeatures, ...extraFeatures]
      .filter((feature) => CATALOG_COMPOSABLE_FEATURE_STATES.includes(feature.lifecycle))
      .sort((left, right) => left.id.localeCompare(right.id) || left.version.localeCompare(right.version)),
    [extraFeatures],
  )
  const countries = useMemo(() => uniqueSorted(featureOptions.map((feature) => feature.country)), [featureOptions])
  const vehicleModels = useMemo(() => uniqueSorted(featureOptions.filter((feature) => !draft.country || feature.country === draft.country).map((feature) => feature.vehicleModel)), [draft.country, featureOptions])
  const trims = useMemo(() => uniqueSorted(featureOptions.filter((feature) => (!draft.country || feature.country === draft.country) && (!draft.vehicleModel || feature.vehicleModel === draft.vehicleModel)).map((feature) => feature.trim)), [draft.country, draft.vehicleModel, featureOptions])
  const catalogScope = useMemo(() => ({ country: draft.country, vehicleModel: draft.vehicleModel, trim: draft.trim }), [draft.country, draft.vehicleModel, draft.trim])
  const scopedFeatures = useMemo(
    () => featureOptions.filter((feature) => isFeatureInCatalogScope(feature, catalogScope)),
    [catalogScope, featureOptions],
  )

  const changeScope = (scope: Pick<Catalog, 'country' | 'vehicleModel' | 'trim'>) => onChange({
    ...draft,
    ...scope,
    features: draft.features.filter((feature) => isFeatureInCatalogScope(feature, scope)),
  })

  const issues = useMemo(() => getFeatureRelationIssues(draft.features), [draft.features])
  const blocking = issues.some((issue) => issue.severity === 'error')
  const dateInvalid = Boolean(draft.validFrom && draft.validTo && draft.validFrom > draft.validTo)
  // 상품명 꼬리표: 조건을 모두 고르면 칩으로, 고르는 중이면 점선 안내 칩으로 보인다.
  const nameSuffix = catalogNameSuffix(draft)
  const ghostSuffix = draft.salesType === '구독' ? '[○○ 구독]' : draft.salesType === '체험' ? '[n일 체험]' : ''
  const ready = Boolean(draft.name.trim() && draft.owner && draft.description.trim() && draft.country && draft.vehicleModel && draft.trim && draft.catalogType && draft.validFrom && draft.validTo && !dateInvalid && isSalesConditionComplete(draft) && draft.features.length && !blocking)

  // 패키지는 Feature 2개 이상, 단일 상품은 1개. 맞지 않으면 안내하고, 그대로 등록하면 연결 수에 맞춰 유형이 바뀐다.
  const featureCount = draft.features.length
  const typeGuide = !draft.catalogType ? ''
    : draft.catalogType === 'PACKAGE' && featureCount === 1 ? '패키지 상품은 Feature를 2개 이상 연결해야 합니다. 이대로 등록하면 상품 유형이 단일 상품으로 변경됩니다.'
      : draft.catalogType === 'SINGLE' && featureCount >= 2 ? `단일 상품은 Feature를 1개만 연결해야 합니다. 이대로 등록하면 상품 유형이 패키지로 변경됩니다. (연결된 Feature ${featureCount}개)`
        : ''
  const typeRule = draft.catalogType && !featureCount ? (draft.catalogType === 'PACKAGE' ? '패키지 상품은 Feature를 2개 이상 연결해야 합니다.' : '단일 상품은 Feature를 1개 연결해야 합니다.') : ''

  const totalPages = Math.max(1, Math.ceil(featureCount / 5))
  const safePage = Math.min(page, totalPages)
  const pageRows = draft.features.slice((safePage - 1) * 5, safePage * 5)
  const verdictOf = (id: string) => {
    const own = issues.filter((issue) => issue.sourceFeatureId === id || (issue.type === 'EXCLUDES' && issue.targetFeatureId === id))
    if (own.some((issue) => issue.severity === 'error')) return { label: '충돌', tone: 'bad' }
    if (own.length) return { label: '확인 필요', tone: 'warn' }
    return { label: '이상 없음', tone: 'ok' }
  }

  return (
    <div className="cr-register form">
      <section className="fp-form-section">
        <h2>기본 정보 입력</h2>
        <div className="fp-form-grid">
          <div className="lab">Catalog ID</div>
          <div className="ctl span3"><input className="fp-input" disabled placeholder="등록 시 ID 체계에 따라 자동 부여됩니다" aria-label="Catalog ID" /></div>
          <div className="lab is-required">상품명</div>
          <div className="ctl cr-name">
            <div className="cr-name-field">
              <input value={draft.name} onChange={(event) => update('name', event.target.value)} placeholder="상품명을 입력해주세요" aria-label="상품명" />
              {nameSuffix
                ? <span className="cr-name-suffix" title="상품 유형에 따라 자동으로 붙습니다">{nameSuffix}</span>
                : ghostSuffix && <span className="cr-name-suffix ghost" title="상품 유형을 모두 고르면 자동으로 붙습니다">{ghostSuffix}</span>}
            </div>
            {nameSuffix && draft.name.trim() && <p className="cr-name-preview">등록명 <b>{catalogFullName(draft.name, draft)}</b></p>}
          </div>
          <div className="lab is-required">Owner</div>
          <div className="ctl"><input className="fp-input" disabled value={draft.owner || CATALOG_OWNER} aria-label="Owner" /></div>
          <div className="lab is-required">설명</div>
          <div className="ctl span3"><input className="fp-input" value={draft.description} onChange={(event) => update('description', event.target.value)} placeholder="상품에 대한 설명을 입력해주세요" /></div>
        </div>
        <h3>적용 정보 입력</h3>
        <div className="fp-form-grid one">
          <div className="lab is-required">국가</div>
          <div className="ctl"><select className="fp-select" value={draft.country} onChange={(event) => changeScope({ country: event.target.value, vehicleModel: '', trim: '' })}><option value="">국가를 선택해주세요</option>{countries.map((value) => <option key={value}>{value}</option>)}</select></div>
          <div className="lab is-required">차종/트림</div>
          <div className="ctl">
            <select className="fp-select" style={{ flex: 1, width: 'auto' }} value={draft.vehicleModel} disabled={!draft.country} onChange={(event) => changeScope({ country: draft.country, vehicleModel: event.target.value, trim: '' })}><option value="">차종을 선택해주세요</option>{vehicleModels.map((value) => <option key={value}>{value}</option>)}</select>
            <select className="fp-select" style={{ flex: 1, width: 'auto' }} value={draft.trim} disabled={!draft.vehicleModel} onChange={(event) => changeScope({ country: draft.country, vehicleModel: draft.vehicleModel, trim: event.target.value })}><option value="">트림을 선택해주세요</option>{trims.map((value) => <option key={value}>{value}</option>)}</select>
          </div>
        </div>
      </section>

      <section className="fp-form-section">
        <h2>판매 유형</h2>
        <div className="fp-form-grid one">
          <div className="lab">Type</div>
          <div className="ctl">
            <div className="cr-radios" role="radiogroup" aria-label="Type">
              {([['PACKAGE', 'package'], ['SINGLE', 'single']] as [DefinedType, string][]).map(([value, label]) => (
                <label key={value} className={draft.catalogType === value ? 'on' : undefined}><input type="radio" name="catalog-type" checked={draft.catalogType === value} onChange={() => update('catalogType', value)} /><i aria-hidden="true" />{label}</label>
              ))}
            </div>
          </div>
          <div className="lab">유효기간</div>
          <div className="ctl">
            <DatePicker value={draft.validFrom} placeholder="시작일 선택" max={draft.validTo || undefined} onChange={(value) => update('validFrom', value)} />
            <span>~</span>
            <DatePicker value={draft.validTo} placeholder="종료일 선택" min={draft.validFrom || undefined} onChange={(value) => update('validTo', value)} />
          </div>
        </div>
        <Notice message={dateInvalid ? '유효 종료일은 유효 시작일보다 빠를 수 없습니다.' : ''} onClose={() => undefined} />
        <h3>상품 유형</h3>
        <div className="cr-sales" role="radiogroup" aria-label="상품 유형">
          {SALES_TYPE_OPTIONS.map((option) => {
            const on = draft.salesType === option.value
            return (
              <div key={option.value} className={`cr-sales-card${on ? ' on' : ''}`}>
                <label className="head">
                  <input type="radio" name="sales-type" checked={on} onChange={() => onChange({ ...draft, salesType: option.value, billingCycle: '', trialPeriod: '' })} />
                  <b>{option.value}</b>
                </label>
                <p>{option.desc}</p>
                {option.value === '구독' && (
                  <select className="fp-select" disabled={!on} value={draft.billingCycle ?? ''} onChange={(event) => update('billingCycle', event.target.value)} aria-label="결제 주기">
                    <option value="">결제 주기 선택</option>{BILLING_CYCLES.map((cycle) => <option key={cycle}>{cycle}</option>)}
                  </select>
                )}
                {option.value === '체험' && (
                  <div className="cr-period-field">
                    <input className="fp-input" type="text" inputMode="numeric" pattern="[0-9]*" disabled={!on} value={draft.trialPeriod ?? ''} onChange={(event) => update('trialPeriod', event.target.value.replace(/\D/g, ''))} placeholder="일 수 입력" aria-label="체험 기간(일)" />
                    <span className="unit" aria-hidden="true">일</span>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      <section className="fp-form-section">
        <div className="fp-table-section-head">
          <h2 style={{ margin: 0, padding: 0, border: 0 }}>Feature 연결</h2>
          <button type="button" className="fp-plus-link" onClick={() => setMappingOpen(true)}>Feature 불러오기 <span aria-hidden>+</span></button>
        </div>
        <table className="fp-table compact">
          <thead><tr><th>Feature ID</th><th>Feature 명</th><th>버전</th><th>Tag</th><th>관계 검증</th><th style={{ width: 80 }}>삭제</th></tr></thead>
          <tbody>
            {pageRows.length ? pageRows.map((feature) => {
              const verdict = verdictOf(feature.id)
              return (
                <tr key={feature.id}>
                  <td>{feature.id}</td><td>{feature.name}</td><td>{feature.version}</td>
                  <td><div className="chips"><TagChips tags={feature.tags} /></div></td>
                  <td><span className={`cv-verdict ${verdict.tone}`}>{verdict.label}</span></td>
                  <td><button type="button" className="fp-icon-btn" aria-label={`${feature.name} 삭제`} onClick={() => update('features', draft.features.filter((entry) => entry.id !== feature.id))}>×</button></td>
                </tr>
              )
            }) : <tr><td colSpan={6}>연결된 Feature가 없습니다</td></tr>}
          </tbody>
        </table>
        {featureCount > 5 && <Pager page={safePage} totalPages={totalPages} onChange={setPage} />}
        {(typeGuide || typeRule) && <p className={`cr-guide${typeGuide ? ' warn' : ''}`} role="status">{typeGuide || typeRule}</p>}
      </section>

      <div className="fp-center-actions">
        <button type="button" className={`fp-btn ${ready ? 'primary' : 'light'}`} disabled={!ready} onClick={onSubmit}>등록하기</button>
      </div>
      {!ready && <p className="fp-validation" style={{ textAlign: 'center', color: '#90a3bf' }}>상품명, Owner, 설명, 국가, 차종/트림, Type, 유효기간, 상품 유형(구독은 결제 주기, 체험은 기간(일)), 연결 Feature를 모두 입력하면 등록할 수 있습니다.</p>}

      {mappingOpen && (
        <MappingVerifyModal
          initial={draft.features}
          candidates={scopedFeatures}
          catalogType={draft.catalogType}
          onCancel={() => setMappingOpen(false)}
          onConfirm={(features, catalogType) => { onChange({ ...draft, features, ...(catalogType ? { catalogType } : {}) }); setPage(1); setMappingOpen(false) }}
        />
      )}
    </div>
  )
}
