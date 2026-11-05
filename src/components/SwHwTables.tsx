import type { CSSProperties } from 'react'
import { upgPartName } from '../mocks/figmaFixtures'

// Registry·BOM 상세와 Gate 작업공간의 Feature 속성이 같이 쓰는 SW/HW 탭과 표.
export type SwRow = { functionId: string; functionName: string; swId: string; swVersion: string; purpose?: string; controllerPartNo: string }
export type HwRow = { upgVc: string }
export type SwHwTab = 'SW' | 'HW'

export const SwHwTabBar = ({ tab, onChange, style }: { tab: SwHwTab; onChange: (tab: SwHwTab) => void; style?: CSSProperties }) => (
  <div className="fp-tabs sm" role="tablist" style={style}>
    {(['SW', 'HW'] as const).map((name) => (
      <button type="button" role="tab" aria-selected={tab === name} className={tab === name ? 'on' : ''} onClick={() => onChange(name)} key={name}>{name}</button>
    ))}
  </div>
)

export const SwTable = ({ rows }: { rows: SwRow[] }) => (
  <table className="fp-table compact">
    <thead><tr><th>Function ID</th><th>Function 명</th><th>SW ID</th><th>SW 버전</th><th>목적</th><th>제어기 P/NO</th></tr></thead>
    <tbody>
      {rows.length ? rows.map((row) => (
        <tr key={row.functionId}><td className="link">{row.functionId}</td><td>{row.functionName}</td><td>{row.swId}</td><td>{row.swVersion}</td><td>{row.purpose || '-'}</td><td>{row.controllerPartNo}</td></tr>
      )) : <tr><td colSpan={6}>연결된 SW가 없습니다.</td></tr>}
    </tbody>
  </table>
)

export const HwTable = ({ rows }: { rows: HwRow[] }) => (
  <table className="fp-table compact">
    <thead><tr><th>UPG VC</th><th>부품 명칭</th></tr></thead>
    <tbody>
      {rows.length ? rows.map((row) => <tr key={row.upgVc}><td>{row.upgVc}</td><td>{upgPartName(row.upgVc)}</td></tr>) : <tr><td colSpan={2}>연결된 VC가 없습니다.</td></tr>}
    </tbody>
  </table>
)
