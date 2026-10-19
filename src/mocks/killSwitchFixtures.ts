import type { KillItem, KillProgress, KillRisk, KillSwitchState } from '../domain/killSwitch'

// Figma Demo > Kill Switch (2026-10-14 디자인)의 구성. Feature ID·이름은 데이터셋(v0.81, BOM)의 Beginner Care Pass 구성 Feature를 쓰고,
// 위험도·감지 시각·요청 날짜·진행률·VIN 수·위험도 분포·월 완료 건수는 데이터셋에 없어 Figma 값을 쓴다.
const CCS = 'CCS'
const items: KillItem[] = [
  { key: 'KS-1', featureId: 'FEAT-00025', risk: '긴급', detectedAt: '2026-10-15 14:13', status: '이상 감지', approverDept: CCS },
  { key: 'KS-2', featureId: 'FEAT-00026', risk: '높음', detectedAt: '2026-10-15 09:13', status: '이상 감지', approverDept: CCS },
  { key: 'KS-3', featureId: 'FEAT-00027', risk: '높음', detectedAt: '2026-10-15 08:11', status: '이상 감지', approverDept: CCS },
  { key: 'KS-4', featureId: 'FEAT-00029', risk: '긴급', detectedAt: '2026-10-15 08:40', status: '담당자 검토', approverDept: CCS, approver: '김철수 책임연구원', requestedAt: '2026-10-15 09:13' },
  { key: 'KS-5', featureId: 'FEAT-00030', risk: '높음', detectedAt: '2026-10-15 07:52', status: '담당자 검토', approverDept: CCS, approver: '김철수 책임연구원', requestedAt: '2026-10-15 08:11' },
  { key: 'KS-6', featureId: 'FEAT-00028', risk: '높음', detectedAt: '2026-10-13 10:20', status: '배포 중', approverDept: CCS, approver: '김철수 책임연구원', requestedAt: '2026-10-13 11:02' },
  { key: 'KS-7', featureId: 'FEAT-00031', risk: '낮음', detectedAt: '2026-10-12 16:05', status: '배포 중', approverDept: CCS, approver: '김철수 책임연구원', requestedAt: '2026-10-12 16:40' },
  { key: 'KS-8', featureId: 'FEAT-00032', risk: '낮음', detectedAt: '2026-10-14 14:58', status: '배포 완료', approverDept: CCS, approver: '김철수 책임연구원', requestedAt: '2026-10-14 15:31' },
  { key: 'KS-9', featureId: 'FEAT-00033', risk: '낮음', detectedAt: '2026-09-12 10:30', status: '배포 완료', approverDept: CCS, approver: '김철수 책임연구원', requestedAt: '2026-09-12 11:12' },
]

export const createInitialKillSwitchState = (): KillSwitchState => ({ items: items.map((item) => ({ ...item })) })

// 시연에서 Kill Switch 요청을 보낸 시각(같은 입력에 같은 결과가 나오도록 고정)과 목록 필터의 `오늘`
export const KILL_REQUEST_TIME = '2026-10-15 14:25'
export const KILL_TODAY = '2026-10-15'
export const KILL_APPROVER_OPTIONS = ['김철수 책임연구원']
export const KILL_APPROVER_DEPT_LABEL = 'CCS 팀'

// 메인 상단 카드: 이번 달 Kill Switch 완료 건수와 전월 대비 문구
export const KILL_SWITCH_MONTH_LABEL = '10월'
export const KILL_SWITCH_MONTH_DONE = 3
export const KILL_SWITCH_MONTH_DIFF = { direction: '감소', count: 1 }

// Kill Switch 배포 중 (상태가 `배포 중`인 건의 진행률)
export const killProgress: KillProgress[] = [
  { featureId: 'FEAT-00028', percent: 27, done: 1724, total: 16455 },
  { featureId: 'FEAT-00031', percent: 89, done: 1899, total: 2331 },
]
export const KILL_PROGRESS_TIME = '2026-10-02 14:40:22'

// 위험도 분포 (누적 이상 감지 건수)
export const killRiskDistribution: { risk: KillRisk; count: number }[] = [
  { risk: '긴급', count: 6 },
  { risk: '높음', count: 16 },
  { risk: '낮음', count: 38 },
]

// Feature 이상 감지 상세. 데이터셋에 이상 감지 사유·차량 수가 없어 Figma 문구를 쓴다(시연 대상 FEAT-00025만 작성).
export type KillDetail = {
  reason: string[]
  facts: [string, string][]
  affectedVehicles: string
  potentialVehicles: string
  observation: [string, string][]
  action: string // 확인 팝업의 `요청 조치`
}

export const killDetails: Record<string, KillDetail> = {
  'FEAT-00025': {
    reason: [
      '전방 안전거리 사전 안내가 표시되지 않는 현상이 반복 확인되었습니다.',
      '고속도로 주행 중 전방 차량과의 거리가 좁아져 사전 안내 조건을 충족했으나, 안전거리 유지 안내가 표시되지 않는 사례가 확인되었습니다.',
      '최근 7일간 관측 차량 8,400대 중 126대에서 동일 현상이 확인되었습니다. 동일 버전 차량에 대해 기능 일시 중단을 검토하고, 사용자에게 기능 이상 및 정차 필요성을 안내하도록 담당 부서에 요청할 필요가 있습니다.',
    ],
    facts: [
      ['정상 기대 동작', '일반적인 안내 시점보다 넓은 거리에서 안전 거리 유지 안내 제공'],
      ['관찰된 이상', '사전 안내 조건을 충족했지만 안내가 표시되지 않음'],
      ['현장 사례 확인', '126대에서 안내 누락 사건 203건 확인'],
      ['재현 검증', '현장 사례와 동일한 조건의 시험에서 안내 누락 재현'],
      ['현재 분석 상태', '현상과 재현 조건 확인 완료. 원인은 분석중'],
      ['사고·피해 확인', '현재 접수된 관련 사고·부상 보고 없음. 추가 확인 진행 중'],
    ],
    affectedVehicles: '126대',
    potentialVehicles: '동일 버전 적용 차량 12,112대',
    observation: [
      ['관측 기간', '2026-10-07 ~ 2026-10-13'],
      ['관측 차량', '기간 내 해당 기능을 사용했고 관측 정보가 확보된 8,400대'],
      ['집계 수준', '이상 차량 수는 중복 제거, 사건 수는 반복 발생 포함'],
      ['조치 검토 상태', '검토 전'],
    ],
    action: '전방 안전 거리 사전 안내 기능 일시 중단 및 해당 Feature 안전 전환',
  },
}

// 상세 자료가 없는 Feature의 확인 팝업 `요청 조치`
export const KILL_DEFAULT_ACTION = '해당 Feature 기능 일시 중단 및 안전 전환'
