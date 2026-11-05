import { useState } from 'react'
import { Modal } from './ui'
import '../styles/approvalDecision.css'

// 승인 화면 오른쪽 아래 처리 카드(Lifecycle 승인·상품 승인·BOM 승인 공통): 사유 입력칸, 승인할 수 없는 이유, 반려·승인 버튼.
// 사유는 이 칸에 적는다. 반려는 사유가 있어야 하고(사양서 표 21: 반려 사유 기록), 승인 사유는 적으면 같이 남는다(표 12 승인 사유).
export function ApprovalDecisionPanel({ placeholder, blockedPlaceholder, blockers, canApprove, approveLabel = '승인', onApprove, onReject }: {
  placeholder: string // 승인할 수 있을 때 사유 칸의 안내 문구
  blockedPlaceholder?: string // 승인할 수 없을 때 사유 칸의 안내 문구(승인 조건)
  blockers: string[] // 승인할 수 없는 이유(붉은 줄)
  canApprove: boolean
  approveLabel?: string
  onApprove: (reason: string) => void
  onReject?: (reason: string) => void
}) {
  const [reason, setReason] = useState('')
  const [missing, setMissing] = useState(false)
  const blocked = blockers.length > 0
  const reject = () => {
    if (!reason.trim()) { setMissing(true); return }
    onReject?.(reason.trim())
  }
  return (
    <div className="dec-panel">
      <textarea
        value={reason}
        maxLength={200}
        placeholder={blocked && blockedPlaceholder ? blockedPlaceholder : placeholder}
        aria-label="사유"
        onChange={(event) => { setReason(event.target.value); setMissing(false) }}
      />
      {(blocked || missing) && (
        <ul className="dec-blockers" role="status">
          {blockers.map((line) => <li key={line}>{line}</li>)}
          {missing && <li>반려 사유를 입력해주세요.</li>}
        </ul>
      )}
      <div className="dec-panel-actions">
        {onReject && <button type="button" className="dec-panel-btn reject" onClick={reject}>반려</button>}
        <button type="button" className="dec-panel-btn approve" disabled={!canApprove} onClick={() => onApprove(reason.trim())}>{approveLabel}</button>
      </div>
    </div>
  )
}

// 반려 확인 창: 카드에 적은 사유를 보여 주고 확인하면 반려한다.
export function RejectConfirmModal({ subject, reason, onClose, onConfirm }: { subject: string; reason: string; onClose: () => void; onConfirm: () => void }) {
  return (
    <Modal title="반려" small onClose={onClose}>
      <div className="dec-reject">
        <p><b>{subject}</b> 요청을 반려합니다. 작성자에게 사유가 전달되고, 작성자가 수정한 뒤 다시 요청할 수 있습니다.</p>
        <p className="dec-reject-reason"><span>반려 사유</span>{reason}</p>
        <div className="dec-actions">
          <button type="button" className="dec-btn" onClick={onClose}>취소</button>
          <button type="button" className="dec-btn danger" onClick={onConfirm}>반려</button>
        </div>
      </div>
    </Modal>
  )
}
