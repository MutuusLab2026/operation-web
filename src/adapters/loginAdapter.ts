import type { RoleKey } from '../domain/navigation'
import { DEMO_LOGIN_PASSWORD, LOGIN_ACCOUNTS } from '../mocks/loginFixtures'
import { PERSONA_BY_ROLE } from '../mocks/userFixtures'

// 로그인 adapter. 지금은 시연 계정 목록만 확인한다(통신 없음).
// 실제 사내 인증(SSO 등)을 붙일 때는 이 파일만 바꾼다. 화면은 결과(성공 시 역할, 실패 시 안내 문구)만 쓴다.
export type LoginResult = { ok: true; role: RoleKey } | { ok: false; field: 'employeeNo' | 'password'; message: string }

// 사번 칸의 목록에 보이는 시연 계정(사번과 이름). 실제 인증을 붙이면 사번 자동완성은 쓰지 않는다.
export type LoginSuggestion = { employeeNo: string; name: string }
export const loginSuggestions = (): LoginSuggestion[] =>
  LOGIN_ACCOUNTS.map((account) => ({ employeeNo: account.employeeNo, name: PERSONA_BY_ROLE[account.role].name.replace(/ 책임연구원$/, '') }))
// 목록에서 계정을 고르면 채워 주는 시연 비밀번호
export const DEMO_PASSWORD = DEMO_LOGIN_PASSWORD

export const login = (employeeNo: string, password: string): LoginResult => {
  // `10000001 (김피처)`처럼 목록에서 고른 값이면 앞의 사번만 쓴다.
  const no = employeeNo.trim().split(/[\s(]/)[0]
  if (!no) return { ok: false, field: 'employeeNo', message: '사번을 입력해주세요.' }
  const account = LOGIN_ACCOUNTS.find((entry) => entry.employeeNo === no)
  // 없는 사번은 비밀번호를 비워 둬도 계정부터 알려 준다.
  if (!account) return { ok: false, field: 'password', message: '유효하지 않은 계정입니다.' }
  if (!password) return { ok: false, field: 'password', message: '비밀번호를 입력해주세요.' }
  if (password !== DEMO_LOGIN_PASSWORD) return { ok: false, field: 'password', message: '비밀번호가 올바르지 않습니다.' }
  return { ok: true, role: account.role }
}
