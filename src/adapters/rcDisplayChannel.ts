import { useSyncExternalStore } from 'react'
import { DISPLAY_CHANNEL } from '../display/protocol'
import type { DisplayEvent, DisplayMessage } from '../display/protocol'
import type { RcCarResult } from './types'

// RC카 디스플레이 창(display.html)에 진행 상황을 알린다. 창이 열려 있지 않으면 아무 일도 일어나지 않는다.
let channel: BroadcastChannel | null | undefined
// 창을 새로 연 직후에는 화면이 준비될 때까지(`ready`) 보낼 메시지를 모아 둔다.
let queue: DisplayMessage[] | null = null
let queueTimer: number | undefined

const getChannel = () => {
  if (channel === undefined) {
    channel = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel(DISPLAY_CHANNEL)
    if (channel) channel.onmessage = (message: MessageEvent<DisplayMessage>) => { if (message.data.type === 'ready') flush() }
  }
  return channel
}

const flush = () => {
  window.clearTimeout(queueTimer)
  const waiting = queue ?? []
  queue = null
  waiting.forEach((message) => getChannel()?.postMessage(message))
}

const post = (message: DisplayMessage) => {
  try {
    if (queue) { queue.push(message); return }
    getChannel()?.postMessage(message)
  } catch {
    // 알릴 수 없는 환경에서도 화면 시연은 계속한다.
  }
}

let seq = 0

export const announceRcStart = (event: DisplayEvent, live: boolean): number => {
  const id = ++seq
  post({ type: 'start', id, event, live })
  return id
}

export const announceRcFinish = (id: number, result: RcCarResult) => {
  post(result.ok
    ? { type: 'finish', id, ok: true, acks: result.acks ?? [], durationMs: result.durationMs }
    : { type: 'finish', id, ok: false, message: result.message, reachable: result.reachable })
}

export const announceRcIdle = () => post({ type: 'idle' })

// [디스플레이 임시] 실제 디스플레이 연동 전까지 PC의 별도 창으로 디스플레이 화면을 띄운다.
// 실제 디스플레이에 연결하면 이 함수와 호출하는 곳(App.tsx의 정책 배포·Kill Switch 요청, RC카 연결 설정의 `디스플레이 창 열기`)을 지운다.
// 버튼을 누른 직후(사용자 조작 안)에 호출해야 브라우저가 팝업으로 막지 않는다. 이미 열려 있으면 다시 불러오지 않고 그대로 쓴다.
export const openRcDisplayWindow = () => {
  const opened = window.open('', 'fp-rc-display', 'popup=yes,width=1280,height=720')
  if (!opened) return
  // 새로 만든 창만 빈 페이지다. 이미 열려 있던 디스플레이 창은 그대로 둔다.
  const isBlank = () => {
    try { return opened.location.href === 'about:blank' } catch { return false }
  }
  if (!isBlank()) return
  getChannel()
  queue = []
  // 화면이 준비됐다는 알림이 오지 않아도 3초 뒤에는 모아 둔 메시지를 보낸다.
  queueTimer = window.setTimeout(flush, 3000)
  opened.location.href = '/display.html'
}

// [디스플레이 임시] 정책 배포·Kill Switch 요청 버튼을 누를 때 디스플레이 창을 자동으로 열지 여부. 기본은 켜짐이며 이 브라우저에 저장된다.
// `RC카 연결 설정`의 체크박스로 바꾼다. 꺼 두어도 `디스플레이 창 열기` 버튼이나 이미 열린 창에는 계속 진행 상황을 보낸다.
const AUTO_OPEN_KEY = 'fp-rc-display-auto'
const readAutoOpen = () => {
  try { return localStorage.getItem(AUTO_OPEN_KEY) !== 'off' } catch { return true }
}
let autoOpen = readAutoOpen()
const autoOpenListeners = new Set<() => void>()

export const setRcDisplayAutoOpen = (value: boolean) => {
  autoOpen = value
  try { localStorage.setItem(AUTO_OPEN_KEY, value ? 'on' : 'off') } catch { /* 저장이 막히면 이번 접속에만 적용한다 */ }
  autoOpenListeners.forEach((listener) => listener())
}

export const useRcDisplayAutoOpen = (): boolean => useSyncExternalStore(
  (listener) => { autoOpenListeners.add(listener); return () => { autoOpenListeners.delete(listener) } },
  () => autoOpen,
)

// 버튼을 누른 직후 호출한다. 자동 열기를 꺼 두었으면 아무것도 하지 않는다.
export const autoOpenRcDisplayWindow = () => {
  if (autoOpen) openRcDisplayWindow()
}
