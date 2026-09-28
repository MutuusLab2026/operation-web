import { demoAdapter } from './adapters/demoAdapter'

function App() {
  const resetDemo = async () => {
    await demoAdapter.reset()
    window.location.reload()
  }

  return (
    <main className="app-shell">
      <header className="top-bar">
        <div>
          <p className="eyebrow">Feature Platform PoC</p>
          <h1>Operation Web</h1>
        </div>
        <span className="mode-badge">Mock 모드</span>
      </header>

      <section className="welcome-card" aria-labelledby="setup-title">
        <p className="section-label">개발 환경 준비 완료</p>
        <h2 id="setup-title">시나리오 화면을 구현할 준비가 되었습니다.</h2>
        <p>
          다음 단계에서 데이터셋 v0.7.4와 Figma를 기준으로 Feature 제어 Scene 1을
          구현합니다.
        </p>
        <div className="source-list">
          <span>시나리오 v0.7</span>
          <span>데이터셋 v0.7.4</span>
          <span>Figma SVG</span>
        </div>
        <button type="button" onClick={resetDemo}>
          데모 초기화
        </button>
      </section>
    </main>
  )
}

export default App
