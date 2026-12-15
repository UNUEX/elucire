'use client'

import { Topbar } from '@/components/layout/Topbar'
import { Card, Badge, Avatar } from '@/components/ui'
import { PlusIcon } from '@/components/ui/icons'
import { T } from '@/lib/tokens'
import { PROCEDURES, MATERIALS_USED } from '@/lib/mock-data'

export default function MedCardPage() {
  const total = 6000

  const actions = (
    <div style={{ display: 'flex', gap: 6 }}>
      <Badge label="● Идёт приём" color={T.blue} />
      <button style={{ height: 32, padding: '0 12px', borderRadius: 7, background: T.green, color: T.white, border: 'none', fontSize: 12.5, fontWeight: 500, cursor: 'pointer' }}>
        Завершить приём
      </button>
    </div>
  )

  return (
    <>
      <Topbar title="Медицинская карта" subtitle="Голубев Игорь · Приём 2 мая 2025 · Идёт сейчас" actions={actions} />
      <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 14, alignItems: 'start' }}>

          {/* Main */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

            {/* Diagnosis */}
            <Card>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: T.gray700, marginBottom: 14 }}>Диагноз и жалобы</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <div style={{ fontSize: 11, color: T.gray400, textTransform: 'uppercase', fontWeight: 500, letterSpacing: '0.4px', marginBottom: 6 }}>Жалобы</div>
                  <div style={{ fontSize: 13, color: T.gray600, lineHeight: 1.6, background: T.gray50, borderRadius: 8, padding: '10px 12px' }}>
                    Острая боль при накусывании на зуб 36, чувствительность к холодному и горячему. Появилась 3 дня назад.
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: T.gray400, textTransform: 'uppercase', fontWeight: 500, letterSpacing: '0.4px', marginBottom: 6 }}>Диагноз</div>
                  <div style={{ background: T.bluePale, borderRadius: 8, padding: '10px 12px' }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: T.blue }}>K02.1 Кариес дентина</div>
                    <div style={{ fontSize: 12, color: T.gray500, marginTop: 4 }}>
                      Зуб 36 · Средний кариес дентина с поражением окклюзионной поверхности
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Procedures */}
            <Card padding={0}>
              <div style={{ padding: '14px 18px', borderBottom: `1px solid ${T.gray100}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: T.gray700 }}>План лечения</div>
                <button style={{ height: 28, padding: '0 10px', borderRadius: 6, background: T.blue, color: T.white, border: 'none', fontSize: 12, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <PlusIcon size={11} color={T.white} /> Добавить
                </button>
              </div>
              <div>
                {PROCEDURES.map((p, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '11px 18px',
                    borderBottom: i < PROCEDURES.length - 1 ? `1px solid ${T.gray100}` : 'none',
                    background: p.done ? T.greenPale : T.white,
                    opacity: p.done ? 0.85 : 1,
                  }}>
                    <div style={{
                      width: 18, height: 18, borderRadius: 4,
                      border: `2px solid ${p.done ? T.green : T.gray300}`,
                      background: p.done ? T.green : 'transparent',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0, cursor: 'pointer',
                    }}>
                      {p.done && (
                        <svg width="10" height="10" viewBox="0 0 10 10">
                          <path d="M2 5l2.5 2.5L8 2.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                        </svg>
                      )}
                    </div>
                    <div style={{ width: 100, fontSize: 11.5, color: T.gray400, fontFamily: "'DM Mono', monospace", flexShrink: 0 }}>{p.code}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 500, color: T.gray700, textDecoration: p.done ? 'line-through' : 'none' }}>{p.name}</div>
                    </div>
                    <div style={{ fontSize: 12, color: T.gray400, flexShrink: 0 }}>Зуб {p.tooth}</div>
                    <div style={{ fontSize: 12, color: T.gray400, flexShrink: 0 }}>× {p.qty}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: T.gray700, width: 80, textAlign: 'right', flexShrink: 0 }}>{p.price}</div>
                  </div>
                ))}
                <div style={{ padding: '12px 18px', display: 'flex', justifyContent: 'flex-end', gap: 6, alignItems: 'center', background: T.gray50 }}>
                  <span style={{ fontSize: 12, color: T.gray400 }}>Итого:</span>
                  <span style={{ fontSize: 16, fontWeight: 700, color: T.gray700 }}>{total.toLocaleString('ru-RU')} ₽</span>
                </div>
              </div>
            </Card>

            {/* Notes */}
            <Card>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: T.gray700, marginBottom: 12 }}>Рекомендации и примечания</div>
              <div style={{ background: T.gray50, borderRadius: 8, padding: '12px 14px', fontSize: 13, color: T.gray600, lineHeight: 1.6 }}>
                Исключить твёрдую пищу 2 часа после пломбирования. Явиться на контрольный осмотр через 2 недели. Чистить зубы мягкой щёткой.
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.gray700, marginBottom: 12 }}>Пациент</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, paddingBottom: 14, borderBottom: `1px solid ${T.gray100}` }}>
                <Avatar initials="ГИ" color={T.purple} size={40} />
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: T.gray700 }}>Голубев Игорь</div>
                  <div style={{ fontSize: 12, color: T.gray400 }}>38 лет · ID #00319</div>
                </div>
              </div>
              {[
                { label: 'Аллергии', value: 'Нет',        color: T.green },
                { label: 'Врач',     value: 'Климова Е.' },
                { label: 'Кресло',   value: '№ 2'        },
                { label: 'Начало',   value: '10:30'       },
              ].map((f, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <div style={{ fontSize: 12, color: T.gray400 }}>{f.label}</div>
                  <div style={{ fontSize: 12.5, fontWeight: 500, color: f.color || T.gray600 }}>{f.value}</div>
                </div>
              ))}
            </Card>

            {/* X-rays */}
            <Card>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.gray700, marginBottom: 10 }}>Снимки</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
                {[
                  { label: 'Панорамный · 02.02.25', color: '#1a2540' },
                  { label: 'Прицельный 36 · сегодня', color: '#0f1929' },
                ].map((img, i) => (
                  <div key={i} style={{
                    borderRadius: 8, overflow: 'hidden', cursor: 'pointer',
                    border: `1px solid ${T.gray200}`, aspectRatio: '4/3',
                    background: img.color,
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6,
                  }}>
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <rect x="4" y="6" width="20" height="16" rx="2" stroke="#334155" strokeWidth="1.5"/>
                      <circle cx="14" cy="14" r="4" stroke="#475569" strokeWidth="1.5"/>
                      <circle cx="14" cy="14" r="1.5" fill="#64748B"/>
                    </svg>
                    <div style={{ fontSize: 10, color: T.gray500, textAlign: 'center', padding: '0 6px', lineHeight: 1.3 }}>{img.label}</div>
                  </div>
                ))}
              </div>
              <button style={{ width: '100%', height: 32, borderRadius: 7, border: `1.5px dashed ${T.gray300}`, background: 'transparent', color: T.gray400, fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                <PlusIcon size={12} color={T.gray400} /> Добавить снимок
              </button>
            </Card>

            {/* Materials */}
            <Card>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.gray700, marginBottom: 10 }}>Материалы</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {MATERIALS_USED.map((m, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 10px', background: T.gray50, borderRadius: 6 }}>
                    <div style={{ fontSize: 12.5, color: T.gray600 }}>{m.name}</div>
                    <div style={{ fontSize: 12, color: T.gray400 }}>{m.qty}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </>
  )
}
