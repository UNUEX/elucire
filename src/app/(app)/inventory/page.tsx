'use client'

import { useState } from 'react'
import { Topbar } from '@/components/layout/Topbar'
import { Card, Badge, ProgressBar } from '@/components/ui'
import { PlusIcon } from '@/components/ui/icons'
import { T } from '@/lib/tokens'
import { INVENTORY_ITEMS, INVENTORY_CATEGORIES, INVENTORY_SUMMARY } from '@/lib/mock-data'

const STATUS_LABEL: Record<string, string> = { ok: 'В норме', low: 'Мало', critical: 'Нет' }
const STATUS_COLOR: Record<string, string> = { ok: T.green, low: T.amber, critical: T.red }

const EXPENSE_BREAKDOWN = [
  { label: 'Анестетики',     val: 38, color: T.blue   },
  { label: 'Пломбировочные', val: 28, color: T.purple },
  { label: 'Расходники',     val: 22, color: T.green  },
  { label: 'Инструменты',    val: 12, color: T.amber  },
]

export default function InventoryPage() {
  const [activeCategory, setActiveCategory] = useState('Все')

  const filtered = activeCategory === 'Все'
    ? INVENTORY_ITEMS
    : INVENTORY_ITEMS.filter(i => i.category === activeCategory)

  const actions = (
    <div style={{ display: 'flex', gap: 6 }}>
      <button style={{ height: 32, padding: '0 12px', borderRadius: 7, border: `1px solid ${T.gray200}`, background: T.white, color: T.gray600, fontSize: 12.5, fontWeight: 500, cursor: 'pointer' }}>Списание</button>
      <button style={{ height: 32, padding: '0 12px', borderRadius: 7, background: T.blue, color: T.white, border: 'none', fontSize: 12.5, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}>
        <PlusIcon size={12} color={T.white} /> Поступление
      </button>
    </div>
  )

  return (
    <>
      <Topbar title="Склад и материалы" subtitle="Апрель 2025" actions={actions} />
      <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>

        {/* Summary */}
        <div style={{ display: 'flex', gap: 14, marginBottom: 14 }}>
          {INVENTORY_SUMMARY.map((s, i) => (
            <Card key={i} style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: T.gray400, textTransform: 'uppercase', fontWeight: 500, letterSpacing: '0.3px', marginBottom: 6 }}>{s.label}</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: s.color || T.gray700, letterSpacing: '-0.5px' }}>{s.value}</div>
            </Card>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 14 }}>

          {/* Table */}
          <Card padding={0}>
            <div style={{ padding: '14px 18px', borderBottom: `1px solid ${T.gray100}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: T.gray700 }}>Остатки</div>
              <div style={{ display: 'flex', gap: 6 }}>
                {INVENTORY_CATEGORIES.map((c) => (
                  <button key={c} onClick={() => setActiveCategory(c)} style={{
                    height: 28, padding: '0 10px', borderRadius: 6,
                    border: `1px solid ${c === activeCategory ? T.blue : T.gray200}`,
                    background: c === activeCategory ? T.bluePale : T.white,
                    color: c === activeCategory ? T.blue : T.gray500,
                    fontSize: 12, fontWeight: 500, cursor: 'pointer',
                  }}>{c}</button>
                ))}
              </div>
            </div>
            {/* Header */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 80px 80px 90px', gap: 0, padding: '9px 18px', background: T.gray50, borderBottom: `1px solid ${T.gray100}` }}>
              {['Наименование', 'Кат.', 'Остаток', 'Мин.', 'Расход', 'Статус'].map(h => (
                <div key={h} style={{ fontSize: 11, fontWeight: 600, color: T.gray400, textTransform: 'uppercase', letterSpacing: '0.4px' }}>{h}</div>
              ))}
            </div>
            {filtered.map((item, i) => (
              <div key={i} style={{
                display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 80px 80px 90px', gap: 0,
                padding: '12px 18px',
                borderBottom: i < filtered.length - 1 ? `1px solid ${T.gray100}` : 'none',
                alignItems: 'center',
                background: item.status === 'critical' ? T.redPale : item.status === 'low' ? T.amberPale : T.white,
              }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: T.gray700 }}>{item.name}</div>
                <div><Badge label={item.category} color={T.gray500} bg={T.gray100} /></div>
                <div>
                  <span style={{ fontSize: 13.5, fontWeight: 700, color: item.status === 'critical' ? T.red : item.status === 'low' ? T.amber : T.gray700 }}>{item.stock}</span>
                  <span style={{ fontSize: 12, color: T.gray400, marginLeft: 3 }}>{item.unit}</span>
                </div>
                <div style={{ fontSize: 12.5, color: T.gray400 }}>{item.min} {item.unit}</div>
                <div style={{ fontSize: 12.5, color: T.gray500 }}>{item.used} {item.unit}</div>
                <div><Badge label={STATUS_LABEL[item.status]} color={STATUS_COLOR[item.status]} /></div>
              </div>
            ))}
          </Card>

          {/* Right panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.gray700, marginBottom: 12 }}>Рекомендуем заказать</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {INVENTORY_ITEMS.filter(i => i.status !== 'ok').map((item, i) => (
                  <div key={i} style={{
                    padding: '10px 12px',
                    background: item.status === 'critical' ? T.redPale : T.amberPale,
                    borderRadius: 8,
                    borderLeft: `3px solid ${STATUS_COLOR[item.status]}`,
                  }}>
                    <div style={{ fontSize: 12.5, fontWeight: 600, color: T.gray700, marginBottom: 4 }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: T.gray500 }}>Остаток: {item.stock} {item.unit} / Мин: {item.min} {item.unit}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
                      <Badge label={STATUS_LABEL[item.status]} color={STATUS_COLOR[item.status]} />
                      <span style={{ fontSize: 12, fontWeight: 600, color: T.gray600 }}>{item.price} / {item.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button style={{ width: '100%', height: 34, marginTop: 12, borderRadius: 8, background: T.blue, color: T.white, border: 'none', fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
                Сформировать заказ
              </button>
            </Card>

            <Card>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.gray700, marginBottom: 12 }}>Расход по категориям</div>
              {EXPENSE_BREAKDOWN.map((s, i) => (
                <div key={i} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <div style={{ fontSize: 12.5, color: T.gray600 }}>{s.label}</div>
                    <div style={{ fontSize: 12, color: T.gray400 }}>{s.val}%</div>
                  </div>
                  <ProgressBar value={s.val} color={s.color} height={5} />
                </div>
              ))}
            </Card>
          </div>
        </div>

      </div>
    </>
  )
}
