import { useState, type FormEvent } from 'react'
import { login } from '../adapters/loginAdapter'
import type { RoleKey } from '../domain/navigation'
import '../styles/login.css'

// 로그인 화면(2026-10-29 전달 이미지). 왼쪽은 사진, 오른쪽은 사번·비밀번호 입력.
// 오류는 입력칸 아래 붉은 문구로 보이고, 입력을 고치면 사라진다. `비밀번호 찾기`·`권한요청하기`는 시연에서 쓰지 않는다.
export default function LoginPage({ onLogin }: { onLogin: (role: RoleKey) => void }) {
  const [employeeNo, setEmployeeNo] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<{ field: 'employeeNo' | 'password'; message: string } | null>(null)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const result = login(employeeNo, password)
    if (result.ok) onLogin(result.role)
    else setError({ field: result.field, message: result.message })
  }

  const errorOn = (field: 'employeeNo' | 'password') => (error?.field === field ? error.message : '')

  return (
    <main className="lg-page">
      <div className="lg-hero" role="img" aria-label="Feature Platform">
        <span className="lg-brand">Feature Platform</span>
      </div>
      <section className="lg-panel">
        <form className="lg-form" onSubmit={submit} noValidate>
          <h1>로그인</h1>
          <label className={`lg-field${errorOn('employeeNo') ? ' has-error' : ''}`}>
            <span className="lg-label">사번</span>
            <input
              value={employeeNo}
              autoComplete="username"
              autoFocus
              placeholder="사번을 입력해주세요"
              onChange={(event) => { setEmployeeNo(event.target.value); setError(null) }}
            />
            {errorOn('employeeNo') && <span className="lg-error" role="alert">{errorOn('employeeNo')}</span>}
          </label>
          <label className={`lg-field${errorOn('password') ? ' has-error' : ''}`}>
            <span className="lg-label">비밀번호</span>
            <input
              type="password"
              value={password}
              autoComplete="current-password"
              placeholder="비밀번호를 입력해주세요"
              onChange={(event) => { setPassword(event.target.value); setError(null) }}
            />
            {errorOn('password') && <span className="lg-error" role="alert">{errorOn('password')}</span>}
          </label>
          <div className="lg-find">
            <button type="button" disabled title="시연에서는 사용하지 않습니다.">비밀번호 찾기</button>
          </div>
          <button type="submit" className="lg-submit">로그인</button>
          <p className="lg-request">권한이 없으신가요? <button type="button" disabled title="시연에서는 사용하지 않습니다.">권한요청하기</button></p>
        </form>
      </section>
    </main>
  )
}
