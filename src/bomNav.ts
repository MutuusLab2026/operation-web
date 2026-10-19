import { createContext, useContext } from 'react'

// 여러 화면에서 Feature BOM 상세(Baseline 상세)로 이동할 수 있게 하는 연결.
// 이동 방법과 Baseline 조회는 App이 제공하고, 화면은 이 값만 쓴다.
export type BomNav = {
  openBom: (baselineId: string) => void
  // Feature ID의 가장 높은 Version의 Baseline ID
  latestBaseline: (featureId: string) => string | undefined
  // Feature ID와 Version이 같은 Baseline ID
  baselineOf: (featureId: string, version: string) => string | undefined
}

const BomNavContext = createContext<BomNav | null>(null)

export const BomNavProvider = BomNavContext.Provider
export const useBomNav = () => useContext(BomNavContext)
