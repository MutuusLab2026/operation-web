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
import { relativeTime, type AppNotification } from '../domain/notifications'
import { USER_ACCOUNTS, type UserPersona } from '../mocks/userFixtures'

export default function AppHeader({ active, role, persona, notifications, readNotificationIds, onCloseNotifications, onOpenNotification, onSelect, onResetDemo, onOpenRcSettings, onOpenUnleash, onSwitchAccount, onToggleMaster, onLogout }: {
  active: MenuKey
  role: RoleKey
  persona: UserPersona
  notifications: AppNotification[] // 지금 계정이 받은 알림(최근이 앞)
  readNotificationIds: string[]
  onCloseNotifications: () => void // 알림 패널을 닫을 때(읽음 처리)
  onOpenNotification: (notification: AppNotification) => void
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
  const [bellOpen, setBellOpen] = useState(false)
  const bellRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const userRef = useRef<HTMLDivElement>(null)

  const closeBell = () => {
    if (!bellOpen) return
    setBellOpen(false)
    onCloseNotifications()
  }
  const unread = notifications.some((entry) => !readNotificationIds.includes(entry.id))

  useEffect(() => {
    const onDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (navRef.current && !navRef.current.contains(target)) setOpenGroup(null)
      if (bellRef.current && !bellRef.current.contains(target)) closeBell()
      if (userRef.current && !userRef.current.contains(target)) { setMenuOpen(false); setSettingsOpen(false); setAccountOpen(false) }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpenGroup(null)
      setMenuOpen(false)
      setSettingsOpen(false)
      setAccountOpen(false)
      closeBell()
    }
    window.addEventListener('mousedown', onDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  })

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
      <div className="fp-right">
      <div ref={bellRef} className="fp-bell-wrap">
        <button type="button" className="fp-bell" aria-label={unread ? '알림 (읽지 않은 알림 있음)' : '알림'} aria-haspopup="dialog" aria-expanded={bellOpen} onClick={() => { if (bellOpen) closeBell(); else { setBellOpen(true); setMenuOpen(false); setSettingsOpen(false); setAccountOpen(false) } }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" /></svg>
          {unread && <span className="fp-bell-dot" aria-hidden />}
        </button>
        {bellOpen && (
          <div className="fp-notify" role="dialog" aria-label="알림">
            <h2>알림</h2>
            {notifications.length === 0 ? (
              <p className="fp-notify-empty">새 알림이 없습니다.</p>
            ) : (
              <ul>
                {notifications.map((entry) => (
                  <li key={entry.id}>
                    <button type="button" className={`fp-notify-item ${entry.tone}${readNotificationIds.includes(entry.id) ? '' : ' unread'}`} onClick={() => { closeBell(); onOpenNotification(entry) }}>
                      <span className="fp-notify-icon" aria-hidden>
                        {entry.tone === 'approved' && <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><polyline points="5 12.5 10 17.5 19 7.5" /></svg>}
                        {entry.tone === 'request' && <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><line x1="12" y1="11" x2="12" y2="16.5" /><circle cx="12" cy="7.6" r="0.6" fill="currentColor" /></svg>}
                        {entry.tone === 'rejected' && <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 3.2 22 20.5H2z" /><rect x="11.1" y="9.5" width="1.8" height="5.6" rx="0.9" fill="#fff" /><circle cx="12" cy="17.6" r="1.1" fill="#fff" /></svg>}
                      </span>
                      <span className="fp-notify-text">
                        <span className="fp-notify-head"><b>{entry.title}</b><time>{relativeTime(entry.at)}</time></span>
                        <span className="fp-notify-body">{entry.body}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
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
      </div>
    </header>
  )
}
