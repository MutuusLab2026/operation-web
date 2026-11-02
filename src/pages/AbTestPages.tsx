import { useEffect, useMemo, useState } from 'react'
import { connectAbTest, type AbTestAdapter } from '../adapters/abTestAdapter'
import { Breadcrumb, DatePicker, KeyValue, Modal, Notice, Pager, SearchGlyph, StatusPill } from '../components/ui'
import {
  AB_FIELDS, AB_OPERATORS, abDraftProblems, createAbDraft, fieldLabel, isNumericField, operatorLabel, toDateText,
  type AbCondition, type AbDraft, type AbOperator, type AbPolicy, type AbVariant,
} from '../domain/abTest'

// A/B Test 화면. Policy 화면과 같은 목록·상세 구성을 따르고, 저장과 실행은 Unleash(없으면 Mock)가 맡는다.
export type AbFeatureOption = { id: string; name: string }

const PAGE_SIZE = 15
const STATES = ['활성', '비활성'] as const
const statePill = (policy: AbPolicy) => <StatusPill className={policy.enabled ? 'deployed' : 'undeployed'} label={policy.enabled ? '활성' : '비활성'} />
const conditionText = (condition: AbCondition) => `${fieldLabel(condition.field)} ${operatorLabel(condition.operator)} ${condition.value}`

// 화면을 열 때 Unleash에 닿는지 확인하고 쓸 저장소를 고른다.
const useAbAdapter = () => {
  const [adapter, setAdapter] = useState<AbTestAdapter | null>(null)
  useEffect(() => {
    let alive = true
    void connectAbTest().then((connected) => { if (alive) setAdapter(connected) })
    return () => { alive = false }
  }, [])
  return adapter
}

function SourceBadge({ adapter }: { adapter: AbTestAdapter | null }) {
  if (!adapter) return <span className="ab-source">연결 확인 중…</span>
  return adapter.kind === 'unleash'
    ? <span className="ab-source on" title="정책은 Unleash에 저장되고 실행됩니다.">Unleash 연결됨</span>
    : null
}

function VariantBar({ policy }: { policy: Pick<AbPolicy, 'variants'> }) {
  const [a, b] = policy.variants
  return (
    <div className="ab-bar" role="img" aria-label={`A ${a.weight}%, B ${b.weight}%`}>
      <span className="a" style={{ width: `${a.weight}%` }}>{a.weight > 0 && `A ${a.weight}%`}</span>
      <span className="b" style={{ width: `${b.weight}%` }}>{b.weight > 0 && `B ${b.weight}%`}</span>
    </div>
  )
}

// ---------- 목록 ----------
export function AbTestListPage({ featureName, notice, onCloseNotice, onOpen, onAdd }: {
  featureName: (id: string) => string
  notice: string
  onCloseNotice: () => void
  onOpen: (id: string) => void
  onAdd: () => void
}) {
  const adapter = useAbAdapter()
  const [policies, setPolicies] = useState<AbPolicy[] | null>(null)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [states, setStates] = useState<string[]>([])
  const [page, setPage] = useState(1)

  useEffect(() => {
    if (!adapter) return
    let alive = true
    adapter.list()
      .then((rows) => { if (alive) { setPolicies(rows); setError('') } })
      .catch((reason: unknown) => { if (alive) { setPolicies([]); setError(reason instanceof Error ? reason.message : '정책을 불러오지 못했습니다') } })
    return () => { alive = false }
  }, [adapter])

  const visible = useMemo(() => {
    const text = query.trim().toLowerCase()
    return (policies ?? []).filter((policy) => (
      (!states.length || states.includes(policy.enabled ? '활성' : '비활성'))
      && (!text || [policy.id, policy.name, policy.featureId, featureName(policy.featureId), policy.targetGroup].join(' ').toLowerCase().includes(text))
    ))
  }, [policies, query, states, featureName])
  const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const rows = visible.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)
  const toggle = (value: string) => { setStates((current) => (current.includes(value) ? current.filter((entry) => entry !== value) : [...current, value])); setPage(1) }

  return (
    <main className="fp-main wide">
      <div className="fp-split">
        <aside className="fp-filter" aria-label="A/B 정책 필터">
          <section>
            <h3>Search</h3>
            <label className="search-box">
              <input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1) }} placeholder="Policy ID, 정책명, Feature, 대상 그룹 검색" aria-label="A/B 정책 검색" />
              <span aria-hidden><SearchGlyph /></span>
            </label>
          </section>
          <section>
            <h3>상태</h3>
            <div className="fp-lifecycle-chips">
              {STATES.map((value) => <button type="button" key={value} className={states.includes(value) ? 'on' : ''} aria-pressed={states.includes(value)} onClick={() => toggle(value)}>{value}</button>)}
            </div>
          </section>
          <section>
            <button type="button" className="fp-reset" onClick={() => { setQuery(''); setStates([]); setPage(1) }}>초기화</button>
          </section>
          <section className="ab-filter-foot">
            <SourceBadge adapter={adapter} />
          </section>
        </aside>

        <section className="fp-table-card">
          <div className="head ab-head">
            <h2>A/B Test</h2>
            <button type="button" className="fp-btn primary" onClick={onAdd}>정책 추가</button>
          </div>
          <Notice message={notice} onClose={onCloseNotice} />
          {error && <p className="ab-error" role="alert">{error}</p>}
          <table className="fp-table ab-table">
            <thead><tr><th>Policy ID</th><th>정책명</th><th>대상 Feature</th><th>대상 그룹</th><th>대상군 배분</th><th>상태</th><th>등록일</th></tr></thead>
            <tbody>
              {rows.map((policy) => (
                <tr key={policy.id} className="clickable" onClick={() => onOpen(policy.id)}>
                  <td><button type="button" className="link-btn" onClick={(event) => { event.stopPropagation(); onOpen(policy.id) }}>{policy.id}</button></td>
                  <td>{policy.name}</td>
                  <td>{featureName(policy.featureId)}<small className="ab-sub">{policy.featureId}</small></td>
                  <td>{policy.targetGroup}</td>
                  <td>A {policy.variants[0].weight}% · B {policy.variants[1].weight}%</td>
                  <td>{statePill(policy)}</td>
                  <td>{policy.createdAt}</td>
                </tr>
              ))}
              {policies === null && <tr><td colSpan={7} className="muted" style={{ textAlign: 'center', padding: 48 }}>A/B 정책을 불러오는 중…</td></tr>}
              {policies !== null && !rows.length && (
                <tr><td colSpan={7} className="muted" style={{ textAlign: 'center', padding: 48 }}>{policies.length ? '조건에 해당하는 정책이 없습니다.' : '등록된 A/B 정책이 없습니다. 정책 추가로 등록하세요.'}</td></tr>
              )}
            </tbody>
          </table>
          <Pager page={safePage} totalPages={totalPages} onChange={setPage} />
        </section>
      </div>
    </main>
  )
}

// ---------- 등록 ----------
// 시나리오 v0.81 Scene 1: 정책명·대상 Feature·대상 그룹·조건·대상군·배분 비율·적용 기간을 입력한다.
// 정책은 비활성으로 등록하고, 등록 뒤 상세 화면에서 활성화한다.
export function AbTestRegisterPage({ features, onBack, onCreated }: {
  features: AbFeatureOption[]
  onBack: () => void
  onCreated: (policy: AbPolicy) => void
}) {
  const adapter = useAbAdapter()
  // 시나리오의 대상 Feature(전방 안전거리 3단계)는 시연 중 Registry에 등록한 뒤에만 고를 수 있으므로, 없으면 비워 둔다.
  const [draft, setDraft] = useState<AbDraft>(() => {
    const initial = createAbDraft(toDateText(new Date()))
    return features.some((feature) => feature.id === initial.featureId) ? initial : { ...initial, featureId: '' }
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const problems = abDraftProblems(draft)
  const ready = !problems.length && !saving && adapter !== null

  const update = <K extends keyof AbDraft>(key: K, value: AbDraft[K]) => setDraft((current) => ({ ...current, [key]: value }))
  const updateCondition = (index: number, patch: Partial<AbCondition>) => update('conditions', draft.conditions.map((condition, position) => (position === index ? { ...condition, ...patch } : condition)))
  const updateVariant = (key: 'A' | 'B', patch: Partial<AbVariant>) => {
    const [a, b] = draft.variants
    update('variants', key === 'A' ? [{ ...a, ...patch }, b] : [a, { ...b, ...patch }])
  }
  // 조건 항목을 바꾸면 그 항목에 맞는 비교 기준과 기준값으로 다시 시작한다(숫자 항목은 `<`, 선택 항목은 `포함`과 첫 값).
  const conditionFor = (field: string): AbCondition => (isNumericField(field)
    ? { field, operator: 'NUM_LT', value: '' }
    : { field, operator: 'IN', value: AB_FIELDS.find((entry) => entry.name === field)?.values?.[0] ?? '' })
  const setWeight = (key: 'A' | 'B', value: number) => {
    const weight = Math.min(100, Math.max(0, Math.round(value)))
    const [a, b] = draft.variants
    update('variants', key === 'A' ? [{ ...a, weight }, { ...b, weight: 100 - weight }] : [{ ...a, weight: 100 - weight }, { ...b, weight }])
  }

  const submit = async () => {
    if (!adapter || !ready) return
    setSaving(true)
    setError('')
    try {
      onCreated(await adapter.create(draft))
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : '정책을 등록하지 못했습니다')
      setSaving(false)
    }
  }

  return (
    <main className="fp-main narrow form">
      <Breadcrumb onBack={onBack} items={[{ label: 'A/B Test', onClick: onBack }, { label: 'A/B 정책 등록' }]} />

      <section className="fp-form-section">
        <h2 className="row">기본 정보 <SourceBadge adapter={adapter} /></h2>
        <div className="fp-form-grid">
          <div className="lab">정책명</div>
          <div className="ctl span3"><input className="fp-input" style={{ flex: 1 }} value={draft.name} onChange={(event) => update('name', event.target.value)} placeholder="정책명을 입력해주세요" aria-label="정책명" /></div>
          <div className="lab">대상 Feature</div>
          <div className="ctl span3">
            <select className="fp-select" style={{ flex: 1, width: 'auto' }} value={draft.featureId} onChange={(event) => update('featureId', event.target.value)} aria-label="대상 Feature">
              <option value="">Feature를 선택해주세요</option>
              {features.map((feature) => <option key={feature.id} value={feature.id}>{feature.id} {feature.name}</option>)}
            </select>
          </div>
        </div>
      </section>

      <section className="fp-form-section">
        <h2 className="row">
          대상 그룹 · 조건
          <span style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="fp-btn ghost sm">엑셀 불러오기</button>
            <button type="button" className="fp-btn ghost sm">CRM 연결</button>
          </span>
        </h2>
        <div className="fp-form-grid one">
          <div className="lab">대상 그룹</div>
          <div className="ctl"><input className="fp-input" style={{ flex: 1 }} value={draft.targetGroup} onChange={(event) => update('targetGroup', event.target.value)} placeholder="예: 20대 초보 운전자" aria-label="대상 그룹" /></div>
        </div>
        <table className="fp-table compact ab-cond">
          <thead><tr><th>조건 항목</th><th>비교 기준</th><th>기준값</th><th aria-label="조건 삭제" /></tr></thead>
          <tbody>
            {draft.conditions.map((condition, index) => {
              const numeric = isNumericField(condition.field)
              const options = AB_FIELDS.find((entry) => entry.name === condition.field)?.values ?? []
              return (
                <tr key={index}>
                  <td>
                    <select className="fp-select" value={condition.field} onChange={(event) => updateCondition(index, conditionFor(event.target.value))} aria-label="조건 항목">
                      {AB_FIELDS.map((field) => <option key={field.name} value={field.name}>{field.label}</option>)}
                    </select>
                  </td>
                  <td>
                    <select className="fp-select" value={condition.operator} onChange={(event) => updateCondition(index, { operator: event.target.value as AbOperator })} aria-label="비교 기준">
                      {AB_OPERATORS.filter((operator) => operator.numeric === numeric).map((operator) => <option key={operator.value} value={operator.value}>{operator.label}</option>)}
                    </select>
                  </td>
                  <td>
                    {numeric
                      ? <input className="fp-input" type="number" value={condition.value} onChange={(event) => updateCondition(index, { value: event.target.value })} placeholder="숫자" aria-label="기준값" />
                      : <select className="fp-select" value={condition.value} onChange={(event) => updateCondition(index, { value: event.target.value })} aria-label="기준값">{options.map((value) => <option key={value}>{value}</option>)}</select>}
                  </td>
                  <td><button type="button" className="fp-icon-btn" disabled={draft.conditions.length === 1} onClick={() => update('conditions', draft.conditions.filter((_, position) => position !== index))} aria-label="조건 삭제">×</button></td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <button type="button" className="fp-plus-link" style={{ marginTop: 10 }} onClick={() => update('conditions', [...draft.conditions, conditionFor(AB_FIELDS[0].name)])}>조건 추가 <span aria-hidden>+</span></button>
      </section>

      <section className="fp-form-section">
        <h2>대상군 구성</h2>
        <table className="fp-table compact ab-variants">
          <thead><tr><th>대상군</th><th>대상군 이름</th><th>적용 내용</th><th>배분 비율</th></tr></thead>
          <tbody>
            {draft.variants.map((variant) => (
              <tr key={variant.key}>
                <td><span className={`ab-key ${variant.key.toLowerCase()}`}>{variant.key}</span></td>
                <td><input className="fp-input" value={variant.group} onChange={(event) => updateVariant(variant.key, { group: event.target.value })} placeholder="예: 표준 대조군" aria-label={`${variant.key} 대상군 이름`} /></td>
                <td><input className="fp-input" value={variant.mode} onChange={(event) => updateVariant(variant.key, { mode: event.target.value })} placeholder="예: 2D 내비게이션" aria-label={`${variant.key} 적용 내용`} /></td>
                <td><input className="fp-input ab-num" type="number" min={0} max={100} value={variant.weight} onChange={(event) => setWeight(variant.key, Number(event.target.value))} aria-label={`${variant.key} 배분 비율`} />%</td>
              </tr>
            ))}
          </tbody>
        </table>
        <VariantBar policy={draft} />
      </section>

      <section className="fp-form-section">
        <h2>적용 기간</h2>
        <div className="fp-form-grid">
          <div className="lab">시작일</div>
          <div className="ctl"><DatePicker value={draft.validFrom} placeholder="시작일" onChange={(value) => update('validFrom', value)} /></div>
          <div className="lab">종료일</div>
          <div className="ctl"><DatePicker value={draft.validTo} placeholder="종료일" min={draft.validFrom} onChange={(value) => update('validTo', value)} /></div>
        </div>
      </section>

      <div className="fp-center-actions">
        <button type="button" className={`fp-btn ${ready ? 'primary' : 'light'}`} disabled={!ready} onClick={() => void submit()}>{saving ? '등록하는 중…' : '등록하기'}</button>
      </div>
      {error && <p className="ab-error" role="alert" style={{ textAlign: 'center' }}>{error}</p>}
      {!!problems.length && <p className="fp-validation" style={{ textAlign: 'center', color: '#90a3bf' }}>확인이 필요한 항목: {problems.join(', ')}</p>}
    </main>
  )
}

// ---------- 상세 ----------
export function AbTestDetailPage({ id, featureName, notice, onCloseNotice, onBack, onToggled, onDeleted }: {
  id: string
  featureName: (id: string) => string
  notice: string
  onCloseNotice: () => void
  onBack: () => void
  onToggled: (policy: AbPolicy) => void
  onDeleted: (policy: AbPolicy) => void
}) {
  const adapter = useAbAdapter()
  const [policy, setPolicy] = useState<AbPolicy | null | undefined>(undefined)
  const [loadError, setLoadError] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!adapter) return
    let alive = true
    void adapter.get(id)
      .then((found) => { if (alive) setPolicy(found) })
      .catch((reason: unknown) => {
        if (!alive) return
        setPolicy(null)
        setLoadError(reason instanceof Error ? reason.message : '정책을 불러오지 못했습니다.')
      })
    return () => { alive = false }
  }, [adapter, id])

  const toggle = async () => {
    if (!adapter || !policy) return
    const next = !policy.enabled
    setBusy(true)
    setError('')
    try {
      await adapter.setEnabled(policy.id, next)
      const updated = { ...policy, enabled: next }
      setPolicy(updated)
      onToggled(updated)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : '상태를 바꾸지 못했습니다')
    }
    setBusy(false)
  }

  const remove = async () => {
    if (!adapter || !policy) return
    setDeleting(true)
    setError('')
    try {
      await adapter.remove(policy.id)
      onDeleted(policy)
    } catch (reason) {
      setConfirmingDelete(false)
      setDeleting(false)
      setError(reason instanceof Error ? reason.message : '정책을 삭제하지 못했습니다')
    }
  }

  return (
    <main className="fp-main narrow">
      <Breadcrumb onBack={onBack} items={[{ label: 'A/B Test', onClick: onBack }, { label: 'A/B 정책 목록', onClick: onBack }, { label: '정책 상세' }]} />
      <Notice message={notice} onClose={onCloseNotice} />
      {loadError && <div className="fp-card"><div className="fp-empty" role="alert">{loadError}</div></div>}
      {!loadError && policy === undefined && <div className="fp-card"><div className="fp-empty">정책을 불러오는 중…</div></div>}
      {!loadError && policy === null && <div className="fp-card"><div className="fp-empty">정책을 찾을 수 없습니다. 목록에서 다시 선택하세요.</div></div>}
      {policy && adapter && (
        <div className="fp-detail-box">
          <div className="fp-detail-head">
            <div>
              <h1 className="fp-detail-id">{policy.id}</h1>
              <p className="fp-detail-name">{policy.name}</p>
            </div>
            <SourceBadge adapter={adapter} />
          </div>
          <div className="fp-policy-grid" style={{ marginTop: 22 }}>
            <div className="stack">
              <section className="fp-card fp-policy-info">
                <h2 className="fp-card-title">정책 정보</h2>
                <dl className="fp-kv">
                  <KeyValue label="상태">{statePill(policy)}</KeyValue>
                  <KeyValue label="대상 Feature">{featureName(policy.featureId)} ({policy.featureId})</KeyValue>
                  <KeyValue label="등록일">{policy.createdAt}</KeyValue>
                </dl>
                <div style={{ borderTop: '1px solid #edf1f7', marginTop: 24, paddingTop: 28 }}>
                  <button type="button" className={`fp-btn block ${policy.enabled ? 'ab-deactivate-btn' : 'primary'}`} disabled={busy} onClick={() => void toggle()}>
                    {busy ? '적용 중…' : policy.enabled ? '정책 비활성화' : '정책 활성화'}
                  </button>
                  <button type="button" className="fp-btn block ghost ab-delete-btn" disabled={busy || deleting} onClick={() => setConfirmingDelete(true)}>
                    정책 삭제
                  </button>
                  {error && <p className="ab-error" role="alert">{error}</p>}
                </div>
              </section>
              <section className="fp-card">
                <h2 className="fp-card-title">적용 기간</h2>
                <dl className="fp-kv">
                  <KeyValue label="기간"><span className="pol-period"><span><small>시작일</small>{policy.validFrom}</span><span><small>종료일</small>{policy.validTo}</span></span></KeyValue>
                </dl>
              </section>
            </div>
            <div className="stack">
              <section className="fp-card">
                <h2 className="fp-card-title">대상 그룹 · 조건</h2>
                <dl className="fp-kv"><KeyValue label="대상 그룹">{policy.targetGroup}</KeyValue></dl>
                <table className="fp-table compact pol-seg">
                  <thead><tr><th>조건 항목</th><th>비교 기준</th><th>기준값</th></tr></thead>
                  <tbody>
                    {policy.conditions.map((condition, index) => (
                      <tr key={`${conditionText(condition)}-${index}`}><td>{fieldLabel(condition.field)}</td><td className="op">{operatorLabel(condition.operator)}</td><td><span className="pol-value">{condition.value}</span></td></tr>
                    ))}
                  </tbody>
                </table>
              </section>
              <section className="fp-card">
                <h2 className="fp-card-title">대상군 구성</h2>
                <table className="fp-table compact ab-variants">
                  <thead><tr><th>대상군</th><th>대상군 이름</th><th>적용 내용</th><th>배분 비율</th></tr></thead>
                  <tbody>
                    {policy.variants.map((variant) => (
                      <tr key={variant.key}><td><span className={`ab-key ${variant.key.toLowerCase()}`}>{variant.key}</span></td><td>{variant.group}</td><td>{variant.mode}</td><td>{variant.weight}%</td></tr>
                    ))}
                  </tbody>
                </table>
                <VariantBar policy={policy} />
              </section>
            </div>
          </div>
        </div>
      )}
      {confirmingDelete && policy && adapter && (
        <Modal title="정책 삭제" small onClose={() => { if (!deleting) setConfirmingDelete(false) }}>
          <div className="ab-delete-confirm">
            <p><b>{policy.name}</b> ({policy.id}) 정책을 삭제하시겠습니까?</p>
            <p className="sub">
              {adapter.kind === 'unleash'
                ? 'Unleash에서 정책과 대상 그룹 조건이 함께 완전히 삭제되며 되돌릴 수 없습니다.'
                : '시연용 Mock 정책을 삭제합니다.'}
              {policy.enabled && ' 지금 적용 중인 정책이라 삭제하면 바로 적용이 멈춥니다.'}
            </p>
          </div>
          <div className="fp-modal-actions">
            <button type="button" className="fp-btn light" disabled={deleting} onClick={() => setConfirmingDelete(false)}>취소</button>
            <button type="button" className="fp-btn primary ab-delete-ok" disabled={deleting} onClick={() => void remove()}>{deleting ? '삭제 중…' : '삭제'}</button>
          </div>
        </Modal>
      )}
    </main>
  )
}
