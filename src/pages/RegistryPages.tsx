import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { BomLink, Breadcrumb, FeatureBomLink, KeyValue, Modal, MultiSelectFilter, Notice, Pager, RequestSentButton, SearchGlyph, TagChips } from '../components/ui'
import {
  createEmptyRegistryDraft,
  findRegistryRelationScopeViolations,
  isFeatureInRegistryScope,
  isRegistryDraftReady,
  registryEditPermissions,
  registryScopeText,
  type RegistryDraft,
  type RegistryItem,
  type RegistryRelation,
  type RegistryScope,
  type RegistrySw,
  type RegistryVc,
} from '../domain/registry'
import type { Feature } from '../domain/catalog'
import type { RoleKey } from '../domain/navigation'
import { bomItems } from '../mocks/bomFixtures'
import { swCandidates, upgPartName, vcCandidates } from '../mocks/figmaFixtures'
import RequirementLinkPicker, { RequirementLinkSummary } from '../components/RequirementLinkPicker'
import FeatureSearchSelect from '../components/FeatureSearchSelect'
import { FEATURE_USER } from '../mocks/userFixtures'
import InfoTooltip from '../components/InfoTooltip'
import { REGISTRY_APPROVER, registryRelationTargets, registryScopeById, relationTargetVersion } from '../mocks/registryFixtures'

const uniqueSorted = (values: string[]) => [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b))
const ASIL_OPTIONS = ['QM', 'A', 'B', 'C', 'D']
const CONTROL_POINT_OPTIONS = ['Flag', 'Parameter', 'Signal', 'DTC']
// Registry Feature 등록 화면의 Owner는 팀 고정값을 쓴다.
const REGISTRY_OWNER = FEATURE_USER.team
const featureTagOptions = uniqueSorted(bomItems.flatMap((item) => item.tags))
// 의존 관계 대상 조회(적용 범위가 달라 후보에서 빠진 대상도 ID·명칭을 보여 주기 위해 쓴다).
const relationTargetById = new Map(registryRelationTargets.map((feature) => [feature.id, feature]))

// ---------- 목록 (이전 UI 포맷: 왼쪽 Search·Lifecycle, 오른쪽 표) ----------
const REGISTRY_PAGE_SIZE = 15
const REGISTRY_LIFECYCLES = ['PROPOSED', 'APPROVED', 'DEVELOPING', 'VERIFIED', 'RELEASED', 'DEPRECATED', 'RETIRED']

export function RegistryListPage({ items, notice, onCloseNotice, onOpen, onRegister }: {
  items: RegistryItem[]
  notice: string
  onCloseNotice: () => void
  onOpen: (key: string) => void
  onRegister: () => void
}) {
  const [query, setQuery] = useState('')
  const [owners, setOwners] = useState<string[]>([])
  const [lifecycles, setLifecycles] = useState<string[]>([])
  const [tags, setTags] = useState<string[]>([])
  const [page, setPage] = useState(1)
  const ownerOptions = useMemo(() => uniqueSorted(items.map((item) => item.owner)), [items])
  const ownerCounts = useMemo(() => new Map(ownerOptions.map((owner) => [owner, items.filter((item) => item.owner === owner).length])), [items, ownerOptions])
  const tagOptions = useMemo(() => uniqueSorted(items.flatMap((item) => item.tags)), [items])
  const visible = useMemo(() => {
    const text = query.trim().toLowerCase()
    return items.filter((item) => (
      (!owners.length || owners.includes(item.owner))
      && (!lifecycles.length || lifecycles.includes(item.lifecycle))
      && (!tags.length || tags.some((tag) => item.tags.includes(tag)))
      && (!text || [item.name, item.featureId, item.baselineId, item.owner, item.approver].join(' ').toLowerCase().includes(text))
    ))
  }, [items, query, owners, lifecycles, tags])
  const totalPages = Math.max(1, Math.ceil(visible.length / REGISTRY_PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const rows = visible.slice((safePage - 1) * REGISTRY_PAGE_SIZE, safePage * REGISTRY_PAGE_SIZE)

  const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((entry) => entry !== value) : [...list, value])
  const resetFilters = () => { setQuery(''); setOwners([]); setLifecycles([]); setTags([]); setPage(1) }

  return (
    <main className="fp-main wide">
      <div className="fp-split">
        <aside className="fp-filter" aria-label="Feature 필터">
          <section>
            <h3>Search</h3>
            <label className="search-box">
              <input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1) }} placeholder="Feature/BOM ID, 명칭 검색" aria-label="Feature 검색" />
              <span aria-hidden><SearchGlyph /></span>
            </label>
          </section>
          <section>
            <h3>Owner</h3>
            <div className="fp-facet-scroll">
              {ownerOptions.map((owner) => (
                <label className="fp-check-row" key={owner}>
                  <input type="checkbox" checked={owners.includes(owner)} onChange={() => { setOwners(toggle(owners, owner)); setPage(1) }} />
                  {owner}<span className="count">{ownerCounts.get(owner)}</span>
                </label>
              ))}
            </div>
          </section>
          <section>
            <h3>Lifecycle</h3>
            <div className="fp-lifecycle-chips">
              {REGISTRY_LIFECYCLES.map((value) => (
                <button type="button" key={value} className={lifecycles.includes(value) ? 'on' : ''} aria-pressed={lifecycles.includes(value)} onClick={() => { setLifecycles(toggle(lifecycles, value)); setPage(1) }}>{value}</button>
              ))}
            </div>
          </section>
          <section>
            <h3>Tag</h3>
            <MultiSelectFilter placeholder="Tag 선택" options={tagOptions} value={tags} onChange={(value) => { setTags(value); setPage(1) }} />
          </section>
          <section>
            <button type="button" className="fp-reset" onClick={resetFilters}>초기화</button>
          </section>
        </aside>

        <section className="fp-table-card">
          <div className="head">
            <h2>Feature Registry</h2>
            <button type="button" className="fp-btn dark" onClick={onRegister}>Feature 등록</button>
          </div>
          <Notice message={notice} onClose={onCloseNotice} />
          <table className="fp-table reg">
            <thead><tr><th>Feature ID</th><th>Feature 명칭</th><th>버전</th><th>Owner</th><th>Lifecycle 상태</th><th>Feature Tag</th></tr></thead>
            <tbody>
              {rows.map((item) => (
                <tr key={item.key} className="clickable" onClick={() => onOpen(item.key)}>
                  <td><button type="button" className="link-btn" onClick={(event) => { event.stopPropagation(); onOpen(item.key) }}>{item.featureId}</button></td>
                  <td>{item.name}</td>
                  <td>{item.version}</td>
                  <td>{item.owner}</td><td>{item.lifecycle}</td>
                  <td><div className="chips"><TagChips tags={item.tags} /></div></td>
                </tr>
              ))}
              {!rows.length && <tr><td colSpan={6} className="muted" style={{ textAlign: 'center', padding: 48 }}>조건에 해당하는 Feature가 없습니다.</td></tr>}
            </tbody>
          </table>
          <Pager page={safePage} totalPages={totalPages} onChange={setPage} />
        </section>
      </div>
    </main>
  )
}

// ---------- 상세 ----------
// MY APPROVAL의 승인하기는 같은 상세 화면 위에 승인 패널(`topPanel`)을 붙이고 경로 표시만 바꿔 쓴다.
export function RegistryDetailPage({ item, notice, onCloseNotice, onBack, onRequestApproval, onRequestBom, sentRequest, pendingRequest = false, rejection, onEdit, onOpenLifecycle, crumbs, topPanel, approvalOnly = false }: {
  item: RegistryItem
  notice: string
  onCloseNotice: () => void
  onBack: () => void
  onRequestBom?: () => void // 정의 승인(APPROVED) 뒤 BOM ID가 없을 때의 `BOM 요청`: 승인자(박승인)에게 BOM 승인을 요청한다
  rejection?: { type: 'LIFECYCLE' | 'BOM'; reason: string; date: string } // 승인자가 반려한 요청: 사유를 보이고 수정 뒤 다시 요청할 수 있다
  pendingRequest?: boolean // 처리되지 않은 승인 요청(정의 승인·BOM 승인)이 있으면 수정 전에 요청 취소를 안내한다
  sentRequest?: { type: 'LIFECYCLE' | 'BOM'; by: string; date: string } // 보낸 요청(처리 전): 버튼을 `승인 요청 완료`로 바꾼다
  onRequestApproval?: () => void // PROPOSED의 `승인 요청`: 승인자 시점의 승인하기 화면으로 넘어간다. 없으면 버튼을 보이지 않는다
  onEdit?: () => void // Registry 수정 화면으로 넘어간다. 수정 가능 범위는 Lifecycle에 따라 달라진다.
  onOpenLifecycle?: () => void // Lifecycle history 확인 링크. 승인 화면(MY APPROVAL)에서는 감춘다
  crumbs?: { label: string; onClick?: () => void }[]
  topPanel?: ReactNode
  approvalOnly?: boolean
}) {
  const [tab, setTab] = useState<'SW' | 'HW'>('SW')
  const [confirmingRequest, setConfirmingRequest] = useState(false)
  const [confirmingEdit, setConfirmingEdit] = useState(false)
  const total = tab === 'SW' ? item.sw.length : item.hwVcs.length

  if (approvalOnly) {
    return (
      <main className="fp-main narrow">
        <Breadcrumb onBack={onBack} items={crumbs ?? [{ label: '승인 마스터', onClick: onBack }, { label: '승인 마스터 상세' }]} />
        <Notice message={notice} onClose={onCloseNotice} />
        {topPanel}
      </main>
    )
  }

  return (
    <main className="fp-main narrow">
      <Breadcrumb onBack={onBack} items={crumbs ?? [{ label: 'Registry', onClick: onBack }, { label: 'Registry 상세' }]} />
      <Notice message={notice} onClose={onCloseNotice} />
      {topPanel}
      {rejection && (
        <div className="rg-reject-banner" role="status">
          <b>{rejection.type === 'BOM' ? 'BOM 승인 요청이 반려되었습니다' : '정의 승인 요청이 반려되었습니다'}</b>{rejection.date} · 사유: {rejection.reason}
          <br />{rejection.type === 'BOM' ? '확인 후 다시 BOM 요청을 보내세요.' : 'Feature 정보를 수정한 뒤 다시 승인 요청을 보내세요.'}
        </div>
      )}
      <div className="fp-detail-box">
      <div className="fp-detail-head">
        <div>
          <h1 className="fp-detail-id">{item.featureId}</h1>
          <p className="fp-detail-name">{item.name}</p>
          <p className="fp-detail-desc">{item.description}</p>
        </div>
        {(onEdit || (onRequestApproval && item.lifecycle === 'PROPOSED') || onRequestBom) && (
          <div className="fp-detail-actions">
            {onEdit && <button type="button" className="fp-btn light" onClick={() => (pendingRequest ? setConfirmingEdit(true) : onEdit())}>Feature 정보 수정</button>}
            {onRequestApproval && item.lifecycle === 'PROPOSED' && (sentRequest?.type === 'LIFECYCLE'
              ? <RequestSentButton label="승인 요청 완료" by={sentRequest.by} date={sentRequest.date} />
              : <button type="button" className="fp-btn primary" onClick={() => setConfirmingRequest(true)}>승인 요청</button>)}
            {onRequestBom && (sentRequest?.type === 'BOM'
              ? <RequestSentButton label="BOM 요청 완료" by={sentRequest.by} date={sentRequest.date} />
              : <button type="button" className="fp-btn primary" onClick={() => setConfirmingRequest(true)}>BOM 요청</button>)}
          </div>
        )}
      </div>
      <div className="fp-two-col">
        <section className="fp-card">
          <h2 className="fp-card-title">상세 정보</h2>
          <dl className="fp-kv">
            <KeyValue label="Feature 버전">{item.version}</KeyValue>
            <KeyValue label="BOM ID">
              {item.baselineId.startsWith('BL-')
                ? <BomLink baselineId={item.baselineId}>{item.baselineId}</BomLink>
                : item.baselineId === '미발급'
                  ? <span className="rg-baseline-pending">승인 대기</span>
                  : item.baselineId || '-'}
            </KeyValue>
            <KeyValue label="Owner">{item.owner}</KeyValue>
            <KeyValue label="Tag"><TagChips tags={item.tags} /></KeyValue>
            <KeyValue label="Lifecycle">{item.lifecycle}</KeyValue>
            <KeyValue label="승인자">{item.approver}</KeyValue>
            <KeyValue label="ASIL">{item.asil}</KeyValue>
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
                )) : '-'}
              </KeyValue>
              <KeyValue label="Requirement ID"><RequirementLinkSummary requirementId={item.requirementId} links={item.requirementLinks} /></KeyValue>
            </dl>
          </section>
        </div>
      </div>
      {onOpenLifecycle && (
        <div className="rg-lifecycle-link">
          <button type="button" onClick={onOpenLifecycle}>Lifecycle history 확인</button>
        </div>
      )}
      </div>
      <section className="fp-card" style={{ marginTop: 28 }}>
        <div className="fp-section-bar">
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 500 }}>SW/HW</h2>
          <span className="fp-total" style={{ margin: 0 }}>Total {total || '-'}</span>
        </div>
        <div className="fp-tabs sm" role="tablist" style={{ marginTop: 14 }}>
          <button type="button" role="tab" aria-selected={tab === 'SW'} className={tab === 'SW' ? 'on' : ''} onClick={() => setTab('SW')}>SW</button>
          <button type="button" role="tab" aria-selected={tab === 'HW'} className={tab === 'HW' ? 'on' : ''} onClick={() => setTab('HW')}>HW</button>
        </div>
        {tab === 'SW' ? (
          <table className="fp-table compact">
            <thead><tr><th>Function ID</th><th>Function 명</th><th>SW ID</th><th>SW 버전</th><th>목적</th><th>제어기 P/NO</th></tr></thead>
            <tbody>
              {item.sw.length ? item.sw.map((row) => (
                <tr key={row.functionId}><td className="link">{row.functionId}</td><td>{row.functionName}</td><td>{row.swId}</td><td>{row.swVersion}</td><td>{row.purpose}</td><td>{row.controllerPartNo}</td></tr>
              )) : <tr><td colSpan={6}>연결된 SW가 없습니다.</td></tr>}
            </tbody>
          </table>
        ) : (
          <table className="fp-table compact">
            <thead><tr><th>UPG VC</th><th>부품 명칭</th></tr></thead>
            <tbody>
              {item.hwVcs.length ? item.hwVcs.map((row) => (
                <tr key={row.upgVc}><td>{row.upgVc}</td><td>{upgPartName(row.upgVc)}</td></tr>
              )) : <tr><td colSpan={2}>연결된 VC가 없습니다.</td></tr>}
            </tbody>
          </table>
        )}
      </section>
      {confirmingEdit && onEdit && (
        <Modal title="Feature 정보 수정" small onClose={() => setConfirmingEdit(false)}>
          <p className="rg-request-text">승인 요청 중인 Feature입니다.<br />수정 내용을 저장하면 승인 요청이 취소되며, 저장 후 다시 승인 요청해야 합니다.</p>
          <div className="fp-modal-actions">
            <button type="button" className="fp-btn light" onClick={() => setConfirmingEdit(false)}>취소</button>
            <button type="button" className="fp-btn primary" onClick={() => { setConfirmingEdit(false); onEdit() }}>수정하기</button>
          </div>
        </Modal>
      )}
      {confirmingRequest && (onRequestApproval || onRequestBom) && (
        <Modal title={item.lifecycle === 'PROPOSED' ? '승인 요청' : 'BOM 요청'} small onClose={() => setConfirmingRequest(false)}>
          <p className="rg-request-text"><b>{item.lifecycle === 'PROPOSED' ? item.approver : REGISTRY_APPROVER}</b>님에게 <b>{item.name}</b>({item.featureId}) {item.lifecycle === 'PROPOSED' ? '승인' : 'BOM 승인'} 요청을 보내시겠습니까?</p>
          <div className="fp-modal-actions">
            <button type="button" className="fp-btn light" onClick={() => setConfirmingRequest(false)}>취소</button>
            <button type="button" className="fp-btn primary" onClick={() => { setConfirmingRequest(false); if (item.lifecycle === 'PROPOSED') onRequestApproval?.(); else onRequestBom?.() }}>확인</button>
          </div>
        </Modal>
      )}
    </main>
  )
}

// ---------- 등록 ----------
const normalizeTag = (value: string) => value.trim().replace(/^#+/, '').toLowerCase().replace(/\s+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '')

function TagInput({ options, values, onChange, disabled = false }: { options: string[]; values: string[]; onChange: (values: string[]) => void; disabled?: boolean }) {
  const [text, setText] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const rootRef = useRef<HTMLDivElement>(null)
  const query = normalizeTag(text)
  const suggestions = options.filter((option) => !values.includes(option) && (!query || option.includes(query))).slice(0, 8)

  const add = (input: string) => {
    const tags = input.split(/[,\n]/).map(normalizeTag).filter(Boolean)
    if (!tags.length) {
      setText('')
      setActive(-1)
      return false
    }
    const next = [...values]
    tags.forEach((tag) => { if (!next.includes(tag)) next.push(tag) })
    if (next.length !== values.length) onChange(next)
    setText('')
    setActive(-1)
    return true
  }

  const addSuggestion = (option: string) => {
    add(option)
    setOpen(true)
  }

  const remove = (value: string) => onChange(values.filter((item) => item !== value))

  return (
    <div
      ref={rootRef}
      className={`fp-tag-editor${disabled ? ' is-disabled' : ''}`}
      onBlur={(event) => {
        if (rootRef.current?.contains(event.relatedTarget as Node | null)) return
        if (text.trim()) add(text)
        setOpen(false)
        setActive(-1)
      }}
    >
      {values.map((value) => (
        <span className="fp-tag-edit-chip" key={value}>
          {value}
          {!disabled && <button type="button" aria-label={`${value} 삭제`} onMouseDown={(event) => event.preventDefault()} onClick={() => remove(value)}>×</button>}
        </span>
      ))}
      {!disabled && <input
        value={text}
        onChange={(event) => { setText(event.target.value); setOpen(true); setActive(-1) }}
        onFocus={() => setOpen(true)}
        onPaste={(event) => {
          const pasted = event.clipboardData.getData('text')
          if (!/[,\n]/.test(pasted)) return
          event.preventDefault()
          add(pasted)
        }}
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing) return
          if (event.key === 'Enter') {
            event.preventDefault()
            if (active >= 0 && suggestions[active]) addSuggestion(suggestions[active])
            else { add(text); setOpen(false) }
          }
          if (event.key === ',') {
            event.preventDefault()
            add(text)
          }
          if (event.key === 'Backspace' && !text && values.length) remove(values[values.length - 1])
          if (event.key === 'ArrowDown' && suggestions.length) {
            event.preventDefault()
            setOpen(true)
            setActive((current) => (current + 1) % suggestions.length)
          }
          if (event.key === 'ArrowUp' && suggestions.length) {
            event.preventDefault()
            setOpen(true)
            setActive((current) => (current <= 0 ? suggestions.length - 1 : current - 1))
          }
          if (event.key === 'Escape') {
            setOpen(false)
            setActive(-1)
          }
        }}
        placeholder="Tag 입력 후 Enter 또는 기존 Tag 선택"
        aria-label="Tag 입력"
        aria-expanded={open && suggestions.length > 0}
        aria-controls="feature-tag-suggestions"
        aria-activedescendant={active >= 0 ? `feature-tag-option-${active}` : undefined}
        role="combobox"
        aria-autocomplete="list"
      />}
      {!disabled && open && suggestions.length > 0 && (
        <div className="fp-tag-suggest" id="feature-tag-suggestions" role="listbox" aria-label="기존 Tag">
          <div className="fp-tag-suggest-head">기존 Tag</div>
          {suggestions.map((option, index) => (
            <button
              type="button"
              role="option"
              id={`feature-tag-option-${index}`}
              aria-selected={index === active}
              className={index === active ? 'on' : undefined}
              tabIndex={-1}
              key={option}
              onMouseDown={(event) => event.preventDefault()}
              onMouseEnter={() => setActive(index)}
              onClick={() => addSuggestion(option)}
            >
              <span>{option}</span><span className="plus" aria-hidden="true">+</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function ControlPointSelect({ options, values, onChange, disabled = false }: { options: string[]; values: string[]; onChange: (values: string[]) => void; disabled?: boolean }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return undefined
    const onDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false)
    }
    window.addEventListener('mousedown', onDown)
    return () => window.removeEventListener('mousedown', onDown)
  }, [open])

  const toggle = (option: string) => onChange(values.includes(option) ? values.filter((value) => value !== option) : [...values, option])

  return (
    <div className={`fp-cp-select${disabled ? ' is-disabled' : ''}`} ref={rootRef} onKeyDown={(event) => { if (event.key === 'Escape') setOpen(false) }}>
      <button type="button" className="trigger" disabled={disabled} aria-haspopup="listbox" aria-expanded={open} aria-controls="control-point-options" onClick={() => setOpen((current) => !current)}>
        {values.length ? <span className="values">{values.map((value) => <span className="value-chip" key={value}>{value}</span>)}</span> : <span className="placeholder">Control Point 선택</span>}
        <span className="arrow" aria-hidden="true">⌄</span>
      </button>
      {open && (
        <div className="panel" id="control-point-options" role="listbox" aria-label="Control Point" aria-multiselectable="true">
          {options.map((option) => {
            const selected = values.includes(option)
            return (
              <button type="button" key={option} role="option" aria-selected={selected} className={selected ? 'on' : undefined} onClick={() => toggle(option)}>
                <span className="check" aria-hidden="true">{selected ? '✓' : ''}</span>{option}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

const MODAL_PAGE_SIZE = 7

// VC 연결 팝업(2026-10-16 전달 이미지): 검색 결과 전체를 한 목록으로 보여 주고(페이지 없음, 목록 안 스크롤) UPG VC와 부품 명칭을 고른다.
function VcModal({ selected, onCancel, onConfirm }: { selected: RegistryVc[]; onCancel: () => void; onConfirm: (rows: RegistryVc[]) => void }) {
  const [query, setQuery] = useState('')
  const [applied, setApplied] = useState('')
  const [picked, setPicked] = useState<string[]>(selected.map((row) => row.upgVc))
  const rows = vcCandidates.filter((row) => !applied || `${row.upgVc} ${upgPartName(row.upgVc)}`.toLowerCase().includes(applied.toLowerCase()))
  const allChecked = rows.length > 0 && rows.every((row) => picked.includes(row.upgVc))

  const toggle = (vc: string) => setPicked((current) => (current.includes(vc) ? current.filter((item) => item !== vc) : [...current, vc]))
  const toggleAll = () => setPicked((current) => (allChecked
    ? current.filter((vc) => !rows.some((row) => row.upgVc === vc))
    : [...new Set([...current, ...rows.map((row) => row.upgVc)])]))
  const search = () => setApplied(query)

  return (
    <Modal title="VC 연결" onClose={onCancel} small>
      <div className="fp-modal-search vc">
        <span className="count">총 {rows.length}개</span>
        <input className="fp-input" value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') search() }} placeholder="UPG VC 또는 부품 명칭 검색" aria-label="VC 검색" />
        <button type="button" className="fp-btn search" onClick={search}>검색 <span aria-hidden><SearchGlyph /></span></button>
      </div>
      <div className="vc-list">
        <table className="fp-modal-table">
          <thead><tr><th className="chk"><input type="checkbox" aria-label="검색 결과 전체 선택" checked={allChecked} onChange={toggleAll} /></th><th>UPG VC</th><th>부품 명칭</th></tr></thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.upgVc}>
                <td className="chk"><input type="checkbox" aria-label={`${row.upgVc} 선택`} checked={picked.includes(row.upgVc)} onChange={() => toggle(row.upgVc)} /></td>
                <td>{row.upgVc}</td><td>{upgPartName(row.upgVc)}</td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={3} style={{ color: '#90a3bf' }}>검색 결과가 없습니다.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="fp-picked">
        <div className="label">선택한 VC<b>{picked.length}개</b></div>
        <div className="chips">
          {picked.map((vc) => <span key={vc}>{vc}<button type="button" aria-label={`${vc} 선택 해제`} onClick={() => toggle(vc)}>×</button></span>)}
        </div>
      </div>
      <div className="fp-modal-actions">
        <button type="button" className="fp-btn dark vc-connect" disabled={!picked.length} onClick={() => onConfirm(vcCandidates.filter((row) => picked.includes(row.upgVc)))}>연결하기</button>
      </div>
    </Modal>
  )
}

// Figma에 SW 불러오기 팝업 화면이 없어 VC 연결 팝업과 같은 형식으로 구성했다.
function SwModal({ selected, onCancel, onConfirm }: { selected: RegistrySw[]; onCancel: () => void; onConfirm: (rows: RegistrySw[]) => void }) {
  const [query, setQuery] = useState('')
  const [applied, setApplied] = useState('')
  const [picked, setPicked] = useState<string[]>(selected.map((row) => row.functionId))
  const rows = swCandidates.filter((row) => !applied || `${row.functionId} ${row.functionName} ${row.swId}`.toLowerCase().includes(applied.toLowerCase()))
  const [page, setPage] = useState(1)
  const totalPages = Math.max(1, Math.ceil(rows.length / MODAL_PAGE_SIZE))
  const pageRows = rows.slice((Math.min(page, totalPages) - 1) * MODAL_PAGE_SIZE, Math.min(page, totalPages) * MODAL_PAGE_SIZE)
  const allChecked = pageRows.length > 0 && pageRows.every((row) => picked.includes(row.functionId))
  const toggleAll = () => setPicked((current) => (allChecked
    ? current.filter((id) => !pageRows.some((row) => row.functionId === id))
    : [...new Set([...current, ...pageRows.map((row) => row.functionId)])]))
  const search = () => { setApplied(query); setPage(1) }
  const toggle = (id: string) => setPicked((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))

  return (
    <Modal title="SW 연결" onClose={onCancel}>
      <div className="fp-modal-search">
        <span className="count">총 {rows.length}개</span>
        <input className="fp-input" style={{ width: 460 }} value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') search() }} placeholder="Function ID, Function 명, SW ID 검색" aria-label="SW 검색" />
        <button type="button" className="fp-btn search" onClick={search}>검색 <SearchGlyph /></button>
      </div>
      <div className="fp-modal-page">
        <table className="fp-modal-table">
          <thead><tr><th className="chk"><input type="checkbox" aria-label="현재 페이지 전체 선택" checked={allChecked} onChange={toggleAll} /></th><th>Function ID</th><th>Function 명</th><th>SW ID</th><th>SW 버전</th><th>제어기 P/NO</th></tr></thead>
          <tbody>
            {pageRows.map((row) => (
              <tr key={row.functionId}>
                <td className="chk"><input type="checkbox" aria-label={`${row.functionId} 선택`} checked={picked.includes(row.functionId)} onChange={() => toggle(row.functionId)} /></td>
                <td>{row.functionId}</td><td>{row.functionName}</td><td>{row.swId}</td><td>{row.swVersion}</td><td>{row.controllerPartNo}</td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={6} style={{ color: '#90a3bf' }}>검색 결과가 없습니다.</td></tr>}
          </tbody>
        </table>
      </div>
      <Pager page={Math.min(page, totalPages)} totalPages={totalPages} onChange={setPage} />
      <div className="fp-picked">
        <div className="label">선택한 SW<b>{picked.length}개</b></div>
        <div className="chips">
          {picked.map((id) => <span key={id}>{id}<button type="button" aria-label={`${id} 선택 해제`} onClick={() => toggle(id)}>×</button></span>)}
        </div>
      </div>
      <div className="fp-modal-actions">
        <button type="button" className="fp-btn primary" disabled={!picked.length} onClick={() => onConfirm(swCandidates.filter((row) => picked.includes(row.functionId)))}>연결하기</button>
      </div>
    </Modal>
  )
}

const registryDraftFromItem = (item: RegistryItem): RegistryDraft => ({
  name: item.name,
  owner: item.owner,
  asil: item.asil,
  description: item.description,
  tags: [...item.tags],
  controlPoints: [...item.controlPoints],
  requirementLinks: item.requirementLinks?.length
    ? [...item.requirementLinks]
    : item.requirementId.split(',').map((id) => ({ id: id.trim(), title: '' })).filter((link) => link.id),
  country: item.country,
  vehicleModel: item.vehicleModel,
  trim: item.trim,
  relations: [...item.relations],
  hwVcs: [...item.hwVcs],
  sw: [...item.sw],
})

const registryEditScope = (lifecycle: string, role?: RoleKey) => {
  if (role === 'variant') {
    return lifecycle === 'PROPOSED'
      ? { editable: 'UPG-VC', note: '차량 사양 담당자는 정의 승인 전에 UPG-VC를 연결합니다. 그 밖의 정보는 Feature 작성자가 입력합니다.' }
      : { editable: '없음', note: '정의 승인 뒤 UPG-VC 변경은 새 버전에서 진행합니다.' }
  }
  if (lifecycle === 'PROPOSED') {
    return { editable: role === 'master' ? '전체 정보' : '전체 정보(UPG-VC 제외)', note: role === 'master' ? '승인 요청 전까지 정의 정보를 수정할 수 있습니다. 승인 후 변경은 새 버전에서 진행합니다.' : '승인 요청 전까지 정의 정보를 수정할 수 있습니다. UPG-VC는 차량 사양 담당자가 연결합니다. 승인 후 변경은 새 버전에서 진행합니다.' }
  }
  if (lifecycle === 'APPROVED') {
    return { editable: 'Control Point', note: 'G1~G3 판정·승인이 완료되어 정의 정보·ASIL·UPG-VC는 읽기 전용입니다. Control Point는 DEVELOPING 진입 전까지 구현 담당자(제어 설계) 검토로 수정할 수 있으며, 그 밖의 변경은 새 버전에서 진행합니다.' }
  }
  if (lifecycle === 'DEVELOPING') {
    return { editable: 'SW', note: 'Function·SW ID·SW 버전·제어기 P/No.만 연결할 수 있습니다. 정의 정보·ASIL·UPG-VC·Control Point 변경은 새 버전에서 진행합니다.' }
  }
  if (lifecycle === 'VERIFIED' || lifecycle === 'RELEASED') {
    return { editable: '없음', note: '확정된 버전은 읽기 전용입니다. 변경이 필요하면 새 버전을 생성한 뒤 승인 절차를 진행합니다.' }
  }
  return { editable: '없음', note: '종료된 버전은 수정할 수 없습니다. 변경이 필요하면 후속 버전을 생성합니다.' }
}

export function RegistryRegisterPage({ onBack, onSubmit, notice, onCloseNotice, extraTargets, role }: { onBack: () => void; onSubmit: (draft: RegistryDraft) => void; notice: string; onCloseNotice: () => void; extraTargets?: Feature[]; role?: RoleKey }) {
  return <RegistryFeatureForm mode="register" role={role} extraTargets={extraTargets} notice={notice} onCloseNotice={onCloseNotice} onBack={onBack} onSubmit={onSubmit} />
}

export function RegistryEditPage({ item, onBack, onSubmit, notice, onCloseNotice, extraTargets, role }: { item: RegistryItem; onBack: () => void; onSubmit: (draft: RegistryDraft) => void; notice: string; onCloseNotice: () => void; extraTargets?: Feature[]; role?: RoleKey }) {
  return <RegistryFeatureForm mode="edit" role={role} extraTargets={extraTargets} notice={notice} onCloseNotice={onCloseNotice} featureId={item.featureId} lifecycle={item.lifecycle} initialDraft={registryDraftFromItem(item)} onBack={onBack} onSubmit={onSubmit} />
}

function RegistryFeatureForm({ mode, featureId, lifecycle = 'PROPOSED', initialDraft, notice, onCloseNotice, onBack, onSubmit, extraTargets = [], role }: {
  role?: RoleKey // 로그인 역할: 역할별 수정 범위(UPG-VC는 차량 사양 담당자)
  extraTargets?: Feature[] // 시연 중 등록한 Feature: 의존 관계 후보에 더한다
  mode: 'register' | 'edit'
  featureId?: string
  lifecycle?: string
  initialDraft?: RegistryDraft
  notice: string
  onCloseNotice: () => void
  onBack: () => void
  onSubmit: (draft: RegistryDraft) => void
}) {
  // Owner는 로그인한 사용자의 소속 팀으로 고정한다.
  const [draft, setDraft] = useState<RegistryDraft>(() => initialDraft ?? { ...createEmptyRegistryDraft(), owner: REGISTRY_OWNER })
  const [vcOpen, setVcOpen] = useState(false)
  const [swOpen, setSwOpen] = useState(false)
  const permissions = registryEditPermissions(lifecycle, role)
  const scope = registryEditScope(lifecycle, role)
  const hasEditableField = permissions.definition || permissions.asil || permissions.controlPoints || permissions.hw || permissions.sw

  const update = <K extends keyof RegistryDraft>(key: K, value: RegistryDraft[K]) => setDraft((current) => ({ ...current, [key]: value }))
  // 적용 범위 후보는 Registry 데이터셋 전체 Feature에서 뽑는다. Catalog 목록에 없는 국가·차종·트림도 수정 화면에서 보여야 한다.
  const countries = useMemo(() => uniqueSorted(registryRelationTargets.map((feature) => feature.country)), [])
  const vehicleModels = useMemo(() => uniqueSorted(registryRelationTargets.filter((feature) => !draft.country || feature.country === draft.country).map((feature) => feature.vehicleModel)), [draft.country])
  const trims = useMemo(() => uniqueSorted(registryRelationTargets.filter((feature) => (!draft.country || feature.country === draft.country) && (!draft.vehicleModel || feature.vehicleModel === draft.vehicleModel)).map((feature) => feature.trim)), [draft.country, draft.vehicleModel])
  const ready = isRegistryDraftReady(draft)
  // 의존 관계는 같은 적용 범위(국가·차종·트림)의 Feature끼리만 맺는다.
  const relationScope = useMemo<RegistryScope>(
    () => ({ country: draft.country, vehicleModel: draft.vehicleModel, trim: draft.trim }),
    [draft.country, draft.vehicleModel, draft.trim],
  )
  const scopeReady = Boolean(relationScope.country && relationScope.vehicleModel && relationScope.trim)
  const allRelationTargets = useMemo(() => [...registryRelationTargets, ...extraTargets.filter((extra) => !registryRelationTargets.some((feature) => feature.id === extra.id))], [extraTargets])
  const scopedRelationTargets = useMemo(
    () => (scopeReady ? allRelationTargets.filter((feature) => isFeatureInRegistryScope(feature, relationScope)) : []),
    [allRelationTargets, relationScope, scopeReady],
  )
  const relationIssues = useMemo(
    () => new Map(findRegistryRelationScopeViolations(draft.relations, relationScope, (id) => registryScopeById.get(id) ?? allRelationTargets.find((feature) => feature.id === id)).map((violation) => [violation.index, violation])),
    [allRelationTargets, draft.relations, relationScope],
  )

  const updateRelation = (index: number, patch: Partial<RegistryRelation>) =>
    update('relations', draft.relations.map((relation, position) => (position === index ? { ...relation, ...patch } : relation)))

  // 저장 버튼을 눌러도 적용 범위를 벗어난 의존 관계가 있으면 저장하지 않는다.
  const submit = () => {
    if (!ready || relationIssues.size) return
    onSubmit(draft)
  }

  return (
    <main className="fp-main narrow form">
      <Breadcrumb
        onBack={onBack}
        items={mode === 'edit'
          ? [{ label: 'Registry 상세', onClick: onBack }, { label: 'Feature 수정' }]
          : [{ label: 'Registry', onClick: onBack }, { label: 'Feature 등록' }]}
      />
      {notice && <Notice message={notice} onClose={onCloseNotice} />}
      {mode === 'edit' && (
        <section className="rg-edit-scope" aria-label="Lifecycle별 수정 범위">
          <div><span>Lifecycle</span><b>{lifecycle}</b></div>
          <div><span>수정 가능</span><b>{scope.editable}</b></div>
          <p>{scope.note}</p>
        </section>
      )}
      <section className="fp-form-section">
        <h2>기본 정보 입력</h2>
        <div className="fp-form-grid">
          <div className="lab">Feature ID</div>
          <div className="ctl"><input className="fp-input" disabled value={featureId ?? ''} placeholder="등록 시 ID 체계에 따라 자동 부여됩니다" aria-label="Feature ID" /></div>
          <div className="lab is-required">Feature 명</div>
          <div className="ctl"><input className="fp-input" disabled={!permissions.definition} value={draft.name} onChange={(event) => update('name', event.target.value)} placeholder="Feature 명을 입력해주세요" /></div>
          <div className="lab is-required">Owner</div>
          <div className="ctl"><input className="fp-input" disabled value={draft.owner} aria-label="Owner" /></div>
          <div className="lab is-required has-info">ASIL 등급<InfoTooltip label="ASIL 등급">ASIL은 기능안전·보안 담당자와 협의 후 확정합니다.<br />최초 등록 시에는 협의를 위한 제안 등급을 선택하세요.</InfoTooltip></div>
          <div className="ctl"><select className="fp-select" disabled={!permissions.asil} value={draft.asil} onChange={(event) => update('asil', event.target.value)}><option value="">등급을 선택해주세요</option>{ASIL_OPTIONS.map((value) => <option key={value}>{value}</option>)}</select></div>
          <div className="lab is-required">설명</div>
          <div className="ctl span3"><input className="fp-input" disabled={!permissions.definition} value={draft.description} onChange={(event) => update('description', event.target.value)} placeholder="Feature에 대한 설명을 입력해주세요" /></div>
          <div className="lab">Tag</div>
          <div className="ctl span3"><TagInput options={featureTagOptions} values={draft.tags} onChange={(values) => update('tags', values)} disabled={!permissions.definition} /></div>
          <div className="lab">Control Point</div>
          <div className="ctl span3"><ControlPointSelect options={CONTROL_POINT_OPTIONS} values={draft.controlPoints} onChange={(values) => update('controlPoints', values)} disabled={!permissions.controlPoints} /></div>
        </div>
        <h2 style={{ margin: '26px 0 14px', paddingBottom: 0, borderBottom: 0 }}>적용 정보 입력</h2>
        <div className="fp-form-grid one">
          <div className="lab is-required">국가</div>
          <div className="ctl"><select className="fp-select" disabled={!permissions.definition} value={draft.country} onChange={(event) => setDraft((current) => ({ ...current, country: event.target.value, vehicleModel: '', trim: '' }))}><option value="">국가를 선택해주세요</option>{countries.map((value) => <option key={value}>{value}</option>)}</select></div>
          <div className="lab is-required">차종/트림</div>
          <div className="ctl">
            <select className="fp-select" style={{ flex: 1, width: 'auto' }} value={draft.vehicleModel} disabled={!permissions.definition || !draft.country} onChange={(event) => setDraft((current) => ({ ...current, vehicleModel: event.target.value, trim: '' }))}><option value="">차종을 선택해주세요</option>{vehicleModels.map((value) => <option key={value}>{value}</option>)}</select>
            <select className="fp-select" style={{ flex: 1, width: 'auto' }} value={draft.trim} disabled={!permissions.definition || !draft.vehicleModel} onChange={(event) => update('trim', event.target.value)}><option value="">트림을 선택해주세요</option>{trims.map((value) => <option key={value}>{value}</option>)}</select>
          </div>
        </div>
      </section>

      <section className="fp-form-section">
        <h2 style={{ borderBottom: 0, paddingBottom: 0 }}>Topology</h2>
        {/* 이미지 배치대로 Requirement ID를 의존 관계 위에 둔다. */}
        <div className="fp-form-grid one">
          <div className="lab is-required">Requirement ID</div>
          <div className="ctl rg-requirement"><RequirementLinkPicker value={draft.requirementLinks} onChange={(links) => update('requirementLinks', links)} disabled={!permissions.definition} /></div>
        </div>
        <div className="fp-form-grid one">
          <div className="lab rg-relations-label">의존 관계</div>
          <div className="ctl rg-relations">
            {draft.relations.length > 0 ? (
              <div className="rg-relations-list">
                {draft.relations.map((relation, index) => {
                  const issue = relationIssues.get(index)
                  return (
                    <div className={`rg-relation-row${issue ? ' is-invalid' : ''}`} key={index}>
                      <select className={`fp-select pill${relation.type === 'EXCLUDES' ? ' excludes' : ''}`} value={relation.type} disabled={!permissions.definition} aria-label="관계 유형" onChange={(event) => updateRelation(index, { type: event.target.value as RegistryRelation['type'] })}>
                        <option value="REQUIRES">REQUIRES</option><option value="EXCLUDES">EXCLUDES</option>
                      </select>
                      <span className="fp-arrow">→</span>
                      <FeatureSearchSelect value={relation.targetFeatureId} selectedFeature={relationTargetById.get(relation.targetFeatureId) ?? allRelationTargets.find((feature) => feature.id === relation.targetFeatureId)} features={scopedRelationTargets} excludeIds={[...(featureId ? [featureId] : []), ...draft.relations.filter((_, position) => position !== index).map((entry) => entry.targetFeatureId).filter(Boolean)]} onChange={(featureId) => updateRelation(index, { targetFeatureId: featureId, targetVersion: allRelationTargets.find((feature) => feature.id === featureId)?.version ?? '' })} disabled={!permissions.definition} />
                      <button type="button" className="fp-icon-btn" disabled={!permissions.definition} aria-label="관계 삭제" onClick={() => update('relations', draft.relations.filter((_, position) => position !== index))}>×</button>
                      {issue && <span className="rg-relation-error">적용 범위 불일치 · {registryScopeText(issue.targetScope)}</span>}
                    </div>
                  )
                })}
              </div>
            ) : (
              <span className="rg-relations-hint">
                {!scopeReady
                  ? '국가·차종·트림을 먼저 선택하세요.'
                  : scopedRelationTargets.length
                    ? '등록된 의존 관계가 없습니다.'
                    : '같은 범위에서 연결할 Feature가 없습니다.'}
              </span>
            )}
            <button type="button" className="fp-add-relation" disabled={!permissions.definition || !scopeReady || !scopedRelationTargets.length} onClick={() => update('relations', [...draft.relations, { type: 'REQUIRES', targetFeatureId: '' }])}>관계 추가 <i aria-hidden>+</i></button>
          </div>
        </div>
      </section>

      <section className="fp-form-section">
        <div className="fp-table-section-head">
          <h2 style={{ margin: 0, padding: 0, border: 0 }}>HW UPG</h2>
          <span className="rg-vc-actions">
            {!permissions.hw && lifecycle === 'PROPOSED' && <span className="rg-vc-hint">UPG-VC는 차량 사양 담당자가 연결합니다</span>}
            <button type="button" className="fp-plus-link" disabled={!permissions.hw} onClick={() => setVcOpen(true)}>VC 불러오기 <span aria-hidden>+</span></button>
          </span>
        </div>
        <table className="fp-table compact">
          <thead><tr><th>UPG VC</th><th>부품 명칭</th><th style={{ width: 80 }}>삭제</th></tr></thead>
          <tbody>
            {draft.hwVcs.length ? draft.hwVcs.map((row) => (
              <tr key={row.upgVc}><td>{row.upgVc}</td><td>{upgPartName(row.upgVc)}</td><td><button type="button" className="fp-icon-btn" disabled={!permissions.hw} aria-label={`${row.upgVc} 삭제`} onClick={() => update('hwVcs', draft.hwVcs.filter((item) => item !== row))}>×</button></td></tr>
            )) : <tr><td colSpan={3}>연결된 VC가 없습니다</td></tr>}
          </tbody>
        </table>
      </section>

      <section className="fp-form-section">
        <div className="fp-table-section-head">
          <h2 style={{ margin: 0, padding: 0, border: 0 }}>SW ID</h2>
          <button type="button" className="fp-plus-link" disabled={!permissions.sw} onClick={() => setSwOpen(true)}>SW 불러오기 <span aria-hidden>+</span></button>
        </div>
        <table className="fp-table compact">
          <thead><tr><th>Function ID</th><th>Function 명</th><th>SW ID</th><th>SW 버전</th><th>목적</th><th>제어기 P/NO</th><th style={{ width: 80 }}>삭제</th></tr></thead>
          <tbody>
            {draft.sw.length ? draft.sw.map((row) => (
              <tr key={row.functionId}><td>{row.functionId}</td><td>{row.functionName}</td><td>{row.swId}</td><td>{row.swVersion}</td><td>{row.purpose}</td><td>{row.controllerPartNo}</td><td><button type="button" className="fp-icon-btn" disabled={!permissions.sw} aria-label={`${row.functionId} 삭제`} onClick={() => update('sw', draft.sw.filter((item) => item !== row))}>×</button></td></tr>
            )) : <tr><td colSpan={7}>연결된 SW가 없습니다</td></tr>}
          </tbody>
        </table>
      </section>

      {relationIssues.size > 0 && <p className="rg-form-blocker">적용 범위가 다른 의존 관계가 있어 저장할 수 없습니다. 관계를 삭제하거나 같은 범위의 Feature로 바꿔 주세요.</p>}
      <div className="fp-center-actions">
        <button type="button" className={`fp-btn ${ready && !relationIssues.size && (mode === 'register' || hasEditableField) ? 'primary' : 'light'}`} disabled={!ready || relationIssues.size > 0 || (mode === 'edit' && !hasEditableField)} onClick={submit}>{mode === 'edit' ? (hasEditableField ? '수정 저장' : '수정 가능한 항목 없음') : '등록하기'}</button>
      </div>

      {vcOpen && <VcModal selected={draft.hwVcs} onCancel={() => setVcOpen(false)} onConfirm={(rows) => { update('hwVcs', rows); setVcOpen(false) }} />}
      {swOpen && <SwModal selected={draft.sw} onCancel={() => setSwOpen(false)} onConfirm={(rows) => { update('sw', rows); setSwOpen(false) }} />}
    </main>
  )
}
