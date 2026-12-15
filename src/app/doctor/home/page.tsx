'use client'

import { DoctorTopbar } from '@/components/layout/DoctorTopbar'
import { Card, Badge, Avatar, ProgressBar } from '@/components/ui'
import { D } from '@/lib/doctor-tokens'

const APPTS = [
  { time: '09:00', dur: '40 мин', name: 'Андреев Сергей',   age: 40, proc: 'Чистка + отбеливание',     status: 'done',     note: ''                        },
  { time: '09:40', dur: '50 мин', name: 'Белова Мария',     age: 34, proc: 'Лечение кариеса (16)',      status: 'done',     note: ''                        },
  { time: '10:30', dur: '60 мин', name: 'Голубев Игорь',    age: 38, proc: 'Удаление зуба 38',          status: 'active',   note: 'Аллергия на лидокаин!'   },
  { time: '11:30', dur: '30 мин', name: 'Дмитрова Анна',    age: 27, proc: 'Первичный осмотр',           status: 'upcoming', note: ''                        },
  { time: '12:30', dur: '90 мин', name: 'Ефимов Павел',     age: 55, proc: 'Протезирование (коронка)',   status: 'upcoming', note: ''                        },
  { time: '14:00', dur: '45 мин', name: 'Жукова Светлана',  age: 31, proc: 'Имплантация (24)',           status: 'upcoming', note: ''                        },
]

const STATUS_META: Record<string, { label: string; color: string; bg: string }> = {
  done:     { label: 'Завершён',      color: D.green,  bg: D.greenPale },
  active:   { label: 'Идёт сейчас',  color: D.teal,   bg: D.tealPale  },
  upcoming: { label: 'Предстоит',    color: D.gray400, bg: D.gray100  },
}

const STATS = [
  { label: 'Рейтинг',   value: '4.9', sub: '★ за апрель', color: D.amber  },
  { label: 'Пациентов', value: '124', sub: 'в апреле',     color: D.teal   },
  { label: 'Выручка',   value: '48К', sub: '₽ сегодня',    color: D.green  },
]

export default function DoctorHomePage() {
  return (
    <>
      <DoctorTopbar title="Мой день" subtitle="Пятница, 2 мая 2025 · 6 приёмов" />
      <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 16, alignItems: 'start' }}>

          {/* Left: timeline */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>

            {/* Summary strip */}
            <div style={{ background: `linear-gradient(135deg, ${D.navy} 0%, #1a2d4a 100%)`, borderRadius: 14, padding: '20px 24px', color: D.white, display: 'flex', alignItems: 'center', gap: 28 }}>
              <div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: 4 }}>Сегодня</div>
                <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.5px' }}>6 приёмов</div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginTop: 3 }}>2 завершены · 1 идёт сейчас</div>
              </div>
              <div style={{ width: 1, height: 48, background: 'rgba(255,255,255,0.1)' }} />
              <div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: 4 }}>Следующий</div>
                <div style={{ fontSize: 15, fontWeight: 600 }}>Дмитрова А.</div>
                <div style={{ fontSize: 13, color: D.teal, marginTop: 2 }}>11:30 · Первичный осмотр</div>
              </div>
              <div style={{ width: 1, height: 48, background: 'rgba(255,255,255,0.1)' }} />
              <div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: 4 }}>Выручка сегодня</div>
                <div style={{ fontSize: 20, fontWeight: 700 }}>48 200 ₽</div>
                <div style={{ fontSize: 12, color: D.teal, marginTop: 2 }}>↑ план выполнен</div>
              </div>
            </div>

            {/* Appointments */}
            <Card padding={0}>
              <div style={{ padding: '14px 20px', borderBottom: `1px solid ${D.gray100}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: D.gray700 }}>Список приёмов</div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <Badge label="2 завершены" color={D.green} />
                  <Badge label="1 идёт"      color={D.teal}  />
                  <Badge label="3 предстоит" color={D.gray400} />
                </div>
              </div>
              {APPTS.map((a, i) => {
                const meta = STATUS_META[a.status]
                return (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 14, padding: '13px 20px',
                    borderBottom: i < APPTS.length - 1 ? `1px solid ${D.gray100}` : 'none',
                    background: a.status === 'active' ? D.tealPale : a.status === 'done' ? D.gray50 : D.white,
                    opacity: a.status === 'done' ? 0.7 : 1,
                  }}>
                    <div style={{ width: 3, height: 44, borderRadius: 2, background: meta.color, flexShrink: 0 }} />
                    <div style={{ width: 50, flexShrink: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: D.gray700, fontFamily: "'DM Mono', monospace" }}>{a.time}</div>
                      <div style={{ fontSize: 11, color: D.gray400, marginTop: 2 }}>{a.dur}</div>
                    </div>
                    <Avatar initials={a.name.slice(0,2)} color={a.status === 'active' ? D.teal : D.gray400} size={36} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13.5, fontWeight: a.status === 'active' ? 600 : 500, color: D.gray700 }}>{a.name}</div>
                      <div style={{ fontSize: 12, color: D.gray400, marginTop: 2 }}>{a.age} лет · {a.proc}</div>
                      {a.note && (
                        <div style={{ fontSize: 11.5, color: D.red, marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                          ⚠ {a.note}
                        </div>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <Badge label={meta.label} color={meta.color} bg={meta.bg} />
                      {a.status === 'active' && (
                        <button style={{ height: 30, padding: '0 12px', borderRadius: 7, background: D.teal, color: D.white, border: 'none', fontSize: 12, fontWeight: 500, cursor: 'pointer' }}>
                          Открыть карту
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </Card>
          </div>

          {/* Right: stats & info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>

            {/* Personal stats */}
            <Card>
              <div style={{ fontSize: 13, fontWeight: 600, color: D.gray700, marginBottom: 14 }}>Моя статистика</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {STATS.map((s) => (
                  <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontSize: 12.5, color: D.gray500 }}>{s.label}</div>
                    <div>
                      <span style={{ fontSize: 16, fontWeight: 700, color: s.color }}>{s.value}</span>
                      <span style={{ fontSize: 11.5, color: D.gray400, marginLeft: 4 }}>{s.sub}</span>
                    </div>
                  </div>
                ))}
                <div style={{ paddingTop: 8, borderTop: `1px solid ${D.gray100}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <div style={{ fontSize: 12.5, color: D.gray500 }}>Загрузка</div>
                    <div style={{ fontSize: 12.5, fontWeight: 600, color: D.teal }}>87%</div>
                  </div>
                  <ProgressBar value={87} color={D.teal} height={6} />
                </div>
              </div>
            </Card>

            {/* Upcoming patient */}
            <Card>
              <div style={{ fontSize: 13, fontWeight: 600, color: D.gray700, marginBottom: 12 }}>Следующий пациент</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: D.tealPale, borderRadius: 10, border: `1px solid ${D.tealMid}`, marginBottom: 12 }}>
                <Avatar initials="ДА" color={D.teal} size={38} />
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: D.gray700 }}>Дмитрова Анна</div>
                  <div style={{ fontSize: 12, color: D.gray400 }}>27 лет · Первичный осмотр</div>
                </div>
                <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: D.teal, fontFamily: "'DM Mono', monospace" }}>11:30</div>
                  <div style={{ fontSize: 11, color: D.gray400 }}>через 45 мин</div>
                </div>
              </div>
              {[
                { label: 'Аллергии',    value: 'Нет',         color: D.green  },
                { label: 'Предыдущий',  value: 'Нет визитов'              },
                { label: 'Жалобы',      value: 'Боль в зубе 26'           },
              ].map((f, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
                  <div style={{ fontSize: 12, color: D.gray400 }}>{f.label}</div>
                  <div style={{ fontSize: 12.5, fontWeight: 500, color: (f as any).color || D.gray600 }}>{f.value}</div>
                </div>
              ))}
            </Card>

            {/* Quick note */}
            <Card>
              <div style={{ fontSize: 13, fontWeight: 600, color: D.gray700, marginBottom: 10 }}>Заметка на день</div>
              <textarea
                defaultValue="Напомнить про заказ Ультракаина. Спросить замену компомера у Смирнова."
                style={{ width: '100%', height: 80, border: `1px solid ${D.gray200}`, borderRadius: 8, padding: '10px 12px', fontSize: 13, color: D.gray600, fontFamily: "'DM Sans', sans-serif", resize: 'none', outline: 'none', background: D.gray50, boxSizing: 'border-box' }}
              />
            </Card>

          </div>
        </div>
      </div>
    </>
  )
}
