import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { DISPLAY_CHANNEL } from './protocol'
import type { DisplayEvent, DisplayMessage } from './protocol'

// RC카에 연결된 디스플레이에 띄울 화면. Operation Web과 코드를 공유하지 않는 독립 화면이다.
// Jetson은 요청을 처리하는 동안 진행 정보를 주지 않으므로(응답은 마지막 ACK를 모은 뒤 한 번), 신호가 RPi·Arduino로 이동하는 과정은
// 시간에 맞춘 연출이고, 완료(LED 점등 표시)는 Jetson의 실제 응답(마지막 ACK)이 도착한 순간에만 표시한다.
// 배치는 실제 RC카처럼 Jetson이 가운데, RPi가 앞뒤, Arduino가 앞뒤 끝에 2대씩 있는 모양이다.

type NodeState = 'wait' | 'active' | 'done' | 'fail'
type Finish = Extract<DisplayMessage, { type: 'finish' }>
type Run = { id: number; event: DisplayEvent; live: boolean; startedAt: number; finish?: Finish }

// 연출 시간표(ms). 점 하나가 한 구간을 지나 도착하면 다음 구간이 이어진다.
// 실제 응답은 약 7초 뒤에 오므로(2026-10-14 측정 7.1초) Arduino 도착을 5.6초로 두어 ACK 대기(깜빡임)가 1.5초 안팎이 되게 한다.
const JETSON_END = 800 // Jetson 수신
const HOP1: [number, number] = [800, 2600] // Jetson → RPi
const RPI_END = 3400 // RPi 처리
const HOP2: [number, number] = [3400, 5600] // RPi → Arduino, 이후 ACK 대기
const MOCK_ACK = 7000 // 연동하지 않은 시연에서 ACK가 돌아왔다고 보는 시각
const SLOW_MS = 9000 // 이 시간이 지나도 응답이 없으면 안내를 바꾼다
const STEPS = ['Jetson 수신', 'RPi 전달', 'Arduino 전달', 'ACK 확인']

const EVENT_INFO: Record<DisplayEvent, { name: string; color: string; led: string }> = {
  policy: { name: '정책', color: '#3ecf6e', led: '초록색' },
  kill: { name: 'Kill Switch', color: '#ff8a2b', led: '주황색' },
  ab: { name: 'A/B Test 정책', color: '#3ecf6e', led: '초록색' },
}

// 화면 좌표(가로 1600 x 세로 800). 오른쪽을 전방으로 그린다.
const W = 1600
const H = 800
type Pt = [number, number]
type Box = { x: number; y: number; w: number; h: number }
const BOX = {
  jetson: { x: 800, y: 400, w: 220, h: 120 },
  rpiR: { x: 510, y: 400, w: 170, h: 90 },
  rpiF: { x: 1090, y: 400, w: 170, h: 90 },
  R1: { x: 265, y: 310, w: 190, h: 90 },
  R2: { x: 265, y: 490, w: 190, h: 90 },
  F1: { x: 1335, y: 310, w: 190, h: 90 },
  F2: { x: 1335, y: 490, w: 190, h: 90 },
} satisfies Record<string, Box>
type Key = keyof typeof BOX
const left = (b: Box): Pt => [b.x - b.w / 2, b.y]
const right = (b: Box): Pt => [b.x + b.w / 2, b.y]

type Hop = { to: Key; p: [Pt, Pt, Pt, Pt] }
const hop = (to: Key, a: Pt, b: Pt): Hop => {
  const mx = (a[0] + b[0]) / 2
  return { to, p: [a, [mx, a[1]], [mx, b[1]], b] }
}
const HOPS1: Hop[] = [hop('rpiR', left(BOX.jetson), right(BOX.rpiR)), hop('rpiF', right(BOX.jetson), left(BOX.rpiF))]
const HOPS2: Hop[] = [
  hop('R1', left(BOX.rpiR), right(BOX.R1)), hop('R2', left(BOX.rpiR), right(BOX.R2)),
  hop('F1', right(BOX.rpiF), left(BOX.F1)), hop('F2', right(BOX.rpiF), left(BOX.F2)),
]
const pathOf = ({ p }: Hop) => `M${p[0]} C${p[1]} ${p[2]} ${p[3]}`
const pointAt = ({ p }: Hop, t: number): Pt => {
  const u = 1 - t
  const f = (i: 0 | 1) => u * u * u * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t * t * t * p[3][i]
  return [f(0), f(1)]
}
const progress = (elapsed: number, [start, end]: [number, number]) => Math.min(1, Math.max(0, (elapsed - start) / (end - start)))

const ARDUINOS: { key: Key; side: 'FRONT' | 'REAR'; name: string }[] = [
  { key: 'R1', side: 'REAR', name: '후방 1' },
  { key: 'R2', side: 'REAR', name: '후방 2' },
  { key: 'F1', side: 'FRONT', name: '전방 1' },
  { key: 'F2', side: 'FRONT', name: '전방 2' },
]

// 경과 시간과 응답으로 각 모듈의 상태를 정한다. 응답이 오면 응답(ACK)만으로 확정한다.
const evaluate = (run: Run | null, elapsed: number): Record<Key, NodeState> => {
  if (!run) return { jetson: 'wait', rpiR: 'wait', rpiF: 'wait', R1: 'wait', R2: 'wait', F1: 'wait', F2: 'wait' }
  const finish = run.finish
  const acks = (side: string) => (finish?.ok ? finish.acks.filter((ack) => ack.endsWith(`_${side}`)) : [])
  const reached = finish ? finish.ok || finish.reachable : true
  const jetson: NodeState = finish ? (reached ? 'done' : 'fail') : elapsed < JETSON_END ? 'active' : 'done'
  const rpi = (side: string): NodeState => {
    if (finish) return finish.ok ? (acks(side).length > 0 ? 'done' : 'fail') : reached ? 'fail' : 'wait'
    return elapsed < HOP1[1] ? 'wait' : elapsed < RPI_END ? 'active' : 'done'
  }
  const arduino = (side: string, index: number): NodeState => {
    if (finish) return finish.ok && acks(side)[index] ? 'done' : reached ? 'fail' : 'wait'
    if (!run.live && elapsed >= MOCK_ACK) return 'done'
    return elapsed < HOP2[1] ? 'wait' : 'active'
  }
  return { jetson, rpiR: rpi('REAR'), rpiF: rpi('FRONT'), R1: arduino('REAR', 0), R2: arduino('REAR', 1), F1: arduino('FRONT', 0), F2: arduino('FRONT', 1) }
}

const STATE_TEXT: Record<'jetson' | 'rpi' | 'arduino', Record<NodeState, string>> = {
  jetson: { wait: '대기', active: '수신 중', done: '수신 완료', fail: '응답 없음' },
  rpi: { wait: '대기', active: '전달 중', done: '전달 완료', fail: '응답 없음' },
  arduino: { wait: '대기', active: 'ACK 대기', done: 'ACK 수신', fail: '응답 없음' },
}

// passed: 연출상 신호가 지나간 상태. 완료 색(LED 색)은 실제 응답이 온 뒤에만 쓴다.
function Module({ id, title, sub, kind, state, passed }: { id: Key; title: string; sub?: string; kind: 'jetson' | 'rpi' | 'arduino'; state: NodeState; passed: boolean }) {
  const b = BOX[id]
  const top = b.y - b.h / 2
  return (
    <g className={`dp-mod ${kind} ${passed && state === 'done' ? 'passed' : state}`}>
      <rect className="dp-mod-box" x={b.x - b.w / 2} y={top} width={b.w} height={b.h} rx={10} />
      <text className="dp-mod-title" x={b.x} y={top + b.h * 0.4}>{sub ? `${title} ${sub}` : title}</text>
      <text className="dp-mod-state" x={b.x} y={top + b.h * 0.72}>{STATE_TEXT[kind][state]}</text>
    </g>
  )
}

function Wire({ hop: h, state, moving }: { hop: Hop; state: 'off' | 'lit' | 'done' | 'fail'; moving: number | null }) {
  const d = pathOf(h)
  const dot = moving !== null ? pointAt(h, moving) : null
  return (
    <g className={`dp-wire ${state}`}>
      <path d={d} className="dp-wire-base" />
      {moving !== null && <path d={d} className="dp-wire-trail" pathLength={1} strokeDasharray={`${moving} 1`} />}
      {dot && (
        <circle className="dp-dot" cx={dot[0]} cy={dot[1]} r={8} />
      )}
    </g>
  )
}

function Car({ run, elapsed, states }: { run: Run | null; elapsed: number; states: Record<Key, NodeState> }) {
  const settled = Boolean(run?.finish) || (run !== null && !run.live && elapsed >= MOCK_ACK)
  const wireState = (to: Key, end: number): 'off' | 'lit' | 'done' | 'fail' => {
    if (states[to] === 'fail') return 'fail'
    if (states[to] === 'done' && settled) return 'done'
    return run && !settled && elapsed >= end ? 'lit' : 'off'
  }
  const moving = (span: [number, number]) => (run && !settled && elapsed >= span[0] && elapsed < span[1] ? progress(elapsed, span) : null)
  const ledOn = settled && Object.values(states).every((state) => state === 'done')

  return (
    <svg className="dp-car" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="RC카 모듈 배치와 신호 전달">
      {/* 바퀴 */}
      {[[340, 160], [1260, 160], [340, 640], [1260, 640]].map(([x, y]) => (
        <rect key={`${x}-${y}`} className="dp-wheel" x={x - 100} y={y - 30} width={200} height={60} rx={16} />
      ))}
      {/* 차체와 LED 스트립 */}
      <rect className="dp-body" x={110} y={170} width={1380} height={460} rx={150} />
      <rect className={`dp-led ${ledOn ? 'on' : ''}`} x={135} y={195} width={1330} height={410} rx={150} />
      <text className="dp-dir" x={1545} y={400}>FRONT</text>
      <text className="dp-dir" x={55} y={400}>REAR</text>

      {HOPS1.map((h) => <Wire key={h.to} hop={h} state={wireState(h.to, HOP1[1])} moving={moving(HOP1)} />)}
      {HOPS2.map((h) => <Wire key={h.to} hop={h} state={wireState(h.to, HOP2[1])} moving={moving(HOP2)} />)}

      <Module id="jetson" title="Jetson" kind="jetson" state={states.jetson} passed={!settled} />
      <Module id="rpiR" title="RPi" sub="후방" kind="rpi" state={states.rpiR} passed={!settled} />
      <Module id="rpiF" title="RPi" sub="전방" kind="rpi" state={states.rpiF} passed={!settled} />
      {ARDUINOS.map((arduino) => (
        <Module key={arduino.key} id={arduino.key} title="Arduino" sub={arduino.name} kind="arduino" state={states[arduino.key]} passed={!settled} />
      ))}
    </svg>
  )
}

// 시연 모드: Operation Web 없이 정책 → Kill Switch 과정을 반복 재생한다.
// 주소 끝에 `?demo`를 붙이거나, 파일 하나로 묶은 시연용 HTML(window.RC_DISPLAY_DEMO = true)에서 켜진다.
const isDemo = () => Boolean((window as { RC_DISPLAY_DEMO?: boolean }).RC_DISPLAY_DEMO) || new URLSearchParams(window.location.search).has('demo')

const DEMO_ACK = 7100 // 실제 RC카 응답 시간(측정값)과 비슷하게 맞춘다
const DEMO_SCRIPT: [number, (id: number) => DisplayMessage][] = [
  [1000, (id) => ({ type: 'start', id, event: 'policy', live: true })],
  [1000 + DEMO_ACK, (id) => ({ type: 'finish', id, ok: true, acks: ['ACK PRODUCT_ON_FRONT', 'ACK PRODUCT_ON_FRONT', 'ACK PRODUCT_ON_REAR', 'ACK PRODUCT_ON_REAR'] })],
  [13000, (id) => ({ type: 'start', id: id + 1, event: 'kill', live: true })],
  [13000 + DEMO_ACK, (id) => ({ type: 'finish', id: id + 1, ok: true, acks: ['ACK KILL_ON_FRONT', 'ACK KILL_ON_FRONT', 'ACK KILL_ON_REAR', 'ACK KILL_ON_REAR'] })],
  [25000, () => ({ type: 'idle' })],
]
const DEMO_LOOP = 28000

const playDemo = (receive: (data: DisplayMessage) => void) => {
  let timers: number[] = []
  let round = 0
  const play = () => {
    const id = round * 2 + 1
    round += 1
    timers = DEMO_SCRIPT.map(([at, make]) => window.setTimeout(() => receive(make(id)), at))
    timers.push(window.setTimeout(play, DEMO_LOOP))
  }
  play()
  return () => timers.forEach((timer) => window.clearTimeout(timer))
}

export default function DisplayApp() {
  const [run, setRun] = useState<Run | null>(null)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    // 받은 메시지로 화면 상태를 바꾼다. 실제 디스플레이에 붙일 때는 이 함수에 메시지를 넘기는 통로만 바꾸면 된다.
    const receive = (data: DisplayMessage) => {
      if (data.type === 'start') {
        const at = Date.now()
        setNow(at)
        setRun({ id: data.id, event: data.event, live: data.live, startedAt: at })
      } else if (data.type === 'idle') setRun(null)
      else if (data.type === 'finish') setRun((current) => (current && current.id === data.id ? { ...current, finish: data } : current))
    }
    if (isDemo()) return playDemo(receive)
    if (typeof BroadcastChannel === 'undefined') return
    const channel = new BroadcastChannel(DISPLAY_CHANNEL)
    channel.onmessage = (message: MessageEvent<DisplayMessage>) => receive(message.data)
    channel.postMessage({ type: 'ready' } satisfies DisplayMessage)
    return () => channel.close()
  }, [])

  const elapsed = run ? Math.max(0, now - run.startedAt) : 0
  const settled = !run || Boolean(run.finish) || (!run.live && elapsed >= MOCK_ACK)
  // 진행 중에는 화면 주사율에 맞춰 다시 그려 점이 부드럽게 움직이게 한다.
  useEffect(() => {
    if (settled) return
    let frame = 0
    const tick = () => { setNow(Date.now()); frame = requestAnimationFrame(tick) }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [settled])

  const states = evaluate(run, elapsed)
  const info = run ? EVENT_INFO[run.event] : null
  const values = Object.values(states)
  const failed = Boolean(run?.finish && !run.finish.ok)
  const partial = Boolean(run?.finish?.ok && values.some((state) => state === 'fail'))
  const done = Boolean(run && settled && !failed && !partial)

  let title = 'RC카 연동 대기 중'
  let stage = 'Operation Web에서 정책 배포나 Kill Switch 요청이 들어오면 신호 전달 과정을 보여 줍니다'
  if (run && info) {
    title = failed ? `${info.name} 전달 실패` : partial ? `${info.name} 일부 전달 실패` : done ? `${info.name} 적용 완료` : `${info.name} 수신 중`
    stage = failed ? (run.finish && !run.finish.ok ? run.finish.message : '')
      : partial ? '일부 모듈에서 응답(ACK)이 없습니다'
      : done ? `모든 모듈이 응답했습니다 · LED ${info.led} 점등`
      : elapsed > SLOW_MS ? '응답이 평소보다 오래 걸리고 있습니다'
      : elapsed < JETSON_END ? 'Jetson이 신호를 받고 있습니다'
      : elapsed < RPI_END ? 'RPi로 신호를 전달하고 있습니다'
      : elapsed < HOP2[1] ? 'Arduino로 신호를 전달하고 있습니다'
      : 'Arduino의 응답(ACK)을 기다리고 있습니다'
  }

  const tone = !run ? 'idle' : failed || partial ? 'bad' : done ? 'ok' : 'run'
  // 오른쪽 위 단계 표시. 실패하면 응답을 확인하는 단계(서버에 닿지 않았으면 첫 단계)를 실패로 표시한다.
  const current = !run ? -1 : done ? STEPS.length : failed || partial ? (run.finish && !run.finish.ok && !run.finish.reachable ? 0 : 3)
    : elapsed < JETSON_END ? 0 : elapsed < RPI_END ? 1 : elapsed < HOP2[1] ? 2 : 3
  return (
    <main className={`dp ${tone}`} style={{ '--done': info?.color ?? '#3ecf6e' } as CSSProperties}>
      <header className="dp-head">
        <div>
          <p className="dp-kicker">
            <span className="dp-live" aria-hidden="true" />
            {run ? (run.live ? 'RC카 연동' : 'RC카 미연동 시연') : 'Feature Platform · RC카'}
          </p>
          <h1>{title}</h1>
          <p className="dp-stage" role="status">{stage}</p>
        </div>
        <ol className="dp-steps" aria-label="진행 단계">
          {STEPS.map((step, index) => (
            <li key={step} className={index < current ? 'done' : index === current ? (tone === 'bad' ? 'bad' : 'now') : ''}>
              <span>{String(index + 1).padStart(2, '0')}</span>{step}
            </li>
          ))}
        </ol>
      </header>
      <section className="dp-stage-area">
        <Car run={run} elapsed={elapsed} states={states} />
      </section>
    </main>
  )
}
