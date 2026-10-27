export type EvidenceRun = {
  status: 'running' | 'passed'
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

// 화면을 오가도 방금 만든 시연용 Gate Record가 보이도록 같은 실행 중에만 유지한다.
// 전체 새로고침이나 데모 초기화로는 지워져 데이터셋 원본 상태로 돌아간다.
const evidenceRunCache = new Map<string, Map<string, EvidenceRun>>()
const featureVersionKey = (featureId: string, version: string) => `${featureId}@${version}`

export const clearGateEvidenceRuns = () => evidenceRunCache.clear()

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
