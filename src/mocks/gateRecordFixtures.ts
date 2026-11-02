import { gateRecordRows, type GateBasisItem, type GateRecord } from './gateRecordDataset'
import { requiredPropertyLabels, requiredPropertyRows } from '../domain/gateProperties'
import { DEMO_FEATURE_ID } from './registryFixtures'
import { upgVcScopeStatus } from './upgVcScopeFixtures'

export const APPROVAL_GATE_IDS = ['G1', 'G2', 'G3'] as const
export const ALL_GATE_IDS = ['G1', 'G2', 'G3', 'G4', 'G5', 'G6', 'G7', 'G8', 'G9'] as const
export const DEMO_FEATURE_VERSION = '1.0.0'

export const GATE_NAMES: Record<string, string> = {
  G1: 'Feature Gate',
  G2: 'Requirement Gate',
  G3: 'Variant Gate',
  G4: 'Control Gate',
  G5: 'Verification Gate',
  G6: 'Supplier Gate',
  G7: 'Safety/Security Gate',
  G8: 'OTA Gate',
  G9: 'Operations Gate',
}

export const GATE_ROLES: Record<string, string> = {
  G1: 'Feature 정의 책임자',
  G2: '요구사항 검토 책임자',
  G3: '차량 사양 책임자',
  G4: '제어 통합 책임자',
  G5: '검증시험 책임자',
  G6: '협력사 품질 책임자',
  G7: '기능안전·보안 책임자',
  G8: 'OTA 릴리스 책임자',
  G9: '운영 출시 책임자',
}

export const GATE_CHECKS: Record<string, string[]> = {
  G1: ['Feature ID + Version 유일 여부', 'Owner 지정', '필수 속성 입력'],
  G2: ['유효한 상위 요구사항 최소 1건 연결'],
  G3: ['대상 차량 사양(UPG-VC)이 적용 가능 범위에 포함되는지'],
}

// Control Plane 기능·아키텍처 사양서 v0.2 표 17(9 Gate별 입력과 판정 기준).
export const GATE_INPUTS: Record<string, string> = {
  G1: 'Feature ID, Owner, 필수 속성',
  G2: '요구사항 ID, 요구 연결 증거',
  G3: 'UPG-VC, 차량 사양, 적용 범위',
  G4: 'Control Point 유형, Safe Default, Rollback, Kill 설정',
  G5: '시험 결과, 필수 Test Case, HW/SW 형상',
  G6: 'IF-08 협력사 제출물, SBOM, Function 매핑',
  G7: 'ASIL, 안전목표, 보안, 안전 시험 결과',
  G8: '배포 서명, 무결성, 대상 차량, Rollback 계획',
  G9: '감사 로그, 관측 지표, 경보, 운영 계획',
}

export const GATE_CRITERIA: Record<string, string> = {
  G1: 'Feature ID + Version 유일, Owner 지정, 필수 속성 입력 완료',
  G2: '유효한 상위 요구사항 최소 1건 연결',
  G3: '차량 사양이 UPG-VC 적용 범위에 포함',
  G4: '모든 Control Point에 안전 기본값과 차단·복구 수단 준비',
  G5: '시험 증거 최소 1건, 필수 Test Case 누락 없음, HW/SW 형상 일치',
  G6: 'SBOM 제출, Function ID 매핑 100%',
  G7: '등급별 필수 검증 완료, 안전·보안 검토 근거',
  G8: '대상 적합, 무결성, 복구 확인',
  G9: '감사 기록 완결성과 운영 대응 준비',
}

export const GATE_STAGE_LABELS: Record<string, string> = {
  G1: 'Feature 정의 승인',
  G2: 'Feature 정의 승인',
  G3: 'Feature 정의 승인',
  G4: '개발·검증',
  G5: '개발·검증',
  G6: '개발·검증',
  G7: '개발·검증',
  G8: '출시·운영',
  G9: '출시·운영',
}

export type GateTone = 'pass' | 'warning' | 'pending'
export type GateSource = 'dataset' | 'demo'

export type GateView = GateRecord & {
  checks: string[]
  source: GateSource
  tone: GateTone
}

export type ApprovalGateBlocker = {
  gate: GateView
  reason: string
}

const DEMO_DATE_FALLBACK = '2026.10.23'
const approvalGateIds = new Set<string>(APPROVAL_GATE_IDS)
const LIFECYCLE_PAST_PROPOSED = new Set(['APPROVED', 'DEVELOPING', 'VERIFIED', 'RELEASED', 'DEPRECATED', 'RETIRED'])

// 앞선 Gate가 PASS가 아니어서 판정하지 않은 Gate(사양서 표 17: 앞선 Gate가 PASS여야 다음 Gate를 판정)
const BLOCKED_BASIS = '앞선 Gate 통과 후 판정합니다.'
const isBlockedByEarlierGate = (gate: GateView) => gate.basis === BLOCKED_BASIS

// 도달한 Gate인지: 판정 전(`예정`)이어도 바로 앞 Gate가 PASS이면 다음에 판정할 차례라 도달한 것이다.
// 앞 Gate가 PASS가 아니면 아직 도달하지 않아 상세를 열 수 없다(첫 Gate와 판정이 끝난 Gate는 항상 도달).
export const isGateReached = (gate: GateView, allGates: GateView[]) => {
  if (gate.result !== '예정') return true
  const number = Number(gate.gateId.slice(1))
  if (number <= 1) return true
  return allGates.filter((candidate) => candidate.gateId === `G${number - 1}`).at(-1)?.result === 'PASS'
}

// 정의 승인(PROPOSED → APPROVED)은 G1~G3가 모두 PASS일 때만 진행한다.
// 화면의 승인 버튼과 실제 승인 처리 양쪽에서 같은 판단을 쓰도록 여기서 모은다.
export const approvalGateBlockers = (gates: GateView[]): ApprovalGateBlocker[] =>
  gates
    .filter((gate) => approvalGateIds.has(gate.gateId) && gate.result !== 'PASS')
    .map((gate) => ({
      gate,
      reason: gate.basisItems?.find((item) => item.warning)?.warning
        ?? (gate.result === '예정' ? (isBlockedByEarlierGate(gate) ? '앞선 Gate 통과 후 판정' : '판정 전') : gate.result === 'FAIL' ? '판정 미통과' : gate.result),
    }))

// 데이터셋에 Gate Record가 없는 Feature도 승인 요청 시 G1~G3 증적을 확인할 수 있도록 시연용 증적 ID를 만든다.
const EVIDENCE_SUFFIX: Record<string, string> = {
  G1: 'FEATURE-DEFINE',
  G2: 'REQ-TRACE',
  G3: 'VARIANT-CHECK',
  G4: 'CONTROL-MAP',
  G5: 'TEST-RESULT',
  G6: 'SUPPLIER-ACCEPT',
  G7: 'SAFETY-SECURITY',
  G8: 'OTA-READINESS',
  G9: 'OPS-READINESS',
}
const demoEvidenceRef = (featureId: string, gateId: string) => `DEMO-EV-${featureId}-${EVIDENCE_SUFFIX[gateId] ?? gateId}`

export type GateBasisContext = {
  owner?: string
  name?: string
  description?: string
  asil?: string
  country?: string
  vehicleModel?: string
  trim?: string
  requirementId?: string
  hwVcs?: { upgVc: string }[]
}

const requirementsFrom = (context: GateBasisContext) =>
  (context.requirementId ?? '').split(',').map((id) => id.trim()).filter(Boolean)

// G1 판정 기준과 Gate 상세의 속성 표가 같은 목록을 쓰도록 domain/gateProperties에서 계산한다.
const filledRequiredProperties = (context: GateBasisContext) =>
  requiredPropertyRows(context).filter((row) => row.filled)

const vehicleSpecComplete = (context: GateBasisContext) =>
  Boolean(context.country && context.vehicleModel && context.trim)

// 승인 요청 후 G1~G3는 요청 시점의 Registry 입력값으로 판정한다.
// UPG-VC처럼 승인 근거가 없으면 PASS가 아니라 FAIL이 된다.
const attributeGatePasses = (gateId: string, context: GateBasisContext) => {
  if (gateId === 'G1') return Boolean(context.owner) && filledRequiredProperties(context).length === requiredPropertyRows(context).length
  if (gateId === 'G2') return requirementsFrom(context).length > 0
  if (gateId === 'G3') {
    const vcs = (context.hwVcs ?? []).filter((row) => Boolean(row.upgVc))
    return vehicleSpecComplete(context) && vcs.length > 0 && vcs.every((row) => upgVcScopeStatus(row.upgVc, context) === '포함')
  }
  return false
}

// G2는 G1이, G3는 G1·G2가 PASS여야 판정한다.
const earlierGatesPass = (gateId: string, context: GateBasisContext) =>
  APPROVAL_GATE_IDS.filter((id) => id < gateId).every((id) => attributeGatePasses(id, context))

// 판정 근거는 Gate 기준 문구와 1:1로 맞춰, 이 Feature의 실제 입력값을 보여 준다.
export const basisItemsFor = (featureId: string, version: string, gateId: string, context: GateBasisContext): GateBasisItem[] => {
  if (gateId === 'G1') {
    const rows = requiredPropertyRows(context)
    const filled = rows.filter((row) => row.filled).length
    const required = `${filled}/${rows.length}건`
    return [
      { criterion: 'Feature ID + Version 유일', value: `${featureId} · ${version}`, pass: '중복 0건' },
      { criterion: 'Owner 지정', value: context.owner || '-', ...(context.owner ? { pass: '지정 완료' } : { warning: '미지정' }) },
      { criterion: '필수 속성 입력 완료', value: requiredPropertyLabels, ...(filled === rows.length ? { pass: required } : { warning: required }) },
    ]
  }
  if (gateId === 'G2') {
    const requirements = requirementsFrom(context)
    return [{
      criterion: '유효한 상위 요구사항 최소 1건 연결',
      kind: 'requirement',
      values: requirements,
      ...(requirements.length ? { pass: `${requirements.length}건 연결` } : { warning: '연결 없음' }),
    }]
  }
  const spec = [context.country, context.vehicleModel, context.trim].filter(Boolean).join(' · ')
  const vcs = (context.hwVcs ?? []).map((row) => row.upgVc).filter(Boolean)
  const statuses = vcs.map((vc) => upgVcScopeStatus(vc, context))
  const excluded = statuses.filter((status) => status === '미포함').length
  const unknown = statuses.filter((status) => status === '확인 불가').length
  const missing = !vehicleSpecComplete(context) ? '차량 사양 미입력'
    : !vcs.length ? 'UPG-VC 미연결'
      : excluded ? `UPG-VC ${excluded}건 범위 미포함`
        : unknown ? `UPG-VC ${unknown}건 범위 확인 불가` : ''
  return [{
    criterion: '대상 차량 사양이 적용 가능한 사양 범위에 포함',
    kind: 'chip',
    values: [...(spec ? [spec] : []), ...vcs.map((vc) => `UPG-VC ${vc}`)],
    ...(missing ? { warning: missing } : { pass: '범위 포함' }),
  }]
}

const basisTextOf = (items: GateBasisItem[]) =>
  items.map((item) => `${item.criterion}: ${item.value ?? (item.values ?? []).join(', ')}${item.pass ? ` (${item.pass})` : item.warning ? ` (${item.warning})` : ''}`).join(' / ')

const toneOf = (result: string): GateTone => {
  if (result === 'PASS') return 'pass'
  if (result === '검토 중' || result === 'CONDITIONAL' || result === 'FAIL') return 'warning'
  return 'pending'
}

// 판정 근거 확인 책임 역할은 화면에서 `~책임자`로 통일해 보인다(데이터셋 값은 사양서 표기 그대로 둔다).
export const displayJudgeRole = (role: string) => role.replace(/승인자$/, '책임자')

const viewOf = (record: GateRecord, source: GateSource): GateView => ({
  ...record,
  judgeRole: displayJudgeRole(record.judgeRole),
  checks: GATE_CHECKS[record.gateId] ?? [],
  source,
  tone: toneOf(record.result),
})

const isDemoFeature = (featureId: string, version: string) =>
  featureId === DEMO_FEATURE_ID && version === DEMO_FEATURE_VERSION

const demoTransitionNote = (gateId: string, passed: boolean) => {
  if (!passed) {
    if (gateId === 'G1') return 'G1 FAIL. Feature 필수 속성을 보완해야 합니다.'
    if (gateId === 'G2') return 'G2 FAIL. 상위 요구사항을 연결해야 합니다.'
    return 'G3 FAIL. 차량 사양이 적용 범위에 포함되는 UPG-VC를 연결해야 합니다.'
  }
  if (gateId === 'G1') return 'G1 PASS. G2·G3 PASS 후 APPROVED 전이 가능.'
  if (gateId === 'G2') return 'G2 PASS. G3 PASS 후 APPROVED 전이 가능.'
  return 'G3 PASS. G1~G3 통과로 APPROVED 전이 가능.'
}

const isoOf = (value: string) => {
  const match = /^(\d{4})[-.](\d{2})[-.](\d{2})/.exec(value ?? '')
  return match ? `${match[1]}-${match[2]}-${match[3]}` : ''
}

// Gate Record의 판정시각(2026-03-02 09:00 KST)과 시연 날짜(2026.10.23)를 같은 표기(2026.03.02)로 보여 준다.
export const formatGateDate = (value: string) => {
  const iso = isoOf(value)
  return iso ? iso.replace(/-/g, '.') : (value || '-')
}

// 승인 화면에서는 G1~G3만 판정 대상으로 보여 준다. 데이터셋의 FEAT-00022는
// RELEASED 상태로 기록되어 있으나 웹 데모에서는 이번에 등록하는 PROPOSED Feature이므로,
// 승인 요청일과 판정 근거는 웹에 입력된 현재 값으로 맞춘다.
const demoViewOf = (record: GateRecord, requestedAt: string | undefined, context: GateBasisContext = {}, lifecycle = 'PROPOSED'): GateView => {
  if (!approvalGateIds.has(record.gateId)) {
    return viewOf({
      ...record,
      result: '예정',
      inputResult: 'PENDING',
      basis: `승인 후 ${GATE_STAGE_LABELS[record.gateId]} 단계에서 판정 예정`,
      basisItems: undefined,
      evidenceRef: '-',
      judgedAt: '-',
      featureLifecycle: 'PROPOSED',
      transitionNote: '아직 판정 전입니다.',
    }, 'demo')
  }
  // G1~G3는 정의 승인 요청 시점에 일괄 판정한다. 요청 전 PROPOSED 상태에서는 판정 예정으로 둔다.
  if (!requestedAt && !LIFECYCLE_PAST_PROPOSED.has(lifecycle)) {
    return pendingView(record.featureId, record.version, record.gateId, lifecycle)
  }
  if (!earlierGatesPass(record.gateId, context)) return blockedView(record.featureId, record.version, record.gateId, lifecycle)
  const basisItems = basisItemsFor(record.featureId, record.version, record.gateId, context)
  const passed = attributeGatePasses(record.gateId, context)
  return viewOf({
    ...record,
    result: passed ? 'PASS' : 'FAIL',
    inputResult: passed ? 'PASS' : 'FAIL',
    basis: basisTextOf(basisItems),
    basisItems,
    judgedAt: requestedAt ?? DEMO_DATE_FALLBACK,
    featureLifecycle: 'PROPOSED',
    gateLifecycle: 'PROPOSED',
    transitionNote: demoTransitionNote(record.gateId, passed),
  }, 'dataset')
}

const fallbackView = (
  featureId: string,
  version: string,
  gateId: string,
  requestedAt?: string,
  context: GateBasisContext = {},
): GateView => {
  if (!earlierGatesPass(gateId, context)) return blockedView(featureId, version, gateId, 'PROPOSED')
  const basisItems = basisItemsFor(featureId, version, gateId, context)
  const passed = attributeGatePasses(gateId, context)
  return {
    id: `DEMO-${featureId}-${gateId}`,
    featureId,
    version,
    country: 'KR',
    gateId,
    gateName: GATE_NAMES[gateId] ?? gateId,
    inputResult: passed ? 'PASS' : 'FAIL',
    result: passed ? 'PASS' : 'FAIL',
    basis: basisTextOf(basisItems),
    basisItems,
    evidenceRef: demoEvidenceRef(featureId, gateId),
    judgeRole: GATE_ROLES[gateId] ?? '-',
    judgedAt: requestedAt ?? DEMO_DATE_FALLBACK,
    gateLifecycle: 'PROPOSED',
    featureLifecycle: 'PROPOSED',
    transitionNote: demoTransitionNote(gateId, passed),
    checks: GATE_CHECKS[gateId] ?? [],
    source: 'demo',
    tone: passed ? 'pass' : 'warning',
  }
}

const blockedView = (featureId: string, version: string, gateId: string, lifecycle: string): GateView => ({
  ...pendingView(featureId, version, gateId, lifecycle),
  basis: BLOCKED_BASIS,
  transitionNote: '앞선 Gate가 PASS가 아니어서 판정하지 않았습니다.',
})

const pendingView = (featureId: string, version: string, gateId: string, lifecycle: string): GateView => {
  const gateNumber = Number(gateId.slice(1))
  return {
    id: `PENDING-${featureId}-${gateId}`,
    featureId,
    version,
    country: 'KR',
    gateId,
    gateName: GATE_NAMES[gateId] ?? gateId,
    inputResult: 'PENDING',
    result: '예정',
    basis: `아직 판정 전입니다. ${GATE_STAGE_LABELS[gateId]} 단계에서 판정합니다.`,
    evidenceRef: '-',
    judgeRole: GATE_ROLES[gateId] ?? '-',
    judgedAt: '-',
    gateLifecycle: gateNumber <= 3 ? 'PROPOSED' : gateNumber <= 7 ? 'DEVELOPING' : 'VERIFIED',
    featureLifecycle: lifecycle,
    transitionNote: '-',
    checks: GATE_CHECKS[gateId] ?? [],
    source: 'demo',
    tone: 'pending',
  }
}

export const approvalGateItems = (featureId: string, version: string, requestedAt?: string, context: GateBasisContext = {}): GateView[] => {
  const records = gateRecordRows.filter((record) => record.featureId === featureId && record.version === version)
  const byGate = new Map(records.map((record) => [record.gateId, record]))
  return APPROVAL_GATE_IDS.map((gateId) => {
    const record = byGate.get(gateId)
    if (!record) return requestedAt ? fallbackView(featureId, version, gateId, requestedAt, context) : pendingView(featureId, version, gateId, 'PROPOSED')
    return isDemoFeature(featureId, version)
      ? demoViewOf(record, requestedAt, context)
      : viewOf(record, 'dataset')
  })
}

// 같은 Gate를 다시 판정하면 Gate Record가 여러 건 쌓인다(사양서: 재판정은 새 Record 발급). Gate 순서대로 묶어서 돌려준다.
const gateViewsByGate = (featureId: string, version: string, requestedAt: string | undefined, lifecycle: string, context: GateBasisContext) => {
  const records = gateRecordRows.filter((record) => record.featureId === featureId && record.version === version)
  const byGate = new Map<string, GateRecord[]>()
  records.forEach((record) => {
    const list = byGate.get(record.gateId) ?? []
    list.push(record)
    byGate.set(record.gateId, list)
  })
  const result = new Map<string, GateView[]>()
  ALL_GATE_IDS.forEach((gateId) => {
    const list = byGate.get(gateId)
    if (list?.length) {
      result.set(
        gateId,
        list
          .slice()
          .sort((left, right) => isoOf(left.judgedAt).localeCompare(isoOf(right.judgedAt)))
          .map((record) => isDemoFeature(featureId, version) ? demoViewOf(record, requestedAt, context, lifecycle) : viewOf(record, 'dataset')),
      )
      return
    }
    result.set(gateId, [approvalGateIds.has(gateId) && (Boolean(requestedAt) || LIFECYCLE_PAST_PROPOSED.has(lifecycle))
      ? fallbackView(featureId, version, gateId, requestedAt, context)
      : pendingView(featureId, version, gateId, lifecycle)])
  })
  return result
}

export type LifecycleHistoryState = 'PROPOSED' | 'APPROVED' | 'DEVELOPING' | 'VERIFIED' | 'RELEASED' | 'DEPRECATED' | 'RETIRED'

export type LifecycleHistoryGroup = {
  state: LifecycleHistoryState
  from: LifecycleHistoryState | null
  input: string
  criterion: string
  owner: string
  date: string
  reached: boolean
  gates: GateView[]
  description: string
  autoCondition?: string
}

const LIFECYCLE_ORDER: LifecycleHistoryState[] = ['PROPOSED', 'APPROVED', 'DEVELOPING', 'VERIFIED', 'RELEASED', 'DEPRECATED', 'RETIRED']
const LIFECYCLE_PREVIOUS: Record<LifecycleHistoryState, LifecycleHistoryState | null> = {
  PROPOSED: null,
  APPROVED: 'PROPOSED',
  DEVELOPING: 'APPROVED',
  VERIFIED: 'DEVELOPING',
  RELEASED: 'VERIFIED',
  DEPRECATED: 'RELEASED',
  RETIRED: 'DEPRECATED',
}

// Gate는 "판정을 수행한 단계"가 아니라 "그 상태로 진입할 때 확인하는 조건"으로 묶는다.
// 예: G1~G3은 PROPOSED에서 판정되지만, 이력 화면에서는 APPROVED 진입 근거로 보여 준다.
const LIFECYCLE_GATES: Record<LifecycleHistoryState, string[]> = {
  PROPOSED: [],
  APPROVED: ['G1', 'G2', 'G3'],
  DEVELOPING: [],
  VERIFIED: ['G4', 'G5', 'G6', 'G7'],
  RELEASED: ['G8', 'G9'],
  DEPRECATED: [],
  RETIRED: [],
}

const LIFECYCLE_META: Record<LifecycleHistoryState, {
  input: string
  criterion: string
  owner: string
  description: string
  autoCondition?: string
}> = {
  PROPOSED: {
    input: 'Feature 필수 속성',
    criterion: '초기 등록',
    owner: '-',
    description: 'Feature ID와 필수 속성을 등록한 초안 상태입니다.',
  },
  APPROVED: {
    input: '정의 승인 요청',
    criterion: 'G1~G3 PASS',
    owner: 'Feature 승인자',
    description: '정의 승인이 완료된 상태입니다.',
  },
  DEVELOPING: {
    input: 'Control Point 1건 이상',
    criterion: 'Gate 없음 · Registry 자동 판정',
    owner: '시스템(Registry)',
    description: 'Control Point와 정책을 연결하고 구현·검증을 진행하는 단계입니다.',
    autoCondition: 'Control Point 1건 이상 연결',
  },
  VERIFIED: {
    input: '개발·검증 완료',
    criterion: 'G4~G7 PASS',
    owner: '시스템(Registry)',
    description: '개발·검증이 완료된 상태입니다.',
  },
  RELEASED: {
    input: '출시 준비 완료',
    criterion: 'G8~G9 PASS',
    owner: 'Feature 출시 담당자',
    description: '고객 출시가 완료된 상태입니다.',
  },
  DEPRECATED: {
    input: '운영 종료 결정',
    criterion: 'Gate 없음 · 신규 구성 중단',
    owner: 'Feature 출시 담당자',
    description: '신규 구성·선택을 중단하고 기존 적용 이력은 유지하는 단계입니다.',
  },
  RETIRED: {
    input: '유효 종료일 경과',
    criterion: 'Gate 없음 · 이력 보존',
    owner: '시스템 / Feature 출시 담당자',
    description: '유효 종료일 경과·제공 종료 후 이력만 보존하는 최종 단계입니다.',
  },
}

// 사양서 표 3의 전이: PROPOSED -(G1~G3)-> APPROVED -(개발 진입)-> DEVELOPING -(G4~G7)-> VERIFIED -(G8~G9)-> RELEASED.
// Gate Record의 판정 단계(gateLifecycle)도 G1~G3 PROPOSED, G4~G7 DEVELOPING, G8~G9 VERIFIED로 같은 순서를 따른다.
export const buildLifecycleHistory = ({
  featureId,
  version,
  lifecycle,
  owner,
  registeredAt,
  requestedAt,
  name,
  description,
  asil,
  country,
  vehicleModel,
  trim,
  requirementId,
  hwVcs,
}: {
  featureId: string
  version: string
  lifecycle: string
  owner?: string
  registeredAt?: string
  requestedAt?: string
  name?: string
  description?: string
  asil?: string
  country?: string
  vehicleModel?: string
  trim?: string
  requirementId?: string
  hwVcs?: { upgVc: string }[]
}): LifecycleHistoryGroup[] => {
  const gates = gateViewsByGate(featureId, version, requestedAt, lifecycle, { owner, name, description, asil, country, vehicleModel, trim, requirementId, hwVcs })
  const orderIndex = LIFECYCLE_ORDER.indexOf(lifecycle as LifecycleHistoryState)
  const currentRank = orderIndex >= 0 ? orderIndex : LIFECYCLE_ORDER.length

  const latest = (gateIds: string[]) => {
    const dates = gateIds
      .flatMap((gateId) => gates.get(gateId) ?? [])
      .map((gate) => gate.judgedAt)
      .filter((value) => Boolean(isoOf(value)))
    if (!dates.length) return '-'
    return formatGateDate(dates.sort((left, right) => isoOf(left).localeCompare(isoOf(right)))[dates.length - 1])
  }

  const dateOf = (state: LifecycleHistoryState): string => {
    if (state === 'PROPOSED') return registeredAt ? formatGateDate(registeredAt) : '-'
    if (state === 'APPROVED' || state === 'DEVELOPING') return latest(['G1', 'G2', 'G3'])
    if (state === 'VERIFIED') return latest(['G4', 'G5', 'G6', 'G7'])
    if (state === 'RELEASED') return latest(['G8', 'G9'])
    return '-'
  }

  return LIFECYCLE_ORDER.map((state, index) => {
    const reached = currentRank >= index
    const meta = LIFECYCLE_META[state]
    return {
      state,
      from: LIFECYCLE_PREVIOUS[state],
      input: meta.input,
      criterion: meta.criterion,
      owner: state === 'PROPOSED' ? (owner || '-') : meta.owner,
      date: reached ? dateOf(state) : '-',
      reached,
      gates: LIFECYCLE_GATES[state].flatMap((gateId) => gates.get(gateId) ?? []),
      description: meta.description,
      autoCondition: meta.autoCondition,
    }
  })
}

