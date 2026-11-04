import type { ApprovalResultView } from '../domain/approvalResult'
import { useLayoutEffect, useRef } from 'react'
import { recentWeekLabels } from '../domain/demoClock'
import { BomLink, Breadcrumb, Notice } from '../components/ui'
import type { Catalog } from '../domain/catalog'
import { buildRecentApprovals, type ApprovalType, type RecentApproval } from '../domain/approvalHistory'
import { initialCatalogs } from '../mocks/catalogFixtures'
import type { RegistryItem } from '../domain/registry'
import type { ApprovalRequestKey } from '../adapters/approvalSync'
import { weeklyApprovals } from '../mocks/approvalFixtures'
import { approvalGateItems } from '../mocks/gateRecordFixtures'
import { createInitialRegistryItems } from '../mocks/registryFixtures'
import { FEATURE_USER, PERSONA_BY_ROLE, PRODUCT_USER, type UserPersona } from '../mocks/userFixtures'
import { CatalogApprovalReview } from '../components/CatalogApprovalReview'
import { FeatureApprovalReview } from '../components/FeatureApprovalReview'

// MY APPROVAL: 내가 승인할 요청(NEW APPROVAL), 최근 승인(RECENT APPROVAL), 주간 승인 건수(WEEKLY APPROVAL).
// 2026-10-16 전달 이미지 기준. Audit & Governance > Approvals 메뉴에서 연다.

// 시연 중 등록한 Feature·상품(데이터셋에 없는 항목)은 `New`로 표시한다.
const initialKeys = new Set(createInitialRegistryItems().map((item) => item.key))
const initialCatalogIds = new Set(initialCatalogs.map((catalog) => catalog.id))

type ApprovalCard = { kind: 'FEAT' | 'CAT'; type: ApprovalType; key: string; id: string; version: string; name: string; requester: string; team: string; date: string; isNew: boolean }

const KIND_LABEL = { FEAT: 'Feature', CAT: 'Catalog' } as const
const TYPE_LABEL: Record<ApprovalType, { label: string; target: string; short: string }> = {
  LIFECYCLE: { label: 'Lifecycle 승인', target: 'APPROVED', short: 'Lifecycle' },
  BOM: { label: 'BOM 승인', target: 'BOM 등록', short: 'BOM' },
}

export function MyApprovalPage({ requested, proposed, proposedCatalogs, catalogs, approvedInDemo, bomPending, notice, onCloseNotice, onOpen, onOpenCatalog, onOpenBom, onOpenRecent }: {
  requested: ApprovalRequestKey[] // 승인 요청을 보낸 순서(최근이 앞): 이 순서로 카드 맨 앞에 둔다
  proposed: RegistryItem[] // Registry의 PROPOSED Feature(최근 등록이 앞)
  proposedCatalogs: Catalog[] // PROPOSED 상품(최근 등록이 앞)
  catalogs: Catalog[]
  approvedInDemo: RecentApproval[] // 시연 중 승인한 건(최근이 앞)
  bomPending: RegistryItem[] // 정의 승인은 끝났지만 BOM ID가 아직 없는 Feature(BOM 승인 요청이 있으면 카드가 된다)
  notice: string
  onCloseNotice: () => void
  onOpen: (key: string) => void
  onOpenCatalog: (id: string) => void
  onOpenBom: (key: string) => void
  onOpenRecent: (row: RecentApproval) => void // RECENT APPROVAL 승인 항목의 Registry·Catalog 상세
}) {
  const allCards: ApprovalCard[] = [
    ...proposedCatalogs.map((catalog) => ({ kind: 'CAT' as const, type: 'LIFECYCLE' as const, key: catalog.id, id: catalog.id, version: catalog.version, name: catalog.name, requester: PRODUCT_USER.name, team: PRODUCT_USER.team, date: '', isNew: !initialCatalogIds.has(catalog.id) })),
    ...proposed.map((item) => ({ kind: 'FEAT' as const, type: 'LIFECYCLE' as const, key: item.key, id: item.featureId, version: item.version, name: item.name, requester: FEATURE_USER.name, team: FEATURE_USER.team, date: '', isNew: !initialKeys.has(item.key) })),
  ]
  // NEW APPROVAL에는 실제로 승인 요청을 보낸 건만 보여 준다(PROPOSED라고 해서 승인 요청된 것은 아니다). 최근 요청이 앞.
  // BOM 승인도 같은 규칙이다: 작성자가 BOM 요청을 보낸 Feature만 카드가 되고, 요청 순서대로 Lifecycle 승인과 섞어 보인다.
  const cards = requested.flatMap((entry): ApprovalCard[] => {
    if (entry.decision) return []
    if (entry.type === 'BOM') {
      const item = bomPending.find((candidate) => candidate.key === entry.key)
      return item
        ? [{
          kind: 'FEAT', type: 'BOM', key: item.key, id: item.featureId, version: item.version, name: item.name,
          requester: (entry.requester ? PERSONA_BY_ROLE[entry.requester] : FEATURE_USER).name, team: (entry.requester ? PERSONA_BY_ROLE[entry.requester] : FEATURE_USER).team, isNew: !initialKeys.has(item.key), date: entry.date,
        }]
        : []
    }
    const who = entry.requester ? PERSONA_BY_ROLE[entry.requester] : undefined
    return allCards.filter((card) => card.kind === entry.kind && card.key === entry.key).map((card) => ({ ...card, date: entry.date, ...(who ? { requester: who.name, team: who.team } : {}) }))
  })
  const lifecycleCount = cards.filter((card) => card.type === 'LIFECYCLE').length
  const bomCount = cards.length - lifecycleCount
  const openCard = (card: ApprovalCard) => {
    if (card.type === 'BOM') onOpenBom(card.key)
    else if (card.kind === 'CAT') onOpenCatalog(card.key)
    else onOpen(card.key)
  }
  // 카드 순서가 바뀌면(방금 요청한 건이 맨 앞) 카드 줄을 처음 위치로 돌려 첫 카드가 보이게 한다.
  const cardsRef = useRef<HTMLDivElement>(null)
  const firstCard = cards[0] ? `${cards[0].type}-${cards[0].kind}-${cards[0].key}` : ''
  useLayoutEffect(() => { cardsRef.current?.scrollTo({ left: 0 }) }, [firstCard])
  const recent = buildRecentApprovals(catalogs, approvedInDemo).slice(0, 6)
  const approvedRows = approvedInDemo.filter((row) => row.result !== 'REJECTED')
  const approvedFeatures = approvedRows.filter((row) => row.kind === 'FEAT').length
  const approvedCatalogs = approvedRows.length - approvedFeatures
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
            <button type="button" className={`ma-card ${card.type === 'BOM' ? 'bom' : 'lifecycle'}`} role="listitem" key={`${card.type}-${card.kind}-${card.key}`} onClick={() => openCard(card)} aria-label={`${card.id} ${card.name} ${TYPE_LABEL[card.type].label}`}>
              <span className="ma-card-top">
                <span className="ma-card-id">{card.id}<span className="ma-ver">v {card.version}</span></span>
                <span className="ma-card-badges">
                  {card.isNew && <span className="ma-new">New</span>}
                  <span className={`ma-kind ${card.kind.toLowerCase()}`}>{KIND_LABEL[card.kind]}</span>
                </span>
              </span>
              <span className="ma-card-name">{card.name}</span>
              <span className={`ma-type ${card.type.toLowerCase()}`}><span>{TYPE_LABEL[card.type].label}</span><b>{TYPE_LABEL[card.type].target}</b></span>
              <span className="ma-card-meta">
                <span className="ma-card-label">요청자</span><span className="ma-card-requester">{card.requester}<span>{card.team}</span></span>
                <span className="ma-card-label">요청일</span><span className="ma-card-date">{card.date}</span>
              </span>
            </button>
          ))}
        </div>
      ) : <div className="fp-card"><div className="fp-empty">받은 승인 요청이 없습니다. Registry 또는 Catalog 상세에서 `승인 요청`을 보내면 여기에 나타납니다.</div></div>}

      <div className="ma-bottom">
        <section>
          <h2 className="ma-title">RECENT APPROVAL</h2>
          <div className="ma-recent">
            <div className="ma-recent-head"><button type="button" className="ma-all" disabled title="전체 목록 화면은 아직 없습니다.">전체보기</button></div>
            <table className="ma-recent-table">
              <thead>
                <tr><th colSpan={3}>승인 항목</th><th>BOM ID</th><th>승인 종류</th><th>Status</th><th>처리일</th><th>결과</th></tr>
              </thead>
              <tbody>
                {recent.map((row, index) => (
                  <tr key={`${row.type}-${row.id}-${row.version}-${index}`}>
                    <td className="ma-recent-kind"><span className={`ma-kind ${row.kind.toLowerCase()}`}>{KIND_LABEL[row.kind]}</span></td>
                    <td className="ma-recent-item">
                      <button type="button" className="fp-feature-ref link" title={`${row.id} v${row.version} 상세로 이동`} onClick={() => onOpenRecent(row)}>
                        <span className="fp-feature-ref__id">{row.id}</span><span className="fp-feature-ref__ver">v{row.version}</span>
                      </button>
                    </td>
                    <td className="ma-recent-name" title={row.name}>{row.name}</td>
                    <td>{row.baselineId.startsWith('BL-') ? <BomLink baselineId={row.baselineId}>{row.baselineId}</BomLink> : '-'}</td>
                    <td><span className={`ma-step ${row.type.toLowerCase()}`}>{TYPE_LABEL[row.type].short}</span></td>
                    <td className="ma-status">{row.status}</td>
                    <td>{row.date}</td>
                    <td className={`ma-result${row.result === 'REJECTED' ? ' rejected' : ''}`}>
                      {row.result === 'REJECTED' ? '반려' : '승인'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="ma-side">
          <div className="ma-pending" aria-label="승인 대기 현황">
            <h3>승인 대기 현황</h3>
            <dl>
              <div><dt>전체</dt><dd>{cards.length}</dd></div>
              <div><dt>Lifecycle 승인</dt><dd>{lifecycleCount}</dd></div>
              <div><dt>BOM 승인</dt><dd>{bomCount}</dd></div>
            </dl>
          </div>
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
// PROPOSED → APPROVED로 전이한다. BOM ID 발급(BOM 승인)은 정의 승인과 별도의 승인 요청으로 진행한다.
// requestedAt: 승인 요청을 보낸 날. Gate 판정도 요청 때 이뤄진 것으로 보고 같은 날로 표시한다. 없으면 시연용 고정 값.
export function ApprovalPanel({ item, history, requester, requestedAt, onApprove, onReject, onOpenGateDetail }: {
  item: RegistryItem
  history?: ApprovalResultView[]
  requester?: UserPersona // 승인 요청을 보낸 계정
  requestedAt?: string
  onApprove: (reason: string) => void
  onReject: (reason: string) => void
  onOpenGateDetail?: (gateId: string) => void
}) {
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
    <section className="ma-approve ma-review-plain">
      <FeatureApprovalReview
        item={item}
        history={history}
        requestedAt={requestedAt}
        gates={gates}
        onOpenGateDetail={onOpenGateDetail}
        onApprove={onApprove}
        onReject={onReject}
        requester={requester}
      />
    </section>
  )
}

// Catalog 승인하기(상품 구성 승인, 승인자 시점). Catalog는 9 Gate를 다시 판정하지 않고, 선택한 구성 Feature의 상태로 구성 가능 여부를 확인한다
// (Control Plane 사양서 v0.2: 신규 구성에는 APPROVED~RELEASED Feature Version만 선택). 고객 출시 승인(RELEASED)은 별도 승인이라 여기서 하지 않는다.
export function CatalogApprovalPanel({ catalog, history, requestedAt, featureState, onOpenDetail, onApprove, onReject }: {
  catalog: Catalog
  history?: ApprovalResultView[]
  requestedAt?: string // 승인 요청을 보낸 날
  featureState: (featureId: string, fallback: string) => string // 구성 Feature의 현재 Lifecycle(시연 중 승인 반영)
  onOpenDetail?: () => void
  onApprove: (reason: string) => void
  onReject: (reason: string) => void
}) {
  const features = catalog.features.map((feature) => {
    const state = featureState(feature.id, feature.lifecycle)
    return { id: feature.id, name: feature.name, state }
  })
  return (
    <section className="ma-approve ma-review-plain">
      <CatalogApprovalReview
        catalog={catalog}
        history={history}
        requestedAt={requestedAt}
        features={features}
        onOpenDetail={onOpenDetail}
        onApprove={onApprove}
        onReject={onReject}
      />
    </section>
  )
}

// BOM 승인: 정의 승인 뒤 BOM ID가 없는 Feature의 BOM ID를 발급한다. Lifecycle 승인 화면과 같은 구성 요소를 쓴다.
export function BomApprovalView({ item, history, requester, requestedAt, bomRequestedAt, nextBaselineId, previousBaselineId, notice, onCloseNotice, onBack, onOpenGateDetail, onRegister, onReject }: {
  item: RegistryItem
  history?: ApprovalResultView[]
  requestedAt?: string // 정의 승인 요청일(Gate 판정일 기준)
  bomRequestedAt?: string // BOM 승인 요청일
  requester?: UserPersona // BOM 요청을 보낸 계정
  nextBaselineId: string
  previousBaselineId?: string // 같은 Feature의 이전 Baseline(확인 항목에 보인다)
  notice: string
  onCloseNotice: () => void
  onBack: () => void
  onOpenGateDetail?: (gateId: string) => void
  onRegister: (reason: string) => void
  onReject: (reason: string) => void
}) {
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
    <main className="fp-main narrow">
      <Breadcrumb onBack={onBack} items={[{ label: '승인 마스터', onClick: onBack }, { label: '승인 마스터 상세' }]} />
      <Notice message={notice} onClose={onCloseNotice} />
      <section className="ma-approve ma-review-plain">
        <FeatureApprovalReview
          variant="bom"
          item={item}
          history={history}
          requestedAt={requestedAt}
          summaryRequestedAt={bomRequestedAt}
          gates={gates}
          nextBaselineId={nextBaselineId}
          previousBaselineId={previousBaselineId}
          onOpenGateDetail={onOpenGateDetail}
          onApprove={onRegister}
          onReject={onReject}
          requester={requester}
        />
      </section>
    </main>
  )
}
