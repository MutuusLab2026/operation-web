import { DISPLAY_CHANNEL } from '../display/protocol'
import type { DisplayEvent, DisplayMessage } from '../display/protocol'
import type { RcCarResult } from './types'

// RC카 디스플레이 화면(display.html)에 진행 상황을 알린다. 웹은 디스플레이 화면을 띄우지 않으며,
// 같은 브라우저에 display.html이 열려 있지 않으면 아무 일도 일어나지 않는다.
let channel: BroadcastChannel | null | undefined

const getChannel = () => {
  if (channel === undefined) channel = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel(DISPLAY_CHANNEL)
  return channel
}

const post = (message: DisplayMessage) => {
  try {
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
