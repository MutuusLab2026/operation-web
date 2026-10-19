import { nowText } from '../domain/demoClock'
import type { Requirement } from '../domain/requirement'
import { almRequirements } from '../mocks/requirementFixtures'

// ALM(요구관리) 연동 adapter. 지금은 실제 연동 없이 웹 안의 시연용 데이터만 조회한다(통신 없음).
// 실제 연동(사양서 IF-01: 동기 조회 + 변경 이벤트, OAuth 2.0 클라이언트 자격증명 + mTLS)은 브라우저에서 직접 할 수 없으므로
// Control Plane 서버 API를 거쳐 ALM을 조회하고 연결(reqLink)을 등록하는 구현으로 이 파일만 바꾼다.
export type RequirementSearchResult = { rows: Requirement[]; syncedAt: string }

// 조회처럼 보이도록 잠시 기다린다(같은 입력에 같은 결과).
const MOCK_DELAY_MS = 700

export const searchAlmRequirements = (query: string): Promise<RequirementSearchResult> => new Promise((resolve) => {
  window.setTimeout(() => {
    const text = query.trim().toLowerCase()
    const rows = almRequirements.filter((requirement) => !text || `${requirement.id} ${requirement.title}`.toLowerCase().includes(text))
    resolve({ rows, syncedAt: nowText() })
  }, MOCK_DELAY_MS)
})

// 이미 받아 둔 요구 정보(상세 화면·Gate 판정 표시용)
export const findAlmRequirement = (id: string) => almRequirements.find((requirement) => requirement.id === id)
