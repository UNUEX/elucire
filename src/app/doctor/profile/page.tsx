'use client'

import { DoctorTopbar } from '@/components/layout/DoctorTopbar'
import { Card, Badge, ProgressBar } from '@/components/ui'
import { D } from '@/lib/doctor-tokens'

const MONTH_STATS = [
  { label: 'Приёмов',       value: '124', delta: '+12%', color: D.teal   },
  { label: 'Выручка',       value: '186К ₽', delta: '+18%', color: D.green  },
  { label: 'Ср. чек',       value: '5 800 ₽', delta: '+3%', color: D.blue   },
  { label: 'Новых пациентов', value: '14',   delta: '+4',  color: D.purple },
]

const REVIEWS = [
  { name: 'Андреев С.',  rating: 5, text: 'Всё прошло отлично, врач очень внимательная.',           date: '2 мая'  },
  { name: 'Ефимов П.',   rating: 5, text: 'Профессионал, объяснила план лечения подробно.',          date: '1 мая'  },
  { name: 'Белова М.',   rating: 4, text: 'Хорошо, только пришлось немного подождать.',              date: '28 апр' },
]

const SERVICES = [
  { name: 'Лечение кариеса', count: 42, share: 34 },
  { name: 'Профчистка',      count: 28, share: 23 },
  { name: 'Удаление',        count: 18, share: 15 },
  { name: 'Имплантация',     count: 14, share: 11 },
  { name: 'Другое',          count: 22, share: 17 },
]

export default function DoctorProfilePage() {
  return (
    <>
      <DoctorTopbar title="Кабинет врача" subtitle="Личная статистика и настройки" />
      <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 16, alignItems: 'start' }}>

          {/* Left */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Card>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingBottom: 18, borderBottom: `1px solid ${D.gray100}`, marginBottom: 16 }}>
                <div style={{ width: 72, height: 72, borderRadius: '50%', background: D.tealPale, border: `3px solid ${D.tealMid}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 700, color: D.teal, marginBottom: 12 }}>
                  КЕ
                </div>
                <div style={{ fontSize: 17, fontWeight: 700, color: D.gray700, letterSpacing: '-0.3px' }}>Климова Елена Игоревна</div>
                <div style={{ fontSize: 13, color: D.gray400, marginTop: 3 }}>Терапевт · Стаж 12 лет</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 10 }}>
                  {[1,2,3,4,5].map(s => <span key={s} style={{ fontSize: 18, color: D.amber }}>★</span>)}
                  <span style={{ fontSize: 14, fontWeight: 700, color: D.gray700, marginLeft: 4 }}>4.9</span>
                  <span style={{ fontSize: 12, color: D.gray400 }}>(47 отзывов)</span>
                </div>
              </div>
              {[
                { label: 'Специализация', value: 'Терапия, гигиена' },
                { label: 'Кресло',        value: '№ 1 и № 3'        },
                { label: 'Рабочие дни',   value: 'Пн — Сб'          },
                { label: 'Часы работы',   value: '09:00 — 19:00'    },
              ].map((f, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 9 }}>
                  <div style={{ fontSize: 12, color: D.gray400 }}>{f.label}</div>
                  <div style={{ fontSize: 12.5, fontWeight: 500, color: D.gray600 }}>{f.value}</div>
                </div>
              ))}
              <button style={{ width: '100%', height: 36, marginTop: 12, borderRadius: 8, border: `1.5px solid ${D.teal}`, background: 'transparent', color: D.teal, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
                Редактировать профиль
              </button>
            </Card>

            <Card>
              <div style={{ fontSize: 13, fontWeight: 600, color: D.gray700, marginBottom: 12 }}>Услуги в апреле</div>
              {SERVICES.map((s, i) => (
                <div key={i} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <div style={{ fontSize: 12.5, color: D.gray600 }}>{s.name}</div>
                    <div style={{ fontSize: 12, color: D.gray400 }}>{s.count} · {s.share}%</div>
                  </div>
                  <ProgressBar value={s.share} color={D.teal} height={5} />
                </div>
              ))}
            </Card>
          </div>

          {/* Right */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

            {/* Stats */}
            <div style={{ display: 'flex', gap: 12 }}>
              {MONTH_STATS.map((s) => (
                <Card key={s.label} style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, color: D.gray400, textTransform: 'uppercase', fontWeight: 500, letterSpacing: '0.3px', marginBottom: 6 }}>{s.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: s.color, letterSpacing: '-0.4px' }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: D.green, marginTop: 4 }}>↑ {s.delta} к марту</div>
                </Card>
              ))}
            </div>

            {/* Weekly chart */}
            <Card>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: D.gray700, marginBottom: 16 }}>Приёмы по дням (апрель)</div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 80 }}>
                {[5,7,4,8,6,0,0,6,8,5,7,4,0,0,8,6,7,5,4,8,0,0,5,7,6,8,4,7,0,0].map((v, i) => (
                  <div key={i} style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ height: v === 0 ? 4 : `${(v / 8) * 80}px`, background: v === 0 ? D.gray100 : D.teal, borderRadius: '3px 3px 0 0', opacity: i >= 28 ? 1 : 0.6 }} />
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                <span style={{ fontSize: 11, color: D.gray400 }}>1 апр</span>
                <span style={{ fontSize: 11, color: D.gray400 }}>15 апр</span>
                <span style={{ fontSize: 11, color: D.gray400 }}>30 апр</span>
              </div>
            </Card>

            {/* Reviews */}
            <Card>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: D.gray700, marginBottom: 14 }}>Последние отзывы</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {REVIEWS.map((r, i) => (
                  <div key={i} style={{ padding: '12px 14px', background: D.gray50, borderRadius: 10, borderLeft: `3px solid ${D.amber}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: D.gray700 }}>{r.name}</div>
                        <div style={{ display: 'flex', gap: 1 }}>
                          {[1,2,3,4,5].map(s => <span key={s} style={{ fontSize: 12, color: s <= r.rating ? D.amber : D.gray300 }}>★</span>)}
                        </div>
                      </div>
                      <div style={{ fontSize: 11.5, color: D.gray400 }}>{r.date}</div>
                    </div>
                    <div style={{ fontSize: 13, color: D.gray500, lineHeight: 1.5 }}>«{r.text}»</div>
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
