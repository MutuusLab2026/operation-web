// 화면(메뉴)별 로그인 사용자. 상단 프로필과 승인 화면의 요청자·Owner가 같은 값을 쓰도록 한곳에 둔다.
// role: 사양서상 역할. Gate 판정 근거 등록처럼 역할이 정해진 작업을 이 값과 대조한다.
export type UserPersona = { name: string; team: string; color: string; role?: string }

export const FEATURE_USER: UserPersona = { name: '김피처 책임연구원', team: 'ADAS상품기획팀', color: '#1d4ed8', role: 'Feature 작성자' }
export const PRODUCT_USER: UserPersona = { name: '김상품 책임연구원', team: '선행상품기획팀', color: '#7c3aed' }
export const POLICY_USER: UserPersona = { name: '김정책 책임연구원', team: '플랫폼운영팀', color: '#0f766e' }
export const KILL_USER: UserPersona = { name: '김긴급 책임연구원', team: '플랫폼운영팀', color: '#dc2626' }
export const AB_USER: UserPersona = { name: '김운영 책임연구원', team: 'UX/CX팀', color: '#d97706' }
