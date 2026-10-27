// G1의 '필수 속성 입력 완료' 판정과 Gate 상세의 속성 현황이 같은 목록을 쓰도록 한 곳에서 정의한다.
export type RequiredPropertyKey =
  | 'name'
  | 'description'
  | 'requirementId'
  | 'country'
  | 'vehicleModel'
  | 'trim'
  | 'asil'

export type RequiredPropertyRow = {
  key: RequiredPropertyKey
  label: string
  value: string
  filled: boolean
}

export type RequiredPropertySource = Partial<Record<RequiredPropertyKey, string>>

const REQUIRED_PROPERTIES: { key: RequiredPropertyKey; label: string }[] = [
  { key: 'name', label: '명칭' },
  { key: 'description', label: '설명' },
  { key: 'requirementId', label: 'Requirement' },
  { key: 'country', label: '국가' },
  { key: 'vehicleModel', label: '차종' },
  { key: 'trim', label: '트림' },
  { key: 'asil', label: 'ASIL' },
]

export const requiredPropertyRows = (feature: RequiredPropertySource): RequiredPropertyRow[] =>
  REQUIRED_PROPERTIES.map(({ key, label }) => {
    const value = (feature[key] ?? '').trim()
    return { key, label, value: value || '-', filled: Boolean(value) }
  })

export const requiredPropertyLabels = REQUIRED_PROPERTIES.map((property) => property.label).join('·')

export const requiredPropertyCount = REQUIRED_PROPERTIES.length
