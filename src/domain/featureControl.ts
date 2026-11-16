// 시연 정책의 기능제어 대상 Feature(시나리오 1). 값은 Operation Web이 정해 이벤트로 IVI에 전달한다.
// Unleash는 쓰지 않는다(A/B Test만 Unleash를 쓴다). IVI `config/feature-flags.json`과 같은 Feature를 유지한다.
export const FEATURE_CONTROL = {
  'FEAT-00189': { label: '전방 안전거리 3단계' },
  'FEAT-00187': { label: '급가속 억제' },
  'FEAT-00188': { label: 'IC·JC 경로 사전 안내' },
} as const

export type FeatureControlId = keyof typeof FEATURE_CONTROL

export const isFeatureControlId = (value: string): value is FeatureControlId =>
  Object.prototype.hasOwnProperty.call(FEATURE_CONTROL, value)
