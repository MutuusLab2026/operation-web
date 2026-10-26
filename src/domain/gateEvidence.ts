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
const evidenceRunCache = new Map<string, EvidenceRun>()
const evidenceCacheKey = (featureId: string, gateId: string) => `${featureId}:${gateId}`

export const clearGateEvidenceRuns = () => evidenceRunCache.clear()

export const cacheGateEvidenceRun = (featureId: string, gateId: string, run: EvidenceRun) =>
  evidenceRunCache.set(evidenceCacheKey(featureId, gateId), run)

export const cachedEvidenceRunsFor = (featureId: string): Record<string, EvidenceRun> => {
  const runs: Record<string, EvidenceRun> = {}
  evidenceRunCache.forEach((run, key) => {
    const [cachedFeatureId, gateId] = key.split(':')
    if (cachedFeatureId === featureId) runs[gateId] = run
  })
  return runs
}
