// Figma Demo > Kill Switch (2026-10-14 디자인) 기준. 표기는 Figma 문구를 그대로 사용한다.
export type KillRisk = '긴급' | '높음' | '낮음'

// Kill Switch 진행 현황(상세 화면의 단계 표시)과 목록의 `상태` 값.
export const KILL_STEPS = ['이상 감지', 'Kill Switch 요청', '담당자 검토', 'Kill Switch 배포 준비', '배포 중', '배포 완료'] as const
export type KillStatus = (typeof KILL_STEPS)[number]

// 이상 감지부터 배포 완료까지 한 Feature의 Kill Switch 건. `이상 감지`는 Feature 이상 감지 목록,
// 그 뒤 단계는 Kill Switch 승인 요청 목록에 보인다.
export type KillItem = {
  key: string
  featureId: string
  risk: KillRisk
  detectedAt: string // 감지 시각 (YYYY-MM-DD HH:mm)
  status: KillStatus
  approverDept: string // 승인 담당 부서
  approver?: string // 승인자 (요청할 때 선택)
  requestedAt?: string // 요청 날짜 (YYYY-MM-DD HH:mm)
}

export type KillSwitchState = { items: KillItem[] }

export type KillProgress = { featureId: string; percent: number; done: number; total: number }

export const isKillRequested = (item: KillItem) => item.status !== '이상 감지'

// 시연용 배포 진행: 요청 이후 담당자 검토 → 배포 준비 → 배포 중 → 배포 완료를 차례로 진행한다(데모 시각효과).

// 승인 대기 중인 요청(메인 `승인 요청` 카드): 요청 후 배포 준비가 끝나기 전까지
export const isKillAwaitingApproval = (item: KillItem) =>
  item.status === 'Kill Switch 요청' || item.status === '담당자 검토' || item.status === 'Kill Switch 배포 준비'

// 진행 현황 표시: 끝난 단계 수와 지금 진행 중인 단계. `이상 감지`는 첫 단계가 진행 중,
// 요청 이후에는 현재 상태까지 끝난 것으로 보고 다음 단계가 진행 중이다(배포 완료는 모두 끝남).
export const killStepProgress = (status: KillStatus) => {
  const index = KILL_STEPS.indexOf(status)
  if (status === '이상 감지') return { done: 0, current: 0 }
  if (status === '배포 완료') return { done: KILL_STEPS.length, current: -1 }
  return { done: index + 1, current: index + 1 }
}
