import { daysBetween, shiftDays, todayText } from './demoClock'
import type { Catalog } from './catalog'
import { approvalHistoryKeys } from '../mocks/approvalFixtures'
import { bomItems } from '../mocks/bomFixtures'

export type ApprovalType = 'LIFECYCLE' | 'BOM'

export type RecentApproval = {
  kind: 'FEAT' | 'CAT'
  type: ApprovalType
  id: string
  name: string
  version: string
  baselineId: string
  owner: string
  date: string
  status: string
  result?: 'APPROVED' | 'REJECTED' // 없으면 승인
  reason?: string // 승인 사유(선택) 또는 반려 사유
}

// RECENT APPROVAL·History & Audit 시연 데이터의 날짜 기준일. 화면에서는 오늘을 기준으로 옮긴다.
const APPROVAL_FIXTURE_DAY = '2026-10-16'

// 같은 대상의 같은 승인 종류는 한 행으로 두고 값(결과·승인일)만 최신으로 바꾼다. 행은 처음 생긴 자리에 둔다.
// Lifecycle 승인과 BOM 승인은 별도 업무라 종류가 달라 각각 한 행이다.
const mergeSameTarget = (rows: RecentApproval[]): RecentApproval[] => {
  const merged = new Map<string, RecentApproval>()
  ;[...rows].reverse().forEach((row) => merged.set(`${row.kind}|${row.type}|${row.id}|${row.version}`, row))
  return [...merged.values()].reverse()
}

// 시연 중 승인한 건과 데이터셋 기준 승인 이력을 합친다(최근이 앞).
export const buildRecentApprovals = (catalogs: Catalog[], approvedInDemo: RecentApproval[]): RecentApproval[] => {
  const dayShift = Math.max(0, daysBetween(APPROVAL_FIXTURE_DAY, todayText()))
  const fromData = approvalHistoryKeys.flatMap((key): RecentApproval[] => {
    const date = shiftDays(key.date, dayShift)
    if (key.kind === 'CAT') {
      const catalog = catalogs.find((entry) => entry.id === key.id)
      return catalog ? [{ kind: 'CAT', type: 'LIFECYCLE', id: catalog.id, name: catalog.name, version: catalog.version, baselineId: '-', owner: catalog.owner, date, status: catalog.lifecycle }] : []
    }
    const item = bomItems.find((entry) => entry.featureId === key.id && entry.version === key.version)
    return item ? [{ kind: 'FEAT', type: 'LIFECYCLE', id: item.featureId, name: item.featureName, version: item.version, baselineId: item.baselineId, owner: item.owner, date, status: item.lifecycle }] : []
  })
  return [...mergeSameTarget(approvedInDemo), ...fromData]
}
