import { useLayoutEffect, useRef, useState } from 'react'
import { recentWeekLabels, toDotDate } from '../domain/demoClock'
import { BomLink, Breadcrumb, Modal, Notice } from '../components/ui'
import type { Catalog } from '../domain/catalog'
import { initialCatalogs } from '../mocks/catalogFixtures'
import type { RegistryItem } from '../domain/registry'
import { approvalHistoryKeys, weeklyApprovals } from '../mocks/approvalFixtures'
import { approvalGateItems, buildLifecycleHistory, formatGateDate } from '../mocks/gateRecordFixtures'
import { bomItems } from '../mocks/bomFixtures'
import { REGISTERED_DATE, createInitialRegistryItems } from '../mocks/registryFixtures'
import { FEATURE_USER, PRODUCT_USER } from '../mocks/userFixtures'
import { LifecycleHistoryTable, criterionLabel } from '../components/GateRecordPanel'
import { FeatureProperties, type WorkspaceFeature } from '../components/LifecycleGateWorkspace'

// MY APPROVAL: 내가 승인할 요청(NEW APPROVAL), 최근 승인(RECENT APPROVAL), 주간 승인 건수(WEEKLY APPROVAL).
// 2026-10-16 전달 이미지 기준. 헤더 메뉴에는 아직 넣지 않고 상단 사용자 메뉴에서 임시로 연다.

export type RecentApproval = { id: string; name: string; version: string; baselineId: string; owner: string; date: string; status: string }

// 시연 중 등록한 Feature·상품(데이터셋에 없는 항목)은 `New`로 표시한다.
const initialKeys = new Set(createInitialRegistryItems().map((item) => item.key))
const initialCatalogIds = new Set(initialCatalogs.map((catalog) => catalog.id))

type ApprovalCard = { kind: 'FEAT' | 'CAT'; key: string; id: string; version: string; name: string; requester: string; team: string; isNew: boolean }

export function MyApprovalPage({ requested, proposed, proposedCatalogs, catalogs, approvedInDemo, bomPending, notice, onCloseNotice, onOpen, onOpenCatalog, onOpenBom }: {
  requested: { kind: 'FEAT' | 'CAT'; key: string; date: string }[] // 승인 요청을 보낸 순서(최근이 앞): 이 순서로 카드 맨 앞에 둔다
  proposed: RegistryItem[] // Registry의 PROPOSED Feature(최근 등록이 앞)
  proposedCatalogs: Catalog[] // PROPOSED 상품(최근 등록이 앞)
  catalogs: Catalog[]
  approvedInDemo: (RecentApproval & { kind: 'FEAT' | 'CAT' })[] // 시연 중 승인한 건(최근이 앞)
  bomPending: RegistryItem[] // 정의 승인은 끝났지만 BOM ID가 아직 없는 Feature
  notice: string
  onCloseNotice: () => void
  onOpen: (key: string) => void
  onOpenCatalog: (id: string) => void
  onOpenBom: (key: string) => void
}) {
  const allCards: ApprovalCard[] = [
    ...proposedCatalogs.map((catalog) => ({ kind: 'CAT' as const, key: catalog.id, id: catalog.id, version: catalog.version, name: catalog.name, requester: PRODUCT_USER.name, team: PRODUCT_USER.team, isNew: !initialCatalogIds.has(catalog.id) })),
    ...proposed.map((item) => ({ kind: 'FEAT' as const, key: item.key, id: item.featureId, version: item.version, name: item.name, requester: FEATURE_USER.name, team: FEATURE_USER.team, isNew: !initialKeys.has(item.key) })),
  ]
  // NEW APPROVAL에는 실제로 승인 요청을 보낸 건만 보여 준다(PROPOSED라고 해서 승인 요청된 것은 아니다). 최근 요청이 앞.
  const cards = requested.flatMap((entry) => allCards.filter((card) => card.kind === entry.kind && card.key === entry.key))
  // 카드 순서가 바뀌면(방금 요청한 건이 맨 앞) 카드 줄을 처음 위치로 돌려 첫 카드가 보이게 한다.
  const cardsRef = useRef<HTMLDivElement>(null)
  const firstCard = cards[0] ? `${cards[0].kind}-${cards[0].key}` : ''
  useLayoutEffect(() => { cardsRef.current?.scrollTo({ left: 0 }) }, [firstCard])
  const fromData: RecentApproval[] = approvalHistoryKeys.flatMap((key): RecentApproval[] => {
    if (key.kind === 'CAT') {
      const catalog = catalogs.find((entry) => entry.id === key.id)
      return catalog ? [{ id: catalog.id, name: catalog.name, version: catalog.version, baselineId: '-', owner: catalog.owner, date: key.date, status: catalog.lifecycle }] : []
    }
    const item = bomItems.find((entry) => entry.featureId === key.id && entry.version === key.version)
    return item ? [{ id: item.featureId, name: item.featureName, version: item.version, baselineId: item.baselineId, owner: item.owner, date: key.date, status: item.lifecycle }] : []
  })
  const recent = [...approvedInDemo, ...fromData].slice(0, 6)
  const approvedFeatures = approvedInDemo.filter((row) => row.kind === 'FEAT').length
  const approvedCatalogs = approvedInDemo.length - approvedFeatures
  const weekLabels = recentWeekLabels()
  const weekly = weeklyApprovals.map((week, index) => ({
    label: weekLabels[index],
    feature: week.feature + (index === weeklyApprovals.length - 1 ? approvedFeatures : 0),
    catalog: week.catalog + (index === weeklyApprovals.length - 1 ? approvedCatalogs : 0),
  }))

  return (
    <main className="fp-main ma-main">
      <Notice message={notice} onClose={onCloseNotice} />
      <h2 className="ma-title">NEW APPROVAL <span className="ma-count">{cards.length}건</span></h2>
      {cards.length ? (
        <div className="ma-cards" role="list" aria-label="승인 대기 요청" ref={cardsRef}>
          {cards.map((card) => (
            <button type="button" className="ma-card" role="listitem" key={`${card.kind}-${card.key}`} onClick={() => (card.kind === 'CAT' ? onOpenCatalog(card.key) : onOpen(card.key))} aria-label={`${card.id} ${card.name} 승인하기`}>
              <span className="ma-card-top">
                <span className="ma-card-id">{card.id}<span className="ma-ver">v {card.version}</span></span>
                {card.isNew && <span className="ma-new">New</span>}
              </span>
              <span className="ma-card-name">{card.name}</span>
              <span className="ma-card-label">요청자</span>
              <span className="ma-card-requester">{card.requester}<span>{card.team}</span></span>
              <span className="ma-transition"><b>PROPOSED</b><span className="chev" aria-hidden="true">›</span>APPROVED</span>
            </button>
          ))}
        </div>
      ) : <div className="fp-card"><div className="fp-empty">받은 승인 요청이 없습니다. Registry 또는 Catalog 상세에서 `승인 요청`을 보내면 여기에 나타납니다.</div></div>}

      {bomPending.length > 0 && (
        <>
          <h2 className="ma-title ma-bom-title">BOM APPROVAL <span className="ma-count">{bomPending.length}건</span></h2>
          <div className="ma-cards" role="list" aria-label="BOM 등록 대기 Feature">
            {bomPending.map((item) => (
              <button type="button" className="ma-card" role="listitem" key={item.key} onClick={() => onOpenBom(item.key)} aria-label={`${item.featureId} ${item.name} BOM 등록`}>
                <span className="ma-card-top">
                  <span className="ma-card-id">{item.featureId}<span className="ma-ver">v {item.version}</span></span>
                  <span className="ma-bom-pending">BOM ID 미발급</span>
                </span>
                <span className="ma-card-name">{item.name}</span>
                <span className="ma-card-label">Owner</span>
                <span className="ma-card-requester">{FEATURE_USER.team}</span>
                <span className="ma-transition"><b>{item.lifecycle}</b><span className="chev" aria-hidden="true">›</span>BOM 등록</span>
              </button>
            ))}
          </div>
        </>
      )}

      <div className="ma-bottom">
        <section>
          <h2 className="ma-title">RECENT APPROVAL</h2>
          <div className="ma-recent">
            <div className="ma-recent-head"><button type="button" className="ma-all" disabled title="전체 목록 화면은 아직 없습니다.">전체보기</button></div>
            <table className="ma-recent-table">
              <tbody>
                {recent.map((row) => (
                  <tr key={`${row.id}-${row.version}`}>
                    <td><b>{row.id}</b><span>{row.name}</span></td>
                    <td><span className="ma-ver lg">v {row.version}</span></td>
                    <td>{row.baselineId.startsWith('BL-') ? <BomLink baselineId={row.baselineId}>{row.baselineId}</BomLink> : row.baselineId}</td><td>{row.owner}</td><td>{row.date}</td>
                    <td className="ma-status">{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section>
          <h2 className="ma-title">WEEKLY APPROVAL</h2>
          <WeeklyChart weeks={weekly} />
        </section>
      </div>
    </main>
  )
}

function WeeklyChart({ weeks }: { weeks: { label: string; feature: number; catalog: number }[] }) {
  const max = 40
  const ticks = [0, 5, 10, 15, 20, 25, 30, 35, 40]
  const W = 520, H = 480, left = 54, right = 30, top = 24, bottom = 400
  const y = (value: number) => bottom - (Math.min(value, max) / max) * (bottom - top)
  const slot = (W - left - right) / weeks.length
  return (
    <div className="ma-weekly">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={weeks.map((week) => `${week.label} Feature ${week.feature}건, Catalog ${week.catalog}건`).join(', ')}>
        {ticks.map((tick) => (
          <g key={tick}>
            <line x1={left} x2={W - right} y1={y(tick)} y2={y(tick)} className="grid" />
            <text x={left - 14} y={y(tick) + 5} className="tick">{tick}</text>
          </g>
        ))}
        {weeks.map((week, index) => {
          const cx = left + slot * index + slot / 2
          return (
            <g key={week.label}>
              <rect x={cx - 42} y={y(week.feature)} width={30} height={bottom - y(week.feature)} rx={15} className="bar feature"><title>Feature {week.feature}건</title></rect>
              <rect x={cx + 8} y={y(week.catalog)} width={30} height={bottom - y(week.catalog)} rx={15} className="bar catalog"><title>Catalog {week.catalog}건</title></rect>
              <text x={cx - 2} y={bottom + 40} className="week">{week.label}</text>
            </g>
          )
        })}
      </svg>
      <p className="ma-legend"><span className="dot feature" />Feature<span className="dot catalog" />Catalog</p>
    </div>
  )
}

// 승인하기: Registry 상세 위에 붙는 승인 패널(승인자 시점, 2026-10-16 전달 이미지).
// 작성자가 정의 승인을 요청하면 Topology가 G1~G3를 판정하고(Gate 통과 여부), Feature 승인자가 `승인하기` → 확인 창에서 승인해
// PROPOSED → APPROVED로 전이한다. Baseline 확정(BOM 승인)은 별도 승인이라 이 화면에 두지 않고, 시연에서는 사용자 메뉴의 `시연 Feature Baseline 확정`으로 한다.
// requestedAt: 승인 요청을 보낸 날. Gate 판정도 요청 때 이뤄진 것으로 보고 같은 날로 표시한다. 없으면 시연용 고정 값.
export function ApprovalPanel({ item, requestedAt, onApprove, onOpenGateDetail }: {
  item: RegistryItem
  requestedAt?: string
  onApprove: () => void
  onOpenGateDetail?: (gateId: string) => void
}) {
  const [confirming, setConfirming] = useState(false)
  const proposed = item.lifecycle === 'PROPOSED'
  const hasBaseline = item.baselineId.startsWith('BL-')
  const gates = approvalGateItems(item.featureId, item.version, requestedAt, {
    owner: item.owner,
    name: item.name,
    description: item.description,
    asil: item.asil,
    country: item.country,
    vehicleModel: item.vehicleModel,
    trim: item.trim,
    requirementId: item.requirementId,
    hwVcs: item.hwVcs,
  })
  return (
    <section className="ma-approve">
      <h2>승인하기</h2>
      <div className="ma-approve-grid">
        <dl className="ma-approve-kv">
          <div><dt>요청자</dt><dd>{FEATURE_USER.name}<span>{FEATURE_USER.team}</span></dd></div>
          <div><dt>요청일</dt><dd>{requestedAt ? toDotDate(requestedAt) : item.registeredAt}</dd></div>
          <div><dt>Owner</dt><dd>{FEATURE_USER.team}</dd></div>
        </dl>
        <div className="ma-approve-right">
          <div className="ma-approve-gates">
            <span className="label">Gate 통과 여부</span>
            <ul className="ma-gates">
              {gates.map((gate) => (
                <li key={gate.gateId}>
                  <span>{gate.gateId} {gate.gateName}</span><time>{formatGateDate(gate.judgedAt)}</time>
                  <span className={gate.tone === 'pass' ? 'ok' : 'ng'} tabIndex={0} aria-label={`${gate.gateId} ${gate.gateName} ${gate.result}: ${gate.checks.join(', ')}`}>
                    {gate.tone === 'pass' ? '✓' : '!'}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="ma-approve-action">
            {proposed && <button type="button" className="ma-approve-btn" onClick={() => setConfirming(true)}>승인하기</button>}
            {!proposed && <span className="ma-done">{item.lifecycle} 승인 완료{hasBaseline ? ` · ${item.baselineId}` : ''}</span>}
          </div>
        </div>
      </div>

      <div className="ma-approve-history">
        <div className="ma-approve-history-head">
          <h3>Lifecycle · Gate 이력</h3>
          <p>승인 판단에 사용하는 Lifecycle 전이와 Gate Record입니다. Gate 행을 펼치면 증적과 판정 근거를 볼 수 있습니다.</p>
        </div>
        <LifecycleHistoryTable
          feature={{
            key: item.key,
            id: item.featureId,
            version: item.version,
            name: item.name,
            owner: item.owner,
            description: item.description,
            asil: item.asil,
            country: item.country,
            vehicleModel: item.vehicleModel,
            trim: item.trim,
            requirementId: item.requirementId,
            hwVcs: item.hwVcs,
            lifecycle: item.lifecycle,
            registeredAt: item.registeredAt,
          }}
          requestedAt={requestedAt}
          className="lh-approval-table"
          onOpenGateDetail={onOpenGateDetail}
        />
      </div>

      {confirming && (
        <Modal title="Feature 승인" small onClose={() => setConfirming(false)}>
          <div className="ma-confirm">
            <dl>
              <div><dt>Feature</dt><dd>{item.featureId} {item.name} <span>v {item.version}</span></dd></div>
              <div><dt>현재 상태</dt><dd>{item.lifecycle}</dd></div>
              <div><dt>Gate 통과 여부</dt><dd>{gates.map((gate) => <span className="ma-gate-ok" key={gate.gateId}>{gate.gateId} {gate.gateName} {gate.result === 'PASS' ? '통과' : gate.result}</span>)}</dd></div>
            </dl>
            <p>승인 시 <b>PROPOSED → APPROVED</b>로 상태가 변경됩니다. 승인하시겠습니까?</p>
          </div>
          <div className="fp-modal-actions">
            <button type="button" className="fp-btn light" onClick={() => setConfirming(false)}>취소</button>
            <button type="button" className="fp-btn primary" onClick={() => { setConfirming(false); onApprove() }}>확인</button>
          </div>
        </Modal>
      )}
    </section>
  )
}

// Catalog 승인하기(상품 구성 승인, 승인자 시점). Catalog는 9 Gate를 다시 판정하지 않고, 선택한 구성 Feature의 상태로 구성 가능 여부를 확인한다
// (Control Plane 사양서 v0.2: 신규 구성에는 APPROVED~RELEASED Feature Version만 선택). 고객 출시 승인(RELEASED)은 별도 승인이라 여기서 하지 않는다.
const SELECTABLE_FEATURE_STATES = ['APPROVED', 'DEVELOPING', 'VERIFIED', 'RELEASED']
export function CatalogApprovalPanel({ catalog, requestedAt, featureState, onApprove }: {
  catalog: Catalog
  requestedAt?: string // 승인 요청을 보낸 날
  featureState: (featureId: string, fallback: string) => string // 구성 Feature의 현재 Lifecycle(시연 중 승인 반영)
  onApprove: () => void
}) {
  const [confirming, setConfirming] = useState(false)
  const proposed = catalog.lifecycle === 'PROPOSED'
  const features = catalog.features.map((feature) => {
    const state = featureState(feature.id, feature.lifecycle)
    return { id: feature.id, name: feature.name, state, ok: SELECTABLE_FEATURE_STATES.includes(state) }
  })
  const blocked = features.filter((feature) => !feature.ok)
  return (
    <section className="ma-approve">
      <h2>승인하기</h2>
      <div className="ma-approve-grid">
        <dl className="ma-approve-kv">
          <div><dt>요청자</dt><dd>{PRODUCT_USER.name}<span>{PRODUCT_USER.team}</span></dd></div>
          <div><dt>요청일</dt><dd>{requestedAt ? toDotDate(requestedAt) : REGISTERED_DATE}</dd></div>
          <div><dt>Owner</dt><dd>{PRODUCT_USER.team}</dd></div>
        </dl>
        <div className="ma-approve-right">
          <div className="ma-approve-gates">
            <span className="label">구성 Feature 상태</span>
            <ul className="ma-gates wide">
              {features.map((feature) => (
                <li key={feature.id} title={feature.ok ? '상품 구성에 선택할 수 있는 상태(APPROVED~RELEASED)' : '승인 전(PROPOSED) 또는 신규 선택 불가 상태'}>
                  <span>{feature.id} {feature.name}</span><time>{feature.state}</time>
                  <span className={feature.ok ? 'ok' : 'ng'} aria-label={feature.ok ? '구성 가능' : '구성 불가'}>{feature.ok ? '✓' : '!'}</span>
                </li>
              ))}
              {!features.length && <li><span>구성 Feature 없음</span></li>}
            </ul>
          </div>
          <div className="ma-approve-action">
            {proposed && blocked.length > 0 && <span className="ma-warn">{blocked.map((feature) => feature.id).join(', ')}이(가) 아직 승인 전이라 구성 승인을 할 수 없습니다.</span>}
            {proposed && <button type="button" className="ma-approve-btn" disabled={blocked.length > 0 || !features.length} onClick={() => setConfirming(true)}>승인하기</button>}
            {!proposed && <span className="ma-done">{catalog.lifecycle} 승인 완료</span>}
          </div>
        </div>
      </div>

      {confirming && (
        <Modal title="상품 승인" small onClose={() => setConfirming(false)}>
          <div className="ma-confirm">
            <dl>
              <div><dt>상품</dt><dd>{catalog.id} {catalog.name} <span>v {catalog.version}</span></dd></div>
              <div><dt>현재 상태</dt><dd>{catalog.lifecycle}</dd></div>
              <div><dt>구성 Feature</dt><dd>{features.map((feature) => <span className="ma-gate-ok" key={feature.id}>{feature.id} {feature.state}</span>)}</dd></div>
            </dl>
            <p>승인 시 <b>PROPOSED → APPROVED</b>로 상태가 변경됩니다. 승인하시겠습니까?</p>
          </div>
          <div className="fp-modal-actions">
            <button type="button" className="fp-btn light" onClick={() => setConfirming(false)}>취소</button>
            <button type="button" className="fp-btn primary" onClick={() => { setConfirming(false); onApprove() }}>확인</button>
          </div>
        </Modal>
      )}
    </section>
  )
}

const BOM_LIFECYCLE_STEPS = ['PROPOSED', 'APPROVED', 'DEVELOPING', 'VERIFIED', 'RELEASED', 'DEPRECATED', 'RETIRED'] as const

const BomCheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2.2 6.1 4.8 8.7 9.8 3.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

function BomLifecycleProgress({ current }: { current: string }) {
  const currentIndex = Math.max(0, BOM_LIFECYCLE_STEPS.findIndex((state) => state === current))
  const progress = currentIndex / (BOM_LIFECYCLE_STEPS.length - 1)
  return (
    <section className="lgw-lifecycle-block ma-bom-lifecycle" aria-label="Lifecycle 진행">
      <div className="lgw-lifecycle-wrap">
        <div className="lgw-life-track" aria-hidden="true"><span style={{ width: `${progress * 100}%` }} /></div>
        <ol className="lgw-lifecycle">
          {BOM_LIFECYCLE_STEPS.map((state, index) => {
            const reached = index <= currentIndex
            const active = state === current
            return (
              <li key={state} className={`lgw-life-step${reached ? ' reached' : ''}${active ? ' active' : ''}`}>
                <span className="lgw-life-node">{reached ? <BomCheckIcon /> : index + 1}</span>
                <span className="lgw-life-copy"><span className="lgw-life-title">{state}</span></span>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

const approvalFeatureOf = (item: RegistryItem): WorkspaceFeature => ({
  key: item.key,
  id: item.featureId,
  version: item.version,
  name: item.name,
  owner: item.owner,
  registrant: item.registrant,
  registrantTeam: FEATURE_USER.team,
  approver: item.approver,
  baselineId: item.baselineId,
  tags: item.tags,
  controlPoints: item.controlPoints,
  relations: item.relations,
  requirementLinks: item.requirementLinks,
  sw: item.sw,
  description: item.description,
  asil: item.asil,
  country: item.country,
  vehicleModel: item.vehicleModel,
  trim: item.trim,
  requirementId: item.requirementId,
  hwVcs: item.hwVcs,
  lifecycle: item.lifecycle,
  registeredAt: item.registeredAt,
})

// BOM 승인 화면: 정의 승인을 마친 Feature의 Gate/Lifecycle 기록을 확인하고 BOM ID를 발급한다.
// BOM 등록은 Feature Lifecycle을 바꾸지 않고, BOM 목록에만 새 Snapshot을 추가한다.
export function BomApprovalView({ item, requestedAt, nextBaselineId, notice, onCloseNotice, onBack, onRegister }: {
  item: RegistryItem
  requestedAt?: string
  nextBaselineId: string
  notice: string
  onCloseNotice: () => void
  onBack: () => void
  onRegister: () => void
}) {
  const [propsOpen, setPropsOpen] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const hasBaseline = item.baselineId.startsWith('BL-')
  const feature = approvalFeatureOf(item)
  const gates = approvalGateItems(item.featureId, item.version, requestedAt, {
    owner: item.owner,
    name: item.name,
    description: item.description,
    asil: item.asil,
    country: item.country,
    vehicleModel: item.vehicleModel,
    trim: item.trim,
    requirementId: item.requirementId,
    hwVcs: item.hwVcs,
  })
  const lifecycleHistory = buildLifecycleHistory({
    featureId: item.featureId,
    version: item.version,
    lifecycle: item.lifecycle,
    owner: item.owner,
    registeredAt: item.registeredAt,
    requestedAt,
    name: item.name,
    description: item.description,
    asil: item.asil,
    country: item.country,
    vehicleModel: item.vehicleModel,
    trim: item.trim,
    requirementId: item.requirementId,
    hwVcs: item.hwVcs,
  }).filter((group) => group.reached && group.state !== 'PROPOSED')

  return (
    <main className="fp-main narrow lgw-main ma-bom-main">
      <Breadcrumb onBack={onBack} items={[{ label: '승인 마스터', onClick: onBack }, { label: '승인 마스터 상세' }]} />
      <Notice message={notice} onClose={onCloseNotice} />

      <section className="lgw-top-card">
        <header className="lgw-hero">
          <div className="lgw-hero-top">
            <div className="lgw-hero-copy">
              <div className="lgw-hero-title">
                <span className="lgw-hero-id">{item.featureId}</span>
                <span className="lgw-hero-version">v {item.version}</span>
              </div>
              <h1>{item.name}</h1>
              <p>{item.description || 'Feature 설명이 없습니다.'}</p>
            </div>
            <dl className="lgw-hero-meta">
              <div><dt>요청자</dt><dd>{FEATURE_USER.name}<span>{FEATURE_USER.team}</span></dd></div>
              <div><dt>요청일</dt><dd>{formatGateDate(requestedAt ?? item.registeredAt)}</dd></div>
              <div><dt>Owner</dt><dd>{FEATURE_USER.team}</dd></div>
              <div><dt>Status</dt><dd><span className={`lgw-life-badge ${item.lifecycle}`}>{item.lifecycle}</span></dd></div>
            </dl>
          </div>
          <BomLifecycleProgress current={item.lifecycle} />
        </header>
        <FeatureProperties feature={feature} open={propsOpen} onToggle={() => setPropsOpen((current) => !current)} />
      </section>

      <div className="ma-bom-layout">
        <div className="ma-bom-content">
          <section className="ma-bom-section">
            <h2>Gate 이력</h2>
            <div className="ma-bom-gates">
              {gates.map((gate) => {
                const gateNo = Number(gate.gateId.slice(1))
                return (
                  <article className="ma-bom-gate" key={gate.gateId}>
                    <header>
                      <h3>Gate {gateNo} : {gate.gateName}</h3>
                      <time>{formatGateDate(gate.judgedAt)}</time>
                    </header>
                    <div className="ma-bom-gate-rows">
                      {(gate.basisItems ?? []).map((basis, index) => (
                        <div className="ma-bom-gate-row" key={`${basis.criterion}-${index}`}>
                          <span className="label">{criterionLabel(gate.gateId, basis.criterion)}</span>
                          <span className="value">{basis.values?.length ? basis.values.join(', ') : basis.value || '-'}</span>
                          <span className={basis.pass ? 'ok' : basis.warning ? 'warn' : 'muted'}>{basis.pass || basis.warning || '-'}</span>
                        </div>
                      ))}
                      {!gate.basisItems?.length && <div className="ma-bom-gate-empty">아직 판정 전입니다.</div>}
                    </div>
                  </article>
                )
              })}
            </div>
          </section>

          <section className="ma-bom-section ma-bom-history">
            <h2>Lifecycle 이력</h2>
            <div className="ma-bom-life-events">
              {lifecycleHistory.map((group) => (
                <article className="ma-bom-life-event" key={group.state}>
                  <header>
                    <h3>Lifecycle</h3>
                    <time>{group.date}{group.owner ? ` · ${group.owner}` : ''}</time>
                  </header>
                  <div className="ma-bom-life-row">
                    <span className="label">변경</span>
                    <span className="value">{group.state}</span>
                  </div>
                </article>
              ))}
              {!lifecycleHistory.length && <div className="ma-bom-gate-empty">아직 Lifecycle 이력이 없습니다.</div>}
            </div>
          </section>
        </div>

        <aside className="ma-bom-side">
          <section className="ma-bom-register">
            <h2>BOM 등록</h2>
            {hasBaseline ? (
              <div className="ma-bom-issued">
                <span>등록 완료</span>
                <BomLink baselineId={item.baselineId}>{item.baselineId}</BomLink>
              </div>
            ) : (
              <button type="button" className="fp-btn primary" onClick={() => setConfirming(true)}>등록</button>
            )}
          </section>
        </aside>
      </div>

      {confirming && (
        <Modal title="BOM 등록" small onClose={() => setConfirming(false)}>
          <div className="ma-confirm">
            <dl>
              <div><dt>Feature</dt><dd>{item.featureId} {item.name} <span>v {item.version}</span></dd></div>
              <div><dt>Lifecycle</dt><dd>{item.lifecycle}</dd></div>
              <div><dt>BOM ID</dt><dd>{item.baselineId} → <b>{nextBaselineId}</b></dd></div>
            </dl>
            <p>BOM ID를 발급하고 BOM 목록에 반영합니다. Feature Lifecycle은 변경되지 않습니다.</p>
          </div>
          <div className="fp-modal-actions">
            <button type="button" className="fp-btn light" onClick={() => setConfirming(false)}>취소</button>
            <button type="button" className="fp-btn primary" onClick={() => { setConfirming(false); onRegister() }}>등록</button>
          </div>
        </Modal>
      )}
    </main>
  )
}
