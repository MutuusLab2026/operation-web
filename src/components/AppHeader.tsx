import { useEffect, useRef, useState } from 'react'

export type MenuKey = 'registry' | 'bom' | 'catalog' | 'policy' | 'kill' | 'ab'

const MENUS: { key: MenuKey; label: string; disabled?: boolean }[] = [
  { key: 'registry', label: 'Registry' },
  { key: 'bom', label: 'BOM' },
  { key: 'catalog', label: 'Catalog' },
  { key: 'policy', label: 'Policy' },
  { key: 'kill', label: 'Kill Switch' },
  { key: 'ab', label: 'A/B Test' },
]

export default function AppHeader({ active, onSelect, onResetDemo, onOpenRcSettings, onOpenUnleash, onOpenApproval, onReleaseDemoCatalog, onConfirmDemoBaseline, userLabel = '김현대책임연구원' }: {
  active: MenuKey | null
  onSelect: (key: MenuKey) => void
  onResetDemo: () => void
  onOpenRcSettings: () => void
  onOpenUnleash: () => void // A/B Test 정책을 저장하는 Unleash의 원본 관리 화면
  onOpenApproval: () => void // MY APPROVAL 화면(헤더 메뉴에 넣기 전 임시 연결)
  onConfirmDemoBaseline: () => void // 시연용 백도어: 시연 중 정의 승인한 Feature의 Baseline 확정(BOM 반영)
  onReleaseDemoCatalog: () => void // 시연용 백도어: 시연 상품(Beginner Care Pass 1회 체험)을 APPROVED → RELEASED로 전환
  userLabel?: string // 상단에 보이는 사용자(이름과 직급). 승인 화면에서는 그 Feature의 승인자로 바꿔 보여 준다
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  // 사용자 메뉴의 `설정`에 마우스를 올리면(또는 누르면) 하위 항목을 펼친다.
  const [settingsOpen, setSettingsOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const onDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) { setMenuOpen(false); setSettingsOpen(false) }
    }
    window.addEventListener('mousedown', onDown)
    return () => window.removeEventListener('mousedown', onDown)
  }, [menuOpen])
  const pick = (action: () => void) => { setMenuOpen(false); setSettingsOpen(false); action() }

  return (
    <header className="fp-nav">
      <button type="button" className="fp-logo" onClick={() => onSelect('registry')}>Feature Platform</button>
      <nav className="fp-gnb" aria-label="주 메뉴">
        {MENUS.map((menu) => (
          <button
            type="button"
            key={menu.key}
            className={menu.key === active ? 'on' : ''}
            disabled={menu.disabled}
            title={menu.disabled ? 'Figma 화면이 없어 아직 제공하지 않습니다.' : undefined}
            onClick={() => onSelect(menu.key)}
          >
            {menu.label}
          </button>
        ))}
      </nav>
      <div ref={wrapRef} style={{ position: 'relative' }}>
        <button type="button" className="fp-user" aria-haspopup="menu" aria-expanded={menuOpen} onClick={() => { setMenuOpen((current) => !current); setSettingsOpen(false) }}>
          <span className="fp-avatar" aria-hidden>{userLabel.slice(0, 1)}</span>
          <span className="fp-user-text">
            <span className="fp-user-name" style={{ display: 'block' }}>{userLabel}</span>
            <span className="fp-user-team" style={{ display: 'block' }}>상품 기획팀</span>
          </span>
          <span aria-hidden>⌄</span>
        </button>
        {menuOpen && (
          <div className="fp-user-menu" role="menu">
            <div className="fp-submenu-wrap" onMouseEnter={() => setSettingsOpen(true)} onMouseLeave={() => setSettingsOpen(false)}>
              <button type="button" role="menuitem" aria-haspopup="menu" aria-expanded={settingsOpen} className={`fp-submenu-trigger${settingsOpen ? ' on' : ''}`} onClick={() => setSettingsOpen((current) => !current)}>
                <span>설정</span><span aria-hidden>›</span>
              </button>
              {settingsOpen && (
                <div className="fp-user-menu fp-submenu" role="menu" aria-label="설정">
                  <button type="button" role="menuitem" onClick={() => pick(onResetDemo)}>데모 초기화</button>
                  <button type="button" role="menuitem" onClick={() => pick(onOpenRcSettings)}>RC카 연결 설정</button>
                  <button type="button" role="menuitem" onClick={() => pick(onOpenUnleash)}>Unleash 관리 화면</button>
                </div>
              )}
            </div>
            <button type="button" role="menuitem" onClick={() => pick(onOpenApproval)}>승인 마스터 바로가기</button>
            <button type="button" role="menuitem" onClick={() => pick(onConfirmDemoBaseline)}>시연 Feature Baseline 확정</button>
            <button type="button" role="menuitem" onClick={() => pick(onReleaseDemoCatalog)}>시연 상품 출시 전환</button>
          </div>
        )}
      </div>
    </header>
  )
}
