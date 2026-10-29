import { useEffect, useRef, useState } from 'react'
import {
  NAV_GROUPS,
  ROLE_MENUS,
  canAccessMenu,
  groupOfMenu,
  isMenuDisabled,
  type MenuKey,
  type NavGroupKey,
  type RoleKey,
} from '../domain/navigation'
import { USER_ACCOUNTS, type UserPersona } from '../mocks/userFixtures'

export default function AppHeader({ active, role, persona, onSelect, onResetDemo, onOpenRcSettings, onOpenUnleash, onSwitchAccount, onToggleMaster, onLogout }: {
  active: MenuKey
  role: RoleKey
  persona: UserPersona
  onSelect: (key: MenuKey) => void
  onResetDemo: () => void
  onOpenRcSettings: () => void
  onOpenUnleash: () => void // A/B Test 정책을 저장하는 Unleash의 원본 관리 화면
  onSwitchAccount: (role: RoleKey) => void // 계정을 바꾸고 그 역할의 대표 화면으로 이동
  onToggleMaster: () => void // 데모 확인용 마스터 계정 전환(설정 하위)
  onLogout: () => void // 로그인 화면으로 돌아간다(시연 데이터는 유지)
}) {
  const accessibleMenus = ROLE_MENUS[role]
  const activeGroup = groupOfMenu(active)
  const [openGroup, setOpenGroup] = useState<NavGroupKey | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  // 사용자 메뉴의 `설정`에 마우스를 올리면(또는 누르면) 하위 항목을 펼친다.
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const userRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (navRef.current && !navRef.current.contains(target)) setOpenGroup(null)
      if (userRef.current && !userRef.current.contains(target)) { setMenuOpen(false); setSettingsOpen(false); setAccountOpen(false) }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpenGroup(null)
      setMenuOpen(false)
      setSettingsOpen(false)
      setAccountOpen(false)
    }
    window.addEventListener('mousedown', onDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const pickMenu = (key: MenuKey) => {
    setOpenGroup(null)
    onSelect(key)
  }
  const pickUserAction = (action: () => void) => {
    setMenuOpen(false)
    setSettingsOpen(false)
    setAccountOpen(false)
    action()
  }

  return (
    <header className="fp-nav">
      <button type="button" className="fp-logo" onClick={() => accessibleMenus[0] && onSelect(accessibleMenus[0])}>Feature Platform</button>
      <nav className="fp-gnb" aria-label="주 메뉴" ref={navRef}>
        {NAV_GROUPS.map((group) => {
          const items = group.items.filter((item) => canAccessMenu(role, item.key) || isMenuDisabled(item.key))
          // 데모에서 막아 둔 메뉴(회색)만 남는 그룹은 상위 탭부터 비활성으로 둔다.
          const blocked = !group.items.some((item) => canAccessMenu(role, item.key))
          const isOpen = openGroup === group.key
          return (
            <div className={`fp-gnb-group${isOpen ? ' open' : ''}`} key={group.key}>
              <button
                type="button"
                className={`fp-gnb-trigger${activeGroup === group.key ? ' on' : ''}`}
                disabled={blocked}
                title={blocked ? '현재 계정으로 접근할 수 없는 메뉴입니다.' : undefined}
                aria-haspopup="menu"
                aria-expanded={isOpen}
                onClick={() => setOpenGroup((current) => current === group.key ? null : group.key)}
              >
                {group.label}
              </button>
              {isOpen && !blocked && (
                <div className="fp-gnb-menu" role="menu" aria-label={group.label}>
                  {items.map((item) => (
                    <button
                      type="button"
                      role="menuitem"
                      key={item.key}
                      className={item.key === active ? 'on' : ''}
                      disabled={isMenuDisabled(item.key)}
                      onClick={() => pickMenu(item.key)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </nav>
      <div ref={userRef} style={{ position: 'relative' }}>
        <button type="button" className="fp-user" aria-haspopup="menu" aria-expanded={menuOpen} onClick={() => { setMenuOpen((current) => !current); setSettingsOpen(false); setAccountOpen(false) }}>
          <span className="fp-avatar" style={{ background: persona.color }} aria-hidden>{persona.name.slice(0, 1)}</span>
          <span className="fp-user-text">
            <span className="fp-user-name" style={{ display: 'block' }}>{persona.name}</span>
            <span className="fp-user-team" style={{ display: 'block' }}>{persona.team}</span>
          </span>
          <span className={`fp-user-caret${menuOpen ? ' open' : ''}`} aria-hidden>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9" /></svg>
          </span>
        </button>
        {menuOpen && (
          <div className="fp-user-menu" role="menu">
            <div className="fp-submenu-wrap" onMouseEnter={() => setSettingsOpen(true)} onMouseLeave={() => setSettingsOpen(false)}>
              <button type="button" role="menuitem" aria-haspopup="menu" aria-expanded={settingsOpen} className={`fp-submenu-trigger${settingsOpen ? ' on' : ''}`} onClick={() => setSettingsOpen((current) => !current)}>
                <span>설정</span><span aria-hidden>›</span>
              </button>
              {settingsOpen && (
                <div className="fp-user-menu fp-submenu" role="menu" aria-label="설정">
                  <button type="button" role="menuitem" onClick={() => pickUserAction(onResetDemo)}>데모 초기화</button>
                  <button type="button" role="menuitem" onClick={() => pickUserAction(onOpenRcSettings)}>RC카 연결 설정</button>
                  <button type="button" role="menuitem" onClick={() => pickUserAction(onOpenUnleash)}>Unleash 관리 화면</button>
                  <span className="fp-user-menu-line" aria-hidden />
                  <button type="button" role="menuitem" onClick={() => pickUserAction(onToggleMaster)}>
                    {role === 'master' ? '마스터 계정 해제' : '마스터 계정으로 전환'}
                  </button>
                </div>
              )}
            </div>
            <div className="fp-submenu-wrap" onMouseEnter={() => setAccountOpen(true)} onMouseLeave={() => setAccountOpen(false)}>
              <button type="button" role="menuitem" aria-haspopup="menu" aria-expanded={accountOpen} className={`fp-submenu-trigger${accountOpen ? ' on' : ''}`} onClick={() => setAccountOpen((current) => !current)}>
                <span>계정 변경</span><span aria-hidden>›</span>
              </button>
              {accountOpen && (
                <div className="fp-user-menu fp-submenu fp-accounts" role="menu" aria-label="계정 변경">
                  {USER_ACCOUNTS.map(({ role: accountRole, persona: account }) => (
                    <button
                      type="button"
                      role="menuitemradio"
                      aria-checked={accountRole === role}
                      key={accountRole}
                      className={accountRole === role ? 'current' : ''}
                      onClick={() => pickUserAction(() => onSwitchAccount(accountRole))}
                    >
                      <span className="fp-avatar" style={{ background: account.color }} aria-hidden>{account.name.slice(0, 1)}</span>
                      <span className="fp-account-text">
                        <b>{account.name}</b>
                        <span>{account.team}</span>
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <span className="fp-user-menu-line" aria-hidden />
            <button type="button" role="menuitem" onClick={() => pickUserAction(onLogout)}>로그아웃</button>
          </div>
        )}
      </div>
    </header>
  )
}
