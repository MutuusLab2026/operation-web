import { BomLink, Notice } from '../components/ui'
import type { Catalog } from '../domain/catalog'
import { buildRecentApprovals, type RecentApproval } from '../domain/approvalHistory'

const KIND_LABEL = { FEAT: 'Feature', CAT: 'Catalog' } as const
const TYPE_LABEL = { LIFECYCLE: 'Lifecycle', BOM: 'BOM' } as const

export function AuditHistoryPage({ catalogs, approvedInDemo, notice, onCloseNotice }: {
  catalogs: Catalog[]
  approvedInDemo: RecentApproval[]
  notice: string
  onCloseNotice: () => void
}) {
  const rows = buildRecentApprovals(catalogs, approvedInDemo)
    .slice()
    .sort((left, right) => right.date.localeCompare(left.date))
  const featureCount = rows.filter((row) => row.kind === 'FEAT' && row.type === 'LIFECYCLE').length
  const catalogCount = rows.filter((row) => row.kind === 'CAT').length
  const bomCount = rows.filter((row) => row.type === 'BOM').length

  return (
    <main className="fp-main ma-main">
      <Notice message={notice} onClose={onCloseNotice} />
      <div className="audit-head">
        <div>
          <h1 className="fp-detail-id">History &amp; Audit</h1>
          <p className="fp-detail-desc">승인·BOM 발급·Lifecycle 변경 이력을 조회합니다.</p>
        </div>
      </div>
      <div className="audit-summary" aria-label="감사 이력 요약">
        <div><span>전체 이력</span><b>{rows.length}</b></div>
        <div><span>Feature 승인</span><b>{featureCount}</b></div>
        <div><span>Catalog 승인</span><b>{catalogCount}</b></div>
        <div><span>BOM 발급</span><b>{bomCount}</b></div>
      </div>
      <section className="ma-recent" aria-label="감사 이력 목록">
        {rows.length ? (
          <table className="ma-recent-table">
            <thead>
              <tr><th colSpan={2}>대상</th><th>버전</th><th>BOM ID</th><th>처리</th><th>Status</th><th>일시</th><th>Owner</th></tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={`${row.type}-${row.kind}-${row.id}-${row.version}-${index}`}>
                  <td className="ma-recent-id"><span className={`ma-kind ${row.kind.toLowerCase()}`}>{KIND_LABEL[row.kind]}</span><b>{row.id}</b></td>
                  <td className="ma-recent-name">{row.name}</td>
                  <td><span className="ma-ver lg">v {row.version}</span></td>
                  <td>{row.baselineId.startsWith('BL-') ? <BomLink baselineId={row.baselineId}>{row.baselineId}</BomLink> : '-'}</td>
                  <td><span className={`ma-step ${row.type.toLowerCase()}`}>{TYPE_LABEL[row.type]} 승인</span></td>
                  <td className="ma-status">{row.type === 'BOM' ? 'BOM 등록' : row.status}</td>
                  <td>{row.date}</td>
                  <td>{row.owner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : <div className="fp-empty">표시할 감사 이력이 없습니다.</div>}
      </section>
    </main>
  )
}
