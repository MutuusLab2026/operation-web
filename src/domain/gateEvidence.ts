export type EvidenceRun = {
  status: 'running' | 'passed'
  itemCount?: number // 이 검증에 쓴 접수 증거 건수(새로 접수된 증거가 있는지 가리는 데 쓴다)
  files: string[]
  reference: string
  evidenceType: string
  source: string
  note: string
  confirmedBy: string
  submittedBy: string
  submittedAt: string
  judgedAt: string
  evidenceRef: string
}

export type EvidenceDraft = {
  files: string[]
  reference: string
  evidenceType: string
  source: string
  note: string
}

// 제출한 증거 한 건. 제출만으로는 Gate 결과가 바뀌지 않고, Topology 검증 요청 때 함께 쓰인다.
export type EvidenceItem = EvidenceDraft & {
  id: string
  confirmedBy: string
  submittedBy: string
  submittedAt: string
}

// 화면을 오가도 방금 만든 시연용 Gate Record가 보이도록 같은 실행 중에만 유지한다.
// 전체 새로고침이나 데모 초기화로는 지워져 데이터셋 원본 상태로 돌아간다.
const evidenceRunCache = new Map<string, Map<string, EvidenceRun>>()
const evidenceItemCache = new Map<string, Map<string, EvidenceItem[]>>()
const featureVersionKey = (featureId: string, version: string) => `${featureId}@${version}`

export const clearGateEvidenceRuns = () => {
  evidenceRunCache.clear()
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

export const cacheGateEvidenceRun = (featureId: string, version: string, gateId: string, run: EvidenceRun) => {
  const key = featureVersionKey(featureId, version)
  const runs = evidenceRunCache.get(key) ?? new Map<string, EvidenceRun>()
  runs.set(gateId, run)
  evidenceRunCache.set(key, runs)
}

export const cachedEvidenceRunsFor = (featureId: string, version: string): Record<string, EvidenceRun> => {
  const runs: Record<string, EvidenceRun> = {}
  evidenceRunCache.get(featureVersionKey(featureId, version))?.forEach((run, gateId) => {
    runs[gateId] = run
  })
  return runs
}
