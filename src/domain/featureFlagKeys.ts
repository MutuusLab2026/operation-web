// 시연 정책의 Feature와 IVI Unleash Flag를 잇는 단일 매핑이다.
// 화면에는 flagKey를 노출하지 않고, IVI `config/feature-flags.json`과 같은 값을 유지한다.
export const FEATURE_FLAGS = {
  'FEAT-00022': { flag: 'care_00022_signal', label: '전방 안전거리 3단계' },
  'FEAT-00023': { flag: 'care_00023_flag', label: '급가속 억제' },
  'FEAT-00024': { flag: 'ivi_00024_guide', label: 'IC·JC 경로 사전 안내' },
} as const

export type FeatureFlagId = keyof typeof FEATURE_FLAGS

export const isFeatureFlagId = (value: string): value is FeatureFlagId =>
  Object.prototype.hasOwnProperty.call(FEATURE_FLAGS, value)

export const featureFlagOf = (featureId: string) =>
  isFeatureFlagId(featureId) ? FEATURE_FLAGS[featureId] : undefined
