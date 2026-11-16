import { addDays, AB_FIELDS, isNumericField, type AbCondition, type AbDraft, type AbPolicy, type AbStickiness, type AbVariant } from '../domain/abTest'
import { todayText } from '../domain/demoClock'
import { createInitialAbPolicies } from '../mocks/abFixtures'

// A/B 정책을 저장하고 실행하는 곳. Unleash가 떠 있으면 Unleash 관리 API를, 없으면 같은 동작을 하는 Mock을 쓴다.
// Unleash 대응: 정책 = 플래그(이름 `AB.<Feature ID>.<번호>`, 설명 = 정책명), 대상 그룹·조건 = Segment,
// 제공 비율·배정 기준 = flexibleRollout 전략, 대상군 = 전략 Variant(A/B, payload에 대상군 이름·적용 내용), 적용 기간 = currentTime 조건,
// 활성화 = production 환경 켜기, 삭제 = 플래그 보관 → 완전 삭제 → Segment 삭제.
// 관리 API는 Operation Web 서버가 `/unleash-api`로 넘기며 토큰을 붙인다(vite.config.ts).
export interface AbTestAdapter {
  readonly kind: 'unleash' | 'mock'
  list(): Promise<AbPolicy[]>
  get(id: string): Promise<AbPolicy | null>
  create(draft: AbDraft): Promise<AbPolicy>
  setEnabled(id: string, enabled: boolean): Promise<void>
  remove(id: string): Promise<void>
}

const PREFIX = 'AB.'
const ENVIRONMENT = 'production'
const API_TIMEOUT_MS = 8000
const HEALTH_TIMEOUT_MS = 4000
const kstDate = (iso: string) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(new Date(iso))
const kstStart = (date: string) => new Date(`${date}T00:00:00+09:00`).toISOString()
// 일련번호는 Feature와 상관없이 A/B 정책 전체에서 하나씩 늘어난다(화면 ID `AB-00001`이 정책마다 겹치지 않게).
const nextId = (featureId: string, ids: string[]) => {
  const used = ids.filter((id) => id.startsWith(PREFIX)).map((id) => Number(id.split('.').pop()) || 0)
  return `${PREFIX}${featureId}.${String(Math.max(0, ...used) + 1).padStart(3, '0')}`
}
const byNewest = (left: AbPolicy, right: AbPolicy) => right.createdAt.localeCompare(left.createdAt) || right.id.localeCompare(left.id)

// ---------- Unleash ----------
type UnleashConstraint = { contextName: string; operator: string; value?: string; values?: string[] }
type UnleashVariant = { name: string; weight: number; payload?: { type: string; value: string } }
type UnleashStrategy = { parameters?: Record<string, string>; constraints?: UnleashConstraint[]; segments?: number[]; variants?: UnleashVariant[] }
type UnleashFeature = { name: string; description?: string; createdAt: string; environments: { name: string; enabled: boolean; strategies?: UnleashStrategy[] }[] }
type UnleashSegment = { id: number; name: string; description?: string; constraints: UnleashConstraint[] }

class UnleashRequestError extends Error {
  constructor(message: string, readonly status?: number) {
    super(message)
    this.name = 'UnleashRequestError'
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
    if (error instanceof DOMException && error.name === 'AbortError') throw new UnleashRequestError('Unleash 응답 시간이 초과되었습니다.')
    throw error
  }
  if (!response.ok) {
    const detail = await response.json().catch(() => null) as { message?: string } | null
    throw new UnleashRequestError(`Unleash 요청 실패(${response.status})${detail?.message ? `: ${detail.message}` : ''}`, response.status)
  }
  const text = await response.text()
  return (text ? JSON.parse(text) : null) as T
}

const toConstraint = (condition: AbCondition): UnleashConstraint => (isNumericField(condition.field)
  ? { contextName: condition.field, operator: condition.operator, value: condition.value.trim() }
  : { contextName: condition.field, operator: condition.operator, values: condition.value.split(',').map((value) => value.trim()).filter(Boolean) })

const fromConstraint = (constraint: UnleashConstraint): AbCondition => ({
  field: constraint.contextName,
  operator: constraint.operator as AbCondition['operator'],
  value: constraint.values?.length ? constraint.values.join(', ') : constraint.value ?? '',
})

const toUnleashVariant = (variant: AbVariant, stickiness: AbStickiness, weight: number): UnleashVariant & Record<string, unknown> => ({
  name: variant.key,
  weight,
  // Keep one variable variant; fix A except at 100%, where B is fixed at 0.
  weightType: weight === 0 || (variant.key === 'A' && weight < 1000) ? 'fix' : 'variable',
  stickiness: stickiness === 'random' ? 'random' : stickiness,
  payload: { type: 'json', value: JSON.stringify({ group: variant.group, mode: variant.mode }) },
})

const fromUnleashVariant = (variant: UnleashVariant | undefined, key: 'A' | 'B'): AbVariant => {
  const meta = ((): { group?: string; mode?: string } => {
    try { return JSON.parse(variant?.payload?.value ?? '{}') } catch { return {} }
  })()
  return { key, group: meta.group ?? '', mode: meta.mode ?? '', weight: Math.round((variant?.weight ?? 0) / 10) }
}

const toPolicy = (feature: UnleashFeature, segments: UnleashSegment[]): AbPolicy => {
  const environment = feature.environments.find((entry) => entry.name === ENVIRONMENT)
  const strategy = environment?.strategies?.[0] ?? {}
  const segment = segments.find((entry) => strategy.segments?.includes(entry.id))
  const after = strategy.constraints?.find((entry) => entry.contextName === 'currentTime' && entry.operator === 'DATE_AFTER')?.value
  const before = strategy.constraints?.find((entry) => entry.contextName === 'currentTime' && entry.operator === 'DATE_BEFORE')?.value
  const variants = strategy.variants ?? []
  return {
    id: feature.name,
    name: feature.description || feature.name,
    featureId: feature.name.split('.')[1] ?? '',
    rollout: Number(strategy.parameters?.rollout ?? 0),
    stickiness: (strategy.parameters?.stickiness ?? 'userId') as AbStickiness,
    targetGroup: segment?.description ?? '',
    conditions: (segment?.constraints ?? []).map(fromConstraint),
    variants: [fromUnleashVariant(variants.find((entry) => entry.name === 'A'), 'A'), fromUnleashVariant(variants.find((entry) => entry.name === 'B'), 'B')],
    validFrom: after ? kstDate(after) : '',
    validTo: before ? addDays(kstDate(before), -1) : '',
    enabled: Boolean(environment?.enabled),
    createdAt: kstDate(feature.createdAt),
  }
}

// 대상 그룹 조건에 쓰는 Context 필드가 없으면 만든다.
const ensureFields = async () => {
  const existing = await api<{ name: string }[]>('GET', '/context')
  const names = new Set(existing.map((field) => field.name))
  for (const field of AB_FIELDS.filter((entry) => !names.has(entry.name))) {
    await api('POST', '/context', { name: field.name, description: field.label, stickiness: false, legalValues: (field.values ?? []).map((value) => ({ value })) })
  }
}

// A/B 정책 플래그를 Unleash에서 완전히 지운다. Unleash는 보관(archive)한 플래그만 삭제할 수 있고,
// 같은 이름이 보관함에 남아 있으면 그 이름으로 다시 등록할 수 없어서 보관함까지 비운다.
// `ids`가 없으면 `AB.`로 시작하는 정책 전체(데모 초기화)를 지운다.
const removeUnleashPolicies = async (ids?: string[]) => {
  const wanted = (name: string) => (ids ? ids.includes(name) : name.startsWith(PREFIX))
  const { features } = await api<{ features: { name: string }[] }>('GET', '/projects/default/features')
  for (const name of features.map((feature) => feature.name).filter(wanted)) {
    await api('DELETE', `/projects/default/features/${encodeURIComponent(name)}`)
  }
  const archived = await api<{ features: { name: string }[] }>('GET', '/search/features?project=IS:default&archived=IS:true&limit=1000')
  const names = archived.features.map((feature) => feature.name).filter(wanted)
  if (names.length) await api('POST', '/projects/default/delete', { features: names })
  const { segments } = await api<{ segments: UnleashSegment[] }>('GET', '/segments')
  for (const segment of segments.filter((entry) => entry.name.startsWith('seg.') && wanted(entry.name.slice(4)))) {
    await api('DELETE', `/segments/${segment.id}`)
  }
}

const unleashAdapter: AbTestAdapter = {
  kind: 'unleash',
  async list() {
    const { features } = await api<{ features: { name: string }[] }>('GET', '/projects/default/features')
    const names = features.map((feature) => feature.name).filter((name) => name.startsWith(PREFIX))
    const [{ segments }, details] = await Promise.all([
      api<{ segments: UnleashSegment[] }>('GET', '/segments'),
      Promise.all(names.map((name) => api<UnleashFeature>('GET', `/projects/default/features/${encodeURIComponent(name)}`))),
    ])
    return details.map((detail) => toPolicy(detail, segments)).sort(byNewest)
  },
  async get(id) {
    try {
      const [detail, { segments }] = await Promise.all([
        api<UnleashFeature>('GET', `/projects/default/features/${encodeURIComponent(id)}`),
        api<{ segments: UnleashSegment[] }>('GET', '/segments'),
      ])
      return toPolicy(detail, segments)
    } catch (error) {
      if (error instanceof UnleashRequestError && error.status === 404) return null
      throw error
    }
  },
  async create(draft) {
    await ensureFields()
    const { features } = await api<{ features: { name: string }[] }>('GET', '/projects/default/features')
    const id = nextId(draft.featureId, features.map((feature) => feature.name))
    const segment = await api<{ id: number }>('POST', '/segments', { name: `seg.${id}`, description: draft.targetGroup.trim(), constraints: draft.conditions.map(toConstraint) })
    await api('POST', '/projects/default/features', { name: id, description: draft.name.trim(), type: 'experiment' })
    const weightA = draft.variants[0].weight * 10
    await api('POST', `/projects/default/features/${encodeURIComponent(id)}/environments/${ENVIRONMENT}/strategies`, {
      name: 'flexibleRollout',
      parameters: { rollout: String(draft.rollout), stickiness: draft.stickiness, groupId: id },
      constraints: [
        { contextName: 'currentTime', operator: 'DATE_AFTER', value: kstStart(draft.validFrom) },
        { contextName: 'currentTime', operator: 'DATE_BEFORE', value: kstStart(addDays(draft.validTo, 1)) },
      ],
      segments: [segment.id],
      variants: [toUnleashVariant(draft.variants[0], draft.stickiness, weightA), toUnleashVariant(draft.variants[1], draft.stickiness, 1000 - weightA)],
    })
    const created = await this.get(id)
    if (!created) throw new Error('등록한 정책을 Unleash에서 다시 읽지 못했습니다')
    return created
  },
  async setEnabled(id, enabled) {
    await api('POST', `/projects/default/features/${encodeURIComponent(id)}/environments/${ENVIRONMENT}/${enabled ? 'on' : 'off'}`)
  },
  async remove(id) {
    await removeUnleashPolicies([id])
  },
}

// ---------- Mock (Unleash 없이 같은 입력에 같은 결과) ----------
// 처음에는 예시 정책(mocks/abFixtures.ts)이 들어 있다. 데모 초기화도 이 상태로 되돌린다.
let mockPolicies: AbPolicy[] = createInitialAbPolicies()
export const resetAbMock = () => { mockPolicies = createInitialAbPolicies() }

const mockAdapter: AbTestAdapter = {
  kind: 'mock',
  async list() { return [...mockPolicies].sort(byNewest) },
  async get(id) { return mockPolicies.find((policy) => policy.id === id) ?? null },
  async create(draft) {
    const policy: AbPolicy = { ...draft, id: nextId(draft.featureId, mockPolicies.map((entry) => entry.id)), enabled: false, createdAt: todayText() }
    mockPolicies = [policy, ...mockPolicies]
    return policy
  },
  async setEnabled(id, enabled) { mockPolicies = mockPolicies.map((policy) => (policy.id === id ? { ...policy, enabled } : policy)) },
  async remove(id) { mockPolicies = mockPolicies.filter((policy) => policy.id !== id) },
}

// 데모 초기화: Mock 정책을 예시 정책만 남은 처음 상태로 되돌리고, Unleash가 떠 있으면 Unleash의 A/B 정책(`AB.`)도 모두 지운다.
// Unleash에서 지우지 못하면 오류를 던진다(Mock은 이미 비운 상태).
export const resetAbPolicies = async () => {
  resetAbMock()
  if ((await connectAbTest()).kind === 'unleash') await removeUnleashPolicies()
}

// Unleash가 응답하면 Unleash를, 아니면 Mock을 쓴다. 화면을 열 때마다 다시 확인한다.
export const connectAbTest = async (): Promise<AbTestAdapter> => {
  try {
    const response = await fetchWithTimeout('/unleash/health', { cache: 'no-store' }, HEALTH_TIMEOUT_MS)
    return response.ok ? unleashAdapter : mockAdapter
  } catch {
    return mockAdapter
  }
}
