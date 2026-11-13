export interface DemoAdapter {
  reset(): Promise<void>
}

// RC카(Jetson HTTP 서버)에 보내는 이벤트. 규격은 docs/integration-contract.md `RC카 LED 이벤트` 절을 따른다.
// `fault`는 규격에는 있지만 Operation Web에서는 연동하지 않는다(운영자 결정).
export type RcCarEvent = 'policy' | 'fault' | 'kill' | 'reset'
// LED 없이 IVI로 중계만 하는 기능제어 이벤트(RC카 서버가 지원할 때). 정책 끄기와 Feature별 켜기·끄기.
export type RcCarRelayEvent = 'deactivate' | 'feature'
// 이벤트에 실어 보내는 값. kill은 대상 Feature, deactivate는 정책 이름, feature는 Feature와 켜짐 여부,
// policy는 정책의 유효기간(YYYY-MM-DD, RC카 Dashboard가 그대로 보인다).
export type RcCarExtras = { featureId?: string; featureName?: string; policyName?: string; enabled?: boolean; validFrom?: string; validTo?: string }

// reachable: 서버가 응답했는지. 연결 실패·시간 초과이면 false, 서버가 오류로 응답했거나 ok=false이면 true.
// acks: 성공 응답에 들어 있는 장치별 ACK 문자열, durationMs: Jetson이 처리에 쓴 시간. (Mock에서는 없다)
// relayed·iviSubscribers: 중계 이벤트의 응답. iviSubscribers가 0이면 RC카에 IVI가 연결돼 있지 않아 이벤트가 전달되지 않은 것이다.
// degraded: RC카 서버가 추가 필드를 받지 못해(옛 서버) 필드 없이 다시 보냈다.
export type RcCarResult =
  | { ok: true; acks?: string[]; durationMs?: number; relayed?: boolean; iviSubscribers?: number; degraded?: boolean }
  | { ok: false; message: string; reachable: boolean }

export interface RcCarAdapter {
  // false이면 외부로 아무것도 보내지 않는다(Mock). 화면 시연만 진행한다.
  readonly enabled: boolean
  readonly endpoint: string
  send(event: RcCarEvent | RcCarRelayEvent, extras?: RcCarExtras): Promise<RcCarResult>
  // 이벤트를 보내지 않고 서버가 응답하는지만 확인한다.
  probe(): Promise<boolean>
}
