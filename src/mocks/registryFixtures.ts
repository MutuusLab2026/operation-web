import type { RegistryItem } from '../domain/registry'
import { registryDatasetRows } from './registryDataset'

export { datasetFeatureIds } from './registryDataset'

// 시나리오 v0.81 Scene 1A Step 2의 대상 ID. 시연 중 처음 등록하는 Feature가 받는다(Registry 예시 목록에서는 빠져 있음).
export const DEMO_FEATURE_ID = 'FEAT-00022'
// 시연 Feature를 등록하기 전 Kill Switch 목록 등에 보이는 이름(시나리오 v0.81의 대상 이름)
export const DEMO_FEATURE_NAME = '전방 안전거리 3단계'
// 데이터셋 v0.81의 FEAT-00022 값. Registry 예시 목록에서 빠져 있어 따로 둔다.
// - Baseline: 시연 중 처음 확정하는 Baseline이 받는다(CAT-00019의 구성 Baseline과 같은 번호).
// - UPG-VC: `VC 불러오기` 후보에 넣는다.
export const DEMO_BASELINE_ID = 'BL-00028'
export const DEMO_UPG_VC = 'F111A114001'
// 처음부터 Registry 목록에 있는 Feature. 이 밖의 Feature는 시연 중 등록한 것이다.
export const initialFeatureIds = new Set(registryDatasetRows.map((row) => row.featureId))

// 데이터셋(v0.81) Feature Registry의 모든 Feature Version(시연 중 등록할 Feature 제외)을 Registry 목록의 예시로 쓴다.
// Lifecycle, BOM Baseline ID, Owner, Tag 등은 데이터셋 값이다.
// 등록자·승인자·등록일은 데이터셋에 없어 Figma 카드 값을 그대로 쓴다.
export const REGISTRANT = '김현대 책임연구원'
export const REGISTRY_APPROVER = '박지원 책임연구원'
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

// Feature 등록의 `Requirement ID 불러오기` 후보: 데이터셋 Feature Registry의 Requirement ID(ALM 요구사항 ID)
export const requirementIdOptions = [...new Set(registryDatasetRows.map((row) => row.requirementId).filter(Boolean))].sort()
