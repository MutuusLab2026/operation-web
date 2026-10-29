import { useState } from 'react'
import { Modal } from './ui'
import '../styles/approvalDecision.css'

// 승인 확인 창의 `승인 사유`(선택): 승인자가 남기는 사유로 RECENT APPROVAL에 같이 보인다(사양서 표 12 승인 사유).
export function ApprovalReasonField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <label className="ad-reason">
      <span>승인 사유 <small>(선택)</small></span>
      <textarea value={value} maxLength={200} rows={2} placeholder="승인 근거를 남기려면 입력하세요" onChange={(event) => onChange(event.target.value)} />
    </label>
  )
}

// 반려: 반려 사유를 입력해야 확인할 수 있다(사양서 표 21: 승인 또는 반려, 반려 사유 기록).
export function RejectModal({ subject, initialReason = '', onClose, onConfirm }: { subject: string; initialReason?: string; onClose: () => void; onConfirm: (reason: string) => void }) {
  const [reason, setReason] = useState(initialReason)
  const trimmed = reason.trim()
  return (
    <Modal title="반려" small onClose={onClose}>
      <div className="ad-reject">
        <p><b>{subject}</b>을(를) 반려합니다. 작성자에게 사유가 전달되고, 작성자가 수정한 뒤 다시 요청할 수 있습니다.</p>
        <label className="ad-reason">
          <span>반려 사유 <small>(필수)</small></span>
          <textarea value={reason} maxLength={200} rows={3} autoFocus placeholder="보완이 필요한 내용을 입력하세요" onChange={(event) => setReason(event.target.value)} />
        </label>
        <div className="ad-actions">
          <button type="button" className="ad-btn" onClick={onClose}>취소</button>
          <button type="button" className="ad-btn danger" disabled={!trimmed} onClick={() => onConfirm(trimmed)}>반려</button>
        </div>
      </div>
    </Modal>
  )
}
