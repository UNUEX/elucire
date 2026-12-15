'use client'

import { D } from '@/lib/doctor-tokens'
import { BellIcon } from '@/components/ui/icons'

interface DoctorTopbarProps {
  title: string
  subtitle?: string
  actions?: React.ReactNode
}

export function DoctorTopbar({ title, subtitle, actions }: DoctorTopbarProps) {
  return (
    <div style={{ height: 60, borderBottom: `1px solid ${D.gray200}`, display: 'flex', alignItems: 'center', padding: '0 28px', background: D.white, gap: 16, flexShrink: 0 }}>
      <div>
        <div style={{ fontSize: 15, fontWeight: 600, color: D.gray700, letterSpacing: '-0.2px' }}>{title}</div>
        {subtitle && <div style={{ fontSize: 12.5, color: D.gray400, marginTop: 1 }}>{subtitle}</div>}
      </div>
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
        {actions}
        <button style={{ width: 34, height: 34, borderRadius: 8, border: `1px solid ${D.gray200}`, background: D.white, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <BellIcon size={16} color={D.gray400} />
        </button>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: D.tealPale, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, color: D.teal }}>
          КЕ
        </div>
      </div>
    </div>
  )
}
