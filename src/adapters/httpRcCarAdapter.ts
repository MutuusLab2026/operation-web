import type { RcCarAdapter, RcCarEvent, RcCarExtras, RcCarRelayEvent, RcCarResult } from './types'

// Jetson은 RPi 2대와 Arduino 4대의 ACK를 모두 모은 뒤 응답하므로 몇 초 걸릴 수 있다.
const TIMEOUT_MS = 15000
const PROBE_TIMEOUT_MS = 3000
// 중계 이벤트는 LED 단계를 거치지 않아 바로 응답한다. 오래 기다리지 않고 직접 전송으로 돌아갈 수 있게 짧게 둔다.
const RELAY_TIMEOUT_MS = 3000
const RELAY_EVENTS = new Set<string>(['deactivate', 'feature'])

const blockedByHttps = (endpoint: string) => window.location.protocol === 'https:' && endpoint.startsWith('http:')

type PostOutcome =
  | { ok: true; result: Extract<RcCarResult, { ok: true }> }
  | { ok: false; reachable: boolean; status?: number; result: Extract<RcCarResult, { ok: false }> }

const post = async (endpoint: string, event: string, extras?: RcCarExtras): Promise<PostOutcome> => {
  const controller = new AbortController()
  const timeoutMs = RELAY_EVENTS.has(event) ? RELAY_TIMEOUT_MS : TIMEOUT_MS
  const timer = window.setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(extras ? { event, ...extras } : { event }),
      signal: controller.signal,
    })
    // 성공: HTTP 성공 응답이고 JSON의 ok가 true. 실패: HTTP 오류 응답이거나 ok가 false.
    const body: { ok?: boolean; durationMs?: number; relayed?: boolean; ivi?: { subscribers?: unknown }; ack?: { targets?: unknown } } | null = await response.json().catch(() => null)
    if (response.ok && body?.ok === true) {
      const targets = Array.isArray(body.ack?.targets) ? body.ack.targets : []
      // 장치별 ACK는 `... response='ACK PRODUCT_ON_FRONT'` 형태의 문장에서 ACK 문자열만 꺼낸다.
      const acks = targets.flatMap((line) => {
        const found = typeof line === 'string' ? /response='([^']+)'/.exec(line) : null
        return found ? [found[1]] : []
      })
      return {
        ok: true,
        result: {
          ok: true,
          acks,
          durationMs: typeof body.durationMs === 'number' ? body.durationMs : undefined,
          ...(body.relayed === true ? { relayed: true } : {}),
          ...(typeof body.ivi?.subscribers === 'number' ? { iviSubscribers: body.ivi.subscribers } : {}),
        },
      }
    }
    const message = response.ok ? 'RC카가 ok=false로 응답했습니다' : `RC카가 오류로 응답했습니다(HTTP ${response.status})`
    return { ok: false, reachable: true, status: response.status, result: { ok: false, reachable: true, message } }
  } catch (error) {
    const timedOut = error instanceof DOMException && error.name === 'AbortError'
    const message = timedOut ? `${timeoutMs / 1000}초 안에 응답이 없습니다` : 'RC카에 연결할 수 없습니다'
    return { ok: false, reachable: false, result: { ok: false, reachable: false, message } }
  } finally {
    window.clearTimeout(timer)
  }
}

export const createHttpRcCarAdapter = (endpoint: string): RcCarAdapter => ({
  enabled: true,
  endpoint,
  async send(event: RcCarEvent | RcCarRelayEvent, extras?: RcCarExtras): Promise<RcCarResult> {
    if (blockedByHttps(endpoint)) {
      return { ok: false, reachable: false, message: 'HTTPS 화면에서는 http 주소의 RC카를 호출할 수 없습니다. 발표 PC에서 http로 실행하세요' }
    }
    const hasExtras = !!extras && Object.keys(extras).length > 0
    const first = await post(endpoint, event, hasExtras ? extras : undefined)
    // 옛 RC카 서버는 `event` 외의 필드를 400으로 거절한다. LED 이벤트(kill)는 필드 없이 다시 보내 LED와 차량 알림은 그대로 가게 하고
    // (대상 Feature 이름만 빠진다), 중계 이벤트는 호출부가 IVI로 직접 보내도록 실패로 돌려준다.
    if (hasExtras && !RELAY_EVENTS.has(event) && !first.ok && first.reachable && first.status === 400) {
      const retry = await post(endpoint, event, undefined)
      return retry.ok ? { ...retry.result, degraded: true } : retry.result
    }
    return first.result
  },
  // 이벤트(POST)를 보내지 않고 같은 주소에 GET만 보낸다. 상태 코드와 상관없이 서버가 응답하면 닿는 것으로 본다.
  // (실제 Jetson은 GET에 404로 응답한다.) no-cors라 응답 내용은 읽지 않는다.
  async probe(): Promise<boolean> {
    if (blockedByHttps(endpoint)) return false
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), PROBE_TIMEOUT_MS)
    try {
      await fetch(endpoint, { method: 'GET', mode: 'no-cors', cache: 'no-store', signal: controller.signal })
      return true
    } catch {
      return false
    } finally {
      window.clearTimeout(timer)
    }
  },
})
