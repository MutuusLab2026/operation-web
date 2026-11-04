import type { BomItem } from '../domain/bom'
import type { Catalog } from '../domain/catalog'
import type { RegistryItem } from '../domain/registry'
import type { RoleKey } from '../domain/navigation'
import type { AppNotification } from '../domain/notifications'

// Registry 상세의 `승인 요청`은 승인 화면을 새 창으로 연다. 시연 데이터는 창마다 메모리에만 있으므로
// 같은 브라우저의 창끼리 Registry·BOM 반영·Catalog·승인 이력을 주고받아 맞춘다(BroadcastChannel, 서버 없음).
//  - 새 창: 열리자마자 `need`를 보내고, 다른 창이 보낸 `snapshot`으로 자기 데이터를 바꾼다.
//  - 어느 창이든 승인·Baseline 확정을 하면 바뀐 `snapshot`을 보내 다른 창도 같은 상태가 된다.
export type ApprovalSnapshot = {
  registryItems: RegistryItem[]
  liveBom: BomItem[]
  catalogs: Catalog[]
  approvedInDemo: ApprovedInDemo[]
  // 승인 요청을 보낸 순서(최근이 앞). MY APPROVAL의 NEW APPROVAL 카드를 이 순서로 맨 앞에 둔다. 없으면 받는 창의 값을 유지한다.
  requested?: ApprovalRequestKey[]
  // 승인 요청·결과 알림(최근이 앞). 없으면 받는 창의 값을 유지한다.
  notifications?: AppNotification[]
  // 마지막으로 상태가 바뀐 시각(ms). 여러 창이 동시에 응답할 때 오래된 스냅샷을 무시하는 데 쓴다.
  updatedAt?: number
}

// date: 승인 요청을 보낸 날(승인하기 화면의 요청일·Gate 판정일)
// type: 없으면 Lifecycle 승인 요청, 'BOM'은 BOM 등록 승인 요청(같은 Feature가 둘 다 요청할 수 있다)
// decision: 승인자가 반려해 닫힌 요청(카드에서 빠지고 작성자 화면에 반려 사유가 보인다). 같은 대상을 다시 요청하면 이 기록은 새 요청으로 바뀐다.
export type ApprovalDecision = { result: 'REJECTED'; reason: string; date: string; at?: number }
// requester: 요청을 보낸 계정(승인 화면·카드의 요청자). 없으면 그 대상의 기본 작성자
// at: 요청을 보낸 시각(ms). 승인 결과 카드의 요청시점(시·분)에 쓴다
export type ApprovalRequestKey = { kind: 'FEAT' | 'CAT'; key: string; date: string; at?: number; type?: 'LIFECYCLE' | 'BOM'; decision?: ApprovalDecision; requester?: RoleKey }

// 시연 중 승인한 건: Feature는 Registry 키, Catalog는 Catalog ID. type이 없으면 Lifecycle 승인, 'BOM'은 BOM 등록 승인
// result가 없으면 승인, 'REJECTED'는 반려. reason은 승인 사유(선택) 또는 반려 사유
// requester·requestedAt·requestedDate: 이 처리를 받은 승인 요청의 요청자·요청 시각·요청일. 같은 건을 다시 요청해도 `승인 이력` 표에 처리마다 한 줄씩 남기려고 처리 시점에 함께 적는다.
export type ApprovedInDemo = { kind: 'FEAT' | 'CAT'; key: string; date: string; at?: number; type?: 'LIFECYCLE' | 'BOM'; result?: 'APPROVED' | 'REJECTED'; reason?: string; requester?: RoleKey; requestedAt?: number; requestedDate?: string }

type ApprovalMessage = { type: 'need' } | { type: 'snapshot'; snapshot: ApprovalSnapshot }

const CHANNEL = 'fp-approval'
export const APPROVAL_WINDOW = 'fp-approval-window'

// 승인 창은 매번 다른 이름으로 연다. 앞서 연 승인 창을 닫지 않았어도 브라우저가 그 창을 재사용하지 않고 새 창을 띄운다.
// 이름이 창을 연 페이지마다 겹치지 않도록 페이지를 열 때 한 번 만든 접두사를 붙인다(새로고침 뒤에도 이전 창과 겹치지 않음).
const windowNamePrefix = `${APPROVAL_WINDOW}-${Math.random().toString(36).slice(2, 8)}`
let windowSequence = 0
export const nextApprovalWindowName = () => `${windowNamePrefix}-${++windowSequence}`

const open = () => (typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel(CHANNEL))
const channel = open()

export const requestSnapshot = () => channel?.postMessage({ type: 'need' } satisfies ApprovalMessage)
export const shareSnapshot = (snapshot: ApprovalSnapshot) => channel?.postMessage({ type: 'snapshot', snapshot } satisfies ApprovalMessage)
// 상태가 바뀐 시각을 붙인다. 이 시각보다 오래된 스냅샷은 받는 창에서 무시한다.
let lastStamp = 0
export const stampSnapshot = (snapshot: ApprovalSnapshot): ApprovalSnapshot & { updatedAt: number } => {
  lastStamp = Math.max(Date.now(), lastStamp + 1)
  return { ...snapshot, updatedAt: lastStamp }
}

export const subscribeApprovalSync = (handlers: { onNeed: () => void; onSnapshot: (snapshot: ApprovalSnapshot) => void }) => {
  if (!channel) return () => {}
  const listener = (event: MessageEvent<ApprovalMessage>) => {
    if (event.data?.type === 'need') handlers.onNeed()
    if (event.data?.type === 'snapshot') handlers.onSnapshot(event.data.snapshot)
  }
  channel.addEventListener('message', listener)
  return () => channel.removeEventListener('message', listener)
}

// 이 창이 `승인 요청`으로 열린 승인 창인지(주소의 `?approval` 표시)
export const isApprovalWindow = () => new URLSearchParams(window.location.search).has('approval')
