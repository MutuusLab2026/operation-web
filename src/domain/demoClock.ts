// 시연 중 처리한 일(등록·승인 요청·승인·정책 배포·Kill Switch 요청)의 날짜는 처리한 날(이 PC의 현재 날짜)로 남긴다.
// 언제 시연해도 등록 → 요청 → 승인 → 배포 → Kill Switch 순서와 날짜가 어긋나지 않게 하기 위함이다(운영자 요청, 2026-10-19).
const pad = (value: number) => String(value).padStart(2, '0')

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

// WEEKLY APPROVAL(저번주·이번주) 라벨: 창을 연 시점의 KST 날짜를 기준으로 월~일 범위를 만든다.
const KST_OFFSET = 9 * 60 * 60 * 1000
const weekStartKst = (now: Date) => {
  const kst = new Date(now.getTime() + KST_OFFSET)
  const back = kst.getUTCDay() === 0 ? 6 : kst.getUTCDay() - 1
  return new Date(Date.UTC(kst.getUTCFullYear(), kst.getUTCMonth(), kst.getUTCDate() - back))
}
const weekRangeText = (start: Date) => {
  const end = new Date(start.getTime() + 6 * 24 * 60 * 60 * 1000)
  const monthDay = (date: Date) => `${pad(date.getUTCMonth() + 1)}.${pad(date.getUTCDate())}`
  return `${monthDay(start)}~${monthDay(end)}`
}
export const recentWeekLabels = (now = new Date()) => {
  const thisWeek = weekStartKst(now)
  return [weekRangeText(new Date(thisWeek.getTime() - 7 * 24 * 60 * 60 * 1000)), weekRangeText(thisWeek)]
}
