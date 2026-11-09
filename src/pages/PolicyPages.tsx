import { useMemo, useState } from 'react'
import { BomLink, Breadcrumb, KeyValue, MultiSelectFilter, Notice, Pager, SearchGlyph, StatusPill, TagChips, EmptyRow } from '../components/ui'
import { useBomNav } from '../bomNav'
import { DEMO_BASELINE_ID, DEMO_FEATURE_ID } from '../mocks/registryFixtures'
import type { Feature } from '../domain/catalog'
import type { Policy } from '../domain/policy'
import { CatalogFeatureCards } from './CatalogPages'
import { uniqueSorted, toggleValue } from '../domain/collections'

const POLICY_PAGE_SIZE = 15
const DEPLOY_STATES = ['미배포', '배포완료'] as const

const statePill = (policy: Policy) => <StatusPill className={policy.deployState === '배포완료' ? 'deployed' : 'undeployed'} label={policy.deployState} />

// ---------- 목록 (Figma: 왼쪽 Search·Owner·상태·Tag·초기화, 오른쪽 표) ----------
export function PolicyListPage({ policies, notice, onCloseNotice, onOpen }: {
  policies: Policy[]
  notice: string
  onCloseNotice: () => void
  onOpen: (id: string) => void
}) {
  const [query, setQuery] = useState('')
  const [owners, setOwners] = useState<string[]>([])
  const [states, setStates] = useState<string[]>([])
  const [tags, setTags] = useState<string[]>([])
  const [page, setPage] = useState(1)
  const ownerOptions = useMemo(() => uniqueSorted(policies.map((policy) => policy.owner)), [policies])
  const ownerCounts = useMemo(() => new Map(ownerOptions.map((owner) => [owner, policies.filter((policy) => policy.owner === owner).length])), [policies, ownerOptions])
  const tagOptions = useMemo(() => uniqueSorted(policies.flatMap((policy) => policy.tags)), [policies])
  const visible = useMemo(() => {
    const text = query.trim().toLowerCase()
    return policies.filter((policy) => (
      (!owners.length || owners.includes(policy.owner))
      && (!states.length || states.includes(policy.deployState))
      && (!tags.length || tags.some((tag) => policy.tags.includes(tag)))
      && (!text || [policy.id, policy.name, policy.catalogName].join(' ').toLowerCase().includes(text))
    ))
  }, [policies, query, owners, states, tags])
  const totalPages = Math.max(1, Math.ceil(visible.length / POLICY_PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const rows = visible.slice((safePage - 1) * POLICY_PAGE_SIZE, safePage * POLICY_PAGE_SIZE)

  const toggle = toggleValue
  const resetFilters = () => { setQuery(''); setOwners([]); setStates([]); setTags([]); setPage(1) }

  return (
    <main className="fp-main wide">
      <div className="fp-split">
        <aside className="fp-filter" aria-label="정책 필터">
          <section>
            <h3>Search</h3>
            <label className="search-box">
              <input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1) }} placeholder="Policy ID, 정책명, 상품명 검색" aria-label="정책 검색" />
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
            <h3>상태</h3>
            <div className="fp-lifecycle-chips">
              {DEPLOY_STATES.map((value) => (
                <button type="button" key={value} className={states.includes(value) ? 'on' : ''} aria-pressed={states.includes(value)} onClick={() => { setStates(toggle(states, value)); setPage(1) }}>{value}</button>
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
          <div className="head"><h2>Policy</h2></div>
          <Notice message={notice} onClose={onCloseNotice} />
          <table className="fp-table pol">
            <thead><tr><th>Policy ID</th><th>정책명</th><th>상품명</th><th>Catalog ID</th><th>상태</th><th>Owner</th><th>Feature Tag</th></tr></thead>
            <tbody>
              {rows.map((policy) => (
                <tr key={policy.id} className="clickable" onClick={() => onOpen(policy.id)}>
                  <td><button type="button" className="link-btn" onClick={(event) => { event.stopPropagation(); onOpen(policy.id) }}>{policy.id}</button></td>
                  <td>{policy.name}</td><td>{policy.catalogName}</td><td>{policy.catalogId}</td>
                  <td>{statePill(policy)}</td><td>{policy.owner}</td>
                  <td><div className="chips"><TagChips tags={policy.tags} /></div></td>
                </tr>
              ))}
              {!rows.length && <EmptyRow colSpan={7}>조건에 해당하는 정책이 없습니다.</EmptyRow>}
            </tbody>
          </table>
          <Pager page={safePage} totalPages={totalPages} onChange={setPage} />
        </section>
      </div>
    </main>
  )
}

// ---------- 상세 (Policy · 구성 Feature 탭) ----------
// Figma의 Metrics·Safe-default 탭은 화면 정의가 없어 운영자 요청으로 뺐다(2026-10-16).
const TABS = ['Policy', '구성 Feature'] as const
type PolicyTab = (typeof TABS)[number]

// pending: 정책 Flag가 꺼져 있어 "선택만 된" 상태. 켜진 것과 구분되게 옅게 보인다.
const PolicyFlagSwitch = ({ checked, disabled, label, onChange, pending = false }: {
  checked: boolean
  disabled: boolean
  label: string
  pending?: boolean
  onChange: (checked: boolean) => void
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    className={`pf-flag-switch${checked ? ' on' : ''}${checked && pending ? ' pending' : ''}`}
    disabled={disabled}
    onClick={() => onChange(!checked)}
  >
    <span className="pf-flag-thumb" aria-hidden="true" />
  </button>
)

export function PolicyDetailPage({ policy, features, deploying, notice, onCloseNotice, onBack, onRequestDeploy, onOpenCatalog, onToggleEnabled, onToggleFeature }: {
  policy: Policy
  features: Feature[] // 구성 Feature(대상 상품이 없으면 정책의 기본값)
  deploying: boolean
  notice: string
  onCloseNotice: () => void
  onBack: () => void
  onRequestDeploy: () => void
  onOpenCatalog?: () => void
  onToggleEnabled?: (id: string, enabled: boolean) => void
  onToggleFeature?: (policyId: string, featureId: string, enabled: boolean) => void
}) {
  const [tab, setTab] = useState<PolicyTab>('Policy')
  const nav = useBomNav()
  const deployed = policy.deployState === '배포완료'

  return (
    <main className="fp-main narrow">
      <Breadcrumb onBack={onBack} items={[{ label: 'Policy', onClick: onBack }, { label: 'Policy 목록', onClick: onBack }, { label: '정책 상세' }]} />
      <Notice message={notice} onClose={onCloseNotice} />
      <div className="fp-detail-box">
        <h1 className="fp-detail-id">{policy.id}</h1>
        <p className="fp-detail-name">{policy.name}</p>
        <p className="fp-detail-desc">{policy.catalogName} · {policy.catalogId}</p>
        <div className="fp-tabs" role="tablist" style={{ marginTop: 22 }}>
          {TABS.map((label) => (
            <button type="button" role="tab" key={label} aria-selected={tab === label} className={tab === label ? 'on' : ''} onClick={() => setTab(label)}>{label}</button>
          ))}
        </div>

        {tab === 'Policy' && (
          <div className="fp-policy-grid">
            <div className="stack">
              <section className="fp-card fp-policy-info">
                <h2 className="fp-card-title">정책 정보</h2>
                <dl className="fp-kv">
                  <KeyValue label="상태">{statePill(policy)}</KeyValue>
                  <KeyValue label="승인자">{policy.approver}</KeyValue>
                  {deployed && <KeyValue label="배포 날짜">{policy.deployedAt}</KeyValue>}
                </dl>
                <div style={{ borderTop: '1px solid #edf1f7', marginTop: 24, paddingTop: 28 }}>
                  {deployed ? (
                    <button type="button" className="fp-btn muted block" disabled>정책 배포 중단 요청</button>
                  ) : (
                    <button type="button" className="fp-btn primary block" disabled={deploying} onClick={onRequestDeploy}>{deploying ? '정책 배포 승인 요청 중…' : '정책 배포 승인 요청'}</button>
                  )}
                </div>
              </section>
              <section className="fp-card pf-flag-card">
                <h2 className="fp-card-title">Flag</h2>
                <div className="pf-flag-row">
                  <span className={`pf-flag-label${deployed ? '' : ' muted'}`}>{deployed ? '활성화 여부' : '*배포 후 활성화 가능'}</span>
                  <PolicyFlagSwitch
                    checked={deployed && policy.enabled}
                    disabled={!deployed}
                    label="정책 Flag 활성화 여부"
                    onChange={(enabled) => onToggleEnabled?.(policy.id, enabled)}
                  />
                </div>
              </section>
              <section className="fp-card">
                <h2 className="fp-card-title">Catalog 정보</h2>
                <dl className="fp-kv">
                  <KeyValue label="Catalog ID">{onOpenCatalog ? <button type="button" className="fp-kv-link" onClick={onOpenCatalog}>{policy.catalogId}</button> : <span title="정책 대상 상품이 아직 등록되지 않았습니다.">{policy.catalogId}</span>}</KeyValue>
                  <KeyValue label="Catalog 버전">{policy.catalogVersion}</KeyValue>
                  <KeyValue label="Owner">{policy.owner}</KeyValue>
                  <KeyValue label="Tag"><TagChips tags={policy.tags} /></KeyValue>
                  <KeyValue label="Lifecycle">{policy.lifecycle}</KeyValue>
                </dl>
              </section>
            </div>
            <div className="stack">
              <section className="fp-card">
                <h2 className="fp-card-title">세그먼트</h2>
                <table className="fp-table compact pol-seg pol-seg-policy">
                  <thead><tr><th>조건 유형</th><th>조건 항목</th><th>연산</th><th>값</th></tr></thead>
                  <tbody>
                    {policy.segments.length ? policy.segments.map((segment) => (
                      <tr key={`${segment.type}-${segment.item}`}>
                        <td>{segment.type}</td><td>{segment.item}</td><td className="op">{segment.operator}</td><td><span className="pol-value">{segment.value}</span></td>
                      </tr>
                    )) : <tr><td colSpan={4}>등록된 세그먼트가 없습니다.</td></tr>}
                  </tbody>
                </table>
              </section>
              <section className="fp-card">
                <h2 className="fp-card-title">활성화 비율</h2>
                <dl className="fp-kv">
                  <KeyValue label="제공 조건">{policy.provisionRule}</KeyValue>
                </dl>
                <div className="fp-gauge" role="img" aria-label={`제공 비율 ${policy.provisionRate}%`}><span>{policy.provisionRate}%</span></div>
              </section>
              <section className="fp-card">
                <h2 className="fp-card-title">정책 유효 기간</h2>
                <dl className="fp-kv">
                  <KeyValue label="유효기간">
                    <span className="pol-period"><span><small>시작일</small>{policy.validFrom}</span><span><small>종료일</small>{policy.validTo}</span></span>
                  </KeyValue>
                </dl>
              </section>
              {features && (
                <section className="fp-card pf-feature-flags">
                  <h2 className="fp-card-title">적용 Feature</h2>
                  {deployed && !policy.enabled && <p className="pf-feature-hint">정책 Flag를 켜면 선택한 Feature만 차량에 적용됩니다.</p>}
                  <div className="pf-feature-list">
                    {features.length ? features.map((feature) => {
                      const issuedBaselineId = nav?.baselineOf(feature.id, feature.version)
                      // 시연 Feature는 BOM 등록 전이라도 정책 상세에는 등록 때 발급될 BOM ID를 기본값으로 보인다(발급 전에는 링크처럼 보이기만 하고 동작하지 않는다).
                      const baselineId = issuedBaselineId ?? (feature.id === DEMO_FEATURE_ID ? DEMO_BASELINE_ID : undefined)
                      return (
                        <div className="pf-feature-row" key={`${feature.id}-${feature.version}`}>
                          <div className="pf-feature-copy">
                            <strong className="pf-feature-name">{feature.name}</strong>
                            <span className="pf-feature-bom">BOM ID {issuedBaselineId || !baselineId ? <BomLink baselineId={issuedBaselineId}>{baselineId ?? '-'}</BomLink> : <span className="fp-kv-link">{baselineId}</span>}</span>
                          </div>
                          <PolicyFlagSwitch
                            checked={deployed && (policy.featureFlags[feature.id] ?? true)}
                            pending={!policy.enabled}
                            disabled={!deployed}
                            label={`${feature.name} Flag 활성화 여부`}
                            onChange={(enabled) => onToggleFeature?.(policy.id, feature.id, enabled)}
                          />
                        </div>
                      )
                    }) : <div className="pf-feature-empty">적용 Feature가 없습니다.</div>}
                  </div>
                </section>
              )}
            </div>
          </div>
        )}

        {tab === '구성 Feature' && (
          <CatalogFeatureCards title={`구성 Feature (${features.length})`} features={features} assumedBaselineId={(feature) => (feature.id === DEMO_FEATURE_ID ? DEMO_BASELINE_ID : undefined)} />
        )}

      </div>
    </main>
  )
}
