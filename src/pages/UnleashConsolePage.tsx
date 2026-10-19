import { useEffect, useState } from 'react'

// A/B Test > Unleash 관리 화면: Unleash 원본 관리 화면을 그대로 넣어 보여 준다(관리자 확인용, Unleash 코드는 수정하지 않음).
// 우리 웹 서버가 `/unleash` 요청을 Unleash(기본 localhost:4242)로 넘기므로(vite.config.ts의 proxy) 같은 사이트처럼 열린다.
// Unleash는 `unleash/docker-compose.yml`로 띄운다.
const UNLEASH_PATH = '/unleash/'

type Status = 'checking' | 'ready' | 'down'

export function UnleashConsolePage() {
  const [status, setStatus] = useState<Status>('checking')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let alive = true
    fetch(`${UNLEASH_PATH}health`, { cache: 'no-store' })
      .then((response) => { if (alive) setStatus(response.ok ? 'ready' : 'down') })
      .catch(() => { if (alive) setStatus('down') })
    return () => { alive = false }
  }, [attempt])

  return (
    <main className="fp-main ab">
      {status === 'ready' && <iframe className="ab-frame" src={UNLEASH_PATH} title="Unleash A/B Test 관리" />}
      {status === 'checking' && <div className="ab-msg" role="status">Unleash에 연결하는 중…</div>}
      {status === 'down' && (
        <div className="ab-msg" role="alert">
          <b>Unleash 서버에 연결할 수 없습니다</b>
          <p>Docker를 켠 뒤 프로젝트 루트에 <code>.env</code>(<code>.env.example</code> 복사)를 만들고, <code>unleash</code> 폴더에서 아래 명령으로 Unleash를 띄우세요.</p>
          <code>docker compose --env-file ../.env up -d</code>
          <button type="button" className="fp-btn primary" onClick={() => { setStatus('checking'); setAttempt((count) => count + 1) }}>다시 연결</button>
        </div>
      )}
    </main>
  )
}
