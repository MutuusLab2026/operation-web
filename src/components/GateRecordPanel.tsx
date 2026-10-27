// Registry·BOM에서 Lifecycle/Gate 이력을 조회할 때 쓰는 Feature 최소 속성.
export type GateFeature = {
  key: string
  id: string
  version: string
  name: string
  requestedAt?: string
  country?: string
  vehicleModel?: string
  trim?: string
  owner?: string
  description?: string
  asil?: string
  requirementId?: string
  hwVcs?: { upgVc: string }[]
  lifecycle?: string
  registeredAt?: string
}
