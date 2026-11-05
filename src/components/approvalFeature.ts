import type { RegistryItem } from '../domain/registry'
import type { WorkspaceFeature } from './LifecycleGateWorkspace'

export const approvalFeatureOf = (item: RegistryItem): WorkspaceFeature => ({
  key: item.key,
  id: item.featureId,
  version: item.version,
  name: item.name,
  owner: item.owner,
  registrant: item.registrant,
  approver: item.approver,
  baselineId: item.baselineId,
  tags: item.tags,
  controlPoints: item.controlPoints,
  relations: item.relations,
  requirementLinks: item.requirementLinks,
  sw: item.sw,
  description: item.description,
  asil: item.asil,
  country: item.country,
  vehicleModel: item.vehicleModel,
  trim: item.trim,
  requirementId: item.requirementId,
  hwVcs: item.hwVcs,
  lifecycle: item.lifecycle,
  registeredAt: item.registeredAt,
})
