import { upgPartName } from './figmaFixtures'

// UPG-VC의 적용 가능 범위. 실제로는 PLM·부품 BOM에서 가져오는 값이라 데이터셋에 없어,
// 시연에서는 그 데이터가 있다고 보고 알려진 UPG-VC를 모든 국가·차종·트림에 적용 가능한 것으로 둔다(승인 시연이 막히지 않도록). 범위 값은 화면에 보이지 않고 포함 여부 결론만 보인다.
// 미포함·확인 불가 판정 경로는 범위 값을 바꾸거나 범위 없는 UPG-VC를 연결하면 그대로 동작한다.
export type UpgVcScopeStatus = '포함' | '미포함' | '확인 불가'
export type UpgVcScope = { countries: string[]; vehicleModels: string[]; trims: string[] } // '*'는 전체

const ALL: UpgVcScope = { countries: ['*'], vehicleModels: ['*'], trims: ['*'] }

export const upgVcScopeOf = (upgVc: string): UpgVcScope | undefined => (upgPartName(upgVc) === '-' ? undefined : ALL)

const covers = (values: string[], value: string) => values.includes('*') || values.includes(value)

export const upgVcScopeStatus = (upgVc: string, spec: { country?: string; vehicleModel?: string; trim?: string }): UpgVcScopeStatus => {
  const scope = upgVcScopeOf(upgVc)
  if (!scope) return '확인 불가'
  return covers(scope.countries, spec.country ?? '') && covers(scope.vehicleModels, spec.vehicleModel ?? '') && covers(scope.trims, spec.trim ?? '')
    ? '포함'
    : '미포함'
}
