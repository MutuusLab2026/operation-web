// Operation Web(보내는 쪽)과 RC카 디스플레이 화면(받는 쪽)이 주고받는 메시지.
// 지금은 같은 브라우저의 별도 창 사이에서 BroadcastChannel로 전달한다. 디스플레이를 실제 장치로 옮기면 전달 방식만 바꾸고 메시지는 그대로 쓴다.
export const DISPLAY_CHANNEL = 'fp-rc-display'

// ab: A/B Test 정책 활성화 (RC카에는 policy 이벤트로 보낸다)
export type DisplayEvent = 'policy' | 'kill' | 'ab'

export type DisplayMessage =
  // live: RC카에 실제로 보냈는지. false이면 연동을 켜지 않은 시연이라 화면이 스스로 끝까지 진행한다.
  | { type: 'start'; id: number; event: DisplayEvent; live: boolean }
  // acks: Jetson이 돌려준 장치별 ACK 문자열. 예) `ACK PRODUCT_ON_FRONT`
  | { type: 'finish'; id: number; ok: true; acks: string[]; durationMs?: number }
  | { type: 'finish'; id: number; ok: false; message: string; reachable: boolean }
  | { type: 'idle' }
  // 디스플레이 화면 → Operation Web: 화면이 열려 메시지를 받을 준비가 됐다.
  | { type: 'ready' }
