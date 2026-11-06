import { FEATURE_FLAGS, featureFlagOf, type FeatureFlagId } from '../domain/featureFlagKeys'

// Feature별 Flag를 Unleash에 기록한다. Unleash가 없으면 시연을 멈추지 않고 메모리 Mock으로 같은 조작을 유지한다.
// 웹에는 SDK와 토큰을 넣지 않으며, 요청은 Vite의 `/unleash-api` 프록시를 통해서만 보낸다.
export type FeatureFlagWriteResult = {
  kind: 'unleash' | 'mock'
  featureId: FeatureFlagId
  flagKey: string
  enabled: boolean
}

type UnleashEnvironment = { name: string; enabled: boolean; strategies?: { name: string }[] }
type UnleashFeature = { name: string; environments?: UnleashEnvironment[] }

const ENVIRONMENT = 'production'
const API_TIMEOUT_MS = 8000
const HEALTH_TIMEOUT_MS = 4000

class FeatureFlagRequestError extends Error {
  constructor(message: string, readonly status?: number) {
    super(message)
    this.name = 'FeatureFlagRequestError'
  }
}

const fetchWithTimeout = async (input: RequestInfo | URL, init: RequestInit, timeoutMs: number) => {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), timeoutMs)
  try {
    return await fetch(input, { ...init, signal: controller.signal })
  } finally {
    window.clearTimeout(timer)
  }
}

const api = async <T,>(method: string, path: string, body?: unknown): Promise<T> => {
  let response: Response
  try {
    response = await fetchWithTimeout(`/unleash-api${path}`, {
      method,
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    }, API_TIMEOUT_MS)
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new FeatureFlagRequestError('Unleash 응답 시간이 초과되었습니다.')
    }
    throw error
  }
  if (!response.ok) {
    const detail = await response.json().catch(() => null) as { message?: string } | null
    throw new FeatureFlagRequestError(
      `Unleash 요청 실패(${response.status})${detail?.message ? `: ${detail.message}` : ''}`,
      response.status,
    )
  }
  const text = await response.text()
  return (text ? JSON.parse(text) : null) as T
}

const readFeature = async (flagKey: string): Promise<UnleashFeature | null> => {
  try {
    return await api<UnleashFeature>('GET', `/projects/default/features/${encodeURIComponent(flagKey)}`)
  } catch (error) {
    if (error instanceof FeatureFlagRequestError && error.status === 404) return null
    throw error
  }
}

const writeUnleashFlag = async (featureId: FeatureFlagId, enabled: boolean): Promise<void> => {
  const mapping = FEATURE_FLAGS[featureId]
  if (!mapping) throw new FeatureFlagRequestError(`알 수 없는 Feature입니다: ${featureId}`)

  let feature = await readFeature(mapping.flag)
  if (!feature) {
    await api('POST', '/projects/default/features', {
      name: mapping.flag,
      description: `${mapping.label} Feature Flag`,
      type: 'release',
    })
    feature = await readFeature(mapping.flag)
  }
  if (!feature) throw new FeatureFlagRequestError('등록한 Feature Flag를 다시 읽지 못했습니다.')

  const environment = feature.environments?.find((entry) => entry.name === ENVIRONMENT)
  if (!environment?.strategies?.length) {
    await api('POST', `/projects/default/features/${encodeURIComponent(mapping.flag)}/environments/${ENVIRONMENT}/strategies`, {
      name: 'default',
      parameters: {},
      constraints: [],
    })
  }
  await api('POST', `/projects/default/features/${encodeURIComponent(mapping.flag)}/environments/${ENVIRONMENT}/${enabled ? 'on' : 'off'}`)
}

let mockFlags = new Map<FeatureFlagId, boolean>()
const writeMockFlag = (featureId: FeatureFlagId, enabled: boolean) => {
  mockFlags = new Map(mockFlags).set(featureId, enabled)
}

const connectFeatureFlags = async (): Promise<'unleash' | 'mock'> => {
  try {
    const response = await fetchWithTimeout('/unleash/health', { cache: 'no-store' }, HEALTH_TIMEOUT_MS)
    return response.ok ? 'unleash' : 'mock'
  } catch {
    return 'mock'
  }
}

export const setFeatureFlag = async (featureId: FeatureFlagId, enabled: boolean): Promise<FeatureFlagWriteResult> => {
  const mapping = featureFlagOf(featureId)
  if (!mapping) throw new Error(`알 수 없는 Feature Flag입니다: ${featureId}`)
  const kind = await connectFeatureFlags()
  if (kind === 'unleash') {
    try {
      await writeUnleashFlag(featureId, enabled)
      return { kind, featureId, flagKey: mapping.flag, enabled }
    } catch (error) {
      console.warn(`[Unleash] Feature Flag 기록 실패, Mock으로 계속합니다: ${error instanceof Error ? error.message : String(error)}`)
    }
  }
  writeMockFlag(featureId, enabled)
  return { kind: 'mock', featureId, flagKey: mapping.flag, enabled }
}

export const resetFeatureFlags = async (): Promise<void> => {
  mockFlags.clear()
  if ((await connectFeatureFlags()) !== 'unleash') return
  const wanted = new Set<string>(Object.values(FEATURE_FLAGS).map((mapping) => mapping.flag))
  const { features } = await api<{ features: { name: string }[] }>('GET', '/projects/default/features')
  for (const name of features.map((feature) => feature.name).filter((name) => wanted.has(name))) {
    await api('DELETE', `/projects/default/features/${encodeURIComponent(name)}`)
  }
  const archived = await api<{ features: { name: string }[] }>('GET', '/search/features?project=IS:default&archived=IS:true&limit=1000')
  const names = archived.features.map((feature) => feature.name).filter((name) => wanted.has(name))
  if (names.length) await api('POST', '/projects/default/delete', { features: names })
}
