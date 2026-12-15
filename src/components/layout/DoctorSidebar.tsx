'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { D } from '@/lib/doctor-tokens'
import { CalIcon, UsersIcon, ClipIcon, BellIcon } from '@/components/ui/icons'

// Home icon for doctor
function HomeIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M2 6.5L8 1l6 5.5V14a1 1 0 01-1 1H3a1 1 0 01-1-1V6.5z" stroke={color} strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M6 15V9h4v6" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}
function UserIcon({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="5" r="3.5" stroke={color} strokeWidth="1.4"/>
      <path d="M1.5 14c0-3.038 2.91-5 6.5-5s6.5 1.962 6.5 5" stroke={color} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  )
}

const NAV_ITEMS = [
  { href: '/doctor/home',          label: 'Мой день',       Icon: HomeIcon  },
  { href: '/doctor/schedule',      label: 'Расписание',     Icon: CalIcon   },
  { href: '/doctor/patients',      label: 'Мои пациенты',   Icon: UsersIcon },
  { href: '/doctor/medcard',       label: 'Медкарта',       Icon: ClipIcon  },
  { href: '/doctor/notifications', label: 'Уведомления',    Icon: BellIcon  },
  { href: '/doctor/profile',       label: 'Кабинет',        Icon: UserIcon  },
]

export function DoctorSidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  return (
    <div style={{ width: 220, minWidth: 220, height: '100%', background: D.navy, display: 'flex', flexDirection: 'column', padding: '24px 0', flexShrink: 0 }}>
      {/* Logo */}
      <div style={{ padding: '0 20px 28px 20px', borderBottom: `1px solid ${D.navyLight}`, marginBottom: 8 }}>
        <div style={{ fontWeight: 600, fontSize: 18, color: D.white, letterSpacing: '-0.3px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: D.teal, display: 'inline-block' }} />
          Elucire
        </div>
        <div style={{ fontSize: 11, color: D.gray500, marginTop: 4, letterSpacing: '0.4px', textTransform: 'uppercase', fontWeight: 500 }}>Кабинет врача</div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2, padding: '0 12px' }}>
        {NAV_ITEMS.map(({ href, label, Icon }) => {
          const isActive = pathname === href
          return (
            <Link key={href} href={href} style={{ textDecoration: 'none' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', borderRadius: 8,
                background: isActive ? D.navyLight : 'transparent',
                color: isActive ? D.white : D.gray400,
                fontSize: 13.5, fontWeight: isActive ? 500 : 400, transition: 'all 0.15s',
              }}>
                {isActive && <div style={{ width: 3, height: 20, borderRadius: 2, background: D.teal, marginLeft: -12, marginRight: 9 }} />}
                <Icon size={15} color={isActive ? D.teal : D.gray500} />
                <span>{label}</span>
              </div>
            </Link>
          )
        })}
      </nav>

      {/* Doctor info + Logout */}
      <div style={{ padding: '16px 12px 0 12px', borderTop: `1px solid ${D.navyLight}`, marginTop: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', borderRadius: 8, marginBottom: 8 }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: D.teal + '30', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, color: D.teal, flexShrink: 0 }}>
            {user?.name?.slice(0, 2).toUpperCase()}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12.5, fontWeight: 500, color: D.gray200, lineHeight: '1.3', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</div>
            <div style={{ fontSize: 11, color: D.gray500 }}>Врач</div>
          </div>
        </div>
        <button
          onClick={logout}
          style={{
            width: '100%', height: 34, borderRadius: 8,
            border: `1px solid ${D.navyLight}`,
            background: 'transparent', color: D.gray400,
            fontSize: 12.5, fontWeight: 500, cursor: 'pointer',
            transition: 'all 0.15s',
          }}
          onMouseEnter={e => {
            (e.target as HTMLButtonElement).style.color = D.white;
            (e.target as HTMLButtonElement).style.borderColor = D.teal
          }}
          onMouseLeave={e => {
            (e.target as HTMLButtonElement).style.color = D.gray400;
            (e.target as HTMLButtonElement).style.borderColor = D.navyLight
          }}
        >
          Выход
        </button>
      </div>
    </div>
  )
}
