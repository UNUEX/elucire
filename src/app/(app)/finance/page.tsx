'use client'

import { Topbar } from '@/components/layout/Topbar'
import { Card, Badge, StatCard, ProgressBar } from '@/components/ui'
import { TrendIcon, ChartBarIcon } from '@/components/ui/icons'
import { T } from '@/lib/tokens'
import { FINANCE_MONTHS, FINANCE_REVENUE, FINANCE_EXPENSES, SERVICES_BREAKDOWN, TRANSACTIONS } from '@/lib/mock-data'

const BAR_H = 120

export default function FinancePage() {
  const maxVal = Math.max(...FINANCE_REVENUE)

  return (
    <>
      <Topbar title="Финансы" subtitle="Апрель — Май 2025" />
      <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 14, marginBottom: 14 }}>
          <StatCard label="Выручка, апрель" value="742 800 ₽" delta={{ up: true,  val: '+21% к марту' }} color={T.green}  icon={<TrendIcon    size={16} color={T.green}  />} />
          <StatCard label="Расходы, апрель" value="412 400 ₽" delta={{ up: false, val: '-4% к марту'  }} color={T.red}    icon={<ChartBarIcon size={16} color={T.red}    />} />
          <StatCard label="Прибыль, апрель" value="330 400 ₽" delta={{ up: true,  val: '+38% к марту' }} color={T.blue}   icon={<TrendIcon    size={16} color={T.blue}   />} />
          <StatCard label="Средний чек"     value="5 480 ₽"   delta={{ up: true,  val: '+6%'          }} color={T.purple} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 14, marginBottom: 14 }}>

          {/* Revenue chart */}
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: T.gray700 }}>Динамика выручки и расходов</div>
                <div style={{ fontSize: 12, color: T.gray400, marginTop: 2 }}>Последние 6 месяцев</div>
              </div>
              <div style={{ display: 'flex', gap: 14 }}>
                {[{ color: T.blue, label: 'Выручка' }, { color: T.red, label: 'Расходы' }].map(({ color, label }) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: T.gray400 }}>
                    <div style={{ width: 12, height: 3, borderRadius: 2, background: color }} />
                    {label}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16 }}>
              {FINANCE_MONTHS.map((m, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: BAR_H }}>
                    <div style={{ width: 18, height: `${(FINANCE_REVENUE[i] / maxVal) * BAR_H}px`, background: T.blue, borderRadius: '4px 4px 0 0', opacity: i === FINANCE_MONTHS.length - 1 ? 1 : 0.55 }} />
                    <div style={{ width: 18, height: `${(FINANCE_EXPENSES[i] / maxVal) * BAR_H}px`, background: T.red, borderRadius: '4px 4px 0 0', opacity: i === FINANCE_MONTHS.length - 1 ? 1 : 0.35 }} />
                  </div>
                  <div style={{ fontSize: 11, color: T.gray400 }}>{m}</div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: T.gray600 }}>{FINANCE_REVENUE[i]}к</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Services breakdown */}
          <Card>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: T.gray700, marginBottom: 16 }}>Структура выручки</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
              {SERVICES_BREAKDOWN.map((s, i) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <div style={{ fontSize: 12.5, color: T.gray600, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div style={{ width: 8, height: 8, borderRadius: 2, background: s.color, flexShrink: 0 }} />
                      {s.name}
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: T.gray700 }}>{s.share}%</div>
                  </div>
                  <ProgressBar value={s.share} color={s.color} height={5} />
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Transactions */}
        <Card padding={0}>
          <div style={{ padding: '14px 20px', borderBottom: `1px solid ${T.gray100}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: T.gray700 }}>Последние транзакции</div>
            <button style={{ height: 28, padding: '0 10px', borderRadius: 6, border: `1px solid ${T.gray200}`, background: T.white, color: T.gray500, fontSize: 12, cursor: 'pointer' }}>Все операции</button>
          </div>
          {TRANSACTIONS.map((t, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 14, padding: '11px 20px',
              borderBottom: i < TRANSACTIONS.length - 1 ? `1px solid ${T.gray100}` : 'none',
            }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: t.type === 'income' ? T.greenPale : T.redPale, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  {t.type === 'income'
                    ? <path d="M7 11V3M3 7l4-4 4 4" stroke={T.green} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                    : <path d="M7 3v8M3 7l4 4 4-4" stroke={T.red}   strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>}
                </svg>
              </div>
              <div style={{ width: 60, fontSize: 12, color: T.gray400, fontFamily: "'DM Mono', monospace", flexShrink: 0 }}>{t.date}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: T.gray700 }}>{t.service}</div>
                <div style={{ fontSize: 11.5, color: T.gray400 }}>{t.patient !== '—' ? t.patient + ' · ' : ''}{t.doctor}</div>
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, color: t.type === 'income' ? T.green : T.red }}>
                {t.type === 'income' ? '+' : '−'}{t.amount}
              </div>
            </div>
          ))}
        </Card>

      </div>
    </>
  )
}
