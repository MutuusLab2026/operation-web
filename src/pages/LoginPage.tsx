import { useState, type FormEvent, type KeyboardEvent } from 'react'
import { DEMO_PASSWORD, login, loginSuggestions } from '../adapters/loginAdapter'
import type { RoleKey } from '../domain/navigation'
import '../styles/login.css'

// 로그인 화면(2026-10-29 전달 이미지). 왼쪽은 사진, 오른쪽은 사번·비밀번호 입력.
// 오류는 입력칸 아래 붉은 문구로 보이고, 입력을 고치면 사라진다. `비밀번호 찾기`·`권한요청하기`는 시연에서 쓰지 않는다.
// 사번 칸은 누르면 시연 계정이 `10000001 (김피처)`로 목록에 뜬다(셰브론 없이 저장된 입력값처럼). 고르면 시연 비밀번호도 채운다.
export default function LoginPage({ onLogin }: { onLogin: (role: RoleKey) => void }) {
  const [employeeNo, setEmployeeNo] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<{ field: 'employeeNo' | 'password'; message: string } | null>(null)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)

  // 입력한 글자(사번 앞부분·이름)로 거른다.
  const keyword = employeeNo.trim().split(/[\s(]/)[0]
  const suggestions = loginSuggestions()
    .filter((entry) => !keyword || entry.employeeNo.startsWith(keyword) || entry.name.includes(keyword))

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const result = login(employeeNo, password)
    if (result.ok) onLogin(result.role)
    else setError({ field: result.field, message: result.message })
  }

  const pick = (entry: { employeeNo: string; name: string }) => {
    setEmployeeNo(`${entry.employeeNo} (${entry.name})`)
    setPassword(DEMO_PASSWORD)
    setError(null)
    setOpen(false)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') setOpen(false)
    if (!open || !suggestions.length) return
    if (event.key === 'ArrowDown') { event.preventDefault(); setActive((current) => (current + 1) % suggestions.length) }
    if (event.key === 'ArrowUp') { event.preventDefault(); setActive((current) => (current - 1 + suggestions.length) % suggestions.length) }
    if (event.key === 'Enter') { event.preventDefault(); pick(suggestions[Math.min(active, suggestions.length - 1)]) }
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
          <div className={`lg-field lg-employee${errorOn('employeeNo') ? ' has-error' : ''}`}>
            <span className="lg-label">사번</span>
            <input
              value={employeeNo}
              aria-label="사번"
              aria-autocomplete="list"
              aria-expanded={open}
              autoComplete="off"
              autoFocus
              placeholder="사번을 입력해주세요"
              onFocus={() => { setOpen(true); setActive(0) }}
              onClick={() => setOpen(true)}
              onBlur={() => setOpen(false)}
              onKeyDown={onKeyDown}
              onChange={(event) => { setEmployeeNo(event.target.value); setError(null); setOpen(true); setActive(0) }}
            />
            {open && suggestions.length > 0 && (
              <ul className="lg-suggest" role="listbox" aria-label="시연 계정">
                {suggestions.map((entry, index) => (
                  <li
                    key={entry.employeeNo}
                    role="option"
                    aria-selected={index === active}
                    className={index === active ? 'on' : ''}
                    onMouseDown={(event) => { event.preventDefault(); pick(entry) }}
                    onMouseEnter={() => setActive(index)}
                  >
                    {entry.employeeNo} ({entry.name})
                  </li>
                ))}
              </ul>
            )}
            {errorOn('employeeNo') && <span className="lg-error" role="alert">{errorOn('employeeNo')}</span>}
          </div>
          <label className={`lg-field${errorOn('password') ? ' has-error' : ''}`}>
            <span className="lg-label">비밀번호</span>
            {/* 시연용 로그인이라 브라우저(Chrome)의 비밀번호 저장·유출 경고가 뜨지 않도록 password 입력 대신 글자만 가린 입력으로 둔다. */}
            <input
              type="text"
              className="lg-secret"
              value={password}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              data-lpignore="true"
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
