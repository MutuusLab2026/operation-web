import type { ApprovalResultView } from '../domain/approvalResult'
import { REGISTRANT, REGISTRY_APPROVER } from './registryFixtures'
import { PRODUCT_USER } from './userFixtures'
import { registryDatasetRows } from './registryDataset'
import { isBomId } from '../domain/bom'

// `승인 이력 보기` 팝업의 시연용 과거 이력. 데이터셋 v0.81에는 승인 이력이 없어 PROPOSED가 아닌 모든 Feature Version에 규칙으로 만들어 둔다.
// 같은 입력에 같은 결과가 나오도록 Registry 순서만으로 날짜를 정하고, 모두 시연 시작 전(2026-10-26 이전)의 값이다.
//  - APPROVED 승인: 모든 Version. 일부(4건 중 1건)는 먼저 반려된 뒤 보완해 다시 요청한 이력이 있다.
//  - BOM 승인: BOM ID(BOM-)가 있는 Version
//  - RELEASED 승인: RELEASED·DEPRECATED·RETIRED Version
// FEAT-00001만 전달 이미지(승인이력 팝업)의 값을 그대로 쓴다. 승인 사유는 선택이라 비워 두고, 반려 사유만 적는다.
// 시연 중 보낸 요청이 같은 구분에 있으면 그 기록이 이 값을 대신한다.
const pad = (value: number) => String(value).padStart(2, '0')
const stamp = (dayOffset: number, hour: number, minute: number) => `2026-10-${pad(5 + dayOffset)} ${pad(hour)}:${pad(minute)}`

const REJECTION_REASONS = [
  'Gate 3 Variant Gate-UPG-VC 미입력',
  'Gate 2 Requirement Gate-Requirement 미연결',
  'Gate 1 Feature Gate-필수 속성 미입력',
]

type Span = [string, string]

const entry = (type: ApprovalResultView['type'], title: string, [requestedAt, decidedAt]: Span, result: 'APPROVED' | 'REJECTED', reason = ''): ApprovalResultView => ({
  type,
  title,
  requester: REGISTRANT,
  requestedAt,
  approver: REGISTRY_APPROVER,
  decidedAt,
  result,
  reason,
})

// Version 하나의 이력(시간순). 화면에서는 최근이 위로 정렬한다.
const buildHistory = (rejected: Span | undefined, rejectReason: string, approved: Span, bom: Span | undefined, released: Span | undefined): ApprovalResultView[] => [
  ...(rejected ? [entry('LIFECYCLE', 'APPROVED 승인', rejected, 'REJECTED', rejectReason)] : []),
  entry('LIFECYCLE', 'APPROVED 승인', approved, 'APPROVED'),
  ...(bom ? [entry('BOM', 'BOM 승인', bom, 'APPROVED')] : []),
  ...(released ? [entry('LIFECYCLE', 'RELEASED 승인', released, 'APPROVED')] : []),
]

const FEAT_00001_V210: Span[] = [['2026-10-26 09:30', '2026-10-26 13:50'], ['2026-10-27 09:30', '2026-10-27 11:30'], ['2026-10-27 17:30', '2026-10-28 09:45']]

export const APPROVAL_HISTORY_FIXTURES: Record<string, ApprovalResultView[]> = Object.fromEntries(
  registryDatasetRows.flatMap((row, index) => {
    const key = `${row.featureId}@${row.version}`
    if (key === 'FEAT-00001@2.1.0') return [[key, buildHistory(FEAT_00001_V210[0], REJECTION_REASONS[0], FEAT_00001_V210[1], FEAT_00001_V210[2], undefined)]]
    if (row.lifecycle === 'PROPOSED') return []
    const day = index % 14
    const rejected: Span | undefined = index % 4 === 1 ? [stamp(day, 9, 30), stamp(day, 15, 10)] : undefined
    const approvedDay = rejected ? day + 2 : day
    const approved: Span = [stamp(approvedDay, 10, 0), stamp(approvedDay, 14, 20)]
    const bom: Span | undefined = isBomId(row.baselineId) ? [stamp(approvedDay + 1, 9, 40), stamp(approvedDay + 1, 16, 5)] : undefined
    const released: Span | undefined = ['RELEASED', 'DEPRECATED', 'RETIRED'].includes(row.lifecycle) ? [stamp(approvedDay + 3, 10, 30), stamp(approvedDay + 4, 11, 0)] : undefined
    return [[key, buildHistory(rejected, REJECTION_REASONS[index % REJECTION_REASONS.length], approved, bom, released)]]
  }),
)

// 상품(Catalog)의 시연용 과거 이력: PROPOSED가 아니면 APPROVED 승인, RELEASED 이후면 RELEASED 승인(고객 출시 승인)을 둔다.
// 상품 순서(index)만으로 날짜를 정해 같은 입력에 같은 결과가 나온다.
export const catalogApprovalHistoryOf = (lifecycle: string, index: number): ApprovalResultView[] => {
  if (lifecycle === 'PROPOSED') return []
  const day = index % 14
  const catalogEntry = (title: string, [requestedAt, decidedAt]: Span): ApprovalResultView => ({
    type: 'LIFECYCLE',
    title,
    requester: PRODUCT_USER.name,
    requestedAt,
    approver: REGISTRY_APPROVER,
    decidedAt,
    result: 'APPROVED',
    reason: '',
  })
  const released = ['RELEASED', 'DEPRECATED', 'RETIRED'].includes(lifecycle)
  return [
    ...(released ? [catalogEntry('RELEASED 승인', [stamp(day + 3, 10, 30), stamp(day + 4, 11, 0)])] : []),
    catalogEntry('APPROVED 승인', [stamp(day, 10, 0), stamp(day, 14, 20)]),
  ]
}
