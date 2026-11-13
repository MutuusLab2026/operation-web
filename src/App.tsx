import { useEffect, useRef, useState } from 'react'
import AppHeader from './components/AppHeader'
import LoginPage from './pages/LoginPage'
import { demoAdapter } from './adapters/demoAdapter'
import { rcLinkNow, reportRcResult, useRcCar, useRcLink } from './adapters/rcCarAdapter'
import { announceRcFinish, announceRcIdle, announceRcStart } from './adapters/rcDisplayChannel'
import RcCarSettingsModal from './components/RcCarSettingsModal'
import type { RcCarEvent, RcCarExtras } from './adapters/types'
import { DEFAULT_BOM_LIST_FILTERS, getNextBaselineId, isBomId, type BomItem, type BomListFilters } from './domain/bom'
import {
  NEW_CATALOG_LIFECYCLE,
  NEW_CATALOG_VERSION,
  catalogFullName,
  getNextCatalogId,
  type Catalog,
  type Feature,
} from './domain/catalog'
import type { KillSwitchState } from './domain/killSwitch'
import { policySegmentsForCatalog, type Policy } from './domain/policy'
import { findRegistryRelationScopeViolations, getNextFeatureId, registryEditPermissions, type RegistryDraft, type RegistryItem, type RegistryScope } from './domain/registry'
import { HOME_MENU_BY_ROLE, canAccessMenu, menuOfRoute, roleForRoute, type MenuKey, type RoleKey } from './domain/navigation'
import type { RecentApproval } from './domain/approvalHistory'
import { bomItems } from './mocks/bomFixtures'
import { CATALOG_OWNER, DEMO_CATALOG_ID, createEmptyCatalog, initialCatalogs } from './mocks/catalogFixtures'
import { createInitialKillSwitchState } from './mocks/killSwitchFixtures'
import { nowMs, nowText, todayText, toDotDate } from './domain/demoClock'
import { POLICY_APPROVER, createInitialPolicies } from './mocks/policyFixtures'
import { DEMO_BASELINE_ID, DEMO_FEATURE_DESCRIPTION, DEMO_FEATURE_ID, DEMO_FEATURE_NAME, REGISTRY_APPROVER, createInitialRegistryItems, datasetFeatureIds, initialFeatureIds, registryScopeById } from './mocks/registryFixtures'
import { BomDetailPage, BomListPage } from './pages/BomPages'
import { CatalogApprovalView, CatalogWorkspacePage } from './pages/CatalogPages'
import { CatalogLifecycleHistoryPage } from './components/CatalogLifecycleHistory'
import { KillSwitchDetailPage, KillSwitchMainPage } from './pages/KillSwitchPages'
import { PolicyDetailPage, PolicyListPage } from './pages/PolicyPages'
import { RegistryDetailPage, RegistryEditPage, RegistryListPage, RegistryRegisterPage } from './pages/RegistryPages'
import type { ApprovalResultView } from './domain/approvalResult'
import { APPROVAL_HISTORY_FIXTURES, catalogApprovalHistoryOf } from './mocks/approvalHistoryFixtures'
import { BomNavProvider, type BomNav } from './bomNav'
import { CatalogRegisterForm } from './pages/CatalogRegisterPage'
import { UnleashConsolePage } from './pages/UnleashConsolePage'
import { ApprovalPanel, BomApprovalView, CatalogApprovalPanel, MyApprovalPage } from './pages/MyApprovalPage'
import { FeatureLifecycleHistoryPage } from './components/FeatureLifecycleHistoryPage'
import type { GateFeature } from './components/GateRecordPanel'
import { LifecycleGateWorkspace } from './components/LifecycleGateWorkspace'
import { MasterFloatingMenu } from './components/MasterFloatingMenu'
import { clearGateEvidence } from './domain/gateEvidence'
import { ALL_GATE_IDS, approvalGateBlockers, approvalGateItems } from './mocks/gateRecordFixtures'
import { createNotification, type AppNotification } from './domain/notifications'
import { isApprovalWindow, nextApprovalWindowName, requestSnapshot, shareSnapshot, stampSnapshot, subscribeApprovalSync, type ApprovalRequestKey, type ApprovalSnapshot, type ApprovedInDemo } from './adapters/approvalSync'
import { DEFAULT_APPROVER } from './mocks/figmaFixtures'
import { FEATURE_USER, PERSONA_BY_ROLE, PRODUCT_USER } from './mocks/userFixtures'

import { AbTestDetailPage, AbTestListPage, AbTestRegisterPage, type AbFeatureOption } from './pages/AbTestPages'
import { resetAbPolicies } from './adapters/abTestAdapter'
import { sendIviEvent, sendIviAbPreload, sendIviAbRatio, sendIviAbStop, sendIviFeature, sendIviKillNotice, type IviFeatureResult } from './adapters/iviTriggerAdapter'
import { connectAbTest } from './adapters/abTestAdapter'
import { FEATURE_CONTROL, isFeatureControlId, type FeatureControlId } from './domain/featureControl'
import { abDisplayId, type AbPolicy } from './domain/abTest'
import type { DisplayEvent } from './display/protocol'
import { fromPath, toPath, type Route } from './routes'
import { gateAttributesOf } from './domain/gate'

// 승인 창이 열리면 승인자 계정으로 전환하는 화면을 이 시간(ms)만큼은 보여 준다. 데이터 동기화가 더 빨라도 깜빡이지 않게 한다.
const APPROVAL_LOADING_MS = 2500
const DEMO_FEATURE_IDS = Object.keys(FEATURE_CONTROL) as FeatureControlId[]

// 상품 등록 초안은 Owner를 로그인 사용자 팀 고정값으로 채운다.
const newCatalogDraft = (owner = CATALOG_OWNER): Catalog => ({ ...createEmptyCatalog(), owner })

// 헤더 메뉴를 고르면 그 메뉴의 첫 화면으로 이동한다. (승인·감사는 목록이 첫 화면)
const MENU_HOME: Record<MenuKey, Route> = {
  registry: { name: 'registry-list' },
  bom: { name: 'bom-list' },
  catalog: { name: 'catalog-list' },
  policy: { name: 'policy-list' },
  kill: { name: 'kill-main' },
  ab: { name: 'ab-list' },
  approvals: { name: 'my-approval' },
  'audit-history': { name: 'audit-history' },
}

// Registry 등록 화면의 관계 대상은 `FEAT-00145 (5.4.2)` 형태로 입력되므로 Feature ID만 남긴다.
// BOM 반영 자격(사양서 표 21): APPROVED·DEVELOPING·VERIFIED·RELEASED만 BOM 승인을 요청할 수 있다. PROPOSED는 불가, DEPRECATED·RETIRED는 신규 반영을 제한한다.
const BOM_ELIGIBLE_LIFECYCLES = ['APPROVED', 'DEVELOPING', 'VERIFIED', 'RELEASED']
// 반영 자격이 있지만 BOM ID가 아직 없는 Feature: BOM 승인(BOM 등록) 대상
const isBomPending = (entry: RegistryItem) => BOM_ELIGIBLE_LIFECYCLES.includes(entry.lifecycle) && !isBomId(entry.baselineId)
const toFeatureId = (text: string) => /FEAT-\d+/.exec(text)?.[0] ?? text.trim()

// 등록한 Registry 항목을 BOM 항목으로 바꾼다. (Baseline 확정 승인 뒤 BOM에 저장되는 Snapshot)
const toBomItem = (item: RegistryItem): BomItem => ({
  baselineId: item.baselineId,
  featureId: item.featureId,
  featureName: item.name,
  featureDescription: item.description,
  requirementId: item.requirementId,
  version: item.version,
  lifecycle: item.lifecycle,
  owner: item.owner,
  tags: item.tags,
  asil: item.asil,
  upgVc: item.hwVcs[0]?.upgVc ?? '',
  upgVcs: item.hwVcs.map((row) => row.upgVc),
  country: item.country,
  vehicleModel: item.vehicleModel,
  trim: item.trim,
  functions: item.sw,
  controlPoints: item.controlPoints,
  relations: item.relations,
})

// 시연 중 등록한 Feature는 Catalog 등록의 Feature 선택 목록에서 쓸 수 있게 Feature 형태로 바꾼다. (Baseline은 승인 후 발급되므로 없음)
const toFeature = (item: RegistryItem): Feature => ({
  id: item.featureId,
  name: item.name,
  description: item.description,
  country: item.country,
  vehicleModel: item.vehicleModel,
  trim: item.trim,
  version: item.version,
  lifecycle: item.lifecycle as Feature['lifecycle'],
  owner: item.owner,
  tags: item.tags,
  controlPoints: item.controlPoints,
  relations: item.relations,
})

// Gate 이력·상세 화면은 Feature 속성 원문까지 함께 보여 주므로 Registry 등록 정보를 그대로 넘긴다.
const toGateFeature = (item: RegistryItem) => ({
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

// BOM에 저장된 Feature ID·Version으로 Registry와 같은 Lifecycle/Gate 이력을 조회한다.
const toBomLifecycleFeature = (item: BomItem, registryItems: RegistryItem[]): GateFeature => ({
  key: item.baselineId,
  id: item.featureId,
  version: item.version,
  name: item.featureName,
  description: item.featureDescription,
  owner: item.owner,
  asil: item.asil,
  country: item.country,
  vehicleModel: item.vehicleModel,
  trim: item.trim,
  requirementId: item.requirementId,
  hwVcs: (item.upgVcs ?? (item.upgVc ? [item.upgVc] : [])).map((upgVc) => ({ upgVc })),
  lifecycle: item.lifecycle,
  registeredAt: registryItems.find((entry) => entry.featureId === item.featureId && entry.version === item.version)?.registeredAt,
})

function App() {
  // 화면 이동은 브라우저 주소와 맞춘다. (뒤로가기·앞으로가기, 새로고침, 주소 직접 입력)
  const [rawRoute, setRoute] = useState<Route>(() => fromPath(window.location.pathname))
  // 로그인 역할. 화면을 직접 열면 그 화면의 역할로 시작하고, GNB로 옮겨 다녀도 유지된다.
  const [role, setRole] = useState<RoleKey>(() => roleForRoute(fromPath(window.location.pathname)))
  // 창을 처음 열면 로그인부터 시작한다. 승인 창(`?approval`)은 승인자 계정으로 바로 열려 로그인을 건너뛴다.
  const [loggedIn, setLoggedIn] = useState(isApprovalWindow)
  // 마스터 계정을 해제하면 돌아갈 직전 역할.
  const [roleBeforeMaster, setRoleBeforeMaster] = useState<RoleKey>('feature')
  const rc = useRcCar()
  useRcLink() // 연결 상태가 바뀌면 다시 그리도록 구독한다(값은 `rcLinkNow()`로 읽는다)
  const [rcSettingsOpen, setRcSettingsOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const [registryItems, setRegistryItems] = useState<RegistryItem[]>(createInitialRegistryItems)
  // MY APPROVAL에서 시연 중 승인한 건(Registry 키와 승인일, 최근이 앞). 데모 초기화로 비운다.
  const [approvedInDemo, setApprovedInDemo] = useState<ApprovedInDemo[]>([])
  // 시연 중 승인 요청을 보낸 순서(최근이 앞). NEW APPROVAL 카드 순서에 쓴다.
  const [requested, setRequested] = useState<ApprovalRequestKey[]>([])
  // 승인 요청·결과 알림과 이 창에서 읽은 알림
  const [notifications, setNotifications] = useState<AppNotification[]>([])
  const [readNotificationIds, setReadNotificationIds] = useState<string[]>([])
  // 시연 중 Baseline 확정 승인을 받아 BOM에 반영된 Feature
  const [liveBom, setLiveBom] = useState<BomItem[]>([])
  const [bomFilters, setBomFilters] = useState<BomListFilters>(DEFAULT_BOM_LIST_FILTERS)
  const [catalogs, setCatalogs] = useState<Catalog[]>(initialCatalogs)
  const [catalogDraft, setCatalogDraft] = useState<Catalog>(newCatalogDraft)
  const [policies, setPolicies] = useState<Policy[]>(createInitialPolicies)
  const [deployingPolicyIds, setDeployingPolicyIds] = useState<string[]>([])
  const policyDeployTimersRef = useRef<Map<string, number>>(new Map())
  const [killState, setKillState] = useState<KillSwitchState>(createInitialKillSwitchState)
  // `승인 요청`으로 새로 열린 승인 창은 요청한 창의 데이터를 받을 때까지(최대 1.5초) 기다린다.
  const [syncing, setSyncing] = useState(isApprovalWindow)
  // 승인 요청으로 연 승인 창은 승인자 계정으로 전환하는 화면을 잠깐 보여 준다. 데이터가 준비돼도 최소 시간 동안은 유지한다.
  const [approvalWindowOpened] = useState(isApprovalWindow)
  const [approvalMinElapsed, setApprovalMinElapsed] = useState(!isApprovalWindow)

  // 승인 창과 요청한 창이 같은 Registry·BOM 반영·승인 이력을 보도록 맞춘다(adapters/approvalSync.ts).
  const snapshotRef = useRef<ApprovalSnapshot>({ registryItems, liveBom: [], catalogs: initialCatalogs, approvedInDemo: [], updatedAt: 0 })
  const lastUpdatedRef = useRef(0)
  // `승인 요청`으로 열린 승인 창. 데모 초기화 때 닫아 옛 데이터로 승인하는 일을 막는다.
  const approvalWindowRef = useRef<Window | null>(null)
  useEffect(() => {
    return subscribeApprovalSync({
      onNeed: () => shareSnapshot(snapshotRef.current),
      onSnapshot: (snapshot) => {
        // 예전에 열어 둔 창은 그 시점의 목록을 그대로 돌려준다. 더 최근에 바뀐 스냅샷이 이미 왔다면 무시한다.
        const incoming = snapshot.updatedAt ?? 0
        // 같은 시각의 스냅샷은 이미 반영한 상태를 다른 창이 되돌려 준 것이라 받지 않는다(그 사이 이 창의 변경을 덮어쓰지 않게).
        if (incoming <= lastUpdatedRef.current) return
        lastUpdatedRef.current = incoming
        setRegistryItems(snapshot.registryItems)
        setLiveBom(snapshot.liveBom)
        setCatalogs(snapshot.catalogs)
        setApprovedInDemo(snapshot.approvedInDemo)
        if (snapshot.requested) setRequested(snapshot.requested)
        if (snapshot.notifications) setNotifications(snapshot.notifications)
        setSyncing(false)
      },
    })
  }, [])
  useEffect(() => {
    if (!syncing) return
    requestSnapshot()
    const timer = window.setTimeout(() => setSyncing(false), 1500)
    return () => window.clearTimeout(timer)
  }, [syncing])

  useEffect(() => () => {
    policyDeployTimersRef.current.forEach((timer) => window.clearTimeout(timer))
    policyDeployTimersRef.current.clear()
  }, [])

  // 헤더에서 MY APPROVAL을 열거나 주소로 새 탭을 열어도 다른 창의 최신 요청 목록을 받아 온다.
  useEffect(() => {
    if (approvalWindowOpened || rawRoute.name !== 'my-approval') return
    requestSnapshot()
  }, [approvalWindowOpened, rawRoute.name])

  // 상태가 바뀐 창이 보내는 스냅샷에만 시각을 붙인다. 새 창은 가장 최근에 바뀐 스냅샷만 반영한다.
  const share = (snapshot: Omit<ApprovalSnapshot, 'updatedAt'>) => {
    const next = stampSnapshot(snapshot)
    lastUpdatedRef.current = next.updatedAt
    snapshotRef.current = next
    shareSnapshot(next)
  }

  // 진입 화면은 데이터가 준비돼도 APPROVAL_LOADING_MS만큼은 유지한다(빈 목록이 잠깐 보였다 사라지는 깜빡임 방지).
  useEffect(() => {
    if (approvalMinElapsed) return
    const timer = window.setTimeout(() => setApprovalMinElapsed(true), APPROVAL_LOADING_MS)
    return () => window.clearTimeout(timer)
  }, [approvalMinElapsed])

  // 정책의 대상 Catalog는 Catalog ID로 찾는다. 시연 상품은 처음 등록할 때 정책에 적힌 CAT-00019를 받는다.
  const catalogOfPolicy = (policy: Policy) => catalogs.find((catalog) => catalog.id === policy.catalogId)
  // 정책의 구성 Feature: 대상 상품이 있으면 그 상품의 구성, 아직 없으면 정책에 미리 둔 기본값(시연에서 구성할 값)
  const featuresOfPolicy = (policy: Policy) => {
    const catalog = catalogOfPolicy(policy)
    return catalog ? withLiveCatalog(catalog).features : policy.defaultFeatures ?? []
  }
  // Catalog의 구성 Feature 상태는 Registry의 현재 Lifecycle을 따른다. 상품을 다음 단계로 올릴 수 있는지는
  // 구성 Feature 중 가장 낮은 상태가 결정하므로, 화면에는 이 값을 반영한 Catalog를 넘긴다.
  const withLiveCatalog = (catalog: Catalog): Catalog => ({
    ...catalog,
    features: catalog.features.map((feature) => {
      const live = registryItems.find((entry) => entry.featureId === feature.id && entry.version === feature.version)
      return live
        ? { ...feature, name: live.name, description: live.description, lifecycle: live.lifecycle as Feature['lifecycle'], owner: live.owner, tags: live.tags }
        : feature
    }),
  })
  // 정책의 Catalog 정보: 대상 상품이 있으면 그 상품의 현재 값, 없으면(시연 상품 등록 전) 정책에 적힌 기본값을 보여 준다.
  // 단, Lifecycle은 상품의 실제 상태와 관계없이 RELEASED로 보인다(임시 처리, 미결정 사항 참고).
  const withCatalogValues = (policy: Policy): Policy => {
    const catalog = catalogOfPolicy(policy)
    return catalog
      ? (() => {
        const liveCatalog = withLiveCatalog(catalog)
        return { ...policy, catalogName: liveCatalog.name, catalogVersion: liveCatalog.version, owner: liveCatalog.owner, tags: liveCatalog.tags, lifecycle: 'RELEASED', validFrom: liveCatalog.validFrom, validTo: liveCatalog.validTo, segments: policySegmentsForCatalog(liveCatalog) }
      })()
      : policy
  }

  // RC카 Dashboard의 유효기간용: 정책 화면에 보이는 값(대상 상품이 등록되면 그 상품의 값, 아니면 기본값)을 `policy` 이벤트에 실어 보낸다.
  const validityOfPolicy = (policy?: Policy): RcCarExtras | undefined => {
    if (!policy) return undefined
    const { validFrom, validTo } = withCatalogValues(policy)
    return { ...(validFrom ? { validFrom } : {}), ...(validTo ? { validTo } : {}) }
  }

  const go = (next: Route, message = '') => {
    const path = toPath(next)
    if (window.location.pathname !== path) window.history.pushState(null, '', path)
    setRoute(next)
    // 지금 역할로 열 수 없는 화면으로 들어오면 그 화면의 역할로 로그인 상태를 바꾼다.
    setRole((current) => (canAccessMenu(current, menuOfRoute(next)) ? current : roleForRoute(next)))
    setNotice(message)
    window.scrollTo(0, 0)
  }

  // 로그인: 그 계정의 대표 화면으로 들어간다. 로그아웃은 로그인 화면으로 돌아가며 시연 데이터는 그대로 둔다.
  const handleLogin = (next: RoleKey) => {
    setRole(next)
    setLoggedIn(true)
    go(MENU_HOME[HOME_MENU_BY_ROLE[next]])
  }

  // 계정 변경: 역할을 바꾸고 그 역할의 대표 화면으로 이동한다.
  // 다른 계정으로 바꿀 때는 로그아웃 후 로그인하는 것처럼 안내 화면을 1초 보인 뒤 바꾼다.
  const [switching, setSwitching] = useState<{ from: string; to: string } | null>(null)
  const switchTimerRef = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(switchTimerRef.current), [])
  const switchAccount = (next: RoleKey) => {
    if (next === role || switching) return
    setSwitching({ from: PERSONA_BY_ROLE[role].name, to: PERSONA_BY_ROLE[next].name })
    switchTimerRef.current = window.setTimeout(() => {
      setRole(next)
      go(MENU_HOME[HOME_MENU_BY_ROLE[next]])
      setSwitching(null)
    }, 1000)
  }

  // 임시 마스터 계정: Gate 증거 등록처럼 역할이 정해진 작업을 확인할 때만 설정 메뉴에서 켜고 끈다.
  const toggleMaster = () => {
    if (role === 'master') {
      const back = roleBeforeMaster
      setRole(back)
      if (!canAccessMenu(back, menuOfRoute(route))) go(MENU_HOME[HOME_MENU_BY_ROLE[back]])
      return
    }
    setRoleBeforeMaster(role)
    setRole('master')
  }

  useEffect(() => {
    // 처음 들어온 주소가 `/`이거나 알 수 없는 주소면 Registry 목록 주소로 맞춘다.
    const initialPath = toPath(fromPath(window.location.pathname))
    if (window.location.pathname !== initialPath) window.history.replaceState(null, '', initialPath)
    // 같은 이름의 창(승인 창)을 다시 열 때 이전 스크롤 위치가 남지 않도록 항상 맨 위에서 시작한다.
    window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    const onPopState = () => {
      const next = fromPath(window.location.pathname)
      setRoute(next)
      setRole((current) => (canAccessMenu(current, menuOfRoute(next)) ? current : roleForRoute(next)))
      setNotice('')
      window.scrollTo(0, 0)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  // 기능제어 이벤트(정책 Flag 끄기, Feature별 켜기·끄기)를 IVI에 전달한다.
  // RC카가 연결되어 있으면(`connected`) RC카가 LED 없이 바로 IVI로 중계한다. RC카 호출이 실패했거나 RC카에 IVI가 연결돼 있지 않으면
  // (`iviSubscribers`가 0) 지금까지처럼 IVI dispatcher(4176)로 직접 보낸다. RC카가 연결되지 않았으면 처음부터 직접 보낸다.
  // 중계 이벤트의 실패는 RC카 연결 상태(`rcLink`)에 반영하지 않는다. 아직 이 이벤트를 모르는 RC카 서버의 거절일 수 있다.
  const rcRelayReady = () => rc.enabled && rcLinkNow() === 'connected'
  const deliverFeature = async (featureId: string, enabled: boolean): Promise<IviFeatureResult> => {
    if (rcRelayReady()) {
      const relayed = await rc.send('feature', { featureId, enabled })
      if (relayed.ok && (relayed.iviSubscribers ?? 1) > 0) {
        reportRcResult(true, true)
        return { ok: true, featureId, enabled }
      }
    }
    return sendIviFeature(featureId, enabled)
  }
  const deliverDeactivate = async (policyName?: string) => {
    if (rcRelayReady()) {
      const relayed = await rc.send('deactivate', policyName ? { policyName } : undefined)
      if (relayed.ok && (relayed.iviSubscribers ?? 1) > 0) {
        reportRcResult(true, true)
        return
      }
    }
    const result = await sendIviEvent('deactivate', { policyName })
    if (!result.ok) console.warn(`[IVI] deactivate 이벤트 실패: ${result.message}`)
  }

  // 화면 동작 결과를 RC카 LED에 전달한다. RC카 연결이 connected가 아니면 정책·Kill Switch는 IVI dispatcher(4176)로 직접 보낸다.
  // 실패해도 화면 시연은 계속하고, 안내(toast)에는 업무 결과(`base`)만 보여 준다(연결 상태는 RC카 연결 설정의 `연결 확인`에서 확인).
  // displayEvent: 디스플레이 화면에 보여 줄 이벤트(기본은 RC카 이벤트와 같음)
  // killTarget: Kill Switch 대상 Feature(차량 카드가 그 기능 이름으로 안내한다)
  // policyValidity: 정책의 유효기간(`policy` 이벤트에 실어 RC카 Dashboard가 그대로 보인다. 옛 RC카 서버면 필드 없이 다시 보낸다)
  const sendSceneEvent = (event: RcCarEvent, base: string, displayEvent?: DisplayEvent, killTarget?: { featureId: string; featureName?: string }, policyValidity?: RcCarExtras) => {
    // display.html이 열려 있으면 진행 상황을 알린다. (policy·kill·A/B만 화면이 있고, reset은 대기 화면으로 돌린다)
    const shown = displayEvent ?? (event === 'policy' || event === 'kill' ? event : null)
    // RC카 연결이 connected일 때만 RC카로 보낸다. 그 밖(꺼짐·확인 중·이벤트 실패·연결 안 됨)에는
    // 정책·Kill Switch 결과가 기능제어 화면에 보이도록 IVI dispatcher에 직접 보낸다(policy → offer, kill → kill).
    const viaRcCar = rc.enabled && rcLinkNow() === 'connected'
    const displayId = shown ? announceRcStart(shown, viaRcCar) : null
    if (event === 'reset') {
      announceRcIdle()
      // IVI 화면도 처음 상태로 돌린다. RC카 연동과 상관없이 항상 보내며, 실패해도 초기화는 계속한다.
      void sendIviEvent('reset').then((result) => {
        if (!result.ok) console.warn(`[IVI] reset 이벤트 실패: ${result.message}`)
      })
    }
    setNotice(base)
    if (event === 'policy' || event === 'kill') {
      if (viaRcCar) {
        // Kill Switch는 대상 Feature를 함께 실어 RC카가 LED 연출 뒤 IVI 알림에 담게 한다(옛 RC카 서버면 필드 없이 다시 보낸다).
        const extras: RcCarExtras | undefined = event === 'kill' && killTarget
          ? { featureId: killTarget.featureId, ...(killTarget.featureName ? { featureName: killTarget.featureName } : {}) }
          : event === 'policy' ? policyValidity : undefined
        void rc.send(event, extras).then((result) => {
          reportRcResult(result.ok, result.ok || result.reachable)
          if (displayId !== null) announceRcFinish(displayId, result)
        })
        return
      }
      const iviEvent = event === 'policy' ? 'offer' : 'kill'
      const sending = event === 'kill' && killTarget ? sendIviKillNotice(killTarget.featureId, killTarget.featureName) : sendIviEvent(iviEvent)
      void sending.then((result) => {
        if (!result.ok) console.warn(`[IVI] ${iviEvent} 이벤트 실패: ${result.message}`)
      })
      return
    }
    if (!rc.enabled) return
    void rc.send(event).then((result) => reportRcResult(result.ok, result.ok || result.reachable))
  }

  const resetDemo = async () => {
    // 초기화하면 승인 창은 닫는다. 남아 있으면 이전 화면을 계속 보게 되고, 다음 요청 때 새 탭도 열리지 않는다.
    if (approvalWindowRef.current && !approvalWindowRef.current.closed) approvalWindowRef.current.close()
    approvalWindowRef.current = null
    policyDeployTimersRef.current.forEach((timer) => window.clearTimeout(timer))
    policyDeployTimersRef.current.clear()
    setDeployingPolicyIds([])
    await demoAdapter.reset()
    // Unleash의 A/B 정책은 DB에 남으므로 함께 지운다. 실패해도 나머지 초기화는 계속한다.
    // 기능제어 Feature 값은 Unleash를 쓰지 않으며, IVI dispatcher가 `reset`을 받으면 모두 기본값(ON)으로 돌린다.
    const abResetFailed = await resetAbPolicies().then(() => false, () => true)
    const resetRegistryItems = createInitialRegistryItems()
    const resetRequested: ApprovalRequestKey[] = []
    setRegistryItems(resetRegistryItems)
    setApprovedInDemo([])
    setRequested(resetRequested)
    setNotifications([])
    setReadNotificationIds([])
    setBomFilters(DEFAULT_BOM_LIST_FILTERS)
    setLiveBom([])
    setCatalogs(initialCatalogs)
    setCatalogDraft(newCatalogDraft())
    setPolicies(createInitialPolicies())
    setKillState(createInitialKillSwitchState())
    clearGateEvidence()
    // 초기화 결과는 다른 창에 자동으로 전파되지 않는다. 창 참조를 잃어 닫지 못한 승인 창이 옛 데이터로 승인하지 않도록 직접 알린다.
    share({ registryItems: resetRegistryItems, liveBom: [], catalogs: initialCatalogs, approvedInDemo: [], requested: resetRequested, notifications: [] })
    go({ name: 'registry-list' })
    if (abResetFailed) console.warn('[Unleash] A/B 정책을 지우지 못했습니다(Unleash 연결 확인).')
    sendSceneEvent('reset', '데모를 초기화했습니다.')
  }

  useEffect(() => { snapshotRef.current = { registryItems, liveBom, catalogs, approvedInDemo, requested, notifications, updatedAt: lastUpdatedRef.current } }, [registryItems, liveBom, catalogs, approvedInDemo, requested, notifications])
  // 승인·Baseline 확정 결과를 이 창에 반영하고 다른 창(요청한 창 또는 승인 창)에도 알린다.
  const applySnapshot = (snapshot: Omit<ApprovalSnapshot, 'updatedAt'>) => {
    setRegistryItems(snapshot.registryItems)
    setLiveBom(snapshot.liveBom)
    setCatalogs(snapshot.catalogs)
    setApprovedInDemo(snapshot.approvedInDemo)
    const nextNotifications = snapshot.notifications ?? notifications
    setNotifications(nextNotifications)
    share({ ...snapshot, requested: snapshot.requested ?? requested, notifications: nextNotifications })
  }

  // 알림: 승인 요청은 승인자에게, 승인·반려 결과는 요청자에게 간다. 요청자는 요청 기록의 계정(없으면 그 대상의 기본 작성자)이다.
  const subjectOf = (kind: 'FEAT' | 'CAT', key: string) => {
    if (kind === 'CAT') {
      const catalog = catalogs.find((entry) => entry.id === key)
      return catalog ? `${catalog.name}(${catalog.id})` : key
    }
    const item = registryItems.find((entry) => entry.key === key)
    return item ? `${item.name}(${item.featureId})` : key
  }
  const routeOfSubject = (kind: 'FEAT' | 'CAT', key: string): Route => (kind === 'CAT' ? { name: 'catalog-detail', id: key } : { name: 'registry-detail', key })
  const requesterRoleOf = (kind: 'FEAT' | 'CAT', key: string, type: 'LIFECYCLE' | 'BOM'): RoleKey =>
    requested.find((entry) => entry.kind === kind && entry.key === key && (entry.type ?? 'LIFECYCLE') === type)?.requester ?? (kind === 'CAT' ? 'product' : 'feature')
  const kindLabel = (kind: 'FEAT' | 'CAT', type: 'LIFECYCLE' | 'BOM') => (type === 'BOM' ? 'BOM 등록' : kind === 'CAT' ? '상품 승인' : '정의 승인')
  const notifyRequest = (request: ApprovalRequestKey) => {
    const type = request.type ?? 'LIFECYCLE'
    return createNotification({
      to: 'approver',
      tone: 'request',
      title: type === 'BOM' ? 'BOM 등록 요청' : '승인 요청',
      body: `${PERSONA_BY_ROLE[role].name}이(가) ${subjectOf(request.kind, request.key)} ${kindLabel(request.kind, type)} 요청을 보냈습니다.`,
      route: { name: 'my-approval' },
    })
  }
  const notifyResult = (kind: 'FEAT' | 'CAT', key: string, type: 'LIFECYCLE' | 'BOM', result: 'APPROVED' | 'REJECTED', reason = '') =>
    createNotification({
      to: requesterRoleOf(kind, key, type),
      tone: result === 'APPROVED' ? 'approved' : 'rejected',
      title: result === 'APPROVED' ? (type === 'BOM' ? 'BOM 등록 완료' : '승인 완료') : '반려',
      body: result === 'APPROVED'
        ? `${subjectOf(kind, key)} ${kindLabel(kind, type)} 요청이 승인되었습니다.`
        : `${subjectOf(kind, key)} ${kindLabel(kind, type)} 요청이 반려되었습니다.${reason ? ` 사유: ${reason}` : ''}`,
      route: routeOfSubject(kind, key),
    })
  // 헤더 알림 패널: 지금 계정이 받는 알림만(마스터 계정은 모두). 패널을 닫으면 읽음 처리한다.
  const visibleNotifications = notifications.filter((entry) => role === 'master' || entry.to === role)
  const markNotificationsRead = () => setReadNotificationIds((current) => [...new Set([...current, ...visibleNotifications.map((entry) => entry.id)])])
  const openNotification = (entry: AppNotification) => {
    go(entry.route)
  }

  // 승인 요청: 요청 순서 맨 앞에 넣고(다른 창에도 알림), 승인자 시점의 MY APPROVAL 대시보드를 새 창으로 연다.
  // 대시보드의 NEW APPROVAL 첫 카드가 방금 요청한 건이 된다. 새 창이 막히면(팝업 차단) 이 창에서 이동한다.
  // 앞서 연 승인 창을 닫지 않았어도 새 창이 뜨도록, 이전 창을 닫고 매번 다른 창 이름으로 연다.
  const sendApprovalRequest = (requestKey: ApprovalRequestKey, sent: string) => {
    // 요청을 보낸 계정을 함께 남겨 승인 화면의 요청자로 보인다.
    const request: ApprovalRequestKey = { ...requestKey, requester: role, at: nowMs() }
    const next = [request, ...requested.filter((entry) => !(entry.kind === request.kind && entry.key === request.key && (entry.type ?? 'LIFECYCLE') === (request.type ?? 'LIFECYCLE')))]
    setRequested(next)
    const nextNotifications = [notifyRequest(request), ...notifications]
    setNotifications(nextNotifications)
    share({ registryItems, liveBom, catalogs, approvedInDemo, requested: next, notifications: nextNotifications })
    if (approvalWindowRef.current && !approvalWindowRef.current.closed) approvalWindowRef.current.close()
    const opened = window.open(`${toPath({ name: 'my-approval' })}?approval`, nextApprovalWindowName())
    approvalWindowRef.current = opened
    if (opened) setNotice(`${sent} 승인 화면이 새 창으로 열렸습니다.`)
    else go({ name: 'my-approval' }, `${sent} (새 창이 차단되어 이 창에서 승인 화면을 엽니다)`)
  }

  const allBom = [...liveBom, ...bomItems]
  // 승인 요청을 보낸 날(요청하지 않은 건은 undefined)
  const requestedOn = (kind: 'FEAT' | 'CAT', key: string, type: 'LIFECYCLE' | 'BOM' = 'LIFECYCLE') => requested.find((entry) => entry.kind === kind && entry.key === key && (entry.type ?? 'LIFECYCLE') === type)?.date
  // 시연 중 등록한 Feature(처음부터 Registry 목록에 있던 Feature가 아닌 것)
  const isDemoFeature = (item: RegistryItem) => !initialFeatureIds.has(item.featureId)
  const demoFeatureOf = (featureId: string) => registryItems.find((entry) => entry.featureId === featureId && isDemoFeature(entry))
  const nextBaselineId = getNextBaselineId([...bomItems.map((entry) => entry.baselineId), ...registryItems.map((entry) => entry.baselineId), ...liveBom.map((entry) => entry.baselineId)])
  const usedBaselineIds = new Set([...bomItems.map((entry) => entry.baselineId), ...registryItems.map((entry) => entry.baselineId), ...liveBom.map((entry) => entry.baselineId)])
  // 시연 시나리오의 첫 BOM 등록은 CAT-00019 구성 Baseline과 같은 BOM-00028을 쓴다.
  const nextApprovalBaselineId = usedBaselineIds.has(DEMO_BASELINE_ID) ? nextBaselineId : DEMO_BASELINE_ID
  // 정의 승인(APPROVED)을 마쳤지만 아직 BOM ID가 없는 Feature가 BOM 승인 대상이다.
  const bomPending = registryItems.filter(isBomPending)
  // 시연 중 등록한 Feature는 이후 등록·수정하는 Feature의 의존 관계 후보에 나온다(등록 전에는 후보가 아님).
  const demoRelationTargets = registryItems.filter(isDemoFeature).map(toFeature)
  const relationScopeOf = (featureId: string): RegistryScope | undefined => registryScopeById.get(featureId) ?? demoRelationTargets.find((feature) => feature.id === featureId)
  const hasApprovalRequest = (kind: 'FEAT' | 'CAT', key: string) => requested.some((entry) => entry.kind === kind && entry.key === key && (entry.type ?? 'LIFECYCLE') === 'LIFECYCLE' && !entry.decision)
  // 반려로 닫힌 요청의 반려 결과(작성자 화면에 사유를 보인다)
  // 요청을 보낸 계정(없으면 화면의 기본 작성자)
  const requesterOf = (kind: 'FEAT' | 'CAT', key: string, type: 'LIFECYCLE' | 'BOM' = 'LIFECYCLE') => {
    const requester = requested.find((entry) => entry.kind === kind && entry.key === key && (entry.type ?? 'LIFECYCLE') === type)?.requester
    return requester ? PERSONA_BY_ROLE[requester] : undefined
  }
  // 보낸 요청(처리 전): 요청 버튼을 `승인 요청 완료`로 바꾸고 요청한 계정·요청일을 보인다.
  const sentRequestOf = (kind: 'FEAT' | 'CAT', key: string, type: 'LIFECYCLE' | 'BOM' = 'LIFECYCLE') => {
    const entry = requested.find((candidate) => candidate.kind === kind && candidate.key === key && (candidate.type ?? 'LIFECYCLE') === type && !candidate.decision)
    if (!entry) return undefined
    const by = entry.requester ? PERSONA_BY_ROLE[entry.requester] : kind === 'CAT' ? PRODUCT_USER : FEATURE_USER
    return { type, by: by.name, date: entry.date.replace(/-/g, '.') }
  }
  // 처리(승인·반려)하는 순간의 열린 요청 정보. 처리 기록에 함께 남겨 다시 요청해도 지난 요청이 이력에 남는다.
  const requestInfoOf = (kind: 'FEAT' | 'CAT', key: string, type: 'LIFECYCLE' | 'BOM') => {
    const entry = requested.find((candidate) => candidate.kind === kind && candidate.key === key && (candidate.type ?? 'LIFECYCLE') === type && !candidate.decision)
    return entry ? { requester: entry.requester, requestedAt: entry.at, requestedDate: entry.date } : {}
  }
  // Registry 상세의 `승인 이력` 표: 보낸 요청(정의 승인·BOM 등록)마다 요청자·승인자·처리 결과를 보인다.
  const approvalResultsOf = (key: string, kind: 'FEAT' | 'CAT' = 'FEAT'): ApprovalResultView[] => {
    type Row = { sort: number; row: ApprovalResultView }
    const timeText = (at: number | undefined, date: string) => (at ? nowText(new Date(at)) : date)
    const sortOf = (at: number | undefined, date: string) => at ?? (Date.parse(date) || 0)
    const nameOf = (role?: RoleKey) => (role ? PERSONA_BY_ROLE[role] : kind === 'CAT' ? PRODUCT_USER : FEATURE_USER).name
    const rows = (['LIFECYCLE', 'BOM'] as const).flatMap((type): Row[] => {
      const entry = requested.find((candidate) => candidate.kind === kind && candidate.key === key && (candidate.type ?? 'LIFECYCLE') === type)
      const records = approvedInDemo.filter((record) => record.kind === kind && record.key === key && (record.type ?? 'LIFECYCLE') === type)
      if (!entry && !records.length) {
        // 시연 중 보낸 요청이 없으면 시연용 과거 이력을 보인다.
        const past = (() => {
          if (kind === 'CAT') {
            const index = catalogs.findIndex((item) => item.id === key)
            return index < 0 ? [] : catalogApprovalHistoryOf(catalogs[index].lifecycle, index)
          }
          const target = registryItems.find((item) => item.key === key)
          return target ? APPROVAL_HISTORY_FIXTURES[`${target.featureId}@${target.version}`] ?? [] : []
        })().filter((row) => row.type === type)
        return past.map((row, index) => ({ sort: -index, row }))
      }
      const title = type === 'BOM' ? 'BOM 승인' : 'APPROVED 승인'
      // 처리(승인·반려)한 요청은 처리마다 한 줄씩 남긴다. 반려 뒤 다시 요청해 승인해도 반려 줄은 그대로다.
      const decided: Row[] = records.map((record) => ({
        sort: sortOf(record.requestedAt, record.requestedDate ?? record.date),
        row: {
          type,
          title,
          requester: nameOf(record.requester),
          requestedAt: timeText(record.requestedAt, record.requestedDate ?? record.date),
          approver: PERSONA_BY_ROLE.approver.name,
          decidedAt: timeText(record.at, record.date),
          result: record.result === 'REJECTED' ? 'REJECTED' : 'APPROVED',
          reason: record.reason ?? '',
        },
      }))
      // 아직 처리하지 않은 현재 요청은 승인 대기 줄이다.
      const open = entry && !entry.decision && !records.some((record) => record.result !== 'REJECTED' && (entry.at === undefined || record.requestedAt === undefined || record.requestedAt === entry.at))
      if (!entry || !open) return decided
      return [...decided, {
        sort: sortOf(entry.at, entry.date),
        row: { type, title, requester: nameOf(entry.requester), requestedAt: timeText(entry.at, entry.date), approver: PERSONA_BY_ROLE.approver.name, decidedAt: '', result: 'PENDING', reason: '' },
      }]
    })
    return rows.sort((left, right) => right.sort - left.sort).map(({ row }) => row)
  }
  // 처리되지 않은 승인 요청의 종류(수정하면 취소되는 요청)
  const pendingRequestTypes = (key: string) => requested
    .filter((entry) => entry.kind === 'FEAT' && entry.key === key && !entry.decision && (entry.type === 'BOM' ? registryItems.some((item) => item.key === key && isBomPending(item)) : registryItems.some((item) => item.key === key && item.lifecycle === 'PROPOSED')))
    .map((entry) => entry.type ?? 'LIFECYCLE')
  // BOM 승인 요청을 보냈는지(요청이 있어야 BOM 승인 카드·화면이 열린다)
  const hasBomRequest = (key: string) => requested.some((entry) => entry.kind === 'FEAT' && entry.key === key && entry.type === 'BOM' && !entry.decision)

  // 없는 항목의 주소(새로고침으로 시연 데이터가 사라진 경우 등)는 해당 메뉴의 목록 화면으로 돌린다.
  const route: Route = (() => {
    if (rawRoute.name === 'audit-history') return { name: 'my-approval' } // History & Audit 화면은 두지 않는다
    if (rawRoute.name === 'registry-detail' && !registryItems.some((entry) => entry.key === rawRoute.key)) return { name: 'registry-list' }
    if (rawRoute.name === 'registry-edit' && !registryItems.some((entry) => entry.key === rawRoute.key)) return { name: 'registry-list' }
    if (rawRoute.name === 'registry-lifecycle' && !registryItems.some((entry) => entry.key === rawRoute.key)) return { name: 'registry-list' }
    if (rawRoute.name === 'registry-gate' && !registryItems.some((entry) => entry.key === rawRoute.key)) return { name: 'registry-list' }
    if (rawRoute.name === 'registry-gate' && !ALL_GATE_IDS.includes(rawRoute.gateId as (typeof ALL_GATE_IDS)[number])) return { name: 'registry-lifecycle', key: rawRoute.key }
    if (rawRoute.name === 'catalog-detail' && !catalogs.some((entry) => entry.id === rawRoute.id)) return { name: 'catalog-list' }
    if (rawRoute.name === 'catalog-lifecycle' && !catalogs.some((entry) => entry.id === rawRoute.id)) {
      return rawRoute.from === 'approval' ? { name: 'my-approval' } : { name: 'catalog-list' }
    }
    if ((rawRoute.name === 'bom-detail' || rawRoute.name === 'bom-lifecycle' || rawRoute.name === 'bom-gate') && !allBom.some((entry) => entry.baselineId === rawRoute.baselineId)) return { name: 'bom-list' }
    if (rawRoute.name === 'bom-gate' && !ALL_GATE_IDS.includes(rawRoute.gateId as (typeof ALL_GATE_IDS)[number])) return { name: 'bom-lifecycle', baselineId: rawRoute.baselineId }
    if (rawRoute.name === 'policy-detail' && !policies.some((entry) => entry.id === rawRoute.id)) return { name: 'policy-list' }
    if (rawRoute.name === 'kill-detail' && !killState.items.some((entry) => entry.key === rawRoute.anomalyKey)) return { name: 'kill-main' }
    if (rawRoute.name === 'approval-detail' && !syncing && !registryItems.some((entry) => entry.key === rawRoute.key && entry.lifecycle === 'PROPOSED' && hasApprovalRequest('FEAT', rawRoute.key))) return { name: 'my-approval' }
    if (rawRoute.name === 'approval-gate' && !syncing && !registryItems.some((entry) => entry.key === rawRoute.key && ((entry.lifecycle === 'PROPOSED' && hasApprovalRequest('FEAT', rawRoute.key)) || (isBomPending(entry) && hasBomRequest(rawRoute.key))))) return { name: 'my-approval' }
    if (rawRoute.name === 'approval-gate' && !syncing && !ALL_GATE_IDS.includes(rawRoute.gateId as (typeof ALL_GATE_IDS)[number])) return { name: registryItems.some((entry) => entry.key === rawRoute.key && isBomPending(entry)) ? 'bom-approval' : 'approval-detail', key: rawRoute.key }
    if (rawRoute.name === 'bom-approval' && !syncing && !registryItems.some((entry) => entry.key === rawRoute.key && isBomPending(entry) && hasBomRequest(rawRoute.key))) return { name: 'my-approval' }
    if (rawRoute.name === 'catalog-approval' && !syncing && !catalogs.some((entry) => entry.id === rawRoute.id && entry.lifecycle === 'PROPOSED' && hasApprovalRequest('CAT', rawRoute.id))) return { name: 'my-approval' }
    return rawRoute
  })()
  const routePath = toPath(route)
  useEffect(() => {
    if (window.location.pathname !== routePath) window.history.replaceState(null, '', routePath)
  }, [routePath])
  // 로그인 전에는 어느 주소로 들어왔든 주소창을 `/login`으로 보인다. 로그인하면 계정의 대표 화면 주소로 바뀐다.
  // 위의 주소 맞춤 효과들보다 뒤에 선언해야 마지막에 적용된다.
  useEffect(() => {
    if (!loggedIn && window.location.pathname !== '/login') window.history.replaceState(null, '', '/login')
  }, [loggedIn])

  const submitRegistry = (draft: RegistryDraft) => {
    // 저장 시에도 적용 범위를 다시 확인한다(화면에서 한 번 막지만 저장 경로에서도 한 번 더 거른다).
    const violations = findRegistryRelationScopeViolations(draft.relations, draft, (id) => relationScopeOf(toFeatureId(id)))
    if (violations.length) {
      setNotice(`적용 범위가 다른 Feature와 연결된 의존 관계가 있어 저장하지 않았습니다. (${violations.length}건)`)
      return
    }
    const item: RegistryItem = {
      key: `REG-${String(registryItems.length + 1).padStart(3, '0')}`,
      // 처음 등록하는 1건은 시나리오의 ID, 그다음부터는 가장 큰 번호 다음 값
      featureId: registryItems.some((entry) => entry.featureId === DEMO_FEATURE_ID)
        ? getNextFeatureId([...datasetFeatureIds, ...registryItems.map((entry) => entry.featureId)])
        : DEMO_FEATURE_ID,
      name: draft.name.trim(),
      description: draft.description.trim(),
      version: '1.0.0',
      // 등록하면 PROPOSED로 시작한다. MY APPROVAL에서 정의 승인을 거치면 APPROVED가 되고, BOM 승인을 거치면 BOM ID가 발급된다.
      lifecycle: 'PROPOSED',
      baselineId: '미발급',
      registrant: PERSONA_BY_ROLE[role].name,
      approver: REGISTRY_APPROVER,
      registeredAt: toDotDate(todayText()),
      owner: draft.owner,
      asil: draft.asil,
      tags: draft.tags,
      controlPoints: draft.controlPoints,
      country: draft.country,
      vehicleModel: draft.vehicleModel,
      trim: draft.trim,
      relations: draft.relations.filter((relation) => relation.targetFeatureId.trim()).map((relation) => ({ ...relation, targetFeatureId: toFeatureId(relation.targetFeatureId) })),
      requirementId: draft.requirementLinks.map((link) => link.id).join(', '),
      requirementLinks: draft.requirementLinks,
      hwVcs: draft.hwVcs,
      sw: draft.sw,
    }
    // 등록도 다른 창(승인 창)에 알린다. 알리지 않으면 다른 창이 돌려주는 옛 상태에 덮어써질 수 있다.
    applySnapshot({ registryItems: [item, ...registryItems], liveBom, catalogs, approvedInDemo })
    go({ name: 'registry-detail', key: item.key }, `${item.name} Feature가 ${item.featureId}(PROPOSED)로 등록되었습니다. 승인 요청으로 Gate 판정과 승인을 진행하세요.`)
  }

  // Lifecycle별로 허용된 항목만 수정한다. 승인 뒤 정의 변경은 새 버전에서 진행한다.
  const submitRegistryEdit = (key: string, draft: RegistryDraft) => {
    const target = registryItems.find((entry) => entry.key === key)
    if (!target) return
    // 저장 시에도 적용 범위를 다시 확인한다(화면에서 한 번 막지만 저장 경로에서도 한 번 더 거른다).
    const violations = findRegistryRelationScopeViolations(draft.relations, draft, (id) => relationScopeOf(toFeatureId(id)))
    if (violations.length) {
      setNotice(`적용 범위가 다른 Feature와 연결된 의존 관계가 있어 저장하지 않았습니다. (${violations.length}건)`)
      return
    }
    const permissions = registryEditPermissions(target.lifecycle, role)
    const updated: RegistryItem = {
      ...target,
      ...(permissions.definition ? {
        name: draft.name.trim(),
        description: draft.description.trim(),
        owner: draft.owner,
        tags: draft.tags,
        country: draft.country,
        vehicleModel: draft.vehicleModel,
        trim: draft.trim,
        relations: draft.relations.filter((relation) => relation.targetFeatureId.trim()).map((relation) => ({ ...relation, targetFeatureId: toFeatureId(relation.targetFeatureId) })),
        requirementId: draft.requirementLinks.map((link) => link.id).join(', '),
        requirementLinks: draft.requirementLinks,
      } : {}),
      ...(permissions.asil ? { asil: draft.asil } : {}),
      ...(permissions.controlPoints ? { controlPoints: draft.controlPoints } : {}),
      ...(permissions.hw ? { hwVcs: draft.hwVcs } : {}),
      ...(permissions.sw ? { sw: draft.sw } : {}),
    }
    const nextRegistryItems = registryItems.map((entry) => (entry.key === key ? updated : entry))
    // 승인 요청 중에 수정하면 그 요청은 취소한다(요청 시점의 입력으로 판정한 Gate 결과와 달라지므로 다시 요청해야 한다).
    const cancelled = pendingRequestTypes(key)
    const nextRequested = cancelled.length
      ? requested.filter((entry) => !(entry.kind === 'FEAT' && entry.key === key && !entry.decision))
      : requested
    if (cancelled.length) setRequested(nextRequested)
    applySnapshot({ registryItems: nextRegistryItems, liveBom, catalogs, approvedInDemo, requested: nextRequested })
    const cancelNotice = cancelled.length
      ? ` 승인 요청 중이던 ${cancelled.map((type) => (type === 'BOM' ? 'BOM 승인' : '정의 승인')).join('·')} 요청이 취소되었습니다. 수정 내용을 확인한 뒤 다시 요청하세요.`
      : ''
    const message = (target.lifecycle === 'PROPOSED'
      ? `${updated.name}(${updated.featureId}) Feature 정보를 수정했습니다.`
      : target.lifecycle === 'APPROVED'
        ? `${updated.name}(${updated.featureId})의 Control Point를 수정했습니다.`
        : `${updated.name}(${updated.featureId})의 SW 연결 정보를 수정했습니다.`) + cancelNotice
    go({ name: 'registry-detail', key }, message)
  }

  // Registry 상세의 `승인 요청`(작성자): 확인 팝업에서 승인자에게 요청을 보내면 MY APPROVAL 대시보드를 새 창으로 연다.
  const requestApproval = (key: string) => {
    const target = registryItems.find((entry) => entry.key === key && entry.lifecycle === 'PROPOSED')
    if (!target) return
    sendApprovalRequest({ kind: 'FEAT', key, date: todayText() }, `${target.approver}님에게 ${target.name}(${target.featureId}) 정의 승인 요청을 보냈습니다.`)
  }

  // Registry 상세의 `BOM 등록 요청`(작성자): 정의 승인 뒤 BOM ID가 없는 Feature의 BOM 등록 승인을 임시 BOM 승인자(박승인)에게 요청한다.
  const requestBom = (key: string) => {
    const target = registryItems.find((entry) => entry.key === key && isBomPending(entry))
    if (!target || hasBomRequest(key)) return
    sendApprovalRequest({ kind: 'FEAT', key, date: todayText(), type: 'BOM' }, `${REGISTRY_APPROVER}님에게 ${target.name}(${target.featureId}) BOM 등록 요청을 보냈습니다.`)
  }

  // 승인하기의 `APPROVED`(Feature 승인자): G1~G3 Gate Record를 확인하고 PROPOSED → APPROVED로 전이한다. BOM ID는 BOM 승인에서 발급한다.
  const approveFromMyApproval = (key: string, reason = '') => {
    const target = registryItems.find((entry) => entry.key === key && entry.lifecycle === 'PROPOSED')
    if (!target) return
    const blockers = approvalGateBlockers(
      approvalGateItems(target.featureId, target.version, requestedOn('FEAT', key), gateAttributesOf(target)),
    )
    if (blockers.length) {
      const detail = blockers.map(({ gate, reason }) => `${gate.gateId} ${reason}`).join(', ')
      setNotice(`${target.name}(${target.featureId})은 Gate 판정을 통과하지 못해 승인할 수 없습니다. ${detail}`)
      return
    }
    applySnapshot({
      registryItems: registryItems.map((entry) => (entry.key === key ? { ...entry, lifecycle: 'APPROVED' } : entry)),
      liveBom,
      catalogs,
      approvedInDemo: [{ kind: 'FEAT', key, date: todayText(), at: nowMs(), ...requestInfoOf('FEAT', key, 'LIFECYCLE'), ...(reason ? { reason } : {}) }, ...approvedInDemo],
      notifications: [notifyResult('FEAT', key, 'LIFECYCLE', 'APPROVED'), ...notifications],
    })
    setNotice(`${target.name}(${target.featureId}) 정의 승인을 완료했습니다. Lifecycle이 PROPOSED에서 APPROVED로 바뀌었습니다. 작성자가 BOM 등록 요청을 보내면 BOM 승인 카드가 나타납니다.`)
  }

  // BOM 승인(BOM 승인자): 정의 승인을 마친 Feature에 BOM ID를 발급하고 BOM 목록에 Snapshot을 추가한다.
  // Lifecycle은 바꾸지 않는다.
  const registerBom = (key: string, reason = '') => {
    const target = registryItems.find((entry) => entry.key === key && isBomPending(entry))
    if (!target) return
    const updated: RegistryItem = { ...target, baselineId: nextApprovalBaselineId }
    applySnapshot({
      registryItems: registryItems.map((entry) => (entry.key === key ? updated : entry)),
      liveBom: [toBomItem(updated), ...liveBom],
      catalogs,
      approvedInDemo: [{ kind: 'FEAT', key, date: todayText(), at: nowMs(), type: 'BOM', ...requestInfoOf('FEAT', key, 'BOM'), ...(reason ? { reason } : {}) }, ...approvedInDemo],
      notifications: [notifyResult('FEAT', key, 'BOM', 'APPROVED'), ...notifications],
    })
    setNotice(`${target.name}(${target.featureId})에 ${nextApprovalBaselineId} BOM ID를 발급하고 BOM 목록에 반영했습니다. Lifecycle은 ${target.lifecycle}로 유지됩니다.`)
  }
  // 반려: 승인 요청을 사유와 함께 닫는다. 요청 기록에 반려 결과를 남겨 카드에서 빠지고, 최근 승인에 `반려`로 남는다.
  // 작성자는 Registry·상품 상세에서 반려 사유를 보고 수정한 뒤 다시 요청(BOM은 BOM 등록 요청)할 수 있다.
  const rejectRequest = (kind: 'FEAT' | 'CAT', key: string, type: 'LIFECYCLE' | 'BOM', reason: string, subject: string) => {
    const date = todayText()
    const next = requested.map((entry) => (entry.kind === kind && entry.key === key && (entry.type ?? 'LIFECYCLE') === type && !entry.decision
      ? { ...entry, decision: { result: 'REJECTED' as const, reason, date, at: nowMs() } }
      : entry))
    setRequested(next)
    applySnapshot({
      registryItems,
      liveBom,
      catalogs,
      approvedInDemo: [{ kind, key, date, at: nowMs(), ...(type === 'BOM' ? { type: 'BOM' as const } : {}), ...requestInfoOf(kind, key, type), result: 'REJECTED' as const, reason }, ...approvedInDemo],
      requested: next,
      notifications: [notifyResult(kind, key, type, 'REJECTED', reason), ...notifications],
    })
    setNotice(`${subject}을(를) 반려했습니다. 사유: ${reason}`)
  }
  const rejectFromMyApproval = (key: string, reason: string) => {
    const target = registryItems.find((entry) => entry.key === key && entry.lifecycle === 'PROPOSED')
    if (target) rejectRequest('FEAT', key, 'LIFECYCLE', reason, `${target.name}(${target.featureId}) 정의 승인 요청`)
  }
  const rejectBom = (key: string, reason: string) => {
    const target = registryItems.find((entry) => entry.key === key && isBomPending(entry))
    if (target) rejectRequest('FEAT', key, 'BOM', reason, `${target.name}(${target.featureId}) BOM 등록 요청`)
  }
  const rejectCatalogFromMyApproval = (id: string, reason: string) => {
    const target = catalogs.find((entry) => entry.id === id && entry.lifecycle === 'PROPOSED')
    if (target) rejectRequest('CAT', id, 'LIFECYCLE', reason, `${target.name}(${target.id}) 상품 승인 요청`)
  }
  // 승인 창을 연 요청의 승인자. 요청 정보가 도착하기 전에는 MY APPROVAL 목록의 기본 승인자를 쓴다.
  const approvalPersona = requested[0]?.kind === 'CAT' ? DEFAULT_APPROVER : REGISTRY_APPROVER
  // 데이터가 준비되고 최소 노출 시간이 지나기 전까지 승인 창 진입 화면을 보여 준다.
  const showApprovalLoading = approvalWindowOpened && (syncing || !approvalMinElapsed)
  const recentApprovedInDemo: RecentApproval[] = approvedInDemo.flatMap(({ kind, key, date, type = 'LIFECYCLE', result, reason }): RecentApproval[] => {
    if (kind === 'CAT') {
      const catalog = catalogs.find((entry) => entry.id === key)
      return catalog ? [{ kind, type, id: catalog.id, name: catalog.name, version: catalog.version, baselineId: '-', owner: catalog.owner, date, status: catalog.lifecycle, result, reason }] : []
    }
    const item = registryItems.find((entry) => entry.key === key)
    return item ? [{ kind, type, id: item.featureId, name: item.name, version: item.version, baselineId: item.baselineId, owner: item.owner, date, status: type === 'BOM' ? 'BOM 등록' : item.lifecycle, result, reason }] : []
  })

  // RECENT APPROVAL 승인 항목: Catalog는 상품 상세, Feature는 같은 버전의 Registry 상세(없으면 같은 Feature)로 간다.
  const openRecentApproval = (row: RecentApproval) => {
    if (row.kind === 'CAT') return go({ name: 'catalog-detail', id: row.id })
    const item = registryItems.find((entry) => entry.featureId === row.id && entry.version === row.version) ?? registryItems.find((entry) => entry.featureId === row.id)
    if (item) go({ name: 'registry-detail', key: item.key })
  }

  const submitCatalog = () => {
    // 패키지는 Feature 2개 이상, 단일 상품은 1개다. 선택한 유형과 연결 Feature 수가 다르면 연결 수에 맞춰 유형을 바꿔 등록한다.
    const catalogType = catalogDraft.features.length === 1 ? 'SINGLE' : 'PACKAGE'
    const typeChanged = catalogDraft.catalogType !== catalogType
    const created: Catalog = {
      ...catalogDraft,
      // 입력한 상품명 뒤에 상품 유형에 따른 꼬리표([n일 체험]·[월간 구독])를 붙여 등록한다.
      name: catalogFullName(catalogDraft.name, catalogDraft),
      catalogType,
      // 처음 등록하는 1건은 시나리오의 ID, 그다음부터는 가장 큰 번호 다음 값
      id: catalogs.some((entry) => entry.id === DEMO_CATALOG_ID) ? getNextCatalogId(catalogs) : DEMO_CATALOG_ID,
      version: NEW_CATALOG_VERSION,
      // 등록하면 PROPOSED로 시작한다. MY APPROVAL에서 승인하면 APPROVED(구성 승인), 상품 출시 승인을 거치면 RELEASED가 된다.
      lifecycle: NEW_CATALOG_LIFECYCLE,
      registeredAt: toDotDate(todayText()),
      owner: PERSONA_BY_ROLE[role].team,
      // 등록 화면에 Tag 입력이 없어 구성 Feature의 Tag를 중복 없이 모아 상품 Tag로 쓴다(운영자 요청).
      tags: [...new Set(catalogDraft.features.flatMap((feature) => feature.tags))],
      features: [...catalogDraft.features],
    }
    // 상품 등록도 다른 창에 알린다(Feature 등록과 같은 이유).
    applySnapshot({ registryItems, liveBom, catalogs: [created, ...catalogs], approvedInDemo })
    setCatalogDraft(newCatalogDraft())
    const typeNote = typeChanged ? ` 연결한 Feature가 ${created.features.length}개라 상품 유형이 ${catalogType === 'SINGLE' ? '단일 상품' : '패키지'}로 변경되었습니다.` : ''
    go({ name: 'catalog-detail', id: created.id }, `${created.name} 상품이 ${created.id}(PROPOSED)로 등록되었습니다.${typeNote} 승인 요청으로 구성 승인과 출시 승인을 진행하세요.`)
  }

  // Catalog 조회의 `승인 요청`: Feature와 같이 MY APPROVAL 대시보드를 새 창으로 연다.
  const requestCatalogApproval = (id: string) => {
    const target = catalogs.find((entry) => entry.id === id && entry.lifecycle === 'PROPOSED')
    if (!target) return
    sendApprovalRequest({ kind: 'CAT', key: id, date: todayText() }, `${DEFAULT_APPROVER}님에게 ${target.name}(${target.id}) 상품 승인 요청을 보냈습니다.`)
  }

  // Catalog 승인하기의 `승인하기`(상품 구성 승인): PROPOSED → APPROVED. 고객 출시 승인(RELEASED)은 별도 승인이다.
  const approveCatalogFromMyApproval = (id: string, reason = '') => {
    const target = catalogs.find((entry) => entry.id === id && entry.lifecycle === 'PROPOSED')
    if (!target) return
    applySnapshot({
      registryItems,
      liveBom,
      catalogs: catalogs.map((entry) => (entry.id === id ? { ...entry, lifecycle: 'APPROVED' } : entry)),
      approvedInDemo: [{ kind: 'CAT', key: id, date: todayText(), at: nowMs(), ...requestInfoOf('CAT', id, 'LIFECYCLE'), ...(reason ? { reason } : {}) }, ...approvedInDemo],
      notifications: [notifyResult('CAT', id, 'LIFECYCLE', 'APPROVED'), ...notifications],
    })
    setNotice(`${target.name}(${target.id}) 상품 구성 승인을 완료했습니다. Lifecycle이 PROPOSED에서 APPROVED로 바뀌었습니다.`)
  }
  // Kill Switch 화면의 Feature 정보: 시연 중 등록한 Feature는 Registry의 현재 값(Baseline 미발급이면 비움), 나머지는 데이터셋 BOM.
  // 시연 Feature를 등록하기 전에는 시나리오 값(이름·설명·Version·Owner·Tag·ASIL·적용 범위)을 기본값으로 보여 준다(BOM ID는 상세 화면이 BOM-00028을 기본값으로 보인다).
  const killFeatureOf = (featureId: string): BomItem | undefined => {
    const registered = demoFeatureOf(featureId)
    if (registered) return { ...toBomItem(registered), baselineId: isBomId(registered.baselineId) ? registered.baselineId : '' }
    const fromBom = allBom.find((entry) => entry.featureId === featureId)
    if (fromBom || featureId !== DEMO_FEATURE_ID) return fromBom
    return { baselineId: '', featureId, featureName: DEMO_FEATURE_NAME, featureDescription: DEMO_FEATURE_DESCRIPTION, version: '1.0.0', lifecycle: '', owner: FEATURE_USER.team, tags: ['adas', 'distance-control'], asil: 'B', upgVc: '', country: 'KR', vehicleModel: 'NX4 PE', trim: 'Premium', functions: [], controlPoints: [], relations: [] }
  }

  // 구성 Feature의 현재 Lifecycle: 시연 중 등록·승인한 Feature는 Registry 값을 따른다.
  const currentFeatureState = (featureId: string, fallback: string) =>
    demoFeatureOf(featureId)?.lifecycle ?? fallback

  const requestPolicyDeploy = (id: string) => {
    if (policyDeployTimersRef.current.has(id)) return
    setDeployingPolicyIds((current) => current.includes(id) ? current : [...current, id])
    const timer = window.setTimeout(() => {
      policyDeployTimersRef.current.delete(id)
      const target = policies.find((entry) => entry.id === id)
      // 상품이 아직 없어도 배포는 진행한다(구성 Feature는 정책의 기본값).
      // 배포 후 정책 Flag는 꺼 둔다: 발표자가 직접 켜는 것을 보여 주고, RC카 이벤트도 Flag를 켤 때 보낸다.
      // 적용 Feature는 모두 선택된 상태로 시작하고, Flag를 켜기 전에 빼고 싶은 Feature를 끌 수 있다.
      const featureFlags = Object.fromEntries((target ? featuresOfPolicy(target) : []).map((feature) => [feature.id, true]))
      setPolicies((current) => current.map((entry) => (entry.id === id ? { ...entry, deployState: '배포완료', enabled: false, featureFlags, approver: POLICY_APPROVER, deployedAt: todayText() } : entry)))
      setDeployingPolicyIds((current) => current.filter((policyId) => policyId !== id))
      setNotice('정책 배포가 완료되었습니다. Flag를 켜면 차량에 적용됩니다.')
    }, 800)
    policyDeployTimersRef.current.set(id, timer)
  }

  // 정책 전체 Flag를 끌 때만 기능제어 화면(p1)에 정책 해제를 알린다(`deactivate`).
  // Feature 하나를 끄는 조작은 아래 `feature` 이벤트만 보내며 이 배너를 띄우지 않는다.
  const sendIviDeactivate = (policyName?: string) => {
    void deliverDeactivate(policyName)
  }

  // Feature 하나의 값을 IVI에 보내 해당 안내만 켜고 끈다(기능제어는 Unleash를 쓰지 않고 값이 이벤트에 실린다).
  // 구버전 dispatcher는 `feature-flag` capability가 없으므로 정책 단위 이벤트로 폴백한다.
  const applyFeatureControl = async (
    policyName: string,
    featureId: FeatureControlId,
    enabled: boolean,
    base: string,
    policyValidity?: RcCarExtras,
  ) => {
    const ivi = await deliverFeature(featureId, enabled)

    // 화면에는 업무 결과(`base`)만 보여 준다. IVI 반영 실패나 구버전 폴백은 문구에 붙이지 않고 콘솔에만 남긴다(운영자 요청, 2026-11-11).
    if (!ivi.ok && ivi.unsupported) {
      if (enabled) {
        sendSceneEvent('policy', base, undefined, undefined, policyValidity)
      } else {
        const legacy = await sendIviEvent('deactivate', { policyName })
        if (!legacy.ok) console.warn(`[IVI] deactivate 이벤트 실패: ${legacy.message}`)
      }
    } else if (!ivi.ok) {
      console.warn(`[IVI] Feature 반영 실패: ${ivi.message}`)
    }
    setNotice(base)
  }

  // 정책 Flag를 켜기 전에 IVI의 Feature 상태를 먼저 맞춘다: 선택한 Feature는 켜고 선택하지 않은 Feature는 끈다.
  // 그래야 이어서 오는 제안·적용 카드가 켜진 기능만 안내한다.
  const syncPolicyFeatures = async (selectedIds: string[]) => {
    await Promise.all(DEMO_FEATURE_IDS.map((featureId) => deliverFeature(featureId, selectedIds.includes(featureId))))
  }

  // 정책 Flag는 배포 후에만 바꿀 수 있다. 켜면 선택한 Feature만 켜고(기본은 모두 선택), 끄면 Flag를 모두 끈다.
  // 선택 상태(`featureFlags`)는 끄고 켜도 유지한다.
  const setPolicyEnabled = (id: string, enabled: boolean) => {
    const target = policies.find((entry) => entry.id === id)
    const features = target ? featuresOfPolicy(target) : []
    const selectedIds = features.filter((feature) => target?.featureFlags[feature.id] ?? true).map((feature) => feature.id)
    if (enabled && !selectedIds.length) {
      setNotice('정책 Flag를 켜려면 적용 Feature를 하나 이상 켜 주세요.')
      return
    }
    setPolicies((current) => current.map((entry) => (entry.id === id ? { ...entry, enabled } : entry)))
    if (enabled) {
      const base = `${target?.name ?? id} 정책 Flag를 활성화했습니다.`
      const validity = validityOfPolicy(target)
      void syncPolicyFeatures(selectedIds).then(() => sendSceneEvent('policy', base, undefined, undefined, validity))
    }
    else {
      setNotice(`${target?.name ?? id} 정책 Flag를 비활성화했습니다.`)
      sendIviDeactivate(target?.name)
    }
  }

  const setPolicyFeatureEnabled = (policyId: string, featureId: string, enabled: boolean) => {
    const target = policies.find((entry) => entry.id === policyId)
    const features = target ? featuresOfPolicy(target) : []
    const featureName = features.find((feature) => feature.id === featureId)?.name
    // 정책이 켜진 동안에는 Feature가 하나 이상 켜져 있어야 한다. 모두 끄려면 정책 Flag를 끈다.
    if (target?.enabled && !enabled) {
      const othersOn = features.some((feature) => feature.id !== featureId && (target.featureFlags[feature.id] ?? true))
      if (!othersOn) {
        setNotice('정책이 켜져 있는 동안에는 적용 Feature가 하나 이상 켜져 있어야 합니다. 모두 끄려면 정책 Flag를 꺼 주세요.')
        return
      }
    }
    setPolicies((current) => current.map((entry) => (
      entry.id === policyId
        ? { ...entry, featureFlags: { ...entry.featureFlags, [featureId]: enabled } }
        : entry
    )))
    // 정책이 꺼져 있을 때는 선택만 바꾼다. 차량(IVI)에는 정책 Flag를 켤 때 반영한다.
    if (target && !target.enabled) {
      setNotice(`${featureName ?? featureId}을(를) ${enabled ? '켜기' : '끄기'}로 선택했습니다. 정책 Flag를 켜면 선택한 Feature만 차량에 적용됩니다.`)
      return
    }
    const base = `${featureName ?? featureId} Flag를 ${enabled ? '활성화' : '비활성화'}했습니다.`
    setNotice(base)
    if (target?.enabled && isFeatureControlId(featureId)) {
      void applyFeatureControl(target.name, featureId, enabled, base, validityOfPolicy(target))
      return
    }
    // 정책이 꺼져 있거나 매핑에 없는 Feature는 기존 정책 단위 동작을 유지한다.
    if (enabled) sendSceneEvent('policy', base, undefined, undefined, validityOfPolicy(target))
    else {
      sendIviDeactivate(target?.name)
    }
  }

  // 상세 화면의 확인 팝업에서 `확인`을 누르면 요청 상태로 바꾸고 상세 화면에 머문다(진행 현황이 `담당자 검토`로 넘어감).
  // 이때 RC카에 kill을 보낸다(→ LED 후 Jetson이 IVI에 정차 안내). 진행 현황은 `담당자 검토`에서 멈추고 이후 단계는 말로 설명한다.
  const submitKillRequest = (key: string, approver: string) => {
    if (!killState.items.some((row) => row.key === key && row.status === '이상 감지')) return
    setKillState((current) => ({
      items: current.items.map((row) => (row.key === key ? { ...row, status: 'Kill Switch 요청', approver, requestedAt: nowText() } : row)),
    }))
    const killedRow = killState.items.find((row) => row.key === key)
    sendSceneEvent('kill', 'Kill Switch 승인 요청이 접수되었습니다.', undefined, killedRow ? { featureId: killedRow.featureId, featureName: killFeatureOf(killedRow.featureId)?.featureName } : undefined)
    // Kill Switch 대상 Feature가 기능제어 Feature이면 그 Feature도 함께 끈다. 차량 화면은 Safe Default로 가므로
    // 정책 상세의 적용 Feature 스위치와 차량의 Feature 값도 같은 방향(OFF)으로 맞춘다.
    const killed = killState.items.find((row) => row.key === key)
    if (killed && isFeatureControlId(killed.featureId)) {
      const featureId = killed.featureId
      setPolicies((current) => current.map((entry) => (
        featureId in entry.featureFlags ? { ...entry, featureFlags: { ...entry.featureFlags, [featureId]: false } } : entry
      )))
      void deliverFeature(featureId, false)
    }
  }

  // A/B Test: 대상 Feature 선택 목록(Registry의 Feature), 정책 활성화 시 RC카 LED와 디스플레이에 A/B 정책 수신을 알린다.
  // 시연 Feature(FEAT-00022)는 Registry에 등록하기 전에도 A/B 대상으로 고를 수 있게 넣는다(등록하면 같은 ID의 Registry 값이 쓰인다).
  const abFeatureById = new Map<string, AbFeatureOption>(registryItems.map((item) => [item.featureId, { id: item.featureId, name: item.name }]))
  if (!abFeatureById.has(DEMO_FEATURE_ID)) abFeatureById.set(DEMO_FEATURE_ID, { id: DEMO_FEATURE_ID, name: DEMO_FEATURE_NAME })
  const abFeatures: AbFeatureOption[] = [...abFeatureById.values()].sort((left, right) => left.id.localeCompare(right.id))
  const featureName = (id: string) => abFeatures.find((feature) => feature.id === id)?.name ?? id
  // A/B 정책 활성화: RC카에는 이벤트를 보내지 않고 IVI dispatcher(4176)로
  // 대상군 배분 비율을 보낸다. dispatcher가 9대에 A/B를 배정하고 동시에 출발시킨다.
  // Unleash variant weight를 각각 반올림하면 합이 99/101이 될 수 있어 A 기준으로 보정한다.
  const abActivated = (base: string, policy: AbPolicy) => {
    setNotice(base)
    const rawA = policy.variants.find((variant) => variant.key === 'A')?.weight ?? 0
    const rawB = policy.variants.find((variant) => variant.key === 'B')?.weight ?? 0
    const total = rawA + rawB
    const a = total > 0 ? Math.round((rawA / total) * 100) : 50
    const b = 100 - a
    // Unleash로 동작하면 Flag 이름(policy.id)을 함께 보내 IVI의 SDK가 켜짐·대상 그룹·기간·Variant를 판단한다. Unleash 없이 동작하면
    // (Mock) Flag는 보내지 않고, IVI가 정책 요약(대상 그룹 조건·적용 기간)과 비율로 스스로 판단한다. 요약은 두 경우 모두 보낸다
    // (Unleash가 있어도 IVI의 SDK가 못 쓰는 상태면 이 요약으로 판단한다).
    const summary = {
      conditions: policy.conditions.map((condition) => ({ field: condition.field, operator: condition.operator, value: condition.value })),
      validFrom: policy.validFrom,
      validTo: policy.validTo,
    }
    // 화면에는 업무 결과(`base`)만 보여 준다. IVI 배정 결과·실패는 화면 문구에 붙이지 않고 콘솔에만 남긴다(운영자 요청, 2026-11-11).
    void connectAbTest().then((adapter) => sendIviAbRatio({ a, b }, { flag: adapter.kind === 'unleash' ? policy.id : undefined, policy: summary })).then((result) => {
      if (!result.ok) {
        console.warn(`[IVI] A/B 비율 전달 실패: ${result.message}`)
        return
      }
      const assignment = result.assignment
      if (assignment) console.info(`[IVI] A/B 배정: A ${assignment.aCount} · B ${assignment.bCount} (${assignment.source}${assignment.reason ? `, ${assignment.reason}` : ''})`)
    })
  }
  // 정책을 끄거나 지울 때 IVI 9화면을 끝낸다. Unleash로 동작하면 IVI(dispatcher)가 Flag가 꺼지는 것을 보고 스스로 끝내므로 보내지 않고,
  // Unleash 없이 동작할 때만 직접 알린다(구버전 dispatcher는 Flag를 따라가지 못해 이때도 보낸다).
  const abEnded = (policy: AbPolicy) => {
    if (!policy.enabled) return
    void connectAbTest().then((adapter) => sendIviAbStop({ unleash: adapter.kind === 'unleash' })).then((result) => {
      if (!result.ok) console.warn(`[IVI] A/B 종료 전달 실패: ${result.message}`)
    })
  }
  const abCreated = (policy: AbPolicy) => {
    // 등록하면 IVI가 9화면을 보이지 않게 미리 띄워 둔다(보이는 화면은 그대로). 9화면 전환과 주행 시작은 정책 활성화의 `ab`로 한다(2026-11-11).
    void sendIviAbPreload().then((result) => {
      if (!result.ok) console.warn(`[IVI] A/B 화면 미리 준비 실패: ${result.message}`)
    })
    go({ name: 'ab-detail', id: policy.id }, `${policy.name} 정책이 ${abDisplayId(policy.id)}로 등록되었습니다. 정책 활성화로 적용을 시작하세요.`)
  }
  const abDeleted = (policy: AbPolicy) => {
    abEnded(policy)
    go({ name: 'ab-list' }, `${policy.name} (${abDisplayId(policy.id)}) 정책을 삭제했습니다.`)
  }
  const abToggled = (policy: AbPolicy) => {
    if (policy.enabled) {
      abActivated(`${policy.name} 정책이 활성화되었습니다.`, policy)
      return
    }
    // 방금 껐으므로 policy.enabled는 false다. IVI에 끝낼 것이 있는지는 abEnded가 보는 값(켜져 있던 정책)이어야 해서 켜져 있던 것으로 넘긴다.
    abEnded({ ...policy, enabled: true })
    setNotice(`${policy.name} 정책을 비활성화했습니다.`)
  }

  // 여러 화면의 Feature ID·Baseline ID에서 Feature BOM 상세로 이동한다.
  const compareVersion = (left: string, right: string) => {
    const a = left.split('.').map(Number)
    const b = right.split('.').map(Number)
    for (let index = 0; index < Math.max(a.length, b.length); index += 1) {
      const diff = (a[index] ?? 0) - (b[index] ?? 0)
      if (diff !== 0) return diff
    }
    return 0
  }
  const bomNav: BomNav = {
    openBom: (baselineId) => go({ name: 'bom-detail', baselineId }),
    latestBaseline: (featureId) => allBom.filter((entry) => entry.featureId === featureId).sort((a, b) => compareVersion(b.version, a.version))[0]?.baselineId,
    baselineOf: (featureId, version) => allBom.find((entry) => entry.featureId === featureId && entry.version === version)?.baselineId,
    openRegistry: (featureId, version) => {
      const item = registryItems.find((entry) => entry.featureId === featureId && entry.version === version)
      return item ? () => go({ name: 'registry-detail', key: item.key }) : undefined
    },
  }

  const renderPage = () => {
    switch (route.name) {
      case 'registry-list':
        return <RegistryListPage items={registryItems} notice={notice} onCloseNotice={() => setNotice('')} onOpen={(key) => go({ name: 'registry-detail', key })} onRegister={() => go({ name: 'registry-register' })} canRegister={role !== 'variant'} />
      case 'registry-detail': {
        const item = registryItems.find((entry) => entry.key === route.key)
        return item ? <RegistryDetailPage item={item} notice={notice} onCloseNotice={() => setNotice('')} onBack={() => go({ name: 'registry-list' })} onRequestApproval={() => requestApproval(item.key)} onRequestBom={isBomPending(item) ? () => requestBom(item.key) : undefined} pendingRequest={pendingRequestTypes(item.key).length > 0} sentRequest={item.lifecycle === 'PROPOSED' ? sentRequestOf('FEAT', item.key) : isBomPending(item) ? sentRequestOf('FEAT', item.key, 'BOM') : undefined} onEdit={() => go({ name: 'registry-edit', key: item.key })} onOpenLifecycle={() => go({ name: 'registry-lifecycle', key: item.key })} /> : null
      }
      case 'registry-edit': {
        const item = registryItems.find((entry) => entry.key === route.key)
        return item ? <RegistryEditPage key={item.key} role={role} extraTargets={demoRelationTargets.filter((feature) => feature.id !== item.featureId)} item={item} notice={notice} onCloseNotice={() => setNotice('')} onBack={() => go({ name: 'registry-detail', key: item.key })} onSubmit={(draft) => submitRegistryEdit(item.key, draft)} /> : null
      }
      case 'registry-lifecycle': {
        const item = registryItems.find((entry) => entry.key === route.key)
        return item ? (
          <FeatureLifecycleHistoryPage
            key={item.key}
            feature={toGateFeature(item)}
            history={approvalResultsOf(item.key)}
            requestedAt={requestedOn('FEAT', item.key)}
            origin="registry"
            onBack={() => go({ name: 'registry-detail', key: item.key })}
            onOpenList={() => go({ name: 'registry-list' })}
            onOpenDetail={() => go({ name: 'registry-detail', key: item.key })}
            onOpenGateDetail={(gateId) => go({ name: 'registry-gate', key: item.key, gateId })}
          />
        ) : null
      }
      case 'registry-gate': {
        const item = registryItems.find((entry) => entry.key === route.key)
        return item ? (
          <LifecycleGateWorkspace
            key={`${item.key}:${route.gateId}`}
            mode="registry"
            persona={PERSONA_BY_ROLE[role]}
            initialGateId={route.gateId}
            feature={toGateFeature(item)}
            requestedAt={requestedOn('FEAT', item.key)}
            onBack={() => go({ name: 'registry-lifecycle', key: item.key })}
            onOpenList={() => go({ name: 'registry-list' })}
            onOpenDetail={() => go({ name: 'registry-detail', key: item.key })}
            onEditFeature={item.lifecycle === 'PROPOSED' ? () => go({ name: 'registry-detail', key: item.key }) : undefined}
          />
        ) : null
      }
      case 'registry-register':
        return <RegistryRegisterPage role={role} extraTargets={demoRelationTargets} notice={notice} onCloseNotice={() => setNotice('')} onBack={() => go({ name: 'registry-list' })} onSubmit={submitRegistry} />
      case 'bom-list':
        return <BomListPage items={allBom} teams={registryItems.map((item) => item.owner)} filters={bomFilters} onFiltersChange={setBomFilters} onOpen={(baselineId) => go({ name: 'bom-detail', baselineId })} />
      case 'bom-detail': {
        const item = allBom.find((entry) => entry.baselineId === route.baselineId)
        return item ? (
          <BomDetailPage
            item={item}
            onBack={() => go({ name: 'bom-list' })}
            onOpenLifecycle={() => go({ name: 'bom-lifecycle', baselineId: item.baselineId })}
          />
        ) : null
      }
      case 'bom-lifecycle': {
        const item = allBom.find((entry) => entry.baselineId === route.baselineId)
        const registryItem = registryItems.find((entry) => entry.featureId === item?.featureId && entry.version === item?.version)
        const back = () => go({ name: 'bom-detail', baselineId: route.baselineId })
        return item ? (
          <FeatureLifecycleHistoryPage
            key={item.baselineId}
            feature={toBomLifecycleFeature(item, registryItems)}
            history={registryItem ? approvalResultsOf(registryItem.key) : []}
            requestedAt={registryItem ? requestedOn('FEAT', registryItem.key) : undefined}
            origin="bom"
            onBack={back}
            onOpenList={() => go({ name: 'bom-list' })}
            onOpenDetail={back}
            onOpenGateDetail={(gateId) => go({ name: 'bom-gate', baselineId: route.baselineId, gateId })}
          />
        ) : null
      }
      case 'bom-gate': {
        const item = allBom.find((entry) => entry.baselineId === route.baselineId)
        const registryItem = registryItems.find((entry) => entry.featureId === item?.featureId && entry.version === item?.version)
        return item ? (
          <LifecycleGateWorkspace
            key={`${item.baselineId}:${route.gateId}`}
            mode="registry"
            persona={PERSONA_BY_ROLE[role]}
            initialGateId={route.gateId}
            listLabel="BOM"
            detailLabel="BOM 상세"
            backLabel="Lifecycle history"
            feature={{
              ...toBomLifecycleFeature(item, registryItems),
              baselineId: item.baselineId,
              registrant: registryItem?.registrant,
              approver: registryItem?.approver ?? DEFAULT_APPROVER,
            }}
            requestedAt={registryItem ? requestedOn('FEAT', registryItem.key) : undefined}
            onBack={() => go({ name: 'bom-lifecycle', baselineId: item.baselineId })}
            onOpenList={() => go({ name: 'bom-list' })}
            onOpenDetail={() => go({ name: 'bom-detail', baselineId: item.baselineId })}
          />
        ) : null
      }
      case 'catalog-register':
      case 'catalog-list':
      case 'catalog-detail': {
        const selected = route.name === 'catalog-detail' ? catalogs.find((entry) => entry.id === route.id) ?? null : null
        return (
          <CatalogWorkspacePage
            mode={route.name === 'catalog-register' ? 'register' : selected ? 'view' : 'empty'}
            registerForm={(
              <CatalogRegisterForm
                draft={{ ...catalogDraft, owner: PERSONA_BY_ROLE[role].team }}
                extraFeatures={registryItems.filter((item) => item.version === '1.0.0' && isDemoFeature(item)).map(toFeature)}
                onChange={setCatalogDraft}
                onSubmit={submitCatalog}
              />
            )}
            catalogs={catalogs.map(withLiveCatalog)}
            selected={selected ? withLiveCatalog(selected) : null}
            policies={policies.map(withCatalogValues)}
            notice={notice}
            onCloseNotice={() => setNotice('')}
            onSelect={(id) => go({ name: 'catalog-detail', id })}
            onAdd={() => { setCatalogDraft(newCatalogDraft(PERSONA_BY_ROLE[role].team)); go({ name: 'catalog-register' }) }}
            onRequestApproval={requestCatalogApproval}
            sentRequest={selected && selected.lifecycle === 'PROPOSED' ? sentRequestOf('CAT', selected.id) : undefined}
            onOpenPolicy={(id) => go({ name: 'policy-detail', id })}
            onOpenLifecycle={(id) => go({ name: 'catalog-lifecycle', id })}
          />
        )
      }
      case 'catalog-lifecycle': {
        const catalog = catalogs.find((entry) => entry.id === route.id)
        const fromApproval = route.from === 'approval'
        const back = () => go(fromApproval
          ? { name: 'catalog-approval', id: route.id }
          : { name: 'catalog-detail', id: route.id })
        return catalog ? (
          <CatalogLifecycleHistoryPage
            key={catalog.id}
            catalog={withLiveCatalog(catalog)}
            history={approvalResultsOf(catalog.id, 'CAT')}
            origin={fromApproval ? 'approval' : 'catalog'}
            onBack={back}
            onOpenList={() => go(fromApproval ? { name: 'my-approval' } : { name: 'catalog-list' })}
            onOpenDetail={back}
          />
        ) : null
      }
      case 'policy-list':
        return <PolicyListPage policies={policies.map(withCatalogValues)} notice={notice} onCloseNotice={() => setNotice('')} onOpen={(id) => go({ name: 'policy-detail', id })} />
      case 'policy-detail': {
        const target = policies.find((entry) => entry.id === route.id)
        if (!target) return null
        const targetCatalog = catalogOfPolicy(target)
        return (
          <PolicyDetailPage
            key={target.id}
            policy={withCatalogValues(target)}
            features={featuresOfPolicy(target)}
            deploying={deployingPolicyIds.includes(target.id)}
            notice={notice}
            onCloseNotice={() => setNotice('')}
            onBack={() => go({ name: 'policy-list' })}
            onRequestDeploy={() => requestPolicyDeploy(target.id)}
            onOpenCatalog={targetCatalog ? () => go({ name: 'catalog-detail', id: targetCatalog.id }) : undefined}
            onToggleEnabled={setPolicyEnabled}
            onToggleFeature={setPolicyFeatureEnabled}
          />
        )
      }
      case 'kill-main':
        return <KillSwitchMainPage state={killState} featureOf={killFeatureOf} notice={notice} onCloseNotice={() => setNotice('')} onOpen={(anomalyKey) => go({ name: 'kill-detail', anomalyKey })} />
      case 'kill-detail': {
        const item = killState.items.find((row) => row.key === route.anomalyKey)
        return item ? <KillSwitchDetailPage key={item.key} item={item} featureOf={killFeatureOf} featureRegisteredAt={registryItems.find((entry) => entry.featureId === item.featureId)?.registeredAt.replace(/\./g, '-')} featureApprover={registryItems.find((entry) => entry.featureId === item.featureId)?.approver ?? DEFAULT_APPROVER} catalogs={catalogs} notice={notice} onCloseNotice={() => setNotice('')} onBack={() => go({ name: 'kill-main' })} onSubmit={(approver) => submitKillRequest(route.anomalyKey, approver)} /> : null
      }
      case 'ab-list':
        return <AbTestListPage featureName={featureName} notice={notice} onCloseNotice={() => setNotice('')} onOpen={(id) => go({ name: 'ab-detail', id })} onAdd={() => go({ name: 'ab-register' })} />
      case 'ab-register':
        return <AbTestRegisterPage features={abFeatures} onBack={() => go({ name: 'ab-list' })} onCreated={abCreated} />
      case 'ab-detail':
        return <AbTestDetailPage key={route.id} id={route.id} featureName={featureName} notice={notice} onCloseNotice={() => setNotice('')} onBack={() => go({ name: 'ab-list' })} onToggled={abToggled} onDeleted={abDeleted} />
      case 'ab-console':
        return <UnleashConsolePage />
      case 'my-approval':
        return <MyApprovalPage requested={requested} proposed={registryItems.filter((item) => item.lifecycle === 'PROPOSED')} catalogs={catalogs} approvedInDemo={recentApprovedInDemo} bomPending={bomPending} proposedCatalogs={catalogs.filter((catalog) => catalog.lifecycle === 'PROPOSED')} onOpenCatalog={(id) => go({ name: 'catalog-approval', id })} onOpenBom={(key) => go({ name: 'bom-approval', key })} onOpenRecent={openRecentApproval} notice={notice} onCloseNotice={() => setNotice('')} onOpen={(key) => go({ name: 'approval-detail', key })} />
      case 'approval-detail': {
        const item = registryItems.find((entry) => entry.key === route.key)
        const back = () => go({ name: 'my-approval' })
        return item ? (
          <RegistryDetailPage item={item} notice={notice} onCloseNotice={() => setNotice('')} onBack={back}
            approvalOnly
            crumbs={[{ label: '승인 마스터', onClick: back }, { label: '승인 마스터 상세' }]}
            topPanel={<ApprovalPanel item={item} history={approvalResultsOf(item.key)} requester={requesterOf('FEAT', item.key)} requestedAt={requestedOn('FEAT', item.key)} onApprove={(reason) => approveFromMyApproval(item.key, reason)} onReject={(reason) => rejectFromMyApproval(item.key, reason)} onOpenGateDetail={(gateId) => go({ name: 'approval-gate', key: item.key, gateId })} />} />
        ) : null
      }
      case 'approval-gate': {
        const item = registryItems.find((entry) => entry.key === route.key)
        const back = () => go(item && isBomPending(item) ? { name: 'bom-approval', key: route.key } : { name: 'approval-detail', key: route.key })
        return item ? (
          <LifecycleGateWorkspace
            key={`${item.key}:${route.gateId}`}
            mode="approval"
            persona={PERSONA_BY_ROLE[role]}
            initialGateId={route.gateId}
            feature={toGateFeature(item)}
            requestedAt={requestedOn('FEAT', item.key)}
            onBack={back}
            onOpenList={() => go({ name: 'my-approval' })}
            onOpenDetail={back}
          />
        ) : null
      }
      case 'bom-approval': {
        const item = registryItems.find((entry) => entry.key === route.key)
        const back = () => go({ name: 'my-approval' })
        return item ? (
          <BomApprovalView
            item={item}
            history={approvalResultsOf(item.key)}
            requestedAt={requestedOn('FEAT', item.key)}
            bomRequestedAt={requestedOn('FEAT', item.key, 'BOM')}
            requester={requesterOf('FEAT', item.key, 'BOM')}
            nextBaselineId={nextApprovalBaselineId}
            notice={notice}
            onCloseNotice={() => setNotice('')}
            onBack={back}
            onOpenGateDetail={(gateId) => go({ name: 'approval-gate', key: item.key, gateId })}
            previousBaselineId={registryItems.find((entry) => entry.featureId === item.featureId && entry.key !== item.key && isBomId(entry.baselineId))?.baselineId}
            onRegister={(reason) => registerBom(item.key, reason)}
            onReject={(reason) => rejectBom(item.key, reason)}
          />
        ) : null
      }
      case 'catalog-approval': {
        const catalog = catalogs.find((entry) => entry.id === route.id)
        const back = () => go({ name: 'my-approval' })
        return catalog ? (
          <CatalogApprovalView notice={notice} onCloseNotice={() => setNotice('')} onBack={back}
            panel={<CatalogApprovalPanel catalog={catalog} history={approvalResultsOf(catalog.id, 'CAT')} requestedAt={requestedOn('CAT', catalog.id)} featureState={currentFeatureState} onApprove={(reason) => approveCatalogFromMyApproval(catalog.id, reason)} onReject={(reason) => rejectCatalogFromMyApproval(catalog.id, reason)} />} />
        ) : null
      }
    }
  }

  if (!loggedIn) return <LoginPage onLogin={handleLogin} />

  return (
    <div className="fp-app">
      {switching && (
        <div className="fp-boot" role="status" aria-live="polite">
          <span className="fp-boot-spin" aria-hidden="true" />
          <p className="fp-boot-title">{switching.from} 계정 로그아웃 후 {switching.to} 계정으로 로그인 중…</p>
        </div>
      )}
      {showApprovalLoading && (
        <div className="fp-boot" role="status" aria-live="polite">
          <span className="fp-boot-spin" aria-hidden="true" />
          <p className="fp-boot-title">{approvalPersona} 계정으로 승인 화면을 여는 중…</p>
          <p className="fp-boot-sub">승인 마스터 화면을 불러옵니다.</p>
        </div>
      )}
      <AppHeader
        active={menuOfRoute(route)}
        role={role}
        persona={PERSONA_BY_ROLE[role]}
        notifications={visibleNotifications}
        readNotificationIds={readNotificationIds}
        onCloseNotifications={markNotificationsRead}
        onOpenNotification={openNotification}
        onSelect={(key) => go(MENU_HOME[key])}
        onResetDemo={resetDemo}
        onOpenRcSettings={() => setRcSettingsOpen(true)}
        onOpenUnleash={() => go({ name: 'ab-console' })}
        onSwitchAccount={switchAccount}
        onToggleMaster={toggleMaster}
        onLogout={() => setLoggedIn(false)}
      />
      <BomNavProvider value={bomNav}>{renderPage()}</BomNavProvider>
      {/* 연동을 켜 두었어도 RC카가 실제로 동작할 때만 표시한다(마지막 이벤트 결과와 5초마다 서버 응답 확인). */}
      {rcSettingsOpen && <RcCarSettingsModal onClose={() => setRcSettingsOpen(false)} />}
      {/* 마스터 계정에서만: Registry·Topology 기준정보 변경과 데이터셋 속성 수정 요청(DA)을 위한 메타시스템 메뉴. */}
      {role === 'master' && <MasterFloatingMenu />}
    </div>
  )
}

export default App
