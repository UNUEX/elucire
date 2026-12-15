'use client'

import { DoctorTopbar } from '@/components/layout/DoctorTopbar'
import { Card, Badge, Avatar } from '@/components/ui'
import { PlusIcon } from '@/components/ui/icons'
import { D } from '@/lib/doctor-tokens'

const TEETH_UPPER = [18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28]
const TEETH_LOWER = [48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38]
const TREATED = [36, 16]
const PLANNED  = [38, 26]
const MISSING: number[] = []

const toothColor = (t: number) => {
  if (TREATED.includes(t)) return D.teal
  if (PLANNED.includes(t))  return D.amber
  if (MISSING.includes(t))  return D.red
  return D.gray300
}

const PROCEDURES = [
  { code: 'A16.07.030',  name: 'Анестезия инфильтрационная',        tooth: '38', qty: 1, price: '400 ₽',   done: false },
  { code: 'A16.07.025',  name: 'Удаление зуба (простое)',            tooth: '38', qty: 1, price: '3 200 ₽', done: false },
  { code: 'B01.066.001', name: 'Рентгеновский снимок',               tooth: '38', qty: 1, price: '600 ₽',   done: false },
  { code: 'A16.07.002',  name: 'Препарирование зуба 26',             tooth: '26', qty: 1, price: '1 200 ₽', done: false },
]

export default function DoctorMedCardPage() {
  return (
    <>
      <DoctorTopbar
        title="Медкарта"
        subtitle="Голубев Игорь · Приём 2 мая 2025 · Идёт сейчас"
        actions={
          <div style={{ display: 'flex', gap: 6 }}>
            <Badge label="● Идёт приём" color={D.teal} />
            <button style={{ height: 32, padding: '0 12px', borderRadius: 7, background: D.teal, color: '#fff', border: 'none', fontSize: 12.5, fontWeight: 500, cursor: 'pointer' }}>
              Завершить приём
            </button>
          </div>
        }
      />
      <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 14, alignItems: 'start' }}>

          {/* Main */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

            {/* Tooth diagram */}
            <Card>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: D.gray700, marginBottom: 14 }}>Зубная формула</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[TEETH_UPPER, TEETH_LOWER].map((row, ri) => (
                  <div key={ri} style={{ display: 'flex', justifyContent: 'center', gap: 4 }}>
                    {row.map(t => {
                      const color = toothColor(t)
                      const isSpecial = TREATED.includes(t) || PLANNED.includes(t)
                      return (
                        <div key={t} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, cursor: 'pointer' }}>
                          <div style={{ width: 28, height: 32, borderRadius: 6, background: color + (isSpecial ? '22' : '30'), border: `1.5px solid ${color}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <svg width="13" height="13" viewBox="0 0 18 18" fill="none">
                              <path d="M9 2C6.5 2 4 3.5 4 6c0 1.5.5 3 1 4.5.5 1.5 1 4.5 2 4.5.8 0 1-1.5 2-1.5s1.2 1.5 2 1.5c1 0 1.5-3 2-4.5S14 7.5 14 6c0-2.5-2.5-4-5-4z" stroke={color} strokeWidth="1.4" strokeLinejoin="round"/>
                            </svg>
                          </div>
                          <div style={{ fontSize: 9.5, color: D.gray400, fontFamily: "'DM Mono', monospace" }}>{t}</div>
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 16, marginTop: 14 }}>
                {[{ color: D.teal, label: 'Пролечен' }, { color: D.amber, label: 'Запланирован' }, { color: D.red, label: 'Удалён' }, { color: D.gray300, label: 'Здоров' }].map(({ color, label }) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11.5, color: D.gray500 }}>
                    <div style={{ width: 10, height: 10, borderRadius: 2, background: color }} />
                    {label}
                  </div>
                ))}
              </div>
            </Card>

            {/* Diagnosis */}
            <Card>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: D.gray700, marginBottom: 14 }}>Диагноз</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <div style={{ fontSize: 11, color: D.gray400, textTransform: 'uppercase', fontWeight: 500, letterSpacing: '0.4px', marginBottom: 6 }}>Жалобы</div>
                  <div style={{ background: D.gray50, borderRadius: 8, padding: '10px 12px', fontSize: 13, color: D.gray600, lineHeight: 1.6 }}>
                    Ноющая боль в области зуба 38, усиливается ночью. Зуб периодически беспокоит последние 2 недели.
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: D.gray400, textTransform: 'uppercase', fontWeight: 500, letterSpacing: '0.4px', marginBottom: 6 }}>Диагноз</div>
                  <div style={{ background: D.tealPale, borderRadius: 8, padding: '10px 12px', border: `1px solid ${D.tealMid}` }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: D.teal }}>K01.1 Ретенция зуба</div>
                    <div style={{ fontSize: 12, color: D.gray500, marginTop: 4 }}>Зуб 38 · Ретинированный нижний зуб мудрости. Рекомендовано удаление.</div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Plan */}
            <Card padding={0}>
              <div style={{ padding: '14px 18px', borderBottom: `1px solid ${D.gray100}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: D.gray700 }}>План лечения</div>
                <button style={{ height: 28, padding: '0 10px', borderRadius: 6, background: D.teal, color: '#fff', border: 'none', fontSize: 12, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <PlusIcon size={11} color="#fff" /> Добавить
                </button>
              </div>
              {PROCEDURES.map((p, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '11px 18px',
                  borderBottom: i < PROCEDURES.length - 1 ? `1px solid ${D.gray100}` : 'none',
                }}>
                  <div style={{ width: 18, height: 18, borderRadius: 4, border: `2px solid ${D.gray300}`, background: 'transparent', flexShrink: 0, cursor: 'pointer' }} />
                  <div style={{ width: 100, fontSize: 11.5, color: D.gray400, fontFamily: "'DM Mono', monospace", flexShrink: 0 }}>{p.code}</div>
                  <div style={{ flex: 1, fontSize: 13, fontWeight: 500, color: D.gray700 }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: D.gray400, flexShrink: 0 }}>Зуб {p.tooth}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: D.gray700, width: 80, textAlign: 'right', flexShrink: 0 }}>{p.price}</div>
                </div>
              ))}
              <div style={{ padding: '12px 18px', display: 'flex', justifyContent: 'flex-end', gap: 6, alignItems: 'center', background: D.gray50 }}>
                <span style={{ fontSize: 12, color: D.gray400 }}>Итого:</span>
                <span style={{ fontSize: 16, fontWeight: 700, color: D.gray700 }}>5 400 ₽</span>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card>
              <div style={{ fontSize: 13, fontWeight: 600, color: D.gray700, marginBottom: 12 }}>Пациент</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, paddingBottom: 14, borderBottom: `1px solid ${D.gray100}` }}>
                <Avatar initials="ГИ" color={D.teal} size={40} />
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: D.gray700 }}>Голубев Игорь</div>
                  <div style={{ fontSize: 12, color: D.gray400 }}>38 лет · ID #00319</div>
                </div>
              </div>
              {[
                { label: 'Аллергии', value: 'Лидокаин!', color: D.red },
                { label: 'Анестетик', value: 'Ультракаин DS' },
                { label: 'Кресло',    value: '№ 2' },
                { label: 'Начало',    value: '10:30' },
              ].map((f, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <div style={{ fontSize: 12, color: D.gray400 }}>{f.label}</div>
                  <div style={{ fontSize: 12.5, fontWeight: 500, color: (f as any).color || D.gray600 }}>{f.value}</div>
                </div>
              ))}
              {/* Allergy warning */}
              <div style={{ marginTop: 10, padding: '8px 10px', background: '#FEF2F2', borderRadius: 8, border: '1px solid #FECACA', fontSize: 12, color: D.red, fontWeight: 500 }}>
                ⚠ Аллергия на лидокаин — использовать Ультракаин DS
              </div>
            </Card>

            <Card>
              <div style={{ fontSize: 13, fontWeight: 600, color: D.gray700, marginBottom: 10 }}>Снимки</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
                {[{ label: 'Прицельный 38', bg: '#0f1929' }, { label: 'Прицельный 26', bg: '#1a2540' }].map((img, i) => (
                  <div key={i} style={{ borderRadius: 8, border: `1px solid ${D.gray200}`, aspectRatio: '4/3', background: img.bg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, cursor: 'pointer' }}>
                    <div style={{ width: 24, height: 18, border: '1.5px solid #334155', borderRadius: 3 }} />
                    <div style={{ fontSize: 10, color: D.gray500, textAlign: 'center' }}>{img.label}</div>
                  </div>
                ))}
              </div>
              <button style={{ width: '100%', height: 32, borderRadius: 7, border: `1.5px dashed ${D.gray300}`, background: 'transparent', color: D.gray400, fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
                <PlusIcon size={12} color={D.gray400} /> Добавить снимок
              </button>
            </Card>
          </div>
        </div>
      </div>
    </>
  )
}
