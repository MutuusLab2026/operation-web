// Registry 상세 `승인 이력` 표의 한 줄: 보낸 승인 요청(정의 승인 또는 BOM 등록)과 그 처리 결과
export type ApprovalResultView = {
  type: 'LIFECYCLE' | 'BOM'
  title: string
  requester: string
  requestedAt: string
  approver: string
  decidedAt: string
  result: 'PENDING' | 'APPROVED' | 'REJECTED'
  reason: string
}
