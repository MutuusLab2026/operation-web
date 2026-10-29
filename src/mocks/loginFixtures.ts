import type { RoleKey } from '../domain/navigation'

// 시연용 로그인 계정. 실제 인증 체계는 만들지 않고, 사번과 공통 시연 비밀번호로 어느 역할(계정)로 들어가는지만 정한다.
// 계정의 이름·팀은 mocks/userFixtures.ts의 같은 역할 값을 쓴다. 임시 마스터 계정은 로그인 대상이 아니다(설정 메뉴에서만 전환).
export const DEMO_LOGIN_PASSWORD = '1234'

export const LOGIN_ACCOUNTS: { employeeNo: string; role: RoleKey }[] = [
  { employeeNo: '10000001', role: 'feature' },
  { employeeNo: '10000002', role: 'product' },
  { employeeNo: '10000003', role: 'approver' },
  { employeeNo: '10000004', role: 'policy' },
  { employeeNo: '10000005', role: 'kill' },
  { employeeNo: '10000006', role: 'ab' },
  { employeeNo: '10000007', role: 'variant' },
]
