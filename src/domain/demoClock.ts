// 시연 중 처리한 일(등록·승인 요청·승인·정책 배포·Kill Switch 요청)의 날짜는 처리한 날(이 PC의 현재 날짜)로 남긴다.
// 언제 시연해도 등록 → 요청 → 승인 → 배포 → Kill Switch 순서와 날짜가 어긋나지 않게 하기 위함이다(운영자 요청, 2026-10-19).
const pad = (value: number) => String(value).padStart(2, '0')

// 지금 시각(ms). 승인 요청·처리 시점(시·분)을 남길 때 쓴다.
export const nowMs = () => Date.now()

// 2026-10-19
export const todayText = (now = new Date()) => `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
// 2026-10-19 14:25
export const nowText = (now = new Date()) => `${todayText(now)} ${pad(now.getHours())}:${pad(now.getMinutes())}`
// Registry 표기(2026.10.19)
export const toDotDate = (text: string) => text.replace(/-/g, '.')
// YYYY-MM-DD에 일 수를 더한다(음수면 과거).
export const shiftDays = (dateText: string, days: number) => {
  const [year, month, day] = dateText.split('-').map(Number)
  return todayText(new Date(year, month - 1, day + days))
}
// 두 YYYY-MM-DD 사이의 일 수(to - from)
export const daysBetween = (from: string, to: string) => {
  const [fy, fm, fd] = from.split('-').map(Number)
  const [ty, tm, td] = to.split('-').map(Number)
  return Math.round((new Date(ty, tm - 1, td).getTime() - new Date(fy, fm - 1, fd).getTime()) / 86400000)
}

// WEEKLY APPROVAL 라벨: 오늘이 마지막 날인 최근 7일과 그 전 7일(앞이 더 이전)
const monthDay = (dateText: string) => dateText.slice(5).replace('-', '.')
const weekRangeText = (end: string) => `${monthDay(shiftDays(end, -6))}~${monthDay(end)}`
export const recentWeekLabels = (now = new Date()) => {
  const today = todayText(now)
  return [weekRangeText(shiftDays(today, -7)), weekRangeText(today)]
}
