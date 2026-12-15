'use client'

import { T } from '@/lib/tokens'
import { BellIcon } from '@/components/ui/icons'

interface TopbarProps {
  title: string
  subtitle?: string
  actions?: React.ReactNode
}

export function Topbar({ title, subtitle, actions }: TopbarProps) {
  return (
    <div style={{
      height: 60, borderBottom: `1px solid ${T.gray200}`,
      display: 'flex', alignItems: 'center', padding: '0 28px',
      background: T.white, gap: 16, flexShrink: 0,
    }}>
      <div>
        <div style={{ fontSize: 15, fontWeight: 600, color: T.gray700, letterSpacing: '-0.2px' }}>
          {title}
        </div>
        {subtitle && (
          <div style={{ fontSize: 12.5, color: T.gray400, marginTop: 1 }}>{subtitle}</div>
        )}
      </div>
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
        {actions}
        <button style={{
          width: 34, height: 34, borderRadius: 8,
          border: `1px solid ${T.gray200}`, background: T.white,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer',
        }}>
          <BellIcon size={16} color={T.gray400} />
        </button>
        <div style={{
          width: 32, height: 32, borderRadius: '50%',
          background: T.bluePale,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 12, fontWeight: 600, color: T.blue,
        }}>
          АД
        </div>
      </div>
    </div>
  )
}
