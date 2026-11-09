import { daysBetween, nowText, shiftDays, todayText } from '../domain/demoClock'
import type { KillItem, KillProgress, KillSwitchState } from '../domain/killSwitch'

// Figma Demo > Kill Switch (2026-10-14 디자인)의 구성. 첫 줄(KS-1)은 시나리오 v0.81 Scene 4의 대상인 시연 Feature(FEAT-00022 전방 안전거리 3단계)이고,
// 나머지 줄(KS-2~8)은 데이터셋(v0.81, BOM)의 Feature 중 이름이 서로 다른 것을 쓴다(같은 이름이 여러 번 나오지 않게). 차량 안내가 있는
// Feature(전방 안전거리·급가속 억제·IC·JC)와 이름이 비슷한 줄은 요청 현황에 미리 넣지 않는다: 이상 감지에는 IC·JC 경로 사전안내(KS-2)만 남기고,
// 시연에서 요청을 보내면 요청 현황에 나타난다. 배포 완료 줄은 폐기·종료된 Gen1 Feature(후석 엔터테인먼트, 레거시 원격 시동)다.
// 위험도·감지 시각·요청 날짜·진행률·VIN 수·위험도 분포·월 완료 건수는 데이터셋에 없어 Figma 값을 쓴다.
// 날짜는 시연하는 날을 기준으로 옮긴다(운영자 요청, 2026-10-27): 아래 값은 Figma 기준일(FIXTURE_DAY) 기준이며,
// 화면을 여는 날과의 차이만큼 날짜를 옮기고 시각은 그대로 둔다. KS-1(시연 Feature)의 감지 시각은 데모를 시작한 시각 10분 전이다.
const FIXTURE_DAY = '2026-10-15'
const CCS = 'CCS'
const items: KillItem[] = [
  { key: 'KS-1', featureId: 'FEAT-00022', risk: '긴급', detectedAt: '2026-10-15 14:13', status: '이상 감지', approverDept: CCS },
  { key: 'KS-2', featureId: 'FEAT-00024', risk: '높음', detectedAt: '2026-10-15 08:11', status: '이상 감지', approverDept: CCS },
  { key: 'KS-3', featureId: 'FEAT-00002', risk: '긴급', detectedAt: '2026-10-15 08:40', status: '담당자 검토', approverDept: CCS, approver: '김철수 책임연구원', requestedAt: '2026-10-15 09:13' },
  { key: 'KS-4', featureId: 'FEAT-00004', risk: '높음', detectedAt: '2026-10-15 07:52', status: '담당자 검토', approverDept: CCS, approver: '김철수 책임연구원', requestedAt: '2026-10-15 08:11' },
  { key: 'KS-5', featureId: 'FEAT-00005', risk: '높음', detectedAt: '2026-10-13 10:20', status: '배포 중', approverDept: CCS, approver: '김철수 책임연구원', requestedAt: '2026-10-13 11:02' },
  { key: 'KS-6', featureId: 'FEAT-00163', risk: '낮음', detectedAt: '2026-10-12 16:05', status: '배포 중', approverDept: CCS, approver: '김철수 책임연구원', requestedAt: '2026-10-12 16:40' },
  { key: 'KS-7', featureId: 'FEAT-00017', risk: '낮음', detectedAt: '2026-10-14 14:58', status: '배포 완료', approverDept: CCS, approver: '김철수 책임연구원', requestedAt: '2026-10-14 15:31' },
  { key: 'KS-8', featureId: 'FEAT-00018', risk: '낮음', detectedAt: '2026-09-12 10:30', status: '배포 완료', approverDept: CCS, approver: '김철수 책임연구원', requestedAt: '2026-09-12 11:12' },
]

const shiftDateTime = (text: string, days: number) => `${shiftDays(text.slice(0, 10), days)}${text.slice(10)}`

export const createInitialKillSwitchState = (now = new Date()): KillSwitchState => {
  const days = daysBetween(FIXTURE_DAY, todayText(now))
  return {
    items: items.map((item) => (item.key === 'KS-1'
      ? { ...item, detectedAt: nowText(new Date(now.getTime() - 10 * 60 * 1000)) }
      : { ...item, detectedAt: shiftDateTime(item.detectedAt, days), ...(item.requestedAt ? { requestedAt: shiftDateTime(item.requestedAt, days) } : {}) })),
  }
}

export const KILL_APPROVER_OPTIONS = ['김철수 책임연구원']
export const KILL_APPROVER_DEPT_LABEL = 'CCS 팀'

// 메인 상단 카드: 이번 달 Kill Switch 완료 건수와 전월 대비 문구(달은 시연하는 달)
export const killSwitchMonthLabel = (now = new Date()) => `${now.getMonth() + 1}월`
export const KILL_SWITCH_MONTH_DONE = 3
export const KILL_SWITCH_MONTH_DIFF = { direction: '감소', count: 1 }

// Kill Switch 배포 중 (상태가 `배포 중`인 건의 진행률)
export const killProgress: KillProgress[] = [
  { featureId: 'FEAT-00005', percent: 27, done: 1724, total: 16455 },
  { featureId: 'FEAT-00163', percent: 89, done: 1899, total: 2331 },
]
// `배포 중` 진행률을 마지막으로 받은 시각: 화면을 그린 시각
export const killProgressTime = (now = new Date()) => `${nowText(now)}:${String(now.getSeconds()).padStart(2, '0')}`

// 관측 기간: 최근 7일이 원칙이지만 Feature가 생기기 전은 관측할 수 없으므로 시작일은 Feature 등록일보다 앞서지 않는다.
// featureFrom이 없으면(Feature 등록 전) 관측할 수 없어 '-'.
export const killObservationPeriod = (featureFrom: string | undefined, now = new Date()) => {
  if (!featureFrom) return '-'
  const today = todayText(now)
  const weekStart = shiftDays(today, -6)
  return `${featureFrom > weekStart ? featureFrom : weekStart} ~ ${today}`
}

// Feature 이상 감지 상세. 데이터셋에 이상 감지 사유·차량 수가 없어 Figma 문구를 쓴다(시연 대상 FEAT-00022와 두 번째 Kill Switch 시연용 FEAT-00024만 작성).
export type KillDetail = {
  reason: string[]
  facts: [string, string][]
  affectedVehicles: string
  potentialVehicles: string
  observation: [string, string][]
  action: string // 확인 팝업의 `요청 조치`
}

export const killDetails: Record<string, KillDetail> = {
  'FEAT-00022': {
    reason: [
      '전방 안전거리 사전 안내가 표시되지 않는 현상이 반복 확인되었습니다.',
      '고속도로 주행 중 전방 차량과의 거리가 좁아져 사전 안내 조건을 충족했으나, 안전거리 유지 안내가 표시되지 않는 사례가 확인되었습니다.',
      '관측 기간 동안 관측 차량 8,400대 중 126대에서 동일 현상이 확인되었습니다. 동일 버전 차량에 대해 기능 일시 중단을 검토하고, 사용자에게 기능 이상 및 정차 필요성을 안내하도록 담당 부서에 요청할 필요가 있습니다.',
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
      ['관측 기간', ''], // 화면에서 killObservationPeriod로 채운다
      ['관측 차량', '기간 내 해당 기능을 사용했고 관측 정보가 확보된 8,400대'],
      ['집계 수준', '이상 차량 수는 중복 제거, 사건 수는 반복 발생 포함'],
      ['조치 검토 상태', '검토 전'],
    ],
    action: '전방 안전 거리 사전 안내 기능 일시 중단 및 해당 Feature 안전 전환',
  },
  // 두 번째 Kill Switch 시연용(KS-2). 사유 문구는 FEAT-00022의 구성과 말투를 따른 시연용 값이다.
  'FEAT-00024': {
    reason: [
      'IC·JC 경로 사전 안내가 실제 분기 방향과 다르게 표시되거나 표시되지 않는 현상이 반복 확인되었습니다.',
      '고속도로 주행 중 IC·JC 진입 구간에 가까워져 사전 안내 조건을 충족했으나, 안내가 늦게 표시되거나 필요한 차선이 다르게 표시된 사례가 확인되었습니다.',
      '관측 기간 동안 관측 차량 6,200대 중 73대에서 동일 현상이 확인되었습니다. 동일 버전 차량에 대해 기능 일시 중단을 검토하고, 사용자에게 기능 이상 및 정차 필요성을 안내하도록 담당 부서에 요청할 필요가 있습니다.',
    ],
    facts: [
      ['정상 기대 동작', 'IC·JC 진입 전에 진입·진출 방향, 남은 거리, 필요한 차선을 실제 차선 형태로 사전 안내'],
      ['관찰된 이상', '사전 안내 조건을 충족했지만 안내가 늦거나 필요한 차선이 다르게 표시됨'],
      ['현장 사례 확인', '73대에서 안내 오표시 사건 118건 확인'],
      ['재현 검증', '현장 사례와 동일한 구간의 시험에서 안내 오표시 재현'],
      ['현재 분석 상태', '현상과 재현 조건 확인 완료. 원인은 분석중'],
      ['사고·피해 확인', '현재 접수된 관련 사고·부상 보고 없음. 추가 확인 진행 중'],
    ],
    affectedVehicles: '73대',
    potentialVehicles: '동일 버전 적용 차량 9,840대',
    observation: [
      ['관측 기간', ''], // 화면에서 killObservationPeriod로 채운다
      ['관측 차량', '기간 내 해당 기능을 사용했고 관측 정보가 확보된 6,200대'],
      ['집계 수준', '이상 차량 수는 중복 제거, 사건 수는 반복 발생 포함'],
      ['조치 검토 상태', '검토 전'],
    ],
    action: 'IC·JC 경로 사전 안내 기능 일시 중단 및 일반 내비게이션 안내로 전환',
  },
}

// 상세 자료가 없는 Feature의 확인 팝업 `요청 조치`
export const KILL_DEFAULT_ACTION = '해당 Feature 기능 일시 중단 및 안전 전환'
