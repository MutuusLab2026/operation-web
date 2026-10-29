import type { Route } from '../routes'

export type MenuKey = 'registry' | 'bom' | 'catalog' | 'policy' | 'kill' | 'ab' | 'approvals' | 'audit-history'
export type NavGroupKey = 'management' | 'policy' | 'audit'
export type RoleKey = 'feature' | 'variant' | 'product' | 'approver' | 'policy' | 'kill' | 'ab' | 'master'

export type NavItem = { key: MenuKey; label: string; group: NavGroupKey }
export type NavGroup = { key: NavGroupKey; label: string; items: NavItem[] }

// 상단 GNB의 3개 그룹과 하위 메뉴. 접근 가능 여부는 RoleKey별 ROLE_MENUS에서 결정한다.
export const NAV_GROUPS: NavGroup[] = [
  {
    key: 'management',
    label: 'Management',
    items: [
      { key: 'registry', label: 'Registry', group: 'management' },
      { key: 'bom', label: 'BOM', group: 'management' },
      { key: 'catalog', label: 'Catalog', group: 'management' },
    ],
  },
  {
    key: 'policy',
    label: 'Policy & Control',
    items: [
      { key: 'policy', label: 'Release Policy', group: 'policy' },
      { key: 'kill', label: 'Kill Switch', group: 'policy' },
      { key: 'ab', label: 'A/B Test', group: 'policy' },
    ],
  },
  {
    key: 'audit',
    label: 'Audit & Governance',
    items: [
      { key: 'approvals', label: 'Approvals', group: 'audit' },
      { key: 'audit-history', label: 'History & Audit', group: 'audit' },
    ],
  },
]

// 화면별 로그인 역할. Feature 등록자는 Catalog 없이 Registry·BOM만 본다.
// 상품·승인자는 Management 전체를, 운영 역할은 Policy & Control을 본다. Audit & Governance는 승인자(박승인)만 열 수 있다.
// 감사 이력(audit-history)은 지금 DISABLED_MENUS로 막아 두었지만, 접근 권한은 처음부터 승인자에게만 둔다.
export const ROLE_MENUS: Record<RoleKey, MenuKey[]> = {
  feature: ['registry', 'bom'],
  // 차량 사양 담당자: PROPOSED Feature의 UPG-VC를 연결한다.
  variant: ['registry', 'bom'],
  product: ['registry', 'bom', 'catalog'],
  approver: ['registry', 'bom', 'catalog', 'approvals', 'audit-history'],
  policy: ['registry', 'bom', 'catalog', 'policy', 'ab'],
  kill: ['registry', 'bom', 'catalog', 'policy', 'kill'],
  ab: ['registry', 'bom', 'catalog', 'policy', 'ab'],
  // 임시 마스터 계정: 데모 확인용으로 모든 업무 화면을 연다.
  master: ['registry', 'bom', 'catalog', 'policy', 'kill', 'ab', 'approvals', 'audit-history'],
}

export const menuOfRoute = (route: Route): MenuKey => {
  if (route.name === 'my-approval' || route.name === 'approval-detail' || route.name === 'approval-gate' || route.name === 'bom-approval' || route.name === 'catalog-approval') return 'approvals'
  if (route.name === 'catalog-lifecycle' && route.from === 'approval') return 'approvals'
  if (route.name === 'audit-history') return 'audit-history'
  if (route.name.startsWith('registry')) return 'registry'
  if (route.name.startsWith('bom')) return 'bom'
  if (route.name.startsWith('catalog')) return 'catalog'
  if (route.name.startsWith('policy')) return 'policy'
  if (route.name.startsWith('ab')) return 'ab'
  return 'kill'
}

export const groupOfMenu = (menu: MenuKey): NavGroupKey =>
  NAV_GROUPS.find((group) => group.items.some((item) => item.key === menu))?.key ?? 'management'

// 화면을 처음 열 때의 로그인 역할. Management 화면은 Feature 등록자로 시작하고,
// 승인·감사 화면은 승인자(거버넌스 담당)로 시작한다.
export const roleForRoute = (route: Route): RoleKey => {
  const menu = menuOfRoute(route)
  if (menu === 'approvals') return 'approver'
  if (menu === 'audit-history') return 'approver'
  if (menu === 'catalog') return 'product'
  if (menu === 'policy') return 'policy'
  if (menu === 'kill') return 'kill'
  if (menu === 'ab') return 'ab'
  return 'feature'
}

// 데모에서 잠시 감춰 둘 메뉴. GNB에는 회색(비활성)으로 남겨 두고 이동만 막는다.
export const DISABLED_MENUS: MenuKey[] = ['audit-history']
export const isMenuDisabled = (menu: MenuKey) => DISABLED_MENUS.includes(menu)
export const canAccessMenu = (role: RoleKey, menu: MenuKey) => !isMenuDisabled(menu) && ROLE_MENUS[role].includes(menu)
export const homeMenuForRole = (role: RoleKey) => ROLE_MENUS[role][0]
export const menuLabel = (menu: MenuKey) => NAV_GROUPS.flatMap((group) => group.items).find((item) => item.key === menu)?.label ?? menu

// 계정을 바꿨을 때 처음 보여 줄 화면. 역할별 대표 업무 화면으로 이동한다.
export const HOME_MENU_BY_ROLE: Record<RoleKey, MenuKey> = {
  feature: 'registry',
  variant: 'registry',
  product: 'catalog',
  approver: 'approvals',
  policy: 'policy',
  kill: 'kill',
  ab: 'ab',
  master: 'registry',
}
