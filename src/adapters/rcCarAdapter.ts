import { useSyncExternalStore } from 'react'
import { createHttpRcCarAdapter } from './httpRcCarAdapter'
import { mockRcCarAdapter } from './mockRcCarAdapter'
import type { RcCarAdapter } from './types'

// RC카 연동은 기본으로 꺼져 있다(Mock, 네트워크 호출 없음). 켜고 주소를 바꾸는 방법은 두 가지다.
//  1) 상단 사용자 메뉴의 `RC카 연결 설정`에서 Jetson IP를 입력하고 `완료`
//  2) 주소 끝에 `?rc`(기본 주소) / `?rc=주소:포트` / `?rc=off`(끄기)
// 설정한 값은 이 브라우저에 저장되어 다시 열어도 유지된다. (데모 초기화로는 지워지지 않는다)
// 규격: docs/integration-contract.md `RC카 LED 이벤트`. 기본 주소는 전달받은 규격의 값이며 장비·네트워크가 바뀌면 달라진다.
export const DEFAULT_RC_ENDPOINT = 'http://192.168.219.100:8080/event'
const KEY = 'fp-rc'
const IPV4 = /^(\d{1,3})(\.\d{1,3}){3}$/

// 입력값(IPv4 또는 호스트명, 선택적으로 :포트, 또는 전체 URL)을 endpoint로 바꾼다. 형식이 맞지 않으면 null.
export const parseRcAddress = (input: string): string | null => {
  const value = input.trim()
  if (!value) return null
  if (/^https?:\/\//.test(value)) {
    if (/^https?:\/\/[^\s/]+\/?$/.test(value)) return `${value.replace(/\/$/, '')}/event`
    return /^https?:\/\/[^\s/]+\/\S*$/.test(value) ? value : null
  }
  const match = /^([A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?)(?::(\d{1,5}))?$/.exec(value)
  if (!match) return null
  const host = match[1]
  const port = match[2] ? Number(match[2]) : 8080
  if (port < 1 || port > 65535) return null
  if (/^[\d.]+$/.test(host) && (!IPV4.test(host) || host.split('.').some((part) => Number(part) > 255))) return null
  return `http://${host}:${port}/event`
}

const read = (): string | null => {
  try { return localStorage.getItem(KEY) } catch { return null }
}
const write = (value: string | null) => {
  try {
    if (value === null) localStorage.removeItem(KEY)
    else localStorage.setItem(KEY, value)
  } catch {
    // 저장이 막힌 환경에서는 이번 접속에만 적용한다.
  }
}

const fromEndpoint = (endpoint: string | null): RcCarAdapter => (endpoint ? createHttpRcCarAdapter(endpoint) : mockRcCarAdapter)

const initial = (): string | null => {
  const param = new URLSearchParams(window.location.search).get('rc')
  if (param === 'off') { write(null); return null }
  if (param !== null) {
    const endpoint = param === '' || param === 'on' ? DEFAULT_RC_ENDPOINT : parseRcAddress(param)
    if (endpoint) { write(endpoint); return endpoint }
  }
  return read()
}

let current: RcCarAdapter = fromEndpoint(initial())
const listeners = new Set<() => void>()
const notify = () => listeners.forEach((listener) => listener())
const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener) } }

// 연결 상태: 서버가 응답하는 것만으로는 `connected`가 아니다. RC카 전체(Jetson→RPi→Arduino)가 `reset` 이벤트를 성공으로 처리해야 한다.
//  off(연동 꺼짐) / checking(확인 중) / connected(이벤트 성공) / error(서버는 응답하나 이벤트 실패, 예: HTTP 502) / unreachable(서버 응답 없음)
// `reset`(LED를 모두 끈다)은 연동을 켤 때와 응답이 없던 서버에 다시 닿을 때만 한 번 보내 확인한다. 그 밖에는 5초마다 GET만 보내 서버가 살아 있는지 본다.
// 이벤트를 보낼 때마다 그 결과로 상태를 바로 갱신한다. 이벤트가 실패해도(`error`, 예: 처리 중이라 409) 자동으로 `reset`을 보내지 않는다.
// 진행 중인 LED 동작을 끄지 않기 위해서이며, 다음 이벤트가 성공하거나 `RC카 연결 설정`의 `연결 확인`이 성공하면 `connected`로 돌아온다.
export type RcLink = 'off' | 'checking' | 'connected' | 'error' | 'unreachable'
const CHECK_INTERVAL_MS = 5000
let link: RcLink = current.enabled ? 'checking' : 'off'
let timer: number | undefined
let verifying = false

const setLink = (next: RcLink) => {
  if (next === link) return
  link = next
  notify()
}

// 이벤트 결과를 상태에 반영한다.
const applyResult = (ok: boolean, reachable: boolean) => setLink(ok ? 'connected' : reachable ? 'error' : 'unreachable')

const verify = async () => {
  const adapter = current
  if (!adapter.enabled || verifying) return
  verifying = true
  try {
    const result = await adapter.send('reset')
    if (adapter === current) applyResult(result.ok, result.ok || result.reachable)
  } finally {
    verifying = false
  }
}

const check = async () => {
  const adapter = current
  if (!adapter.enabled || verifying) return
  const reachable = await adapter.probe()
  // 확인하는 사이에 주소가 바뀌었으면 이전 결과는 버린다.
  if (adapter !== current) return
  if (!reachable) { setLink('unreachable'); return }
  // 서버가 응답해도 끝까지 동작하는지는 모른다. 켠 직후(확인 중)나 응답이 없다가 다시 닿았을 때만 reset으로 한 번 확인한다.
  // 이벤트 실패(error)와 connected는 그대로 둔다(reset을 반복해 보내지 않는다).
  if (link === 'checking' || link === 'unreachable') await verify()
}

const restartChecking = () => {
  if (timer !== undefined) window.clearInterval(timer)
  timer = undefined
  if (!current.enabled) { setLink('off'); return }
  setLink('checking')
  void check()
  timer = window.setInterval(() => { if (!document.hidden) void check() }, CHECK_INTERVAL_MS)
}
restartChecking()
// 숨겨진 탭에서는 확인을 쉬므로, 화면이 다시 보이는 순간 바로 한 번 확인한다.
document.addEventListener('visibilitychange', () => { if (!document.hidden) void check() })

export const setRcEndpoint = (endpoint: string | null) => {
  write(endpoint)
  current = fromEndpoint(endpoint)
  verifying = false
  notify()
  restartChecking()
}

// 이벤트를 보낸 결과로 연결 상태를 바로 갱신한다(다음 확인을 기다리지 않는다).
// `endpoint`를 주면 지금 연동 중인 주소일 때만 반영한다(연결 설정 팝업의 `연결 확인`).
export const reportRcResult = (ok: boolean, reachable: boolean, endpoint?: string) => {
  if (current.enabled && (endpoint === undefined || endpoint === current.endpoint)) applyResult(ok, reachable)
}

// 화면이 연동 설정(켜짐 여부와 주소)과 연결 상태를 따라가도록 한다.
export const useRcCar = (): RcCarAdapter => useSyncExternalStore(subscribe, () => current)
export const useRcLink = (): RcLink => useSyncExternalStore(subscribe, () => link)
// 화면 상태를 거치지 않고 지금 연결 상태를 읽는다(이벤트를 보낼 때 RC카로 보낼지 IVI로 보낼지 판단).
export const rcLinkNow = (): RcLink => link
