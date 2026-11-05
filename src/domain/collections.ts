// 필터 선택지에 쓰는 빈 값 제외·중복 제거·가나다순 목록
export const uniqueSorted = (values: string[]) => [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b))

// 선택 목록에서 값이 있으면 빼고 없으면 더한다(필터 체크).
export const toggleValue = (list: string[], value: string) => (list.includes(value) ? list.filter((entry) => entry !== value) : [...list, value])
