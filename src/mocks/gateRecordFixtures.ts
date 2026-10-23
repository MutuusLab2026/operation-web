import { gateRecordRows, type GateRecord } from './gateRecordDataset'
import { DEMO_FEATURE_ID } from './registryFixtures'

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
  G1: 'Feature 정의 승인자',
  G2: '요구사항 검토 책임자',
  G3: '차량 사양 승인자',
  G4: '제어 통합 책임자',
  G5: '검증시험 책임자',
  G6: '협력사 품질 승인자',
  G7: '기능안전·보안 승인자',
  G8: 'OTA 릴리스 승인자',
  G9: '운영 출시 승인자',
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
  G3: '대상 차량 사양이 적용 가능한 사양 범위에 포함',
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

const DEMO_DATE_FALLBACK = '2026.10.23'
const approvalGateIds = new Set<string>(APPROVAL_GATE_IDS)
const LIFECYCLE_PAST_PROPOSED = new Set(['APPROVED', 'DEVELOPING', 'VERIFIED', 'RELEASED', 'DEPRECATED', 'RETIRED'])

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

const toneOf = (result: string): GateTone => {
  if (result === 'PASS') return 'pass'
  if (result === '검토 중' || result === 'CONDITIONAL' || result === 'FAIL') return 'warning'
  return 'pending'
}

const viewOf = (record: GateRecord, source: GateSource): GateView => ({
  ...record,
  checks: GATE_CHECKS[record.gateId] ?? [],
  source,
  tone: toneOf(record.result),
})

const isDemoFeature = (featureId: string, version: string) =>
  featureId === DEMO_FEATURE_ID && version === DEMO_FEATURE_VERSION

const demoTransitionNote = (gateId: string) => {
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
// 승인 요청일과 현재 Lifecycle만 웹 상태로 맞추고 판정자·Evidence는 데이터셋 값을 유지한다.
const demoViewOf = (record: GateRecord, requestedAt?: string): GateView => {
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
  return viewOf({
    ...record,
    result: 'PASS',
    inputResult: 'PASS',
    basis: '웹 데모 기준: 승인 요청 시 판정. 판정자·Evidence는 데이터셋 Gate Record를 따름.',
    basisItems: undefined,
    judgedAt: requestedAt ?? DEMO_DATE_FALLBACK,
    featureLifecycle: 'PROPOSED',
    gateLifecycle: 'PROPOSED',
    transitionNote: demoTransitionNote(record.gateId),
  }, 'dataset')
}

const fallbackView = (
  featureId: string,
  version: string,
  gateId: string,
  requestedAt?: string,
): GateView => ({
  id: `DEMO-${featureId}-${gateId}`,
  featureId,
  version,
  country: 'KR',
  gateId,
  gateName: GATE_NAMES[gateId] ?? gateId,
  inputResult: 'PASS',
  result: 'PASS',
  basis: '데이터셋 Gate Record 없음 · 승인 요청 시 시연용으로 생성한 판정',
  evidenceRef: demoEvidenceRef(featureId, gateId),
  judgeRole: GATE_ROLES[gateId] ?? '-',
  judgedAt: requestedAt ?? DEMO_DATE_FALLBACK,
  gateLifecycle: 'PROPOSED',
  featureLifecycle: 'PROPOSED',
  transitionNote: '시연용 기본값',
  checks: GATE_CHECKS[gateId] ?? [],
  source: 'demo',
  tone: 'pass',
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

export const approvalGateItems = (featureId: string, version: string, requestedAt?: string): GateView[] => {
  const records = gateRecordRows.filter((record) => record.featureId === featureId && record.version === version)
  const byGate = new Map(records.map((record) => [record.gateId, record]))
  return APPROVAL_GATE_IDS.map((gateId) => {
    const record = byGate.get(gateId)
    if (!record) return fallbackView(featureId, version, gateId, requestedAt)
    return isDemoFeature(featureId, version)
      ? demoViewOf(record, requestedAt)
      : viewOf(record, 'dataset')
  })
}

// 같은 Gate를 다시 판정하면 Gate Record가 여러 건 쌓인다(사양서: 재판정은 새 Record 발급). Gate 순서대로 묶어서 돌려준다.
const gateViewsByGate = (featureId: string, version: string, requestedAt?: string, lifecycle = 'PROPOSED') => {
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
          .map((record) => isDemoFeature(featureId, version) ? demoViewOf(record, requestedAt) : viewOf(record, 'dataset')),
      )
      return
    }
    result.set(gateId, [approvalGateIds.has(gateId) && (Boolean(requestedAt) || LIFECYCLE_PAST_PROPOSED.has(lifecycle))
      ? fallbackView(featureId, version, gateId, requestedAt)
      : pendingView(featureId, version, gateId, lifecycle)])
  })
  return result
}

export type LifecycleHistoryState = 'PROPOSED' | 'APPROVED' | 'DEVELOPING' | 'VERIFIED' | 'RELEASED'

export type LifecycleHistoryGroup = {
  state: LifecycleHistoryState
  input: string
  criterion: string
  owner: string
  date: string
  reached: boolean
  gates: GateView[]
}

const LIFECYCLE_ORDER: LifecycleHistoryState[] = ['PROPOSED', 'APPROVED', 'DEVELOPING', 'VERIFIED', 'RELEASED']
const LIFECYCLE_GATES: Record<LifecycleHistoryState, string[]> = {
  PROPOSED: ['G1', 'G2', 'G3'],
  APPROVED: [],
  DEVELOPING: ['G4', 'G5', 'G6', 'G7'],
  VERIFIED: ['G8', 'G9'],
  RELEASED: [],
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
}: {
  featureId: string
  version: string
  lifecycle: string
  owner?: string
  registeredAt?: string
  requestedAt?: string
}): LifecycleHistoryGroup[] => {
  const gates = gateViewsByGate(featureId, version, requestedAt, lifecycle)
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
    if (state === 'PROPOSED') return registeredAt ? formatGateDate(registeredAt) : latest(['G1', 'G2', 'G3'])
    if (state === 'APPROVED' || state === 'DEVELOPING') return latest(['G1', 'G2', 'G3'])
    if (state === 'VERIFIED') return latest(['G4', 'G5', 'G6', 'G7'])
    return latest(['G8', 'G9'])
  }

  return LIFECYCLE_ORDER.map((state, index) => {
    const reached = currentRank >= index
    return {
      state,
      input: state === 'PROPOSED' ? 'Feature 필수 속성' : state === 'DEVELOPING' ? 'Control Point 1건 이상' : '-',
      criterion:
        state === 'PROPOSED' ? '필수 속성 입력'
          : state === 'APPROVED' ? 'Gate 1~Gate 3 통과'
            : state === 'DEVELOPING' ? '정의 승인 후 개발 진입'
              : state === 'VERIFIED' ? 'Gate 4~Gate 7 통과'
                : 'Gate 8~Gate 9 통과 · 고객 출시 승인',
      owner:
        state === 'PROPOSED' ? (owner || '-')
          : state === 'APPROVED' ? 'Feature 승인자'
            : state === 'DEVELOPING' || state === 'VERIFIED' ? '시스템(Registry)'
              : 'Feature 출시 담당자',
      date: reached ? dateOf(state) : '-',
      reached,
      gates: LIFECYCLE_GATES[state].flatMap((gateId) => gates.get(gateId) ?? []),
    }
  })
}

