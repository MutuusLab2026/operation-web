// MY APPROVAL 화면(2026-10-16 전달 이미지) 시연 값.
// - `NEW APPROVAL` 카드는 시연 중 실제로 승인 요청을 보낸 Feature·상품만 쓰므로(App의 `requested`) 여기에 두지 않는다.
// - `RECENT APPROVAL`: 이미지의 구성(Catalog·Feature 섞임)대로 데이터셋의 RELEASED Catalog·Feature를 골랐다.
//   데이터셋에 승인일이 없어 날짜는 시연용 값이고, 화면에서는 오늘이 가장 최근이 되도록 옮긴다(MyApprovalPage).
// - `WEEKLY APPROVAL`: 데이터셋에 주간 승인 건수가 없어 이미지 값을 쓴다(이번주 Feature는 시연 중 승인한 건수만큼 더한다).
//   주차 라벨은 오늘이 마지막 날인 최근 7일과 그 전 7일로 계산한다.
// - 승인하기의 Gate Record: Control Plane 사양서 v0.2 기준 정의 승인 Gate(G1 Feature·G2 Requirement·G3 Variant)를
//   mocks/gateRecordFixtures.ts에서 데이터셋 Gate Record로 보여 준다.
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
  { feature: 33, catalog: 17 },
  { feature: 18, catalog: 24 },
]

// MY APPROVAL·승인하기 화면에서 상단에 보이는 사용자(승인자). 요청자(김피처·김상품)와 구분하려고 이 화면들에서만 바꿔 보여 준다
