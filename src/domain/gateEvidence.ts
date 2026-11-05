export type EvidenceDraft = {
  files: string[]
  reference: string
  evidenceType: string
  source: string
  note: string
}

// 제출한 증거 한 건. 제출만으로는 Gate 결과가 바뀌지 않는다(검증은 Gate 상세의 검증 요청으로 담당자에게 따로 요청).
export type EvidenceItem = EvidenceDraft & {
  id: string
  confirmedBy: string
  submittedBy: string
  submittedAt: string
}

// 화면을 오가도 방금 접수한 증거가 보이도록 같은 실행 중에만 유지한다.
// 전체 새로고침이나 데모 초기화로는 지워져 데이터셋 원본 상태로 돌아간다.
const evidenceItemCache = new Map<string, Map<string, EvidenceItem[]>>()
const featureVersionKey = (featureId: string, version: string) => `${featureId}@${version}`

export const clearGateEvidence = () => {
  evidenceItemCache.clear()
}

export const cacheGateEvidenceItems = (featureId: string, version: string, gateId: string, items: EvidenceItem[]) => {
  const key = featureVersionKey(featureId, version)
  const byGate = evidenceItemCache.get(key) ?? new Map<string, EvidenceItem[]>()
  byGate.set(gateId, items)
  evidenceItemCache.set(key, byGate)
}

export const cachedEvidenceItemsFor = (featureId: string, version: string): Record<string, EvidenceItem[]> => {
  const items: Record<string, EvidenceItem[]> = {}
  evidenceItemCache.get(featureVersionKey(featureId, version))?.forEach((list, gateId) => {
    items[gateId] = list
  })
  return items
}
