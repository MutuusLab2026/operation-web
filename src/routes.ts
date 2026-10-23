// 화면 이동과 브라우저 주소(URL)의 대응. 새로고침, 뒤로가기·앞으로가기, 주소 직접 입력을 위해 쓴다.
// 시연 데이터는 메모리에만 있어서 새로고침하면 처음 상태가 되고, 없는 항목의 주소로 들어오면 해당 메뉴의 목록 화면을 보여준다.
export type Route =
  | { name: 'registry-list' }
  | { name: 'registry-detail'; key: string }
  | { name: 'registry-lifecycle'; key: string }
  | { name: 'registry-register' }
  | { name: 'bom-list' }
  | { name: 'bom-detail'; baselineId: string }
  | { name: 'catalog-list' }
  | { name: 'catalog-detail'; id: string }
  | { name: 'catalog-register' }
  | { name: 'policy-list' }
  | { name: 'policy-detail'; id: string }
  | { name: 'kill-main' }
  | { name: 'kill-detail'; anomalyKey: string }
  | { name: 'ab-list' }
  | { name: 'ab-detail'; id: string }
  | { name: 'ab-register' }
  | { name: 'ab-console' }
  | { name: 'my-approval' }
  | { name: 'approval-detail'; key: string }
  | { name: 'catalog-approval'; id: string }

export const DEFAULT_ROUTE: Route = { name: 'registry-list' }

export const toPath = (route: Route): string => {
  switch (route.name) {
    case 'registry-list': return '/registry'
    case 'registry-detail': return `/registry/${encodeURIComponent(route.key)}`
    case 'registry-lifecycle': return `/registry/${encodeURIComponent(route.key)}/lifecycle`
    case 'registry-register': return '/registry/new'
    case 'bom-list': return '/bom'
    case 'bom-detail': return `/bom/${encodeURIComponent(route.baselineId)}`
    case 'catalog-list': return '/catalog'
    case 'catalog-detail': return `/catalog/${encodeURIComponent(route.id)}`
    case 'catalog-register': return '/catalog/new'
    case 'policy-list': return '/policy'
    case 'policy-detail': return `/policy/${encodeURIComponent(route.id)}`
    case 'kill-main': return '/kill-switch'
    case 'kill-detail': return `/kill-switch/${encodeURIComponent(route.anomalyKey)}`
    case 'ab-list': return '/ab-test'
    case 'ab-detail': return `/ab-test/${encodeURIComponent(route.id)}`
    case 'ab-register': return '/ab-test/new'
    case 'ab-console': return '/ab-test/unleash'
    case 'my-approval': return '/my-approval'
    case 'approval-detail': return `/my-approval/${encodeURIComponent(route.key)}`
    case 'catalog-approval': return `/my-approval/catalog/${encodeURIComponent(route.id)}`
  }
}

export const fromPath = (pathname: string): Route => {
  const [menu, rest, third] = pathname.split('/').filter(Boolean).map(decodeURIComponent)
  switch (menu) {
    case 'registry':
      if (!rest) return { name: 'registry-list' }
      if (rest === 'new') return { name: 'registry-register' }
      if (third === 'lifecycle') return { name: 'registry-lifecycle', key: rest }
      return { name: 'registry-detail', key: rest }
    case 'bom':
      return rest ? { name: 'bom-detail', baselineId: rest } : { name: 'bom-list' }
    case 'catalog':
      if (!rest) return { name: 'catalog-list' }
      return rest === 'new' ? { name: 'catalog-register' } : { name: 'catalog-detail', id: rest }
    case 'policy':
      return rest ? { name: 'policy-detail', id: rest } : { name: 'policy-list' }
    case 'kill-switch':
      return rest ? { name: 'kill-detail', anomalyKey: rest } : { name: 'kill-main' }
    case 'ab-test':
      if (!rest) return { name: 'ab-list' }
      if (rest === 'new') return { name: 'ab-register' }
      return rest === 'unleash' ? { name: 'ab-console' } : { name: 'ab-detail', id: rest }
    case 'my-approval':
      if (rest === 'catalog' && third) return { name: 'catalog-approval', id: third }
      return rest ? { name: 'approval-detail', key: rest } : { name: 'my-approval' }
    default:
      return DEFAULT_ROUTE
  }
}
