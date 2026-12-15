'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { T } from '@/lib/tokens'
import {
  GridIcon, CalIcon, UsersIcon, ClipIcon,
  ChartBarIcon, TrendIcon, BoxIcon, MagIcon,
} from '@/components/ui/icons'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Дашборд',    href: '/dashboard',  Icon: GridIcon     },
  { id: 'schedule',  label: 'Расписание', href: '/schedule',   Icon: CalIcon      },
  { id: 'patients',  label: 'Пациенты',   href: '/patients',   Icon: UsersIcon    },
  { id: 'medcard',   label: 'Медкарта',   href: '/medcard',    Icon: ClipIcon     },
  { id: 'finance',   label: 'Финансы',    href: '/finance',    Icon: ChartBarIcon },
  { id: 'analytics', label: 'Аналитика',  href: '/analytics',  Icon: TrendIcon    },
  { id: 'inventory', label: 'Склад',      href: '/inventory',  Icon: BoxIcon      },
  { id: 'search',    label: 'Поиск',      href: '/search',     Icon: MagIcon      },
]

export function Sidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  return (
    <div style={{
      width: 220, minWidth: 220, height: '100%',
      background: T.navy,
      display: 'flex', flexDirection: 'column',
      padding: '24px 0', flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: '0 20px 28px 20px', borderBottom: `1px solid ${T.navyLight}`, marginBottom: 8 }}>
        <div style={{ fontWeight: 600, fontSize: 18, color: T.white, letterSpacing: '-0.3px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: T.blue, display: 'inline-block' }} />
          Elucire
        </div>
        <div style={{ fontSize: 11, color: T.gray500, marginTop: 4, letterSpacing: '0.4px', textTransform: 'uppercase', fontWeight: 500 }}>
          Dental OS
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2, padding: '0 12px' }}>
        {NAV_ITEMS.map(({ id, label, href, Icon }) => {
          const isActive = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link key={id} href={href} style={{ textDecoration: 'none' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '9px 12px', borderRadius: 8, cursor: 'pointer',
                background: isActive ? T.navyLight : 'transparent',
                color: isActive ? T.white : T.gray400,
                fontSize: 13.5, fontWeight: isActive ? 500 : 400,
                transition: 'all 0.15s', letterSpacing: '-0.1px',
              }}>
                {isActive && (
                  <div style={{ width: 3, height: 20, borderRadius: 2, background: T.blue, marginLeft: -12, marginRight: 9 }} />
                )}
                <Icon size={15} color={isActive ? T.blue : T.gray500} />
                <span>{label}</span>
              </div>
            </Link>
          )
        })}
      </nav>

      {/* User + Logout */}
      <div style={{ padding: '16px 12px 0 12px', borderTop: `1px solid ${T.navyLight}`, marginTop: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', borderRadius: 8, marginBottom: 8 }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: T.navyLight, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, color: T.blue, flexShrink: 0 }}>
            {user?.name?.slice(0, 2).toUpperCase()}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12.5, fontWeight: 500, color: T.gray200, lineHeight: '1.3', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.clinic}</div>
            <div style={{ fontSize: 11, color: T.gray500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</div>
          </div>
        </div>
        <button
          onClick={logout}
          style={{
            width: '100%', height: 34, borderRadius: 8,
            border: `1px solid ${T.navyLight}`,
            background: 'transparent', color: T.gray400,
            fontSize: 12.5, fontWeight: 500, cursor: 'pointer',
            transition: 'all 0.15s',
          }}
          onMouseEnter={e => {
            (e.target as HTMLButtonElement).style.color = T.white;
            (e.target as HTMLButtonElement).style.borderColor = T.blue
          }}
          onMouseLeave={e => {
            (e.target as HTMLButtonElement).style.color = T.gray400;
            (e.target as HTMLButtonElement).style.borderColor = T.navyLight
          }}
        >
          Выход
        </button>
      </div>
    </div>
  )
}
