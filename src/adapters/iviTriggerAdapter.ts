import { useSyncExternalStore } from 'react'

// IVI 서버(IVI Mock 2026-10-15 이후 전달본)에 시연 이벤트를 직접 보낸다. 규격: docs/integration-contract.md `IVI 이벤트 (A/B Test)`.
// 기본 주소는 같은 PC(127.0.0.1:4174). IVI를 다른 기기(예: Jetson Kiosk)에서 띄우면 IVI 시작 로그의
// `trigger from network` 주소의 IP를 `RC카 연결 설정`의 `IVI 서버 주소`에 넣는다(이 브라우저에 저장, 데모 초기화로 지워지지 않음).
// 주소 끝에 `?ivi=IP[:포트]`를 붙여 열어도 바뀐다. 브라우저가 직접 보내며 IVI 서버가 CORS를 허용한다.
export const DEFAULT_IVI_ADDRESS = '127.0.0.1:4174'
const KEY = 'fp-ivi'
const TIMEOUT_MS = 5000
// A/B 정책 활성화 시 비율과 화면 배정을 맡기는 dispatcher 제어 포트.
export const DEFAULT_IVI_CONTROL_PORT = 4176
// A/B 시연의 B(3D) IVI 서버 포트. `RC카 연결 설정`에서 바꿀 수 있고, 데모 초기화로 지워지지 않는다.
export const DEFAULT_AB_B_PORT = 4175
const B_PORT_KEY = 'fp-ivi-b'

// `IP[:포트]` 또는 `http(s)://호스트[:포트]`를 trigger 주소로 바꾼다. 형식이 맞지 않으면 null.
export const parseIviAddress = (input: string): string | null => {
  const value = input.trim().replace(/\/+$/, '')
  const match = /^(?:(https?):\/\/)?([A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?)(?::(\d{1,5}))?(?:\/mock\/trigger)?$/.exec(value)
  if (!match) return null
  const port = match[3] ? Number(match[3]) : 4174
  if (port < 1 || port > 65535) return null
  return `${match[1] ?? 'http'}://${match[2]}:${port}/mock/trigger`
}

// 포트만 입력받는다(B 서버 설정). 1~65535가 아니면 null.
export const parseIviPort = (input: string): number | null => {
  const value = input.trim()
  if (!/^\d{1,5}$/.test(value)) return null
  const port = Number(value)
  return port >= 1 && port <= 65535 ? port : null
}

const read = (): string | null => {
  try { return localStorage.getItem(KEY) } catch { return null }
}
const write = (value: string) => {
  try { localStorage.setItem(KEY, value) } catch { /* 저장이 막힌 환경에서는 이번 접속에만 적용한다 */ }
}
const readBPort = (): number | null => {
  try { return parseIviPort(localStorage.getItem(B_PORT_KEY) ?? '') } catch { return null }
}
const writeBPort = (port: number) => {
  try { localStorage.setItem(B_PORT_KEY, String(port)) } catch { /* 저장이 막힌 환경에서는 이번 접속에만 적용한다 */ }
}

const initial = (): string => {
  const param = new URLSearchParams(window.location.search).get('ivi')
  const fromParam = param ? parseIviAddress(param) : null
  if (fromParam) { write(fromParam); return fromParam }
  return read() ?? parseIviAddress(DEFAULT_IVI_ADDRESS)!
}

let endpoint = initial()
const initialVariantPort = (): number => {
  const param = new URLSearchParams(window.location.search).get('ivib')
  const fromParam = param ? parseIviPort(param) : null
  if (fromParam) { writeBPort(fromParam); return fromParam }
  return readBPort() ?? DEFAULT_AB_B_PORT
}
let variantPort = initialVariantPort()
const listeners = new Set<() => void>()
const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener) } }

export const setIviEndpoint = (next: string) => {
  endpoint = next
  write(next)
  listeners.forEach((listener) => listener())
}
export const useIviEndpoint = () => useSyncExternalStore(subscribe, () => endpoint)
export const setIviVariantPort = (next: number) => {
  variantPort = next
  writeBPort(next)
  listeners.forEach((listener) => listener())
}
export const useIviVariantPort = () => useSyncExternalStore(subscribe, () => variantPort)

// offer·notification: RC카가 연결된 상태가 아닐 때 정책 배포·Kill Switch 요청을 IVI에 직접 보낼 때.
// 두 이벤트는 기능제어 시나리오를 진행하는 B(3D) 서버로 보낸다.
export type IviEvent = 'offer' | 'notification'
export type IviResult = { ok: true } | { ok: false; status?: number; message: string }

const postEvent = async (url: string, event: string, extra?: Record<string, unknown>): Promise<IviResult> => {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(extra ? { event, ...extra } : { event }),
      signal: controller.signal,
    })
    if (response.ok) return { ok: true }
    // 409: IVI가 지금 화면에서 그 이벤트를 받을 수 없다(`offer`는 초기 화면, `notification`은 주행 중에만 받음).
    // A/B는 A 서버가 `a`, B 서버가 `b`만 받으므로 반대 서버로 보내도 409다.
    return { ok: false, status: response.status, message: response.status === 409 ? 'IVI가 지금 화면에서 받을 수 없습니다(409, 이벤트에 맞는 화면이 아님)' : `IVI가 오류로 응답했습니다(HTTP ${response.status})` }
  } catch (error) {
    const timedOut = error instanceof DOMException && error.name === 'AbortError'
    return { ok: false, message: timedOut ? `${TIMEOUT_MS / 1000}초 안에 IVI 응답이 없습니다` : `IVI 서버에 연결할 수 없습니다(${url})` }
  } finally {
    window.clearTimeout(timer)
  }
}

// A/B는 dispatcher(4176)에 비율을 보내 9대를 배정한다.
// 구버전 IVI 호환 fallback만 2D(A)·3D(B) 두 서버에 `a`·`b`를 보낸다.
// A는 `IVI 서버 주소`, B는 같은 호스트에 `IVI B(3D) 서버 포트`(기본 4175)를 붙인 주소를 쓴다.
const bEndpoint = (): string => {
  const url = new URL(endpoint)
  url.port = String(variantPort)
  return url.toString()
}

// dispatcher 제어 포트(4176). A/B 비율과 화면 배정을 IVI 쪽에서 계산하게 한다.
const controlEndpoint = (): string => {
  const url = new URL(endpoint)
  url.port = String(DEFAULT_IVI_CONTROL_PORT)
  return url.toString()
}

// RC카 미연동 시나리오 1(기능제어·Kill Switch)의 화면은 B(3D)이므로 B 서버로 보낸다.
export const sendIviEvent = (event: IviEvent) => postEvent(bEndpoint(), event)

export const sendIviVariantEvents = async (): Promise<IviResult> => {
  const [a, b] = await Promise.all([postEvent(endpoint, 'a'), postEvent(bEndpoint(), 'b')])
  const failures = [a.ok ? '' : `A(2D) ${a.message}`, b.ok ? '' : `B(3D) ${b.message}`].filter((message) => message !== '')
  return failures.length ? { ok: false, message: failures.join(' / ') } : { ok: true }
}

// A/B 정책의 대상군 배분 비율을 dispatcher(4176)로 보낸다.
// dispatcher가 9대에 A/B를 배정하고 start+view를 동시에 보낸다.
// 구버전 IVI(ab 미지원)이면 기존 A/B 서버 a/b 방식으로 fallback한다.
export const sendIviAbRatio = async (ratio: { a: number; b: number }): Promise<IviResult> => {
  const result = await postEvent(controlEndpoint(), 'ab', { ratio })
  if (result.ok) return result
  const fallback = result.status === 400 || result.status === 404 || result.status === 405 || result.status === undefined
  return fallback ? sendIviVariantEvents() : result
}
