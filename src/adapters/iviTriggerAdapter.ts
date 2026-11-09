import { useSyncExternalStore } from 'react'

// IVI 서버(IVI Mock 2026-10-15 이후 전달본)에 시연 이벤트를 직접 보낸다. 규격: docs/integration-contract.md `IVI 이벤트 (A/B Test)`.
// 기본 주소는 같은 PC의 dispatcher(127.0.0.1:4176)다. IVI를 다른 기기(예: Jetson Kiosk)에서 띄우면 IVI 시작 로그의
// `trigger from network` 주소의 IP를 `RC카 연결 설정`의 `IVI 서버 주소`에 넣는다(이 브라우저에 저장, 데모 초기화로 지워지지 않음).
// 주소 끝에 `?ivi=IP[:포트]`를 붙여 열어도 바뀐다. 브라우저가 직접 보내며 IVI 서버가 CORS를 허용한다.
export const DEFAULT_IVI_ADDRESS = '127.0.0.1:4176'
const KEY = 'fp-ivi'
const TIMEOUT_MS = 5000
const HEALTH_TIMEOUT_MS = 1000
const FEATURE_TIMEOUT_MS = 1000
const CAPABILITY_CACHE_MS = 10_000

// `IP[:포트]` 또는 `http(s)://호스트[:포트]`를 trigger 주소로 바꾼다. 형식이 맞지 않으면 null.
export const parseIviAddress = (input: string): string | null => {
  const value = input.trim().replace(/\/+$/, '')
  const match = /^(?:(https?):\/\/)?([A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?)(?::(\d{1,5}))?(?:\/mock\/trigger)?$/.exec(value)
  if (!match) return null
  const port = match[3] ? Number(match[3]) : 4176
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
  const stored = read()
  const parsed = stored ? parseIviAddress(stored) : null
  if (parsed) {
    const url = new URL(parsed)
    if (url.port === '4174' || url.port === '4175') {
      url.port = '4176'
      write(url.toString())
      return url.toString()
    }
    return parsed
  }
  return parseIviAddress(DEFAULT_IVI_ADDRESS)!
}

let endpoint = initial()
let featureCapabilityCache: { endpoint: string; supported: boolean; expiresAt: number } | null = null
const listeners = new Set<() => void>()
const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener) } }

export const setIviEndpoint = (next: string) => {
  endpoint = next
  featureCapabilityCache = null
  write(next)
  listeners.forEach((listener) => listener())
}
export const useIviEndpoint = () => useSyncExternalStore(subscribe, () => endpoint)

// offer·notification: RC카가 연결된 상태가 아닐 때 정책 Flag 활성화·Kill Switch 요청을 IVI에 직접 보낼 때.
// deactivate: 배포완료 정책(또는 그 Feature Flag)을 끌 때. RC카 연결과 상관없이 항상 IVI로 보내며,
// 끈 정책의 이름(`policyName`)을 기록용으로 함께 싣는다(IVI `/health`, 화면 문구에는 쓰지 않음).
// IVI는 전체 화면 중앙에 "Beginner Care Pass가 해제되었습니다" 배너를 띄우고, 확인(또는 reset)으로만 닫혀
// 초기 화면으로 간다.
// 세 이벤트 모두 dispatcher가 기능제어 화면(p1)으로 전달한다.
// reset: 데모 초기화 때 RC카 연결과 상관없이 항상 보낸다. dispatcher가 실행 중인 모든 화면을 처음 상태로 돌린다
// (실행 중이 아닌 화면은 건너뛴다).
export type IviEvent = 'offer' | 'notification' | 'deactivate' | 'reset'
export type IviAssignmentScreen = {
  instance: string
  variant: 'A' | 'B'
  view: '2d' | '3d'
  userId?: string
}
export type IviAssignment = {
  source: 'sdk' | 'ratio'
  reason?: string
  flag?: string
  aCount: number
  bCount: number
  perScreen: IviAssignmentScreen[]
}
export type IviResult = { ok: true; assignment?: IviAssignment } | { ok: false; status?: number; message: string }
export type IviFeatureResult =
  | { ok: true; featureId: string; enabled: boolean; source: 'sdk' | 'push' | 'default' }
  | { ok: false; unsupported?: boolean; status?: number; message: string }

const parseAssignmentScreen = (value: unknown): IviAssignmentScreen | null => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  const screen = value as Record<string, unknown>
  if (typeof screen.instance !== 'string') return null
  if (screen.variant !== 'A' && screen.variant !== 'B') return null
  if (screen.view !== '2d' && screen.view !== '3d') return null
  return {
    instance: screen.instance,
    variant: screen.variant,
    view: screen.view,
    ...(typeof screen.userId === 'string' ? { userId: screen.userId } : {}),
  }
}

const parseAssignment = (payload: unknown): IviAssignment | undefined => {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return undefined
  const value = (payload as Record<string, unknown>).assignment
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined
  const assignment = value as Record<string, unknown>
  if (assignment.source !== 'sdk' && assignment.source !== 'ratio') return undefined
  if (typeof assignment.aCount !== 'number' || !Number.isInteger(assignment.aCount) || assignment.aCount < 0) return undefined
  if (typeof assignment.bCount !== 'number' || !Number.isInteger(assignment.bCount) || assignment.bCount < 0) return undefined
  if (!Array.isArray(assignment.perScreen)) return undefined
  const perScreen = assignment.perScreen.map(parseAssignmentScreen)
  if (perScreen.some((screen) => screen === null)) return undefined
  return {
    source: assignment.source,
    ...(typeof assignment.reason === 'string' ? { reason: assignment.reason } : {}),
    ...(typeof assignment.flag === 'string' ? { flag: assignment.flag } : {}),
    aCount: assignment.aCount,
    bCount: assignment.bCount,
    perScreen: perScreen as IviAssignmentScreen[],
  }
}

const postEvent = async (url: string, event: string, extra?: Record<string, unknown>, includeAssignment = false): Promise<IviResult> => {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(extra ? { event, ...extra } : { event }),
      signal: controller.signal,
    })
    if (response.ok) {
      if (!includeAssignment) return { ok: true }
      const payload = await response.json().catch(() => null)
      const assignment = parseAssignment(payload)
      return assignment ? { ok: true, assignment } : { ok: true }
    }
    // 409: IVI가 지금 화면에서 그 이벤트를 받을 수 없다(`offer`는 초기 화면, `notification`은 주행 중, `deactivate`는 활성화 화면에서만 받음).
    return { ok: false, status: response.status, message: response.status === 409 ? 'IVI가 지금 화면에서 받을 수 없습니다(409, 이벤트에 맞는 화면이 아님)' : `IVI가 오류로 응답했습니다(HTTP ${response.status})` }
  } catch (error) {
    const timedOut = error instanceof DOMException && error.name === 'AbortError'
    return { ok: false, message: timedOut ? `${TIMEOUT_MS / 1000}초 안에 IVI 응답이 없습니다` : `IVI 서버에 연결할 수 없습니다(${url})` }
  } finally {
    window.clearTimeout(timer)
  }
}

// 기능제어와 A/B 모두 dispatcher 단일 진입점(4176)으로 보낸다.
// `deactivate`만 `{ policyName }`을 함께 보낸다(기록용, 생략 가능).
export const sendIviEvent = (event: IviEvent, extra?: { policyName?: string }) =>
  postEvent(endpoint, event, extra?.policyName ? { policyName: extra.policyName } : undefined)

const healthEndpoint = (triggerUrl: string): string | null => {
  try {
    const url = new URL(triggerUrl)
    url.pathname = '/health'
    url.search = ''
    url.hash = ''
    return url.toString()
  } catch {
    return null
  }
}

// 구버전 dispatcher는 모르는 필드를 400으로 거절한다. 보내기 직전 `/health`에서
// `ab-flag` capability를 확인한 경우에만 `flag`를 붙여 기존 IVI와도 호환한다.
const supportsAbFlag = async (): Promise<boolean> => {
  const url = healthEndpoint(endpoint)
  if (!url) return false
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), HEALTH_TIMEOUT_MS)
  try {
    const response = await fetch(url, { cache: 'no-store', signal: controller.signal })
    if (!response.ok) return false
    const payload = await response.json().catch(() => null) as { capabilities?: unknown } | null
    return Array.isArray(payload?.capabilities) && payload.capabilities.includes('ab-flag')
  } catch {
    return false
  } finally {
    window.clearTimeout(timer)
  }
}

const supportsFeatureFlag = async (): Promise<boolean> => {
  const now = Date.now()
  if (featureCapabilityCache && featureCapabilityCache.endpoint === endpoint && featureCapabilityCache.expiresAt > now) {
    return featureCapabilityCache.supported
  }
  const url = healthEndpoint(endpoint)
  if (!url) return false
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), HEALTH_TIMEOUT_MS)
  let supported = false
  try {
    const response = await fetch(url, { cache: 'no-store', signal: controller.signal })
    if (response.ok) {
      const payload = await response.json().catch(() => null) as { capabilities?: unknown } | null
      supported = Array.isArray(payload?.capabilities) && payload.capabilities.includes('feature-flag')
    }
  } catch {
    supported = false
  } finally {
    window.clearTimeout(timer)
  }
  featureCapabilityCache = { endpoint, supported, expiresAt: now + CAPABILITY_CACHE_MS }
  return supported
}

// Kill Switch 요청을 차량(p1)에 알린다. 대상 Feature를 함께 보내면 차량 카드가 그 기능 이름으로 안내한다.
// 구버전 dispatcher는 모르는 필드를 400으로 거절하므로 `/health`에서 `kill-feature` capability를 확인한 경우에만 붙인다.
const supportsKillFeature = async (): Promise<boolean> => {
  const url = healthEndpoint(endpoint)
  if (!url) return false
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), HEALTH_TIMEOUT_MS)
  try {
    const response = await fetch(url, { cache: 'no-store', signal: controller.signal })
    if (!response.ok) return false
    const payload = await response.json().catch(() => null) as { capabilities?: unknown } | null
    return Array.isArray(payload?.capabilities) && payload.capabilities.includes('kill-feature')
  } catch {
    return false
  } finally {
    window.clearTimeout(timer)
  }
}

export const sendIviKillNotice = async (featureId: string, featureName?: string): Promise<IviResult> => {
  const extra = await supportsKillFeature()
    ? { featureId, ...(featureName ? { featureName } : {}) }
    : undefined
  return postEvent(endpoint, 'notification', extra)
}

// A/B 정책의 대상군 배분 비율을 dispatcher(4176)로 보낸다.
// dispatcher가 9대에 A/B를 배정하고 start+view를 동시에 보낸다. SDK를 지원하는
// dispatcher에는 정책 ID(Unleash Flag 이름)도 보내 실제 Variant 평가를 요청한다.
export const sendIviAbRatio = async (
  ratio: { a: number; b: number },
  options?: { flag?: string },
): Promise<IviResult> => {
  const extra: Record<string, unknown> = { ratio }
  if (options?.flag && await supportsAbFlag()) extra.flag = options.flag
  return postEvent(endpoint, 'ab', extra, true)
}

// Feature 하나만 켜고 끈다. dispatcher가 `feature-flag` capability를 제공할 때만 보내
// 구버전 IVI(`deactivate`/`policy`만 지원)는 호출부가 기존 방식으로 폴백하게 한다.
export const sendIviFeature = async (featureId: string, enabled: boolean): Promise<IviFeatureResult> => {
  if (!await supportsFeatureFlag()) {
    return { ok: false, unsupported: true, message: 'IVI dispatcher가 Feature별 Flag 제어를 지원하지 않습니다.' }
  }
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), FEATURE_TIMEOUT_MS)
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event: 'feature', featureId, enabled }),
      signal: controller.signal,
    })
    if (response.ok) {
      const payload = await response.json().catch(() => null) as { source?: unknown } | null
      const source = payload?.source === 'sdk' || payload?.source === 'push' || payload?.source === 'default'
        ? payload.source
        : 'push'
      return { ok: true, featureId, enabled, source }
    }
    return {
      ok: false,
      status: response.status,
      message: response.status === 409 ? 'IVI가 지금 화면에서 Feature Flag를 받을 수 없습니다(409)' : `IVI가 오류로 응답했습니다(HTTP ${response.status})`,
    }
  } catch (error) {
    const timedOut = error instanceof DOMException && error.name === 'AbortError'
    return { ok: false, message: timedOut ? `${FEATURE_TIMEOUT_MS / 1000}초 안에 IVI 응답이 없습니다` : `IVI 서버에 연결할 수 없습니다(${endpoint})` }
  } finally {
    window.clearTimeout(timer)
  }
}
