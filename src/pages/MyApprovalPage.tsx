import { useLayoutEffect, useRef, useState } from 'react'
import { toDotDate } from '../domain/demoClock'
import { BomLink, Modal, Notice } from '../components/ui'
import type { Catalog } from '../domain/catalog'
import { initialCatalogs } from '../mocks/catalogFixtures'
import type { RegistryItem } from '../domain/registry'
import { approvalHistoryKeys, weeklyApprovals } from '../mocks/approvalFixtures'
import { approvalGateItems, formatGateDate } from '../mocks/gateRecordFixtures'
import { bomItems } from '../mocks/bomFixtures'
import { REGISTERED_DATE, createInitialRegistryItems } from '../mocks/registryFixtures'
import { FEATURE_USER, PRODUCT_USER } from '../mocks/userFixtures'
import { GateRecordBox, LifecycleHistoryTable, type GateFeature } from '../components/GateRecordPanel'

// MY APPROVAL: 내가 승인할 요청(NEW APPROVAL), 최근 승인(RECENT APPROVAL), 주간 승인 건수(WEEKLY APPROVAL).
// 2026-10-16 전달 이미지 기준. 헤더 메뉴에는 아직 넣지 않고 상단 사용자 메뉴에서 임시로 연다.

export type RecentApproval = { id: string; name: string; version: string; baselineId: string; owner: string; date: string; status: string }

// 시연 중 등록한 Feature·상품(데이터셋에 없는 항목)은 `New`로 표시한다.
const initialKeys = new Set(createInitialRegistryItems().map((item) => item.key))
const initialCatalogIds = new Set(initialCatalogs.map((catalog) => catalog.id))

type ApprovalCard = { kind: 'FEAT' | 'CAT'; key: string; id: string; version: string; name: string; requester: string; team: string; isNew: boolean }

export function MyApprovalPage({ requested, proposed, proposedCatalogs, catalogs, approvedInDemo, notice, onCloseNotice, onOpen, onOpenCatalog }: {
  requested: { kind: 'FEAT' | 'CAT'; key: string; date: string }[] // 승인 요청을 보낸 순서(최근이 앞): 이 순서로 카드 맨 앞에 둔다
  proposed: RegistryItem[] // Registry의 PROPOSED Feature(최근 등록이 앞)
  proposedCatalogs: Catalog[] // PROPOSED 상품(최근 등록이 앞)
  catalogs: Catalog[]
  approvedInDemo: (RecentApproval & { kind: 'FEAT' | 'CAT' })[] // 시연 중 승인한 건(최근이 앞)
  notice: string
  onCloseNotice: () => void
  onOpen: (key: string) => void
  onOpenCatalog: (id: string) => void
}) {
  const allCards: ApprovalCard[] = [
    ...proposedCatalogs.map((catalog) => ({ kind: 'CAT' as const, key: catalog.id, id: catalog.id, version: catalog.version, name: catalog.name, requester: PRODUCT_USER.name, team: PRODUCT_USER.team, isNew: !initialCatalogIds.has(catalog.id) })),
    ...proposed.map((item) => ({ kind: 'FEAT' as const, key: item.key, id: item.featureId, version: item.version, name: item.name, requester: FEATURE_USER.name, team: FEATURE_USER.team, isNew: !initialKeys.has(item.key) })),
  ]
  // NEW APPROVAL에는 실제로 승인 요청을 보낸 건만 보여 준다(PROPOSED라고 해서 승인 요청된 것은 아니다). 최근 요청이 앞.
  const cards = requested.flatMap((entry) => allCards.filter((card) => card.kind === entry.kind && card.key === entry.key))
  const pendingFeatures: GateFeature[] = cards
    .filter((card) => card.kind === 'FEAT')
    .map((card) => {
      const item = proposed.find((entry) => entry.key === card.key)
      return {
        key: card.key,
        id: card.id,
        version: card.version,
        name: card.name,
        requestedAt: requested.find((entry) => entry.kind === 'FEAT' && entry.key === card.key)?.date,
        country: item?.country,
        vehicleModel: item?.vehicleModel,
        trim: item?.trim,
        owner: item?.owner,
        lifecycle: item?.lifecycle ?? 'PROPOSED',
        registeredAt: item?.registeredAt,
      }
    })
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
  const weekly = weeklyApprovals.map((week, index) => (index === weeklyApprovals.length - 1 ? { ...week, feature: week.feature + approvedFeatures, catalog: week.catalog + approvedCatalogs } : week))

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

      <GateRecordBox features={pendingFeatures} onOpen={onOpen} />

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
export function ApprovalPanel({ item, requestedAt, onApprove }: {
  item: RegistryItem
  requestedAt?: string
  onApprove: () => void
}) {
  const [confirming, setConfirming] = useState(false)
  const proposed = item.lifecycle === 'PROPOSED'
  const hasBaseline = item.baselineId.startsWith('BL-')
  const gates = approvalGateItems(item.featureId, item.version, requestedAt)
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
                  {/* 체크 표시에 마우스를 올리거나(키보드 포커스) 하면 이 Gate가 무엇을 확인하는지(조건)를 보여 준다. */}
                  <span className={`${gate.tone === 'pass' ? 'ok' : 'ng'} ma-tip-anchor`} tabIndex={0} aria-label={`${gate.gateId} ${gate.gateName} ${gate.result}: ${gate.checks.join(', ')}`}>
                    {gate.tone === 'pass' ? '✓' : '!'}
                    <span className="ma-tip" role="tooltip">
                      <em>검증 주체: Topology</em>
                      <b>{gate.gateId} {gate.gateName} {gate.result === 'PASS' ? '통과' : gate.result}</b>
                      <ul>{gate.checks.map((check) => <li key={check}>{check}</li>)}</ul>
                      <small>판정일 {formatGateDate(gate.judgedAt)}</small>
                    </span>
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
            lifecycle: item.lifecycle,
            registeredAt: item.registeredAt,
          }}
          requestedAt={requestedAt}
          className="lh-approval-table"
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
