import { useEffect, useRef, useState, type ReactNode } from 'react'
import { nowText } from '../domain/demoClock'
import { cacheGateEvidenceRun, cachedEvidenceRunsFor, type EvidenceDraft, type EvidenceRun } from '../domain/gateEvidence'
import { requiredPropertyRows } from '../domain/gateProperties'
import { RequirementLinkSummary } from './RequirementLinkPicker'
import { Breadcrumb, Modal, TagChips } from './ui'
import type { RequirementLink } from '../domain/requirement'
import type { RegistryRelation, RegistrySw } from '../domain/registry'
import { upgPartName } from '../mocks/figmaFixtures'
import { relationTargetVersion } from '../mocks/registryFixtures'
import { RejectModal } from './ApprovalDecision'
import { upgVcScopeStatus, type UpgVcScopeStatus } from '../mocks/upgVcScopeFixtures'
import { FEATURE_USER, type UserPersona } from '../mocks/userFixtures'
import {
  GATE_CRITERIA,
  basisItemsFor,
  buildLifecycleHistory,
  formatGateDate,
  type GateView,
  type LifecycleHistoryGroup,
} from '../mocks/gateRecordFixtures'
import type { GateBasisItem } from '../mocks/gateRecordDataset'
import type { GateFeature } from './GateRecordPanel'

// 이 화면은 Gate 판정 정보뿐 아니라 Feature 속성 원문도 함께 보여 준다.
export type WorkspaceFeature = GateFeature & {
  registrant?: string
  registrantTeam?: string
  approver?: string
  baselineId?: string
  tags?: string[]
  controlPoints?: string[]
  relations?: RegistryRelation[]
  requirementLinks?: RequirementLink[]
  sw?: RegistrySw[]
}

type GateBucket = {
  group: LifecycleHistoryGroup
  key: string
  gateId: string
  gateName: string
  records: GateView[]
  latest: GateView
}

type EvidenceMeta = {
  types: string[]
  sources: string[]
  accept: string
  hint: string
}

// Gate별로 사람이 준비해야 하는 증거의 종류와 입력 경로를 구분한다.
// 최종 판정은 이 입력을 받은 뒤 Topology가 수행한다.
const GATE_EVIDENCE_META: Record<string, EvidenceMeta> = {
  G4: {
    types: ['Control Point 설정표', 'Safe Default·Rollback 계획'],
    sources: ['Control Plane', 'PLM'],
    accept: '.pdf,.xlsx,.csv,.json',
    hint: 'Control Point별 Safe Default와 차단·복구 구성 증거를 등록합니다.',
  },
  G5: {
    types: ['시험 결과 보고서', '시험 로그·증적'],
    sources: ['시험관리', '직접 업로드'],
    accept: '.pdf,.xlsx,.csv,.zip,.mp4',
    hint: '시험 결과, 필수 Test Case 수행 증거, HW/SW 형상 자료를 등록합니다.',
  },
  G6: {
    types: ['SBOM', 'Function ID 매핑표'],
    sources: ['협력사 포털', 'SBOM 저장소'],
    accept: '.pdf,.xlsx,.csv,.json',
    hint: 'SBOM과 Function ID·SW 형상 매핑 자료를 등록합니다.',
  },
  G7: {
    types: ['안전·보안 검토서', '안전 시험 결과', '안전 요구 추적표', '실패 시 동작 검증 결과'],
    sources: ['안전관리', '보안관리'],
    accept: '.pdf,.xlsx,.csv',
    hint: 'ASIL 등급, 안전 요구 추적, 안전 시험, 실패 시 동작 검증, 안전·보안 검토 결과를 확인할 수 있는 증거를 등록합니다.',
  },
  G8: {
    types: ['OTA 패키지·서명 검증서', 'Rollback 계획'],
    sources: ['OTA 시스템', '릴리스관리'],
    accept: '.pdf,.xlsx,.csv,.zip',
    hint: '대상 차량, 서명·무결성, 복구 수단을 확인할 수 있는 자료를 등록합니다.',
  },
  G9: {
    types: ['운영·감사 계획서', '관측·경보 설정서'],
    sources: ['운영시스템', '감사로그'],
    accept: '.pdf,.xlsx,.csv',
    hint: '감사 기록, 관측 지표, 경보와 운영 대응 계획을 등록합니다.',
  },
}

const GATE_SUBTITLES: Record<string, string> = {
  G1: 'Feature ID, Owner, 필수 속성 입력이 완료되었는지 확인합니다.',
  G2: '유효한 상위 요구사항이 최소 1건 연결되었는지 확인합니다.',
  G3: '대상 차량 사양이 UPG-VC 적용 범위에 포함되는지 확인합니다.',
  G4: '모든 Control Point에 안전 기본값과 차단·복구 수단이 준비되었는지 확인합니다.',
  G5: '시험 증거, 필수 Test Case, HW/SW 형상 일치 여부를 확인합니다.',
  G6: 'SBOM 제출과 Function ID 매핑 완료 여부를 확인합니다.',
  G7: '등급별 필수 검증과 안전·보안 검토 근거를 확인합니다.',
  G8: 'OTA 대상 적합성, 무결성, 복구 수단을 확인합니다.',
  G9: '감사 기록 완결성과 운영 대응 준비 상태를 확인합니다.',
}

const GATE_PASS_CONDITIONS: Record<string, string[]> = {
  G1: ['Feature ID + Version 유일', 'Owner 지정', '필수 속성 입력 완료'],
  G2: ['유효한 상위 요구사항 최소 1건 연결'],
  G3: ['차량 사양이 UPG-VC 적용 범위에 포함'],
  G4: ['모든 Control Point에 안전 기본값과 차단·복구 수단 준비'],
  G5: ['시험 증거 최소 1건', '필수 Test Case 누락 없음', 'HW/SW 형상 일치'],
  G6: ['SBOM 제출', 'Function ID 매핑 100%'],
  G7: ['등급별 필수 검증 완료', '안전·보안 검토 근거 확인'],
  G8: ['대상 적합', '무결성 확인', '복구 확인'],
  G9: ['감사 기록 완결성', '운영 대응 준비'],
}

const GATE_FAIL_CONDITIONS: Record<string, string[]> = {
  G1: ['중복 ID', 'Owner 미지정', '필수값 누락'],
  G2: ['상위 요구사항 연결 누락'],
  G3: ['적용 불가 차량·트림', '관계 충돌'],
  G4: ['안전 기본값 누락', '복구 수단 미비', '차단 설정 누락'],
  G5: ['시험 증거 누락', '필수 Test Case 미수행', 'HW/SW 형상 불일치'],
  G6: ['SBOM 미제출', 'Function ID 매핑 누락'],
  G7: ['필수 검증 미완료', '안전 요구 추적 단절', '안전·보안 근거 미확인'],
  G8: ['OTA 대상 부적합', '무결성 확인 실패', '복구 수단 미비'],
  G9: ['감사 기록 누락', '운영 대응 준비 미비'],
}

// G1~G3은 Feature 상세에 이미 입력된 속성·연결값 자체가 판정 근거다.
// 별도 증거를 받지 않고 Topology에 재검증을 요청한다.
const ATTRIBUTE_GATE_IDS = new Set(['G1', 'G2', 'G3'])
const isAttributeGate = (gateId: string) => ATTRIBUTE_GATE_IDS.has(gateId)

// G1의 필수 속성 목록은 게이트 판정 근거(basisItemsFor)와 같은 정의를 쓴다.
// Feature ID는 'Feature ID + Version 유일'에서 별도 확인하므로 이 표에서는 제외한다.
const propertyRowsFor = (feature: GateFeature) =>
  requiredPropertyRows(feature).map((row) => ({
    key: row.key,
    label: row.label,
    value: row.value,
    verdict: row.filled ? '입력 완료' : '미입력',
    ok: row.filled,
  }))

const lifecycleStateOf = (value?: string) => {
  if (value === 'PROPOSED' || value === 'APPROVED' || value === 'DEVELOPING' || value === 'VERIFIED' || value === 'RELEASED' || value === 'DEPRECATED' || value === 'RETIRED') return value
  return 'PROPOSED'
}

const criteriaOf = (gate: GateView) => {
  if (gate.basisItems?.length) return gate.basisItems.map((item) => item.criterion)
  if (gate.checks?.length) return gate.checks
  return [GATE_CRITERIA[gate.gateId] ?? '판정 기준 없음']
}

// 사람이 등록한 증거를 기준으로 Topology가 새 Gate Record를 발급한 상태를 만든다.
// 기준 문장은 Gate별 Pass 조건과 1:1로 유지하고, 확인값에는 등록 증거만 연결한다.
const evidenceGateOf = (gate: GateView, run: EvidenceRun, feature: WorkspaceFeature): GateView => {
  const reference = run.reference || run.files.join(', ') || run.evidenceType
  const basisItems: ReturnType<typeof basisItemsFor> = isAttributeGate(gate.gateId)
    ? basisItemsFor(feature.id, feature.version, gate.gateId, {
      owner: feature.owner,
      name: feature.name,
      description: feature.description,
      asil: feature.asil,
      country: feature.country,
      vehicleModel: feature.vehicleModel,
      trim: feature.trim,
      requirementId: requirementsOf(feature).map((row) => row.id).join(', ') || feature.requirementId,
      hwVcs: feature.hwVcs,
    })
    : (GATE_PASS_CONDITIONS[gate.gateId] ?? criteriaOf(gate)).map((criterion) => ({
      criterion,
      value: `${run.evidenceRef} · ${reference}`,
      pass: 'Topology 확인',
    }))
  return {
    ...gate,
    id: run.evidenceRef.replace(/^DEMO-EV-/, 'GR-'),
    inputResult: 'PASS',
    result: 'PASS',
    tone: 'pass',
    basis: basisItems.map((item) => `${item.criterion}: ${(item.value ?? (item.values ?? []).join(', ')) || '-'}${item.pass ? ` (${item.pass})` : ''}`).join(' / '),
    basisItems,
    evidenceRef: run.evidenceRef,
    judgedAt: run.judgedAt || run.submittedAt,
    transitionNote: '등록 증거와 Gate 기준을 Topology가 대조해 판정했습니다.',
  }
}

const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2.2 6.1 4.8 8.7 9.8 3.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const ChevronIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path d="m2.5 4.5 3.5 3.5 3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

function GateAxis({ buckets, selectedKey, onSelect }: { buckets: GateBucket[]; selectedKey: string; onSelect: (key: string) => void }) {
  const selectedIndex = Math.max(0, buckets.findIndex((bucket) => bucket.key === selectedKey))
  const progress = buckets.length > 1 ? selectedIndex / (buckets.length - 1) : 0
  return (
    <section className="lgw-lifecycle-block" aria-label="Gate 진행">
      <div className="lgw-lifecycle-wrap">
        <div className="lgw-life-track" aria-hidden="true"><span style={{ width: `${progress * 100}%` }} /></div>
        <ol className="lgw-lifecycle">
          {buckets.map((bucket, index) => {
            const passed = bucket.latest.result === 'PASS'
            const selected = bucket.key === selectedKey
            return (
              <li key={bucket.key} className={`lgw-life-step${passed ? ' reached' : ''}${selected ? ' active' : ''}`}>
                <button
                  type="button"
                  className="lgw-life-node"
                  onClick={() => onSelect(bucket.key)}
                  aria-label={`Gate ${index + 1} ${bucket.gateName}`}
                  aria-current={selected ? 'true' : undefined}
                >
                  {passed ? <CheckIcon /> : selected ? <span className="lgw-life-current-dot" /> : index + 1}
                </button>
                <span className="lgw-life-copy">
                  <span className="lgw-life-title">Gate {index + 1}</span>
                </span>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

function PropRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="lgw-prop-row">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

export function FeatureProperties({ feature, open, onToggle }: { feature: WorkspaceFeature; open: boolean; onToggle: () => void }) {
  const [tab, setTab] = useState<'SW' | 'HW'>('SW')
  const tags = feature.tags ?? []
  const controlPoints = feature.controlPoints ?? []
  const relations = feature.relations ?? []
  const sw = feature.sw ?? []
  const hwVcs = feature.hwVcs ?? []

  return (
    <section className="lgw-props">
      {!open && (
        <button type="button" className="lgw-props-open" aria-expanded={false} onClick={onToggle}>
          Feature 속성 <span className="lgw-props-chev"><ChevronIcon /></span>
        </button>
      )}
      {open && (
        <div className="lgw-props-body">
          <div className="lgw-props-grid">
            <section className="lgw-prop-card">
              <h4>상세 정보</h4>
              <dl>
                <PropRow label="Feature 버전">{feature.version || '-'}</PropRow>
                <PropRow label="BOM ID">
                  {feature.baselineId?.startsWith('BL-')
                    ? <span className="mono">{feature.baselineId}</span>
                    : feature.baselineId === '미발급'
                      ? <span className="rg-baseline-pending">승인 대기</span>
                      : feature.baselineId || '-'}
                </PropRow>
                <PropRow label="Owner">{feature.owner || '-'}</PropRow>
                <PropRow label="Tag">
                  <span className="chips"><TagChips tags={tags} /></span>
                </PropRow>
                <PropRow label="Lifecycle">{feature.lifecycle ?? 'PROPOSED'}</PropRow>
                <PropRow label="승인자">{feature.approver || '-'}</PropRow>
                <PropRow label="ASIL">{feature.asil || '-'}</PropRow>
                <PropRow label="Control Point">{controlPoints.join(', ') || '-'}</PropRow>
              </dl>
            </section>
            <div className="lgw-props-stack">
              <section className="lgw-prop-card">
                <h4>적용 정보</h4>
                <dl>
                  <PropRow label="국가">{feature.country || '-'}</PropRow>
                  <PropRow label="차종">{feature.vehicleModel || '-'}</PropRow>
                  <PropRow label="트림">{feature.trim || '-'}</PropRow>
                  <PropRow label="UPG-VC">{hwVcs.length ? hwVcs.map((row) => row.upgVc).join(', ') : '-'}</PropRow>
                </dl>
              </section>
              <section className="lgw-prop-card">
                <h4>Topology</h4>
                <dl>
                  <PropRow label="Feature간 의존 관계">
                    {relations.length ? (
                      <span className="lgw-prop-relations">
                        {relations.map((relation) => (
                          <span className="fp-relation" key={`${relation.type}-${relation.targetFeatureId}`}>
                            <span className="type">{relation.type}</span>
                            <span className="fp-arrow">→</span>
                            <span>{relation.targetFeatureId} <span className="fp-relation-version">v{relationTargetVersion(relation)}</span></span>
                          </span>
                        ))}
                      </span>
                    ) : '-'}
                  </PropRow>
                  <PropRow label="Requirement ID">
                    <RequirementLinkSummary requirementId={feature.requirementId ?? ''} links={feature.requirementLinks} />
                  </PropRow>
                </dl>
              </section>
            </div>
          </div>
          <section className="lgw-prop-sw">
            <div className="lgw-prop-sw-head">
              <div className="fp-tabs sm" role="tablist">
                <button type="button" role="tab" aria-selected={tab === 'SW'} className={tab === 'SW' ? 'on' : ''} onClick={() => setTab('SW')}>SW</button>
                <button type="button" role="tab" aria-selected={tab === 'HW'} className={tab === 'HW' ? 'on' : ''} onClick={() => setTab('HW')}>HW</button>
              </div>
            </div>
            {tab === 'SW' ? (
              <table className="fp-table compact">
                <thead><tr><th>Function ID</th><th>Function 명</th><th>SW ID</th><th>SW 버전</th><th>목적</th><th>제어기 P/NO</th></tr></thead>
                <tbody>
                  {sw.length ? sw.map((row) => (
                    <tr key={row.functionId}><td className="link">{row.functionId}</td><td>{row.functionName}</td><td>{row.swId}</td><td>{row.swVersion}</td><td>{row.purpose}</td><td>{row.controllerPartNo}</td></tr>
                  )) : <tr><td colSpan={6}>연결된 SW가 없습니다.</td></tr>}
                </tbody>
              </table>
            ) : (
              <table className="fp-table compact">
                <thead><tr><th>UPG VC</th><th>부품 명칭</th></tr></thead>
                <tbody>
                  {hwVcs.length ? hwVcs.map((row) => (
                    <tr key={row.upgVc}><td>{row.upgVc}</td><td>{upgPartName(row.upgVc)}</td></tr>
                  )) : <tr><td colSpan={2}>연결된 VC가 없습니다.</td></tr>}
                </tbody>
              </table>
            )}
          </section>
          <button type="button" className="lgw-props-close" onClick={onToggle}>닫기 <ChevronIcon /></button>
        </div>
      )}
    </section>
  )
}

const emptyEvidenceDraft = (): EvidenceDraft => ({
  files: [],
  reference: '',
  evidenceType: '',
  source: '',
  note: '',
})

function EvidenceRegisterScreen({ gate, run, submitter, crumbs, onBack, onRequest }: {
  gate: GateView
  run?: EvidenceRun
  submitter: string
  crumbs: { label: string; onClick?: () => void }[]
  onBack: () => void
  onRequest: (draft: EvidenceDraft) => void
}) {
  const meta = GATE_EVIDENCE_META[gate.gateId]
  const [draft, setDraft] = useState<EvidenceDraft>(emptyEvidenceDraft)
  const [confirmed, setConfirmed] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)
  const hasReference = Boolean(draft.reference.trim() || draft.files.length)
  const running = run?.status === 'running'
  const result = run?.status === 'passed' && showResult ? run : undefined
  const canSubmit = Boolean(draft.evidenceType && draft.source && hasReference && confirmed) && !running
  const criteria = GATE_PASS_CONDITIONS[gate.gateId] ?? criteriaOf(gate)
  const gateNo = Number(gate.gateId.slice(1))
  const missing = [
    !draft.evidenceType ? '증거 유형' : '',
    !draft.source ? '출처' : '',
    !hasReference ? '참조 ID 또는 파일' : '',
    !confirmed ? '책임자 확인' : '',
  ].filter(Boolean)

  const submit = () => {
    if (!canSubmit) return
    setShowResult(true)
    onRequest({ ...draft, reference: draft.reference.trim(), note: draft.note.trim() })
  }

  const addAnother = () => {
    setDraft(emptyEvidenceDraft())
    setConfirmed(false)
    setShowResult(false)
  }

  return (
    <main className="fp-main narrow form">
      <Breadcrumb onBack={onBack} items={crumbs} />

      <section className="fp-form-section">
        <h2>Gate 정보</h2>
        <div className="fp-form-grid one">
          <div className="lab">Gate</div>
          <div className="ctl">Gate {gateNo}. {gate.gateName}</div>
          <div className="lab">판정 주체</div>
          <div className="ctl">Topology</div>
          <div className="lab">판정 근거 확인 책임</div>
          <div className="ctl">{gate.judgeRole || '-'}</div>
          <div className="lab">판정 결과</div>
          <div className="ctl">{gateVerdict(gate).text}</div>
          <div className="lab">판정 기준</div>
          <div className="ctl">{criteria.map((criterion) => <span className="fp-chip" key={criterion}>{criterion}</span>)}</div>
        </div>
      </section>

      {result ? (
        <>
          <section className="fp-form-section">
            <h2>검증 결과</h2>
            <table className="fp-table compact">
              <tbody>
                <tr><th style={{ width: 180 }}>판정 결과</th><td>PASS</td></tr>
                <tr><th>Gate Record</th><td>{gate.id}</td></tr>
                <tr><th>증거 ID</th><td>{result.evidenceRef}</td></tr>
                <tr><th>증거 유형</th><td>{result.evidenceType}</td></tr>
                <tr><th>출처</th><td>{result.source}</td></tr>
                <tr><th>참조·파일</th><td>{[result.reference, ...result.files].filter(Boolean).join(', ') || '-'}</td></tr>
                <tr><th>판정 근거 확인</th><td>{result.confirmedBy}</td></tr>
                <tr><th>등록자</th><td>{result.submittedBy}</td></tr>
                <tr><th>판정 시각</th><td>{result.judgedAt}</td></tr>
                {result.note ? <tr><th>설명</th><td>{result.note}</td></tr> : null}
              </tbody>
            </table>
          </section>
          <div className="fp-center-actions lgw-register-actions">
            <button type="button" className="fp-btn light" onClick={addAnother}>추가 증거 등록</button>
            <button type="button" className="fp-btn primary" onClick={onBack}>Gate 상세로 돌아가기</button>
          </div>
        </>
      ) : (
        <>
          <section className="fp-form-section">
            <h2>판정 근거 등록</h2>
            <p className="lgw-form-note">{meta.hint}</p>
            <div className="fp-form-grid one">
              <div className="lab is-required">증거 유형</div>
              <div className="ctl">
                <select className="fp-select" value={draft.evidenceType} disabled={running} onChange={(event) => setDraft((current) => ({ ...current, evidenceType: event.target.value }))}>
                  <option value="">선택해주세요</option>
                  {meta.types.map((type) => <option key={type} value={type}>{type}</option>)}
                </select>
              </div>
              <div className="lab is-required">출처</div>
              <div className="ctl">
                <select className="fp-select" value={draft.source} disabled={running} onChange={(event) => setDraft((current) => ({ ...current, source: event.target.value }))}>
                  <option value="">선택해주세요</option>
                  {meta.sources.map((source) => <option key={source} value={source}>{source}</option>)}
                </select>
              </div>
              <div className={`lab${draft.files.length ? '' : ' is-required'}`}>참조 ID · 시스템 ID</div>
              <div className="ctl">
                <input className="fp-input" type="text" value={draft.reference} disabled={running} onChange={(event) => setDraft((current) => ({ ...current, reference: event.target.value }))} placeholder="시스템 조회 ID 또는 문서 번호를 입력해주세요" />
              </div>
              <div className={`lab${draft.reference.trim() ? '' : ' is-required'}`}>증거 파일</div>
              <div className="ctl">
                <div className="lgw-file-picker">
                  <button type="button" className="fp-btn ghost sm" disabled={running} onClick={() => fileInput.current?.click()}>파일 선택</button>
                  <input
                    ref={fileInput}
                    type="file"
                    multiple
                    hidden
                    accept={meta.accept}
                    onChange={(event) => {
                      const names = Array.from(event.currentTarget.files ?? []).map((file) => file.name)
                      setDraft((current) => ({ ...current, files: Array.from(new Set([...current.files, ...names])) }))
                      event.currentTarget.value = ''
                    }}
                  />
                  {draft.files.length ? (
                    <div className="lgw-picked-files">
                      {draft.files.map((file) => (
                        <span className="lgw-picked-file" key={file}>
                          <span className="lgw-file-name" title={file}>{file}</span>
                          <button type="button" className="fp-icon-btn" aria-label={`${file} 제거`} disabled={running} onClick={() => setDraft((current) => ({ ...current, files: current.files.filter((name) => name !== file) }))}>×</button>
                        </span>
                      ))}
                    </div>
                  ) : <span className="lgw-file-hint">참조 ID가 있으면 파일 없이도 등록할 수 있습니다.</span>}
                </div>
              </div>
              <div className="lab">설명</div>
              <div className="ctl">
                <input className="fp-input" type="text" value={draft.note} disabled={running} onChange={(event) => setDraft((current) => ({ ...current, note: event.target.value }))} placeholder="확인한 기준과 증거 내용을 간단히 기록해주세요" />
              </div>
              <div className="lab is-required">책임자 확인</div>
              <div className="ctl">
                <label className="fp-check-row lgw-check-row">
                  <input type="checkbox" checked={confirmed} disabled={running} onChange={(event) => setConfirmed(event.target.checked)} />
                  <span>{gate.judgeRole || '판정 근거 확인 책임자'}가 위 증거가 이 Gate 기준을 확인하기에 충분함을 확인했습니다.</span>
                </label>
              </div>
            </div>
            <p className="lgw-form-note">{running ? 'Topology가 등록된 증거와 Gate 기준을 대조하고 있습니다.' : missing.length ? `입력 필요: ${missing.join(' · ')}` : `등록자 ${submitter} · Topology에 검증을 요청할 수 있습니다.`}</p>
          </section>
          <div className="fp-center-actions lgw-register-actions">
            <button type="button" className="fp-btn light" onClick={onBack} disabled={running}>취소</button>
            <button type="button" className="fp-btn primary" disabled={!canSubmit} onClick={submit}>Topology 검증 요청</button>
          </div>
        </>
      )}
    </main>
  )
}

type GateCell = { text: string; tone?: 'ok' | 'warn' | 'muted' }
type GateFileItem = { name: string; meta: string; kind: 'video' | 'doc' | 'zip' }
type GateSection =
  | { kind: 'table'; title: string; count?: string; note?: { label: string; value: string }; columns: string[]; rows: GateCell[][] }
  | { kind: 'files'; title: string; count?: string; layout: 'grid' | 'list'; items: GateFileItem[] }

const gateVerdict = (gate: GateView): GateCell => {
  if (gate.result === 'PASS') return { text: 'PASS', tone: 'ok' }
  if (gate.result === 'FAIL') return { text: 'FAIL', tone: 'warn' }
  if (gate.result === '검토 중' || gate.result === 'CONDITIONAL') return { text: '검토 중', tone: 'warn' }
  return { text: '예정', tone: 'muted' }
}

const requirementsOf = (feature: WorkspaceFeature) => {
  if (feature.requirementLinks?.length) return feature.requirementLinks
  return (feature.requirementId ?? '')
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean)
    .map((id) => ({ id, title: '' }))
}

const specTextOf = (feature: WorkspaceFeature) =>
  [feature.country, feature.vehicleModel, feature.trim].filter(Boolean).join(' · ') || '-'

// 판정 전·FAIL·검토 중을 서로 구분해, 상세 표에서도 실제 판정 결과를 그대로 보여 준다.
const judgedCell = (gate: GateView): GateCell => gateVerdict(gate)

// Gate Record에 연결된 증적 참조를 우선 사용하고, 없으면 판정 시각을 표시한다.
const evidenceRefsOf = (gate: GateView): string[] => {
  const values = (gate.basisItems ?? []).flatMap((item) => item.values ?? (item.value ? [item.value] : []))
  const refs = values.filter((value) => /(?:SAMPLE|DEMO)-EV-/.test(value))
  if (refs.length) return Array.from(new Set(refs))
  return gate.evidenceRef && gate.evidenceRef !== '-' ? [gate.evidenceRef] : []
}

// Gate Record에는 증적 ID만 있어서 화면에서 어떤 자료인지 알 수 없다.
// 시연에서는 Gate별 제출 문서명을 매핑해 보여 주고, 직접 업로드한 DEMO-EV 증적은 참조 ID를 그대로 쓴다.
const GATE_EVIDENCE_FILES: Record<string, Array<{ name: string; size: string; kind: GateFileItem['kind'] }>> = {
  G4: [
    { name: 'Control Point 설정표.xlsx', size: '0.8MB', kind: 'doc' },
    { name: 'Safe Default·Rollback 계획.pdf', size: '1.2MB', kind: 'doc' },
  ],
  G5: [
    { name: '시험 결과 보고서_v1.0.pdf', size: '2.3MB', kind: 'doc' },
    { name: '시험 케이스 커버리지.xlsx', size: '1.1MB', kind: 'doc' },
    { name: 'SW 형상 정보.pdf', size: '2.3MB', kind: 'doc' },
  ],
  G6: [
    { name: 'SBOM 제출본_v1.0.xlsx', size: '1.8MB', kind: 'doc' },
    { name: 'Function ID 매핑표.xlsx', size: '0.9MB', kind: 'doc' },
  ],
  G7: [
    { name: '안전·보안 검토서.pdf', size: '1.6MB', kind: 'doc' },
    { name: '안전 시험 결과.xlsx', size: '1.3MB', kind: 'doc' },
  ],
  G8: [{ name: 'OTA 검증 결과.pdf', size: '1.4MB', kind: 'doc' }],
  G9: [{ name: '운영 준비 점검표.xlsx', size: '0.7MB', kind: 'doc' }],
}

const evidenceFilesOf = (gate: GateView): GateFileItem[] => {
  const refs = evidenceRefsOf(gate)
  if (!refs.length) return []
  const date = formatGateDate(gate.judgedAt)
  if (refs.some((ref) => ref.startsWith('DEMO-EV-'))) {
    return refs.map((ref) => ({ name: ref, meta: `${date} · 직접 업로드`, kind: 'doc' as const }))
  }
  const files = GATE_EVIDENCE_FILES[gate.gateId]
  if (!files?.length) return refs.map((ref) => ({ name: ref, meta: date, kind: 'doc' as const }))
  return files.map((file) => ({ name: file.name, meta: `${date} · ${file.size}`, kind: file.kind }))
}

// 표 안에서는 파일명을 반복하지 않고 몇 건이 연결됐는지만 보여 준다.
const evidenceSummaryCell = (gate: GateView): GateCell => {
  const count = evidenceFilesOf(gate).length
  if (!count) return gateVerdict(gate).tone === 'muted' ? { text: '미제출', tone: 'muted' } : { text: '-', tone: 'muted' }
  return { text: `증거 ${count}건` }
}

const evidenceCellOf = (gate: GateView): GateCell => {
  const refs = evidenceRefsOf(gate)
  if (!refs.length) return gateVerdict(gate).tone === 'muted' ? { text: '미제출', tone: 'muted' } : { text: '-', tone: 'muted' }
  return { text: refs.join(', ') }
}

// 데이터셋 Gate Record에는 여러 판정 항목을 한 문장으로 합쳐 적은 건이 있다.
// 화면에서는 사양서의 항목 수대로 보여야 하므로 표시 단계에서 나눈다.
const MERGED_CRITERIA: Record<string, string[]> = {
  '무결성·복구 확인': ['무결성 확인', '복구 확인'],
  '감사 기록 완결성과 운영 대응 준비': ['감사 기록 완결성', '운영 대응 준비'],
}

const expandBasisItems = (items: GateBasisItem[]): GateBasisItem[] =>
  items.flatMap((item) => {
    const split = MERGED_CRITERIA[item.criterion]
    if (!split) return [item]
    return split.map((criterion) => ({ ...item, criterion }))
  })

const criteriaProgressOf = (gate: GateView): string => {
  const items = expandBasisItems(gate.basisItems ?? [])
  if (!items.length) return gateVerdict(gate).text
  const confirmed = items.filter((item) => Boolean(item.pass)).length
  return `${confirmed}/${items.length} 확인`
}

// Gate마다 확인하는 기준 수가 다르므로, 상세 섹션도 '판정 기준 1개 = 번호 섹션 1개'로 맞춘다.
// 판정이 끝난 Gate는 실제 판정 근거(basisItems)의 기준을, 판정 전이면 사양서 기준을 쓴다.
const gateSectionsFor = (feature: WorkspaceFeature, gate: GateView): GateSection[] => {
  const verdict = gateVerdict(gate)
  const pending = verdict.tone === 'muted'
  const requirements = requirementsOf(feature)
  const sw = feature.sw ?? []
  const controlPoints = feature.controlPoints ?? []
  const hwVcs = feature.hwVcs ?? []
  const spec = specTextOf(feature)
  const criteria = gate.basisItems?.length
    ? expandBasisItems(gate.basisItems).map((item) => item.criterion)
    : GATE_PASS_CONDITIONS[gate.gateId] ?? [GATE_CRITERIA[gate.gateId] ?? '판정 기준']
  const criterionAt = (index: number, fallback: string) => criteria[index] ?? fallback

  switch (gate.gateId) {
    case 'G1': {
      const rows = propertyRowsFor(feature)
      const filled = rows.filter((row) => row.ok).length
      const ownerCell: GateCell = feature.owner
        ? { text: '지정 완료', tone: 'ok' }
        : { text: '미지정', tone: 'warn' }
      return [
        {
          kind: 'table',
          title: criterionAt(0, 'Feature ID + Version 유일'),
          count: '1건',
          columns: ['확인 항목', '확인값', '판정'],
          rows: [[{ text: 'Feature ID + Version' }, { text: (feature.id || '-') + ' · ' + (feature.version || '-') }, { text: '중복 없음', tone: 'ok' }]],
        },
        {
          kind: 'table',
          title: criterionAt(1, 'Owner 지정'),
          count: '1건',
          columns: ['확인 항목', '확인값', '판정'],
          rows: [[{ text: 'Owner' }, { text: feature.owner || '-' }, ownerCell]],
        },
        {
          kind: 'table',
          title: criterionAt(2, '필수 속성 입력 완료'),
          count: `${filled}/${rows.length}건`,
          columns: ['속성', '입력 항목', '판정'],
          rows: rows.map((row) => [
            { text: row.label },
            { text: row.value },
            { text: row.verdict, tone: row.ok ? 'ok' : 'warn' },
          ]),
        },
      ]
    }
    case 'G2':
      return [
        {
          kind: 'table',
          title: criterionAt(0, '유효한 상위 요구사항 최소 1건 연결'),
          count: `총 ${requirements.length}건`,
          columns: ['요구사항 ID', '요구사항 명', '출처', '판정'],
          rows: requirements.length
            ? requirements.map((row) => [
              { text: row.id },
              { text: row.title || '-' },
              { text: 'ALM' },
              judgedCell(gate),
            ])
            : [[{ text: '-' }, { text: '연결된 상위 요구사항이 없습니다.' }, { text: '-' }, verdict]],
        },
      ]
    case 'G3': {
      // 대상 차량 사양은 표 위에 한 번만 보여 주고, 표는 UPG-VC별 범위 포함 여부만 나열한다(종합 판정은 G3 판정 결과 한 곳).
      const specInput = { country: feature.country, vehicleModel: feature.vehicleModel, trim: feature.trim }
      const statuses = hwVcs.map((row) => upgVcScopeStatus(row.upgVc, specInput))
      const countOf = (status: UpgVcScopeStatus) => statuses.filter((entry) => entry === status).length
      const statusTone = { 포함: 'ok', 미포함: 'warn', '확인 불가': 'muted' } as const
      const rows: GateCell[][] = hwVcs.length
        ? hwVcs.map((row, index): GateCell[] => [
          { text: row.upgVc },
          { text: upgPartName(row.upgVc) },
          pending ? { text: '판정 전', tone: 'muted' } : { text: statuses[index], tone: statusTone[statuses[index]] },
        ])
        : [[{ text: '연결된 UPG-VC가 없습니다.' }, { text: '-' }, pending ? { text: '판정 전', tone: 'muted' } : { text: '-', tone: 'muted' }]]
      const unknown = countOf('확인 불가')
      return [
        {
          kind: 'table',
          title: criterionAt(0, '대상 차량 사양이 적용 가능한 사양 범위에 포함'),
          count: hwVcs.length ? `연결 UPG-VC ${hwVcs.length}건${pending ? '' : ` · 포함 ${countOf('포함')} / 미포함 ${countOf('미포함')}${unknown ? ` / 확인 불가 ${unknown}` : ''}`}` : '연결 UPG-VC 0건',
          note: { label: '대상 차량 사양', value: spec },
          columns: ['UPG-VC', '부품 명칭', '포함 여부'],
          rows,
        },
      ]
    }
    case 'G4': {
      const configured: GateCell = pending
        ? { text: '구성 예정', tone: 'muted' }
        : gateVerdict(gate).tone === 'ok'
          ? { text: '구성 완료', tone: 'ok' }
          : { text: '검토 중', tone: 'warn' }
      return [
        {
          kind: 'table',
          title: criterionAt(0, '모든 Control Point에 안전 기본값과 차단·복구 수단 준비'),
          count: `총 ${controlPoints.length}건`,
          columns: ['Control Point 유형', 'Safe Default·차단·복구 구성', '판정'],
          rows: controlPoints.length
            ? controlPoints.map((point) => [{ text: point }, configured, judgedCell(gate)])
            : [[{ text: '-' }, { text: '등록된 Control Point가 없습니다.' }, verdict]],
        },
      ]
    }
    case 'G5': {
      const testRows: GateCell[][] = requirements.length
        ? requirements.map((row) => [
          { text: '대상' },
          { text: row.title || '요구사항 검증' },
          { text: row.id },
          evidenceSummaryCell(gate),
          judgedCell(gate),
        ])
        : [[{ text: '-' }, { text: '연결된 요구사항이 없습니다.' }, { text: '-' }, evidenceSummaryCell(gate), verdict]]
      const evidenceRows: GateCell[][] = evidenceFilesOf(gate).length
        ? evidenceFilesOf(gate).map((file) => [{ text: file.name }, { text: file.meta }, judgedCell(gate)])
        : [[{ text: '-' }, { text: '시험 증거가 제출되지 않았습니다.' }, pending ? { text: '판정 전', tone: 'muted' } : verdict]]
      const controllers = Array.from(new Set(sw.map((row) => row.controllerPartNo).filter(Boolean)))
      const configRows: GateCell[][] = [
        ...controllers.map((partNo): GateCell[] => [
          { text: 'HW' },
          { text: '제어기 P/NO' },
          { text: partNo },
          judgedCell(gate),
        ]),
        ...sw.map((row): GateCell[] => [
          { text: 'SW' },
          { text: 'SW ID' },
          { text: `${row.swId} ${row.swVersion}` },
          judgedCell(gate),
        ]),
      ]
      if (!configRows.length) configRows.push([{ text: 'SW' }, { text: 'SW ID' }, { text: '-' }, verdict])
      return [
        {
          kind: 'table',
          title: criterionAt(0, '시험 증거 최소 1건'),
          count: `총 ${evidenceFilesOf(gate).length}건`,
          columns: ['시험 증거', '확인값', '판정'],
          rows: evidenceRows,
        },
        {
          kind: 'table',
          title: criterionAt(1, '필수 Test Case 누락 없음'),
          count: `총 ${testRows.length}건`,
          columns: ['구분', '검증 대상', '요구사항 ID', '시험 증거', '판정'],
          rows: testRows,
        },
        {
          kind: 'table',
          title: criterionAt(2, 'HW/SW 형상 일치'),
          count: `총 ${configRows.length}건`,
          columns: ['구분', '항목', '형상 정보', '판정'],
          rows: configRows,
        },
      ]
    }
    case 'G6': {
      const sbomRows: GateCell[][] = evidenceFilesOf(gate).length
        ? evidenceFilesOf(gate).map((file) => [{ text: file.name }, { text: file.meta }, judgedCell(gate)])
        : [[{ text: '-' }, { text: 'SBOM 제출 증적이 없습니다.' }, pending ? { text: '판정 전', tone: 'muted' } : verdict]]
      const mappingRows: GateCell[][] = sw.length
        ? sw.map((row) => [
          { text: row.functionId },
          { text: row.functionName },
          { text: `${row.swId} ${row.swVersion}` },
          { text: row.controllerPartNo },
          judgedCell(gate),
        ])
        : [[{ text: '-' }, { text: '연결된 Function이 없습니다.' }, { text: '-' }, { text: '-' }, verdict]]
      return [
        {
          kind: 'table',
          title: criterionAt(0, 'SBOM 제출'),
          count: `총 ${evidenceFilesOf(gate).length}건`,
          columns: ['SBOM 증적', '확인값', '판정'],
          rows: sbomRows,
        },
        {
          kind: 'table',
          title: criterionAt(1, 'Function ID 매핑 100%'),
          count: `총 ${sw.length}건`,
          columns: ['Function ID', 'Function 명', 'SW 형상', '제어기 P/NO', '판정'],
          rows: mappingRows,
        },
      ]
    }
    case 'G7': {
      const files = evidenceFilesOf(gate)
      const fallbackEvidence = evidenceCellOf(gate).text
      const fileNameOf = (keyword: string) => files.find((file) => file.name.includes(keyword))?.name ?? fallbackEvidence
      const valueCell = (text: string): GateCell => (pending ? { text: '판정 전', tone: 'muted' } : { text })
      const traceTarget = requirements.length
        ? `${requirements.map((row) => row.id).join(', ')} → Safety Case`
        : '연결된 요구사항 없음'
      return [
        {
          kind: 'table',
          title: criterionAt(0, '등급별 필수 검증 완료'),
          count: '1건',
          columns: ['항목', '확인한 값', '판정'],
          rows: [
            [{ text: 'ASIL 등급' }, { text: feature.asil || '-' }, judgedCell(gate)],
          ],
        },
        {
          kind: 'table',
          title: criterionAt(1, '안전·보안 검토 근거'),
          count: '4건',
          columns: ['증적 항목', '확인한 값', '판정'],
          rows: [
            [{ text: '안전 요구 추적' }, valueCell(traceTarget), judgedCell(gate)],
            [{ text: '안전 시험 결과' }, valueCell(fileNameOf('안전 시험')), judgedCell(gate)],
            [{ text: '실패 시 동작 검증' }, valueCell('G4 Safe Default 강제 적용 · 안전 상태 수렴'), judgedCell(gate)],
            [{ text: '안전·보안 검토서' }, valueCell(fileNameOf('검토서')), judgedCell(gate)],
          ],
        },
      ]
    }
    case 'G8': {
      const targetRow: GateCell[] = [{ text: '대상 차량 사양' }, { text: spec }, judgedCell(gate)]
      const evidenceRow: GateCell[] = [{ text: 'OTA 검증 증적' }, evidenceCellOf(gate), judgedCell(gate)]
      return [
        {
          kind: 'table',
          title: criterionAt(0, '대상 적합'),
          count: '1건',
          columns: ['항목', '확인한 값', '판정'],
          rows: [targetRow],
        },
        {
          kind: 'table',
          title: criterionAt(1, '무결성 확인'),
          count: '1건',
          columns: ['항목', '확인한 값', '판정'],
          rows: [evidenceRow],
        },
        {
          kind: 'table',
          title: criterionAt(2, '복구 확인'),
          count: '1건',
          columns: ['항목', '확인한 값', '판정'],
          rows: [[{ text: 'Rollback 준비' }, evidenceCellOf(gate), judgedCell(gate)]],
        },
      ]
    }
    case 'G9': {
      const evidenceRow: GateCell[] = [{ text: '운영·감사 증적' }, evidenceCellOf(gate), judgedCell(gate)]
      return [
        {
          kind: 'table',
          title: criterionAt(0, '감사 기록 완결성'),
          count: '1건',
          columns: ['항목', '확인한 값', '판정'],
          rows: [evidenceRow],
        },
        {
          kind: 'table',
          title: criterionAt(1, '운영 대응 준비'),
          count: '1건',
          columns: ['항목', '확인한 값', '판정'],
          rows: [[{ text: '운영 대응 준비' }, evidenceCellOf(gate), judgedCell(gate)]],
        },
      ]
    }
    default:
      return []
  }
}

// 오른쪽 '검증 현황 요약'도 Gate별로 확인하는 항목이 다르다.
const summaryRowsFor = (feature: WorkspaceFeature, gate: GateView): { label: string; value: string }[] => {
  const pending = gateVerdict(gate).tone === 'muted'
  const requirements = requirementsOf(feature)
  const sw = feature.sw ?? []
  const controlPoints = feature.controlPoints ?? []
  const hwVcs = feature.hwVcs ?? []
  const spec = specTextOf(feature)
  const yes = (value: string) => (pending ? '판정 전' : value)
  const evidenceCount = evidenceRefsOf(gate).length
  const evidence = evidenceCount ? `${evidenceCount}건` : pending ? '미제출' : '-'
  const criteria = yes(criteriaProgressOf(gate))
  const result = gateVerdict(gate).text
  switch (gate.gateId) {
    case 'G1': {
      const rows = propertyRowsFor(feature)
      const done = rows.filter((row) => row.ok).length
      return [{ label: '필수 속성 입력', value: `${Math.round((done / Math.max(rows.length, 1)) * 100)}% (${done}/${rows.length})` }]
    }
    case 'G2':
      return [
        { label: '연결 요구사항', value: `${requirements.length}건` },
        { label: '판정 기준 확인', value: criteria },
        { label: '판정 결과', value: result },
      ]
    case 'G3':
      return [
        { label: '대상 차량 사양', value: spec },
        { label: 'UPG-VC', value: `${hwVcs.length}건` },
        { label: '판정 기준 확인', value: criteria },
      ]
    case 'G4':
      return [
        { label: 'Control Point', value: `${controlPoints.length}건` },
        { label: '판정 기준 확인', value: criteria },
        { label: '판정 결과', value: result },
      ]
    case 'G5':
      return [
        { label: '연결 요구사항', value: `${requirements.length}건` },
        { label: 'HW/SW 형상', value: `${new Set(sw.map((row) => row.controllerPartNo).filter(Boolean)).size + sw.length}건` },
        { label: '시험 증거', value: evidence },
        { label: '판정 기준 확인', value: criteria },
      ]
    case 'G6':
      return [
        { label: 'SBOM 제출 증적', value: evidence },
        { label: 'Function ID 매핑', value: `${sw.length}건` },
        { label: '판정 기준 확인', value: criteria },
      ]
    case 'G7':
      return [
        { label: 'ASIL 등급', value: feature.asil || '-' },
        { label: '검증 증적', value: evidence },
        { label: '판정 기준 확인', value: criteria },
      ]
    case 'G8':
      return [
        { label: '대상 차량 사양', value: spec },
        { label: 'OTA 검증 증적', value: evidence },
        { label: '판정 기준 확인', value: criteria },
      ]
    case 'G9':
      return [
        { label: '운영·감사 증적', value: evidence },
        { label: '판정 기준 확인', value: criteria },
        { label: '판정 결과', value: result },
      ]
    default:
      return [{ label: '판정 기준 충족', value: gateVerdict(gate).text }]
  }
}

function GateDetail({ bucket, feature, run, mode, persona, earlierGateId, canReject = false, onOpenEvidence, onEditFeature, onRequestChange }: {
  canReject?: boolean // G1~G3 버튼을 `반려`로 보인다
  bucket: GateBucket
  earlierGateId?: string // 바로 앞 Gate가 PASS가 아니면 그 Gate ID(이 Gate는 아직 판정할 수 없다)
  feature: WorkspaceFeature
  run?: EvidenceRun
  mode: 'registry' | 'approval'
  persona: UserPersona
  onOpenEvidence: () => void
  onEditFeature?: () => void
  onRequestChange?: () => void
}) {
  const gate = bucket.latest
  const sections = gateSectionsFor(feature, gate)
  const attributeGate = isAttributeGate(gate.gateId)
  // 판정 근거 등록은 그 Gate의 `판정 근거 확인 책임` 역할만 할 수 있다(Registry 화면의 사용자는 Feature 작성자).
  // 판정 근거 등록은 판정 근거 확인 책임 역할만 할 수 있고, 임시 마스터 계정은 Gate와 무관하게 확인할 수 있다.
  const canSubmitEvidence = Boolean(persona.master) || (Boolean(persona.role) && gate.judgeRole === persona.role)
  const blockedByEarlier = Boolean(earlierGateId)
  const earlierReason = earlierGateId ? `Gate ${Number(earlierGateId.slice(1))} PASS 후에 이 Gate를 판정할 수 있습니다.` : ''
  const evidenceBlockedReason = blockedByEarlier
    ? earlierReason
    : `판정 근거 등록은 판정 근거 확인 책임(${gate.judgeRole || '-'})만 할 수 있습니다. 현재 사용자: ${persona.name}(${persona.role ?? '-'})`

  return (
    <section className="lgw-detail">
      <header className="lgw-detail-head">
        <div>
          <h2>Gate {Number(gate.gateId.slice(1))}. {gate.gateName}</h2>
          <p className="lgw-detail-sub">{GATE_SUBTITLES[gate.gateId] ?? ''}</p>
        </div>
        {mode === 'approval' ? (
          <button type="button" className="fp-btn ghost sm" disabled={run?.status === 'running' || (!attributeGate && blockedByEarlier)} title={!attributeGate && blockedByEarlier ? earlierReason : undefined} onClick={onRequestChange}>
            {attributeGate ? (canReject ? '반려' : '수정 요청') : '증거 제출 요청'}
          </button>
        ) : attributeGate ? (
          onEditFeature ? <button type="button" className="fp-btn ghost sm" onClick={onEditFeature}>Registry에서 수정</button> : null
        ) : (
          <button type="button" className="fp-btn ghost sm" disabled={run?.status === 'running' || !canSubmitEvidence || blockedByEarlier} title={canSubmitEvidence && !blockedByEarlier ? undefined : evidenceBlockedReason} onClick={onOpenEvidence}>
            {run?.status === 'running' ? '검증 중' : gate.result === 'PASS' ? '추가 증거 등록' : '판정 근거 등록'}
          </button>
        )}
      </header>

      {blockedByEarlier && !attributeGate && gate.result !== 'PASS' && <p className="lgw-detail-blocked" role="status">{earlierReason}</p>}

      <div className="lgw-detail-meta" aria-label="Gate 판정 책임">
        <div><span>판정 주체</span><b>Topology</b></div>
        <div><span>판정 근거 확인 책임</span><b>{gate.judgeRole || '-'}</b></div>
        <div><span>판정 결과</span><b>{gateVerdict(gate).text}</b></div>
      </div>

      {sections.map((section, index) => (
        <section className="lgw-panel-box" key={`${section.kind}-${section.title}`}>
          <div className="lgw-panel-head">
            <h3>{index + 1}. {section.title}</h3>
            {section.count && <span className="lgw-panel-count">{section.count}</span>}
          </div>
          {section.kind === 'table' ? (
            <>
              {section.note && <p className="lgw-panel-note"><span>{section.note.label}</span><b>{section.note.value}</b></p>}
              <div className="lgw-check-table-wrap">
              <table className="lgw-data-table">
                <thead><tr>{section.columns.map((column) => <th key={column}>{column}</th>)}</tr></thead>
                <tbody>
                  {section.rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {row.map((cell, cellIndex) => <td key={cellIndex} className={cell.tone ?? ''}>{cell.text}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </>
          ) : section.layout === 'grid' ? (
            <ul className="lgw-file-grid">
              {section.items.map((item) => (
                <li key={item.name} className={`lgw-file-card ${item.kind}`}>
                  <span className="lgw-file-thumb" aria-hidden="true">{item.kind === 'video' ? '▶' : item.kind === 'zip' ? 'ZIP' : 'DOC'}</span>
                  <span className="lgw-file-body">
                    <span className="lgw-file-name">{item.name}</span>
                    <span className="lgw-file-meta">{item.meta}</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="lgw-file-list">
              {section.items.map((item) => (
                <li key={item.name}>
                  <span className="lgw-file-doc" aria-hidden="true">□</span>
                  <span className="lgw-file-name">{item.name}</span>
                  <span className="lgw-file-meta">{item.meta}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </section>
  )
}

function GateReviewPanel({ bucket, feature }: { bucket: GateBucket; feature: WorkspaceFeature }) {
  const gate = bucket.latest
  const summary = summaryRowsFor(feature, gate)
  // 판정이 끝난 Gate는 실제 판정 근거(basisItems)와 같은 기준 목록을 보여 주고,
  // 아직 판정 전이면 사양서 기준(GATE_PASS_CONDITIONS)을 보여 준다.
  // 요약의 '판정 기준 확인 N/M'도 같은 목록에서 계산해 건수가 어긋나지 않게 한다.
  const passConditions = gate.basisItems?.length
    ? expandBasisItems(gate.basisItems).map((item) => item.criterion)
    : GATE_PASS_CONDITIONS[gate.gateId] ?? [GATE_CRITERIA[gate.gateId] ?? '판정 기준 없음']
  const failConditions = GATE_FAIL_CONDITIONS[gate.gateId] ?? ['판정 기준 미충족', '증적 누락']

  return (
    <aside className="lgw-review-column">
      <section className="lgw-review-card">
        <h3>검증 기준</h3>
        <div className="lgw-criteria-box">
          <h4>Pass 조건</h4>
          <ul>{passConditions.map((condition) => <li key={condition}>{condition}</li>)}</ul>
        </div>
        <div className="lgw-criteria-box">
          <h4>Fail 조건</h4>
          <ul>{failConditions.map((condition) => <li key={condition}>{condition}</li>)}</ul>
        </div>
      </section>

      <section className="lgw-review-card lgw-review-card-summary">
        <h3>검증 현황 요약</h3>
        <div className="lgw-summary-list">
          {summary.map((row) => (
            <div className="lgw-summary-row" key={row.label}>
              <span>{row.label}</span>
              <b>{row.value}</b>
            </div>
          ))}
        </div>
      </section>

    </aside>
  )
}

export function LifecycleGateWorkspace({ feature, requestedAt, initialGateId, mode = 'registry', persona = FEATURE_USER, listLabel = 'Registry', detailLabel, backLabel = 'Lifecycle · Gate', onBack, onOpenList, onOpenDetail, onEditFeature, onReject }: {
  onReject?: (reason: string) => void // 승인 화면에서 연 Gate 상세: G1~G3 미충족이면 정의 승인 요청을 반려한다
  feature: WorkspaceFeature
  requestedAt?: string
  initialGateId?: string
  mode?: 'registry' | 'approval'
  persona?: UserPersona
  listLabel?: string
  detailLabel?: string
  backLabel?: string
  onBack: () => void
  onOpenList: () => void
  onOpenDetail: () => void
  onEditFeature?: () => void
}) {
  const groups = buildLifecycleHistory({
    featureId: feature.id,
    version: feature.version,
    lifecycle: feature.lifecycle ?? 'PROPOSED',
    owner: feature.owner,
    registeredAt: feature.registeredAt,
    requestedAt,
    name: feature.name,
    description: feature.description,
    asil: feature.asil,
    country: feature.country,
    vehicleModel: feature.vehicleModel,
    trim: feature.trim,
    requirementId: feature.requirementId,
    hwVcs: feature.hwVcs,
  })
  const [evidenceRuns, setEvidenceRuns] = useState<Record<string, EvidenceRun>>(() => cachedEvidenceRunsFor(feature.id, feature.version))
  const verificationTimers = useRef<Record<string, number>>({})
  const submitter = persona.name

  useEffect(() => {
    const timers = verificationTimers.current
    return () => {
      Object.values(timers).forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  const baseBuckets: GateBucket[] = groups.flatMap((group) => {
    const byGate = new Map<string, GateView[]>()
    group.gates.forEach((gate) => {
      const records = byGate.get(gate.gateId) ?? []
      records.push(gate)
      byGate.set(gate.gateId, records)
    })
    return Array.from(byGate.entries()).map(([gateId, records]) => ({
      group,
      key: `${group.state}:${gateId}`,
      gateId,
      gateName: records[records.length - 1].gateName,
      records,
      latest: records[records.length - 1],
    }))
  })
  const buckets: GateBucket[] = baseBuckets.map((bucket) => {
    const run = evidenceRuns[bucket.gateId]
    if (run?.status !== 'passed') return bucket
    const judged = evidenceGateOf(bucket.latest, run, feature)
    return { ...bucket, latest: judged, records: [...bucket.records, judged] }
  })
  const current = lifecycleStateOf(feature.lifecycle)
  const [selectedKey, setSelectedKey] = useState(() => buckets.find((bucket) => bucket.gateId === initialGateId)?.key ?? buckets[0]?.key ?? '')
  const [propsOpen, setPropsOpen] = useState(false)
  const [evidenceGateId, setEvidenceGateId] = useState<string | null>(null)
  const [approvalAction, setApprovalAction] = useState<{ gateId: string; kind: 'change' | 'evidence'; sent: boolean } | null>(null)
  const [rejectGateId, setRejectGateId] = useState<string | null>(null)
  const selected = buckets.find((bucket) => bucket.key === selectedKey) ?? buckets[0]
  // Gate는 G1→G9 순서로 판정한다(사양서 표 17 규칙): 바로 앞 Gate의 최신 결과가 PASS가 아니면 그 Gate ID를 돌려준다.
  const earlierGateNotPassed = (gateId: string) => {
    const number = Number(gateId.slice(1))
    if (number <= 1) return undefined
    const earlierId = `G${number - 1}`
    const earlier = buckets.filter((bucket) => bucket.gateId === earlierId).at(-1)
    return earlier?.latest.result === 'PASS' ? undefined : earlierId
  }

  const requestEvidence = (gateId: string, draft: EvidenceDraft) => {
    const target = baseBuckets.find((bucket) => bucket.gateId === gateId)
    if (!target || earlierGateNotPassed(gateId)) return
    const stamp = new Date()
    const evidenceRef = `DEMO-EV-${feature.id}-${gateId}-${stamp.getTime().toString(36).toUpperCase()}`
    const run: EvidenceRun = {
      status: 'running',
      ...draft,
      confirmedBy: target.latest.judgeRole || '판정 근거 확인 책임자',
      submittedBy: submitter,
      submittedAt: nowText(stamp),
      judgedAt: '',
      evidenceRef,
    }
    setEvidenceRuns((currentRuns) => ({ ...currentRuns, [gateId]: run }))
    const previousTimer = verificationTimers.current[gateId]
    if (previousTimer) window.clearTimeout(previousTimer)
    verificationTimers.current[gateId] = window.setTimeout(() => {
      setEvidenceRuns((currentRuns) => {
        const active = currentRuns[gateId]
        if (!active || active.status !== 'running') return currentRuns
        const passed: EvidenceRun = { ...active, status: 'passed', judgedAt: nowText() }
        cacheGateEvidenceRun(feature.id, feature.version, gateId, passed)
        return { ...currentRuns, [gateId]: passed }
      })
      delete verificationTimers.current[gateId]
    }, 1100)
  }

  if (!selected) return null

  const evidenceBucket = evidenceGateId ? buckets.find((bucket) => bucket.gateId === evidenceGateId) : undefined
  if (evidenceBucket) {
    const gateNo = Number(evidenceBucket.gateId.slice(1))
    const evidenceCrumbs = mode === 'approval'
      ? [
        { label: 'MY APPROVAL', onClick: onOpenList },
        { label: '승인 상세', onClick: onOpenDetail },
        { label: `Gate ${gateNo} 상세`, onClick: () => setEvidenceGateId(null) },
        { label: '판정 근거 등록' },
      ]
      : [
        { label: listLabel, onClick: onOpenList },
        { label: detailLabel ?? `${listLabel} 상세`, onClick: onOpenDetail },
        { label: backLabel, onClick: onBack },
        { label: `Gate ${gateNo} 상세`, onClick: () => setEvidenceGateId(null) },
        { label: '판정 근거 등록' },
      ]
    return (
      <EvidenceRegisterScreen
        key={evidenceBucket.gateId}
        gate={evidenceBucket.latest}
        run={evidenceRuns[evidenceBucket.gateId]}
        submitter={submitter}
        crumbs={evidenceCrumbs}
        onBack={() => setEvidenceGateId(null)}
        onRequest={(draft) => requestEvidence(evidenceBucket.gateId, draft)}
      />
    )
  }

  const crumbs = mode === 'approval'
    ? [{ label: 'MY APPROVAL', onClick: onOpenList }, { label: '승인 상세', onClick: onOpenDetail }, { label: `Gate ${selected.gateId.slice(1)} 상세` }]
    : [{ label: listLabel, onClick: onOpenList }, { label: detailLabel ?? `${listLabel} 상세`, onClick: onOpenDetail }, { label: backLabel, onClick: onBack }, { label: `Gate ${selected.gateId.slice(1)} 상세` }]

  return (
    <main className="fp-main narrow lgw-main">
      <Breadcrumb
        onBack={onBack}
        items={crumbs}
      />

      <section className="lgw-top-card">
      <header className="lgw-hero">
        <div className="lgw-hero-top">
          <div className="lgw-hero-copy">
            <div className="lgw-hero-title">
              <span className="lgw-hero-id">{feature.id}</span>
              <span className="lgw-hero-version">v {feature.version}</span>
            </div>
            <h1>{feature.name}</h1>
            <p>{feature.description || 'Feature 설명이 없습니다.'}</p>
          </div>
          <dl className="lgw-hero-meta">
            <div>
              <dt>{mode === 'approval' ? '요청자' : '등록자'}</dt>
              <dd>{feature.registrant || '-'}{feature.registrantTeam ? <span>{feature.registrantTeam}</span> : null}</dd>
            </div>
            <div>
              <dt>{mode === 'approval' ? '요청일' : '등록일'}</dt>
              <dd>
                {mode === 'approval'
                  ? requestedAt || '미요청'
                  : feature.registeredAt ? formatGateDate(feature.registeredAt) : '-'}
              </dd>
            </div>
            <div><dt>Owner</dt><dd>{feature.owner || '-'}</dd></div>
            <div><dt>Status</dt><dd><span className={`lgw-life-badge ${current}`}>{current}</span></dd></div>
          </dl>
        </div>
        <GateAxis buckets={buckets} selectedKey={selected.key} onSelect={setSelectedKey} />
      </header>

      <FeatureProperties feature={feature} open={propsOpen} onToggle={() => setPropsOpen((value) => !value)} />
      </section>

      <div className="lgw-workspace">
        <section className="lgw-card lgw-detail-card">
          <GateDetail
            bucket={selected}
            feature={feature}
            run={evidenceRuns[selected.gateId]}
            mode={mode}
            persona={persona}
            earlierGateId={earlierGateNotPassed(selected.gateId)}
            canReject={Boolean(onReject)}
            onOpenEvidence={() => setEvidenceGateId(selected.gateId)}
            onEditFeature={onEditFeature}
            onRequestChange={() => (isAttributeGate(selected.gateId) && onReject
              ? setRejectGateId(selected.gateId)
              : setApprovalAction({ gateId: selected.gateId, kind: isAttributeGate(selected.gateId) ? 'change' : 'evidence', sent: false }))}
          />
        </section>
        <GateReviewPanel bucket={selected} feature={feature} />
      </div>
      {rejectGateId && onReject && (() => {
        const rejectGate = buckets.find((bucket) => bucket.gateId === rejectGateId)?.latest
        const warning = rejectGate?.basisItems?.find((item) => item.warning)?.warning
        return (
          <RejectModal
            subject={`${feature.id} ${feature.name}`}
            initialReason={rejectGate ? `Gate ${Number(rejectGate.gateId.slice(1))} ${rejectGate.gateName}: ${warning ?? '보완 필요'}` : ''}
            onClose={() => setRejectGateId(null)}
            onConfirm={(reason) => {
              setRejectGateId(null)
              onReject(reason)
            }}
          />
        )
      })()}
      {approvalAction && (
        <Modal
          title={approvalAction.sent ? '요청 완료' : approvalAction.kind === 'change' ? '수정 요청' : '증거 제출 요청'}
          small
          onClose={() => setApprovalAction(null)}
        >
          {approvalAction.sent ? (
            <>
              <p className="rg-request-text"><b>{feature.id}</b>의 Gate {Number(approvalAction.gateId.slice(1))} {approvalAction.kind === 'change' ? '수정' : '증거 제출'} 요청을 요청자에게 보냈습니다.</p>
              <div className="fp-modal-actions">
                <button type="button" className="fp-btn primary" onClick={() => setApprovalAction(null)}>확인</button>
              </div>
            </>
          ) : (
            <>
              <p className="rg-request-text">
                Gate {Number(approvalAction.gateId.slice(1))}의 {approvalAction.kind === 'change' ? '수정 필요 사항을 요청자에게 전달합니다. 승인자는 요청 내용을 직접 수정하지 않습니다.' : '판정 근거 제출을 요청자에게 요청합니다.'}
              </p>
              <div className="fp-modal-actions">
                <button type="button" className="fp-btn light" onClick={() => setApprovalAction(null)}>취소</button>
                <button type="button" className="fp-btn primary" onClick={() => setApprovalAction((current) => current ? { ...current, sent: true } : null)}>요청</button>
              </div>
            </>
          )}
        </Modal>
      )}
    </main>
  )
}
