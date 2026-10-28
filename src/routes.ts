// 화면 이동과 브라우저 주소(URL)의 대응. 새로고침, 뒤로가기·앞으로가기, 주소 직접 입력을 위해 쓴다.
// 시연 데이터는 메모리에만 있어서 새로고침하면 처음 상태가 되고, 없는 항목의 주소로 들어오면 해당 메뉴의 목록 화면을 보여준다.
export type Route =
  | { name: 'registry-list' }
  | { name: 'registry-detail'; key: string }
  | { name: 'registry-lifecycle'; key: string }
  | { name: 'registry-gate'; key: string; gateId: string }
  | { name: 'registry-edit'; key: string }
  | { name: 'registry-register' }
  | { name: 'bom-list' }
  | { name: 'bom-detail'; baselineId: string }
  | { name: 'bom-lifecycle'; baselineId: string }
  | { name: 'bom-gate'; baselineId: string; gateId: string }
  | { name: 'catalog-list' }
  | { name: 'catalog-detail'; id: string }
  | { name: 'catalog-lifecycle'; id: string; from?: 'approval' }
  | { name: 'catalog-register' }
  | { name: 'policy-list' }
  | { name: 'policy-detail'; id: string }
  | { name: 'kill-main' }
  | { name: 'kill-detail'; anomalyKey: string }
  | { name: 'ab-list' }
  | { name: 'ab-detail'; id: string }
  | { name: 'ab-register' }
  | { name: 'ab-console' }
  | { name: 'audit-history' }
  | { name: 'my-approval' }
  | { name: 'approval-detail'; key: string }
  | { name: 'approval-gate'; key: string; gateId: string }
  | { name: 'bom-approval'; key: string }
  | { name: 'catalog-approval'; id: string }

export const DEFAULT_ROUTE: Route = { name: 'registry-list' }

const decodeSegment = (segment: string) => {
  try { return decodeURIComponent(segment) } catch { return segment }
}

export const toPath = (route: Route): string => {
  switch (route.name) {
    case 'registry-list': return '/registry'
    case 'registry-detail': return `/registry/${encodeURIComponent(route.key)}`
    case 'registry-lifecycle': return `/registry/${encodeURIComponent(route.key)}/lifecycle`
    case 'registry-gate': return `/registry/${encodeURIComponent(route.key)}/lifecycle/${encodeURIComponent(route.gateId)}`
    case 'registry-edit': return `/registry/${encodeURIComponent(route.key)}/edit`
    case 'registry-register': return '/registry/new'
    case 'bom-list': return '/bom'
    case 'bom-detail': return `/bom/${encodeURIComponent(route.baselineId)}`
    case 'bom-lifecycle': return `/bom/${encodeURIComponent(route.baselineId)}/lifecycle`
    case 'bom-gate': return `/bom/${encodeURIComponent(route.baselineId)}/lifecycle/${encodeURIComponent(route.gateId)}`
    case 'catalog-list': return '/catalog'
    case 'catalog-detail': return `/catalog/${encodeURIComponent(route.id)}`
    case 'catalog-lifecycle': return route.from === 'approval'
      ? `/my-approval/catalog/${encodeURIComponent(route.id)}/lifecycle`
      : `/catalog/${encodeURIComponent(route.id)}/lifecycle`
    case 'catalog-register': return '/catalog/new'
    case 'policy-list': return '/policy'
    case 'policy-detail': return `/policy/${encodeURIComponent(route.id)}`
    case 'kill-main': return '/kill-switch'
    case 'kill-detail': return `/kill-switch/${encodeURIComponent(route.anomalyKey)}`
    case 'ab-list': return '/ab-test'
    case 'ab-detail': return `/ab-test/${encodeURIComponent(route.id)}`
    case 'ab-register': return '/ab-test/new'
    case 'ab-console': return '/ab-test/unleash'
    case 'audit-history': return '/audit'
    case 'my-approval': return '/my-approval'
    case 'approval-detail': return `/my-approval/${encodeURIComponent(route.key)}`
    case 'approval-gate': return `/my-approval/${encodeURIComponent(route.key)}/lifecycle/${encodeURIComponent(route.gateId)}`
    case 'bom-approval': return `/my-approval/bom/${encodeURIComponent(route.key)}`
    case 'catalog-approval': return `/my-approval/catalog/${encodeURIComponent(route.id)}`
  }
}

export const fromPath = (pathname: string): Route => {
  const [menu, rest, third, fourth] = pathname.split('/').filter(Boolean).map(decodeSegment)
  switch (menu) {
    case 'registry':
      if (!rest) return { name: 'registry-list' }
      if (rest === 'new') return { name: 'registry-register' }
      if (third === 'edit') return { name: 'registry-edit', key: rest }
      if (third === 'lifecycle') {
        return fourth ? { name: 'registry-gate', key: rest, gateId: fourth } : { name: 'registry-lifecycle', key: rest }
      }
      return { name: 'registry-detail', key: rest }
    case 'bom':
      if (!rest) return { name: 'bom-list' }
      if (third === 'lifecycle') return fourth ? { name: 'bom-gate', baselineId: rest, gateId: fourth } : { name: 'bom-lifecycle', baselineId: rest }
      return { name: 'bom-detail', baselineId: rest }
    case 'catalog':
      if (!rest) return { name: 'catalog-list' }
      if (rest === 'new') return { name: 'catalog-register' }
      if (third === 'lifecycle') return { name: 'catalog-lifecycle', id: rest }
      return { name: 'catalog-detail', id: rest }
    case 'policy':
      return rest ? { name: 'policy-detail', id: rest } : { name: 'policy-list' }
    case 'kill-switch':
      return rest ? { name: 'kill-detail', anomalyKey: rest } : { name: 'kill-main' }
    case 'ab-test':
      if (!rest) return { name: 'ab-list' }
      if (rest === 'new') return { name: 'ab-register' }
      return rest === 'unleash' ? { name: 'ab-console' } : { name: 'ab-detail', id: rest }
    case 'audit':
      return { name: 'audit-history' }
    case 'my-approval':
      if (rest === 'catalog' && third && fourth === 'lifecycle') return { name: 'catalog-lifecycle', id: third, from: 'approval' }
      if (rest === 'catalog' && third) return { name: 'catalog-approval', id: third }
      if (rest === 'bom' && third) return { name: 'bom-approval', key: third }
      if (rest && third === 'lifecycle' && fourth) return { name: 'approval-gate', key: rest, gateId: fourth }
      return rest ? { name: 'approval-detail', key: rest } : { name: 'my-approval' }
    default:
      return DEFAULT_ROUTE
  }
}
