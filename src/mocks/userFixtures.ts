import type { RoleKey } from '../domain/navigation'

// 화면(메뉴)별 로그인 사용자. 상단 프로필과 승인 화면의 요청자·Owner가 같은 값을 쓰도록 한곳에 둔다.
// role: 사양서상 역할. Gate 판정 근거 등록처럼 역할이 정해진 작업을 이 값과 대조한다.
export type UserPersona = { name: string; team: string; color: string; role?: string; master?: boolean }

export const FEATURE_USER: UserPersona = { name: '김피처 책임연구원', team: 'ADAS상품기획팀', color: '#1d4ed8', role: 'Feature 작성자' }
export const VARIANT_USER: UserPersona = { name: '이사양 책임연구원', team: '차량사양팀', color: '#0e7490', role: '차량 사양 담당자' }
export const PRODUCT_USER: UserPersona = { name: '김상품 책임연구원', team: '선행상품기획팀', color: '#7c3aed' }
export const POLICY_USER: UserPersona = { name: '김정책 책임연구원', team: '플랫폼운영팀', color: '#0f766e' }
export const KILL_USER: UserPersona = { name: '김긴급 책임연구원', team: '플랫폼운영팀', color: '#dc2626' }
export const AB_USER: UserPersona = { name: '김운영 책임연구원', team: 'UX/CX팀', color: '#d97706' }
export const APPROVER_USER: UserPersona = { name: '박승인 책임연구원', team: '상품 기획팀', color: '#111827', role: '승인자' }
// 데모 확인용 임시 마스터 계정. 설정 > 계정 변경 목록의 맨 아래에 있다(운영자 요청 2026-11-16).
export const MASTER_USER: UserPersona = { name: '마스터 관리자', team: '플랫폼관리팀', color: '#be185d', role: '게이트 마스터', master: true }

// 설정 > 계정 변경 메뉴에 보여 줄 계정 목록과 순서(마스터 관리자 포함).
export const USER_ACCOUNTS: { role: RoleKey; persona: UserPersona }[] = [
  { role: 'feature', persona: FEATURE_USER },
  { role: 'variant', persona: VARIANT_USER },
  { role: 'product', persona: PRODUCT_USER },
  { role: 'approver', persona: APPROVER_USER },
  { role: 'policy', persona: POLICY_USER },
  { role: 'kill', persona: KILL_USER },
  { role: 'ab', persona: AB_USER },
  { role: 'master', persona: MASTER_USER },
]

export const PERSONA_BY_ROLE = Object.fromEntries(USER_ACCOUNTS.map(({ role, persona }) => [role, persona])) as Record<RoleKey, UserPersona>
