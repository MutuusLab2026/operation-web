// 시연 중 처리한 일(등록·승인 요청·승인·정책 배포·Kill Switch 요청)의 날짜는 처리한 날(이 PC의 현재 날짜)로 남긴다.
// 언제 시연해도 등록 → 요청 → 승인 → 배포 → Kill Switch 순서와 날짜가 어긋나지 않게 하기 위함이다(운영자 요청, 2026-10-19).
const pad = (value: number) => String(value).padStart(2, '0')

// 2026-10-19
export const todayText = (now = new Date()) => `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
// 2026-10-19 14:25
export const nowText = (now = new Date()) => `${todayText(now)} ${pad(now.getHours())}:${pad(now.getMinutes())}`
// Registry 표기(2026.10.19)
export const toDotDate = (text: string) => text.replace(/-/g, '.')
