import type { Feature } from '../domain/catalog'
import type { RegistryItem, RegistryScope } from '../domain/registry'
import { availableFeatures } from './catalogFixtures'
import { registryDatasetRows } from './registryDataset'
import { FEATURE_USER } from './userFixtures'

export { datasetFeatureIds } from './registryDataset'

// 시나리오 v0.81 Scene 1A Step 2의 대상 ID. 시연 중 처음 등록하는 Feature가 받는다(Registry 예시 목록에서는 빠져 있음).
export const DEMO_FEATURE_ID = 'FEAT-00022'
// 시연 Feature를 등록하기 전 Kill Switch 목록 등에 보이는 이름(시나리오 v0.81의 대상 이름)
export const DEMO_FEATURE_NAME = '전방 안전거리 3단계'
// 등록 전에 정책의 구성 Feature 탭에 보이는 시연 Feature 설명(시연용 기본값)
export const DEMO_FEATURE_DESCRIPTION = '전방 차량과의 거리를 3단계로 나누어 가까워질수록 단계별로 경고하고 거리 확대를 안내'
// 등록 전에 정책 구성 Feature 탭과 Kill Switch 상세에 보이는 나머지 기본값(시연용). Owner는 Feature 작성자의 팀을 쓴다.
export const DEMO_FEATURE_VERSION = '1.0.0'
export const DEMO_FEATURE_TAGS = ['adas', 'distance-control']
export const DEMO_FEATURE_ASIL = 'B'
// 데이터셋 v0.81의 FEAT-00022 값. Registry 예시 목록에서 빠져 있어 따로 둔다.
// - Baseline: 시연 중 처음 확정하는 Baseline이 받는다(CAT-00019의 구성 Baseline과 같은 번호).
// - UPG-VC: `VC 불러오기` 후보에 넣는다.
export const DEMO_BASELINE_ID = 'BOM-00028'
export const DEMO_UPG_VC = 'F111A114001'
// 처음부터 Registry 목록에 있는 Feature. 이 밖의 Feature는 시연 중 등록한 것이다.
export const initialFeatureIds = new Set(registryDatasetRows.map((row) => row.featureId))

// 의존 관계 대상 후보: Registry 데이터셋의 모든 Feature Version과 Catalog Feature를 합친다.
// 같은 ID는 Catalog 값(화면에서 쓰는 버전)을 남긴다.
export const registryRelationTargets: Feature[] = (() => {
  const byId = new Map<string, Feature>()
  availableFeatures.forEach((feature) => byId.set(feature.id, feature))
  registryDatasetRows.forEach((row) => {
    if (byId.has(row.featureId)) return
    byId.set(row.featureId, {
      id: row.featureId,
      name: row.name,
      description: row.description,
      country: row.country,
      vehicleModel: row.vehicleModel,
      trim: row.trim,
      version: row.version,
      lifecycle: row.lifecycle as Feature['lifecycle'],
      owner: row.owner,
      tags: row.tags,
      controlPoints: row.controlPoints,
      relations: row.relations,
    })
  })
  return [...byId.values()].sort((left, right) => left.id.localeCompare(right.id))
})()

// 관계 대상의 Version 표시: 저장된 값이 없는 데이터셋 관계는 대상 Feature의 현재 Version을 쓴다.
export const relationTargetVersion = (relation: { targetFeatureId: string; targetVersion?: string }) =>
  relation.targetVersion ?? registryRelationTargets.find((feature) => feature.id === relation.targetFeatureId)?.version ?? ''

// 의존 관계 검증에 쓰는 Feature별 적용 범위(국가·차종·트림)
export const registryScopeById = new Map<string, RegistryScope>(
  registryRelationTargets.map((feature) => [feature.id, { country: feature.country, vehicleModel: feature.vehicleModel, trim: feature.trim }]),
)

// 데이터셋(v0.81) Feature Registry의 모든 Feature Version(시연 중 등록할 Feature 제외)을 Registry 목록의 예시로 쓴다.
// Lifecycle, BOM Baseline ID, Owner, Tag 등은 데이터셋 값이다.
// 등록자·승인자·등록일은 데이터셋에 없어 Figma 카드 값을 그대로 쓴다.
// 등록자는 Registry/BOM 화면의 로그인 사용자와 맞춘다.
export const REGISTRANT = FEATURE_USER.name
export const REGISTRY_APPROVER = '박승인 책임연구원'
// Mock 모드는 같은 입력에 같은 결과를 내야 하므로 등록일은 Figma 목록의 값으로 고정한다.
export const REGISTERED_DATE = '2026.10.06'

export const createInitialRegistryItems = (): RegistryItem[] =>
  registryDatasetRows.map((row, index) => ({
      key: `REG-${String(index + 1).padStart(3, '0')}`,
      featureId: row.featureId,
      name: row.name,
      description: row.description,
      version: row.version,
      lifecycle: row.lifecycle,
      baselineId: row.baselineId,
      registrant: REGISTRANT,
      approver: REGISTRY_APPROVER,
      registeredAt: REGISTERED_DATE,
      owner: row.owner,
      asil: row.asil,
      tags: row.tags,
      controlPoints: row.controlPoints,
      country: row.country,
      vehicleModel: row.vehicleModel,
      trim: row.trim,
      relations: row.relations,
      requirementId: row.requirementId,
      hwVcs: row.upgVc ? [{ upgVc: row.upgVc }] : [],
      sw: row.functions,
  }))
