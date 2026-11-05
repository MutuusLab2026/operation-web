import { useEffect, useState, type ReactNode } from 'react'

// 마스터 계정에만 보이는 기준정보 메뉴(메타시스템 진입점).
// Registry·Topology의 기준정보(승인 거버넌스·속성 포함)를 바꾸거나 데이터셋 속성 필드를 DA에게 수정 요청하는 곳으로 쓴다.
// 아직 연결된 화면이 없어 항목을 누르면 메뉴만 닫힌다.
const Svg = ({ children }: { children: ReactNode }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
)

const MENUS: { key: string; label: string; icon: ReactNode }[] = [
  {
    key: 'registry-reference',
    label: 'Registry 기준정보',
    icon: <Svg><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" /></Svg>,
  },
  {
    key: 'topology-reference',
    label: 'Topology 기준정보',
    icon: <Svg><circle cx="12" cy="5" r="2.2" /><circle cx="5" cy="18" r="2.2" /><circle cx="19" cy="18" r="2.2" /><path d="M12 7.2v4.3M12 11.5 6.2 16M12 11.5l5.8 4.5" /></Svg>,
  },
]

export function MasterFloatingMenu() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      {open && <div className="mfm-scrim" aria-hidden="true" onClick={() => setOpen(false)} />}
      <div className="mfm" role="group" aria-label="기준정보 메뉴">
        {open && (
          <ul className="mfm-list">
            {MENUS.map((menu) => (
              <li key={menu.key}>
                <span className="mfm-label">{menu.label}</span>
                <button type="button" className="mfm-item" aria-label={menu.label} onClick={() => setOpen(false)}>{menu.icon}</button>
              </li>
            ))}
          </ul>
        )}
        <button type="button" className="mfm-fab" aria-expanded={open} aria-label={open ? '기준정보 메뉴 닫기' : '기준정보 메뉴 열기'} onClick={() => setOpen((value) => !value)}>
          {open
            ? <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
            : <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10" /><circle cx="16" cy="7" r="2" /><circle cx="8" cy="17" r="2" /></svg>}
        </button>
      </div>
    </>
  )
}
