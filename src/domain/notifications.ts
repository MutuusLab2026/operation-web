import type { Route } from '../routes'
import type { RoleKey } from './navigation'

// 시연 중 승인 요청·결과를 받는 계정에게 보이는 알림. 승인 상태와 함께 창 사이에 전달한다.
// tone: request(승인 요청 받음), approved(승인 완료), rejected(반려)
export type AppNotification = {
  id: string
  to: RoleKey
  tone: 'request' | 'approved' | 'rejected'
  title: string
  body: string
  at: number // 알림이 생긴 시각(ms)
  route: Route // 누르면 이동할 화면
}

let sequence = 0
export const createNotification = (input: Omit<AppNotification, 'id' | 'at'>): AppNotification => {
  const at = Date.now()
  return { ...input, id: `${at}-${++sequence}`, at }
}

export const relativeTime = (at: number, now = Date.now()) => {
  const minutes = Math.floor((now - at) / 60000)
  if (minutes < 1) return '방금 전'
  if (minutes < 60) return `${minutes}분 전`
  const hours = Math.floor(minutes / 60)
  return hours < 24 ? `${hours}시간 전` : `${Math.floor(hours / 24)}일 전`
}
