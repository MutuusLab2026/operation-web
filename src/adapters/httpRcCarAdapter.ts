import type { RcCarAdapter, RcCarEvent, RcCarResult } from './types'

// Jetson은 RPi 2대와 Arduino 4대의 ACK를 모두 모은 뒤 응답하므로 몇 초 걸릴 수 있다.
const TIMEOUT_MS = 15000
const PROBE_TIMEOUT_MS = 3000

const blockedByHttps = (endpoint: string) => window.location.protocol === 'https:' && endpoint.startsWith('http:')

export const createHttpRcCarAdapter = (endpoint: string): RcCarAdapter => ({
  enabled: true,
  endpoint,
  async send(event: RcCarEvent): Promise<RcCarResult> {
    if (blockedByHttps(endpoint)) {
      return { ok: false, reachable: false, message: 'HTTPS 화면에서는 http 주소의 RC카를 호출할 수 없습니다. 발표 PC에서 http로 실행하세요' }
    }
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS)
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event }),
        signal: controller.signal,
      })
      // 성공: HTTP 성공 응답이고 JSON의 ok가 true. 실패: HTTP 오류 응답이거나 ok가 false.
      const body: { ok?: boolean; durationMs?: number; ack?: { targets?: unknown } } | null = await response.json().catch(() => null)
      if (response.ok && body?.ok === true) {
        const targets = Array.isArray(body.ack?.targets) ? body.ack.targets : []
        // 장치별 ACK는 `... response='ACK PRODUCT_ON_FRONT'` 형태의 문장에서 ACK 문자열만 꺼낸다.
        const acks = targets.flatMap((line) => {
          const found = typeof line === 'string' ? /response='([^']+)'/.exec(line) : null
          return found ? [found[1]] : []
        })
        return { ok: true, acks, durationMs: typeof body.durationMs === 'number' ? body.durationMs : undefined }
      }
      return { ok: false, reachable: true, message: response.ok ? 'RC카가 ok=false로 응답했습니다' : `RC카가 오류로 응답했습니다(HTTP ${response.status})` }
    } catch (error) {
      const timedOut = error instanceof DOMException && error.name === 'AbortError'
      return { ok: false, reachable: false, message: timedOut ? `${TIMEOUT_MS / 1000}초 안에 응답이 없습니다` : 'RC카에 연결할 수 없습니다' }
    } finally {
      window.clearTimeout(timer)
    }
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
