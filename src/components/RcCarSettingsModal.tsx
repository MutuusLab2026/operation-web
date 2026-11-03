import { useState } from 'react'
import { createHttpRcCarAdapter } from '../adapters/httpRcCarAdapter'
import { DEFAULT_RC_ENDPOINT, parseRcAddress, reportRcResult, setRcEndpoint, useRcCar, useRcLink } from '../adapters/rcCarAdapter'
import { parseIviAddress, setIviEndpoint, useIviEndpoint } from '../adapters/iviTriggerAdapter'
import type { RcLink } from '../adapters/rcCarAdapter'
import { Modal } from './ui'

const toInput = (endpoint: string) => endpoint.replace(/^https?:\/\//, '').replace(/\/event$/, '')

const statusText = (link: RcLink, endpoint: string) => {
  if (link === 'off') return '연동 꺼짐 (RC카에 보내지 않습니다)'
  if (link === 'connected') return `연결됨 · ${toInput(endpoint)}`
  if (link === 'error') return `연동 켜짐, 이벤트 실패 · ${toInput(endpoint)} (서버는 응답하지만 LED 이벤트가 처리되지 않았습니다. 연결 확인을 누르거나 다음 이벤트가 성공하면 연결됨으로 바뀝니다)`
  if (link === 'unreachable') return `연동 켜짐, 연결 안 됨 · ${toInput(endpoint)} (5초마다 다시 확인합니다)`
  return `연동 켜짐, 확인 중… · ${toInput(endpoint)}`
}

// Wi-Fi(핫스팟) 환경이 바뀌었을 때 Jetson IP를 다시 입력하는 도움말 팝업.
export default function RcCarSettingsModal({ onClose }: { onClose: () => void }) {
  const rc = useRcCar()
  const link = useRcLink()
  const [text, setText] = useState(toInput(rc.enabled ? rc.endpoint : DEFAULT_RC_ENDPOINT))
  const [testing, setTesting] = useState(false)
  const [testResult, setTestResult] = useState<{ ok: boolean; message: string } | null>(null)
  const endpoint = parseRcAddress(text)
  const invalid = text.trim() !== '' && !endpoint

  const test = async () => {
    if (!endpoint) return
    setTesting(true)
    setTestResult(null)
    const result = await createHttpRcCarAdapter(endpoint).send('reset')
    reportRcResult(result.ok, result.ok || result.reachable, endpoint)
    setTestResult(result.ok ? { ok: true, message: '연결됐습니다. RC카가 응답했습니다. (LED를 모두 껐습니다)' } : { ok: false, message: result.message })
    setTesting(false)
  }

  return (
    <Modal title="RC카 연결 설정" onClose={onClose} small>
      <div className="rc-set">
        <p className="rc-status">
          현재 <b className={link === 'connected' ? 'on' : link === 'unreachable' || link === 'error' ? 'bad' : ''}>{statusText(link, rc.endpoint)}</b>
        </p>

        <h3>Wi-Fi 환경이 달라졌다면 (예: 발표장 핫스팟)</h3>
        <ol>
          <li>발표 PC와 Jetson을 <b>같은 Wi-Fi(핫스팟)</b>에 연결합니다.</li>
          <li>Jetson 터미널에서 아래 명령어를 입력합니다.<code>hostname -I</code></li>
          <li>나온 <b>IPv4 주소</b>(예: <code>172.20.10.5</code>)를 아래에 입력하고 <b>완료</b>를 누릅니다. 여러 개가 나오면 발표 PC와 앞 세 자리가 같은 주소를 쓰세요.</li>
        </ol>

        <label className="rc-field">
          <span>Jetson IP (포트를 생략하면 8080)</span>
          <input className="fp-input" value={text} onChange={(event) => { setText(event.target.value); setTestResult(null) }} placeholder="예: 172.20.10.5" aria-label="Jetson IP" />
        </label>
        {invalid && <p className="rc-msg bad">주소 형식이 맞지 않습니다. 예: 172.20.10.5 또는 172.20.10.5:8080</p>}
        {testing && <p className="rc-msg" role="status">RC카에 확인하는 중… (최대 15초)</p>}
        {testResult && <p className={`rc-msg ${testResult.ok ? 'ok' : 'bad'}`} role="status">{testResult.message}</p>}

        <p className="rc-note"><b>연결 확인</b>은 RC카에 LED를 모두 끄는 <code>reset</code>을 한 번 보냅니다.</p>

        <IviAddressField />

        <div className="rc-actions">
          {rc.enabled && <button type="button" className="fp-btn light" onClick={() => { setRcEndpoint(null); onClose() }}>연동 끄기</button>}
          <button type="button" className="fp-btn light" disabled={!endpoint || testing} onClick={test}>연결 확인</button>
          <button type="button" className="fp-btn primary" disabled={!endpoint} onClick={() => { if (endpoint) { setRcEndpoint(endpoint); onClose() } }}>완료</button>
        </div>
      </div>
    </Modal>
  )
}

// 기능제어와 A/B 정책 요청을 모두 받을 IVI dispatcher 주소. RC카 연동과 따로 저장한다.
function IviAddressField() {
  const current = useIviEndpoint()
  const [text, setText] = useState(current.replace(/^http:\/\//, '').replace(/\/mock\/trigger$/, ''))
  const [saved, setSaved] = useState(false)
  const next = parseIviAddress(text)
  return (
    <>
      <h3>IVI Dispatcher 주소</h3>
      <label className="rc-field">
        <span>기능제어와 A/B 요청을 받는 통합 주소 (같은 PC면 127.0.0.1:4176)</span>
        <span className="rc-inline">
          <input className="fp-input" value={text} onChange={(event) => { setText(event.target.value); setSaved(false) }} placeholder="예: 127.0.0.1 또는 192.168.219.100" aria-label="IVI 서버 IP" />
          <button type="button" className="fp-btn light" disabled={!next || next === current} onClick={() => { if (next) { setIviEndpoint(next); setSaved(true) } }}>저장</button>
        </span>
      </label>
      {!next && text.trim() !== '' && <p className="rc-msg bad">주소 형식이 맞지 않습니다. 예: 127.0.0.1 또는 192.168.219.100:4176</p>}
      {saved && <p className="rc-msg ok" role="status">저장했습니다. {current}</p>}
    </>
  )
}

