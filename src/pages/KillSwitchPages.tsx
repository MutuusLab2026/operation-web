import { useMemo, useState } from 'react'
import { todayText } from '../domain/demoClock'
import { BomLink, Breadcrumb, FeatureVersionLink, KeyValue, Notice, SearchGlyph, TagChips } from '../components/ui'
import { DEMO_BASELINE_ID, DEMO_FEATURE_ID, relationTargetVersion } from '../mocks/registryFixtures'
import type { Catalog } from '../domain/catalog'
import {
  KILL_STEPS, isKillAwaitingApproval, isKillRequested, killStepProgress,
  type KillItem, type KillRisk, type KillSwitchState,
} from '../domain/killSwitch'
import type { BomItem } from '../domain/bom'
import {
  KILL_APPROVER_DEPT_LABEL, KILL_APPROVER_OPTIONS, KILL_DEFAULT_ACTION, KILL_SWITCH_MONTH_DIFF,
  KILL_SWITCH_MONTH_DONE, killDetails, killObservationPeriod, killProgress, killProgressTime, killSwitchMonthLabel,
} from '../mocks/killSwitchFixtures'

const RISK_COLOR: Record<KillRisk, string> = { 긴급: '#f0605d', 높음: '#ffcf54', 낮음: '#9ec0f7' }

const RiskLabel = ({ risk }: { risk: KillRisk }) => (
  <span className="ks-risk"><i style={{ background: RISK_COLOR[risk] }} />{risk}</span>
)

const WarnIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 21 19H3Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M12 10v4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /><circle cx="12" cy="16.6" r="1.05" fill="currentColor" /></svg>
)
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="11.5" cy="11.5" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="m14 14 2.5 2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
)
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="m8.5 12.2 2.4 2.4 4.6-4.8" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" /></svg>
)
const Chevron = () => <span className="ks-chev" aria-hidden="true">›</span>

// ---------- 메인 ----------
const DATE_FILTERS = [
  { value: '', label: '요청 날짜' },
  { value: 'today', label: '오늘' },
  { value: '7', label: '최근 7일' },
  { value: '30', label: '최근 30일' },
] as const

const RISK_VIEWS = ['전체', 'Feature 이상 감지', '담당자 검토', '배포 완료'] as const
type RiskView = (typeof RISK_VIEWS)[number]

const matchesRiskView = (item: KillItem, view: RiskView) => {
  if (view === '전체') return true
  if (view === 'Feature 이상 감지') return item.status === '이상 감지'
  if (view === '담당자 검토') return isKillAwaitingApproval(item)
  return item.status === '배포 완료'
}

const daysBefore = (date: string, days: number) => {
  const [y, m, d] = date.split('-').map(Number)
  const value = new Date(y, m - 1, d - days)
  return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}`
}

function RiskDonut({ items }: { items: KillItem[] }) {
  const distribution = useMemo(
    () => (['긴급', '높음', '낮음'] as KillRisk[]).map((risk) => ({ risk, count: items.filter((item) => item.risk === risk).length })),
    [items],
  )
  const total = distribution.reduce((sum, entry) => sum + entry.count, 0)
  const radius = 54
  const circumference = 2 * Math.PI * radius
  // 각 구간의 길이와 시작 위치(앞 구간 길이의 합). 원은 디자인처럼 위쪽부터 높음 → 긴급 → 낮음 순으로 그린다.
  const drawOrder: KillRisk[] = ['높음', '긴급', '낮음']
  const ordered = drawOrder.map((risk) => distribution.find((entry) => entry.risk === risk)).filter((entry) => entry !== undefined)
  const segments = total === 0 ? [] : ordered.map((entry, index) => ({
    entry,
    length: (entry.count / total) * circumference,
    start: ordered.slice(0, index).reduce((sum, prev) => sum + (prev.count / total) * circumference, 0),
  }))
  return (
    <div className="ks-donut">
      <svg viewBox="0 0 160 160" role="img" aria-label={`위험도 분포 ${total}건`}>
        {segments.map(({ entry, length, start }) => (
          <circle key={entry.risk} cx="80" cy="80" r={radius} fill="none" stroke={RISK_COLOR[entry.risk]} strokeWidth="32"
            strokeDasharray={`${length} ${circumference - length}`} strokeDashoffset={-start} transform="rotate(-90 80 80)" />
        ))}
        <text x="80" y="72" className="ks-donut-label">Total</text>
        <text x="80" y="98" className="ks-donut-total">{total}</text>
      </svg>
      <ul className="ks-legend">
        {distribution.map((entry) => (
          <li key={entry.risk}><i style={{ background: RISK_COLOR[entry.risk] }} /><span>{entry.risk}</span><b>{entry.count}건({total ? Math.round((entry.count / total) * 100) : 0}%)</b></li>
        ))}
      </ul>
    </div>
  )
}

// featureOf: Feature ID로 BOM 정보를 찾는다. 시연 중 등록한 Feature는 Registry의 현재 값을 BOM 형태로 돌려준다.
export type FeatureLookup = (featureId: string) => BomItem | undefined

export function KillSwitchMainPage({ state, featureOf, notice, onCloseNotice, onOpen }: {
  state: KillSwitchState
  featureOf: FeatureLookup
  notice: string
  onCloseNotice: () => void
  onOpen: (key: string) => void
}) {
  const anomalies = state.items.filter((item) => !isKillRequested(item))
  const requests = state.items.filter(isKillRequested).sort((left, right) => (right.requestedAt ?? '').localeCompare(left.requestedAt ?? ''))
  const awaiting = requests.filter(isKillAwaitingApproval).length
  const [query, setQuery] = useState('')
  const [risk, setRisk] = useState('')
  const [date, setDate] = useState('')
  const [status, setStatus] = useState('')
  const [riskView, setRiskView] = useState<RiskView>('전체')
  const riskItems = useMemo(() => state.items.filter((item) => matchesRiskView(item, riskView)), [state.items, riskView])

  const visibleRequests = useMemo(() => {
    const text = query.trim().toLowerCase()
    const today = todayText()
    const since = date === 'today' ? today : date ? daysBefore(today, Number(date)) : ''
    return requests.filter((item) => {
      const feature = featureOf(item.featureId)
      return (!text || [item.featureId, feature?.baselineId ?? '', feature?.featureName ?? ''].join(' ').toLowerCase().includes(text))
        && (!risk || item.risk === risk)
        && (!status || item.status === status)
        && (!since || (item.requestedAt ?? '') >= since)
    })
  }, [requests, featureOf, query, risk, date, status])

  return (
    <main className="fp-main ks2">
      <Notice message={notice} onClose={onCloseNotice} />
      <h1 className="ks-page-title">Kill Switch</h1>

      <div className="ks-stats">
        <div className="ks-stat">
          <span className="ks-stat-icon danger"><WarnIcon /></span>
          <div><div className="label">new</div><div className="title">이상 감지</div><div className="sub">Kill Switch 요청 전</div></div>
          <div className={`num${anomalies.length ? ' danger' : ''}`}>{anomalies.length}{anomalies.length > 0 && <span aria-hidden="true"> ↑</span>}</div>
        </div>
        <div className="ks-stat">
          <span className="ks-stat-icon info"><SearchIcon /></span>
          <div><div className="label">In Progress</div><div className="title">검토 중인 요청</div><div className="sub">검토·배포 준비 단계의 요청</div></div>
          <div className="num">{awaiting}</div>
        </div>
        <div className="ks-stat">
          <span className="ks-stat-icon ok"><CheckIcon /></span>
          <div><div className="label">{killSwitchMonthLabel()}</div><div className="title">Kill Switch 완료</div><div className="sub">전월 대비 <b className="ok">{KILL_SWITCH_MONTH_DIFF.count}</b>건 {KILL_SWITCH_MONTH_DIFF.direction}</div></div>
          <div className="num">{KILL_SWITCH_MONTH_DONE}</div>
        </div>
      </div>

      <div className="ks-grid">
        <div className="ks-col">
          <section className="ks-card">
            <h2>Feature 이상 감지 <span className="ks-count">{anomalies.length}건</span></h2>
            <table className="ks-table">
              <thead><tr><th>Feature ID</th><th>Feature 명</th><th>위험도</th><th>감지 시각</th><th>상태</th><th aria-label="상세" /></tr></thead>
              <tbody>
                {anomalies.map((item) => (
                  <tr key={item.key} className="clickable" onClick={() => onOpen(item.key)}>
                    <td>{item.featureId}</td><td>{featureOf(item.featureId)?.featureName ?? '-'}</td><td><RiskLabel risk={item.risk} /></td>
                    <td>{item.detectedAt}</td><td className="ks-status">{item.status}</td>
                    <td><button type="button" className="ks-chev-btn" aria-label={`${item.featureId} 이상 감지 상세 보기`} onClick={(event) => { event.stopPropagation(); onOpen(item.key) }}><Chevron /></button></td>
                  </tr>
                ))}
                {!anomalies.length && <tr><td colSpan={6} className="ks-empty">감지된 이상이 없습니다.</td></tr>}
              </tbody>
            </table>
          </section>

          <section className="ks-card">
            <h2>Kill Switch 요청 현황</h2>
            <div className="ks-filters">
              <label className="ks-search">
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Feature/BOM ID, 명칭 검색" aria-label="Kill Switch 요청 현황 검색" />
                <span aria-hidden="true"><SearchGlyph /></span>
              </label>
              <select className="ks-select" value={risk} onChange={(event) => setRisk(event.target.value)} aria-label="위험도">
                <option value="">위험도 전체</option>{(['긴급', '높음', '낮음'] as const).map((value) => <option key={value}>{value}</option>)}
              </select>
              <select className="ks-select" value={date} onChange={(event) => setDate(event.target.value)} aria-label="요청 날짜">
                {DATE_FILTERS.map((entry) => <option key={entry.value} value={entry.value}>{entry.label}</option>)}
              </select>
              <select className="ks-select" value={status} onChange={(event) => setStatus(event.target.value)} aria-label="상태">
                <option value="">상태 전체</option>{KILL_STEPS.slice(1).map((value) => <option key={value}>{value}</option>)}
              </select>
            </div>
            <table className="ks-table">
              <thead><tr><th>Feature ID</th><th>Feature 명</th><th>위험도</th><th>승인자</th><th>요청 날짜</th><th>상태</th><th aria-label="상세" /></tr></thead>
              <tbody>
                {visibleRequests.map((item) => (
                  <tr key={item.key} className="clickable" onClick={() => onOpen(item.key)}>
                    <td>{item.featureId}</td><td>{featureOf(item.featureId)?.featureName ?? '-'}</td><td><RiskLabel risk={item.risk} /></td>
                    <td className="muted">{item.approver ?? item.approverDept}</td><td>{item.requestedAt}</td><td className="ks-status">{item.status}</td>
                    <td><button type="button" className="ks-chev-btn" aria-label={`${item.featureId} Kill Switch 진행 상세 보기`} onClick={(event) => { event.stopPropagation(); onOpen(item.key) }}><Chevron /></button></td>
                  </tr>
                ))}
                {!visibleRequests.length && <tr><td colSpan={7} className="ks-empty">{requests.length ? '조건에 해당하는 요청이 없습니다.' : 'Kill Switch 요청이 없습니다.'}</td></tr>}
              </tbody>
            </table>
          </section>
        </div>

        <section className="ks-card ks-side">
          <h2>Kill Switch 배포 중</h2>
          <div className="ks-time">{killProgressTime()} <span aria-hidden="true">⟳</span></div>
          <div className="ks-progress-box">
            {killProgress.map((row) => (
              <div className="ks-progress" key={row.featureId}>
                <div className="id">{row.featureId}</div>
                <div className="row">
                  <div className="track" role="progressbar" aria-label={`${row.featureId} 배포 진행률`} aria-valuenow={row.percent} aria-valuemin={0} aria-valuemax={100}><div className="fill" style={{ width: `${row.percent}%` }} /></div>
                  <div className="pct">{row.percent}%</div>
                </div>
                <div className="vin">{row.done.toLocaleString('en-US')} / {row.total.toLocaleString('en-US')} VIN</div>
              </div>
            ))}
          </div>
          <div className="ks-divider" />
          <div className="ks-side-head">
            <h2>위험도 분포</h2>
            <select className="ks-select plain" aria-label="위험도 분포 필터" value={riskView} onChange={(event) => setRiskView(event.target.value as RiskView)}>
              {RISK_VIEWS.map((view) => <option key={view} value={view}>{view}</option>)}
            </select>
          </div>
          <RiskDonut items={riskItems} />
        </section>
      </div>
    </main>
  )
}

// ---------- Feature 이상 감지 상세 ----------
// 진행 현황은 요청 후 `담당자 검토`에서 멈춘다. 이후 단계(배포 준비~배포 완료)는 발표자가 말로 설명한다(운영자 결정, 2026-10-15).
function KillStepper({ status }: { status: KillItem['status'] }) {
  const { done, current } = killStepProgress(status)
  return (
    <div className="ks-stepper-box">
      <h2>Kill Switch 진행 현황</h2>
      <ol className="ks-stepper">
        {KILL_STEPS.map((step, index) => {
          const state = index < done ? 'done' : index === current ? 'current' : 'todo'
          return (
            // 다음 단계로 이어지는 선: 진행 중인 단계(없으면 마지막 끝난 단계)까지 파랗게
            <li key={step} className={`ks-step ${state}${index + 1 <= (current >= 0 ? current : done - 1) ? ' line-done' : ''}`} aria-current={state === 'current' ? 'step' : undefined}>
              <span className="dot" aria-hidden="true">{state === 'done' ? '✓' : ''}</span>
              <span className="label">{step}</span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function ConfirmKillModal({ target, approval, action, onCancel, onConfirm }: { target: string; approval: string; action: string; onCancel: () => void; onConfirm: () => void }) {
  return (
    <div className="fp-backdrop" role="presentation" onClick={onCancel}>
      <div className="ks-confirm" role="dialog" aria-modal="true" aria-label="Kill Switch 승인 요청 확인" onClick={(event) => event.stopPropagation()}>
        <h2>Kill Switch 승인 요청을 하시겠습니까?</h2>
        <table className="ks-confirm-table">
          <tbody>
            <tr><th>요청 대상</th><td>{target}</td></tr>
            <tr><th>승인 담당</th><td>{approval}</td></tr>
            <tr><th>요청 조치</th><td>{action}</td></tr>
          </tbody>
        </table>
        <button type="button" className="ks-confirm-btn" onClick={onConfirm}>확인</button>
        <button type="button" className="ks-confirm-cancel" onClick={onCancel}>취소</button>
      </div>
    </div>
  )
}

export function KillSwitchDetailPage({ item, featureOf, featureApprover, featureRegisteredAt, catalogs, notice, onCloseNotice, onBack, onSubmit }: {
  item: KillItem
  featureRegisteredAt?: string // Feature 등록일(YYYY-MM-DD). 관측 기간의 시작일이 이보다 앞서지 않게 한다
  featureOf: FeatureLookup
  featureApprover: string // Feature 상세 정보의 승인자(시연 중 등록한 Feature는 Registry 승인자)
  catalogs: Catalog[]
  notice: string
  onCloseNotice: () => void
  onBack: () => void
  onSubmit: (approver: string) => void // 확인 팝업의 `확인`: 요청 상태로 바꾸고 RC카(→ IVI 정차 안내)에 kill을 보낸다
}) {
  const feature = featureOf(item.featureId)
  const detail = killDetails[item.featureId]
  const catalogIds = catalogs.filter((catalog) => catalog.features.some((entry) => entry.id === item.featureId)).map((catalog) => catalog.id)
  const requested = isKillRequested(item)
  const [approver, setApprover] = useState('')
  const [confirming, setConfirming] = useState(false)
  const dept = KILL_APPROVER_DEPT_LABEL

  return (
    <main className="fp-main narrow ks2-detail">
      <Breadcrumb onBack={onBack} items={[{ label: 'Kill Switch', onClick: onBack }, { label: 'Feature 이상 감지 상세' }]} />
      <Notice message={notice} onClose={onCloseNotice} />
      <div className="fp-detail-box">
        <h1 className="fp-detail-id">{item.featureId}</h1>
        <p className="fp-detail-name">{feature?.featureName ?? '-'}</p>
        <p className="fp-detail-desc">{feature?.featureDescription ?? ''}</p>
        <KillStepper status={item.status} />
        <div className="ks-detail-rule" />

        <div className="ks-detail-grid">
          <div className="ks-col">
            <section className="fp-card">
              <h2 className="fp-card-title">Feature 상세 정보</h2>
              <dl className="fp-kv">
                <KeyValue label="Feature 버전">{feature?.version ?? '-'}</KeyValue>
                {/* 시연 Feature는 BOM이 발급되기 전에도 발급될 BOM ID를 보인다(링크처럼 보이기만 하고 동작하지 않는다) */}
                <KeyValue label="BOM ID">
                  {feature?.baselineId || item.featureId !== DEMO_FEATURE_ID
                    ? <BomLink baselineId={feature?.baselineId}>{feature?.baselineId ?? '-'}</BomLink>
                    : <span className="fp-kv-link">{DEMO_BASELINE_ID}</span>}
                </KeyValue>
                <KeyValue label="Owner">{feature?.owner ?? '-'}</KeyValue>
                <KeyValue label="Tag"><TagChips tags={feature?.tags ?? []} /></KeyValue>
                {/* 표기만 RELEASED로 보인다(임시 처리, docs/scenario-map.md 미결정 사항) */}
                <KeyValue label="Lifecycle">RELEASED</KeyValue>
                <KeyValue label="승인자">{featureApprover}</KeyValue>
                <KeyValue label="ASIL">{feature?.asil ?? '-'}</KeyValue>
              </dl>
            </section>

            <section className="fp-card">
              <h2 className="fp-card-title">이상 감지 사유</h2>
              {detail ? (
                <>
                  <div className="ks-reason">{detail.reason.map((line) => <p key={line}>{line}</p>)}</div>
                  <table className="ks-facts"><tbody>{detail.facts.map(([label, value]) => <tr key={label}><th>{label}</th><td>{value}</td></tr>)}</tbody></table>
                </>
              ) : <p className="ks-none">이상 감지 사유가 아직 등록되지 않았습니다.</p>}
            </section>

            <section className="fp-card">
              <h2 className="fp-card-title">영향도</h2>
              <dl className="fp-kv">
                <KeyValue label="Topology" column>
                  {feature?.relations.length ? feature.relations.map((relation) => <span key={`${relation.type}-${relation.targetFeatureId}`}>{relation.type} → <FeatureVersionLink featureId={relation.targetFeatureId} version={relationTargetVersion(relation)} /></span>) : <span>의존관계 없음</span>}
                </KeyValue>
                <KeyValue label="Catalog" column>{catalogIds.length ? catalogIds.map((id) => <span key={id}>{id}</span>) : <span>-</span>}</KeyValue>
                <KeyValue label="이상 확인 차량">{detail?.affectedVehicles ?? '-'}</KeyValue>
                <KeyValue label="잠재 영향 차량">{detail?.potentialVehicles ?? '-'}</KeyValue>
              </dl>
            </section>

            <section className="fp-card">
              <h2 className="fp-card-title">관측 범위 및 검토 상태</h2>
              <dl className="fp-kv">
                {detail ? detail.observation.map(([label, value]) => <KeyValue key={label} label={label}>{label === '관측 기간' ? killObservationPeriod(featureRegisteredAt) : value}</KeyValue>) : <KeyValue label="관측 정보">-</KeyValue>}
              </dl>
            </section>
          </div>

          <section className="fp-card ks-approval">
            <h2>승인 요청</h2>
            <dl className="fp-kv">
              <KeyValue label="승인 담당 부서">{dept}</KeyValue>
              <KeyValue label="승인자">
                {requested
                  ? (item.approver ?? '-')
                  : (
                    <select className="ks-select" value={approver} onChange={(event) => setApprover(event.target.value)} aria-label="승인자">
                      <option value="">선택해주세요</option>{KILL_APPROVER_OPTIONS.map((name) => <option key={name}>{name}</option>)}
                    </select>
                  )}
              </KeyValue>
            </dl>
            <div className="ks-approval-rule" />
            {requested
              ? <button type="button" className="fp-btn block ks-done-btn" disabled>Kill Switch 요청 완료</button>
              : <button type="button" className="fp-btn primary block" disabled={!approver} onClick={() => setConfirming(true)}>Kill Switch 요청</button>}
            {!requested && !approver && <p className="ks-hint">승인자를 선택하면 요청할 수 있습니다.</p>}
          </section>
        </div>
      </div>

      {confirming && (
        <ConfirmKillModal
          target={[item.featureId, feature?.baselineId].filter(Boolean).join(', ')}
          approval={`${dept.replace(' ', '')}, ${approver}`}
          action={detail?.action ?? KILL_DEFAULT_ACTION}
          onCancel={() => setConfirming(false)}
          onConfirm={() => { setConfirming(false); onSubmit(approver) }}
        />
      )}
    </main>
  )
}
