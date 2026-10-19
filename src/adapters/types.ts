export interface DemoAdapter {
  reset(): Promise<void>
}

// RC카(Jetson HTTP 서버)에 보내는 이벤트. 규격은 docs/integration-contract.md `RC카 LED 이벤트` 절을 따른다.
// `fault`는 규격에는 있지만 Operation Web에서는 연동하지 않는다(운영자 결정).
export type RcCarEvent = 'policy' | 'fault' | 'kill' | 'reset'

// reachable: 서버가 응답했는지. 연결 실패·시간 초과이면 false, 서버가 오류로 응답했거나 ok=false이면 true.
// acks: 성공 응답에 들어 있는 장치별 ACK 문자열, durationMs: Jetson이 처리에 쓴 시간. (Mock에서는 없다)
export type RcCarResult = { ok: true; acks?: string[]; durationMs?: number } | { ok: false; message: string; reachable: boolean }

export interface RcCarAdapter {
  // false이면 외부로 아무것도 보내지 않는다(Mock). 화면 시연만 진행한다.
  readonly enabled: boolean
  readonly endpoint: string
  send(event: RcCarEvent): Promise<RcCarResult>
  // 이벤트를 보내지 않고 서버가 응답하는지만 확인한다.
  probe(): Promise<boolean>
}
