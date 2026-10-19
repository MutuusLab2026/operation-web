// MY APPROVAL 화면(2026-10-16 전달 이미지) 시연 값.
// - `NEW APPROVAL` 카드는 Registry의 PROPOSED Feature(데이터셋 + 시연 중 등록)를 쓰므로 여기에 두지 않는다.
// - `RECENT APPROVAL`: 이미지의 구성(Catalog·Feature 섞임)대로 데이터셋의 RELEASED Catalog·Feature를 골랐다.
//   데이터셋에 승인일이 없어 날짜는 시연용 값이다.
// - `WEEKLY APPROVAL`: 데이터셋에 주간 승인 건수가 없어 이미지 값을 쓴다(이번주 Feature는 시연 중 승인한 건수만큼 더한다).
// - 승인하기의 Gate Record: Control Plane 사양서 v0.2 기준 정의 승인 Gate(G1 Feature·G2 Requirement·G3 Variant)와
//   Gate별 판정 근거 확인 역할(표 18). 데이터셋에 Feature별 판정일이 없어 날짜는 이미지 값을 쓴다.
export type ApprovalHistoryKey =
  | { kind: 'CAT'; id: string; date: string }
  | { kind: 'FEAT'; id: string; version: string; date: string }

export const approvalHistoryKeys: ApprovalHistoryKey[] = [
  { kind: 'CAT', id: 'CAT-00013', date: '2026-10-15' },
  { kind: 'CAT', id: 'CAT-00014', date: '2026-10-14' },
  { kind: 'FEAT', id: 'FEAT-00002', version: '1.6.0', date: '2026-10-14' },
  { kind: 'CAT', id: 'CAT-00002', date: '2026-10-13' },
  { kind: 'FEAT', id: 'FEAT-00005', version: '5.5.0', date: '2026-10-12' },
  { kind: 'CAT', id: 'CAT-00015', date: '2026-10-12' },
]

export const weeklyApprovals = [
  { label: '저번주', feature: 33, catalog: 17 },
  { label: '이번주', feature: 18, catalog: 24 },
]

export const APPROVAL_GATES = [
  // check: Gate에서 확인하는 항목(이전 승인 진행 모달과 같은 문구, Control Plane 사양서 표 17 요약)
  { id: 'G1', name: 'Feature Gate', date: '2026-10-13', role: 'Feature 정의 승인자', check: ['Feature ID 유일 여부', 'Owner 지정', '필수 속성 입력'] },
  { id: 'G2', name: 'Requirement Gate', date: '2026-10-13', role: '요구사항 검토 책임자', check: ['유효한 상위 요구사항(ALM) 최소 1건 연결'] },
  { id: 'G3', name: 'Variant Gate', date: '2026-10-14', role: '차량 사양 승인자', check: ['대상 차량 사양(UPG-VC)이 적용 가능 범위에 포함되는지'] },
]

// 시연 중 `APPROVED`를 누른 날(같은 입력에 같은 결과가 나오도록 고정)
export const APPROVAL_DATE = '2026-10-16'
export const REQUESTER_TEAM = '상품 기획팀'
// MY APPROVAL·승인하기 화면에서 상단에 보이는 사용자(승인자). 요청자(김현대)와 구분하려고 이 화면들에서만 바꿔 보여 준다
export const APPROVER_NAME = '박승인'
