import { useSyncExternalStore } from 'react'

// IVI 서버(IVI Mock 2026-10-15 이후 전달본)에 시연 이벤트를 직접 보낸다. 규격: docs/integration-contract.md `IVI 이벤트 (A/B Test)`.
// 기본 주소는 같은 PC(127.0.0.1:4174). IVI를 다른 기기(예: Jetson Kiosk)에서 띄우면 IVI 시작 로그의
// `trigger from network` 주소의 IP를 `RC카 연결 설정`의 `IVI 서버 주소`에 넣는다(이 브라우저에 저장, 데모 초기화로 지워지지 않음).
// 주소 끝에 `?ivi=IP[:포트]`를 붙여 열어도 바뀐다. 브라우저가 직접 보내며 IVI 서버가 CORS를 허용한다.
export const DEFAULT_IVI_ADDRESS = '127.0.0.1:4174'
const KEY = 'fp-ivi'
const TIMEOUT_MS = 5000

// `IP[:포트]` 또는 `http(s)://호스트[:포트]`를 trigger 주소로 바꾼다. 형식이 맞지 않으면 null.
export const parseIviAddress = (input: string): string | null => {
  const value = input.trim().replace(/\/+$/, '')
  const match = /^(?:(https?):\/\/)?([A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?)(?::(\d{1,5}))?(?:\/mock\/trigger)?$/.exec(value)
  if (!match) return null
  const port = match[3] ? Number(match[3]) : 4174
  if (port < 1 || port > 65535) return null
  return `${match[1] ?? 'http'}://${match[2]}:${port}/mock/trigger`
}

const read = (): string | null => {
  try { return localStorage.getItem(KEY) } catch { return null }
}
const write = (value: string) => {
  try { localStorage.setItem(KEY, value) } catch { /* 저장이 막힌 환경에서는 이번 접속에만 적용한다 */ }
}

const initial = (): string => {
  const param = new URLSearchParams(window.location.search).get('ivi')
  const fromParam = param ? parseIviAddress(param) : null
  if (fromParam) { write(fromParam); return fromParam }
  return read() ?? parseIviAddress(DEFAULT_IVI_ADDRESS)!
}

let endpoint = initial()
const listeners = new Set<() => void>()
const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener) } }

export const setIviEndpoint = (next: string) => {
  endpoint = next
  write(next)
  listeners.forEach((listener) => listener())
}
export const useIviEndpoint = () => useSyncExternalStore(subscribe, () => endpoint)

export type IviEvent = 'ab'
export type IviResult = { ok: true } | { ok: false; status?: number; message: string }

export const sendIviEvent = async (event: IviEvent): Promise<IviResult> => {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event }),
      signal: controller.signal,
    })
    if (response.ok) return { ok: true }
    // 409: IVI가 지금 화면에서 받을 수 없다(`ab`는 초기 화면, Safe Default 안내, 목적지 화면에서만 받음)
    return { ok: false, status: response.status, message: response.status === 409 ? 'IVI가 지금 화면에서 받을 수 없습니다(409, 초기·Safe Default·목적지 화면에서만 받음)' : `IVI가 오류로 응답했습니다(HTTP ${response.status})` }
  } catch (error) {
    const timedOut = error instanceof DOMException && error.name === 'AbortError'
    return { ok: false, message: timedOut ? `${TIMEOUT_MS / 1000}초 안에 IVI 응답이 없습니다` : `IVI 서버에 연결할 수 없습니다(${endpoint})` }
  } finally {
    window.clearTimeout(timer)
  }
}
