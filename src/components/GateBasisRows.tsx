import { criterionLabel } from '../domain/gate'
import type { GateView } from '../mocks/gateRecordFixtures'

// Gate 카드 안의 판정 기준별 `기준 · 확인값 · 통과/미충족` 줄. 승인 화면과 Lifecycle history가 같은 모양을 쓴다.
export const GateBasisRows = ({ items }: { items: NonNullable<GateView['basisItems']> }) => (
  <div className="far-gate__rows">
    {items.map((basis, index) => {
      const value = basis.values?.length ? basis.values.join(', ') : basis.value || '-'
      const status = basis.pass ?? basis.warning ?? '-'
      const statusTone = basis.pass ? 'far-status--pass' : basis.warning ? 'far-status--fail' : 'far-status--muted'

      return (
        <div className="far-gate__row" key={`${basis.criterion}-${index}`}>
          <span className="far-gate__label">{criterionLabel(basis.criterion)}</span>
          <span className="far-gate__value">{value}</span>
          <span className={`far-gate__status far-status ${statusTone}`}>{status}</span>
        </div>
      )
    })}
  </div>
)
