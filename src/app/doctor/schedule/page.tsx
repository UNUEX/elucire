'use client'

import { DoctorTopbar } from '@/components/layout/DoctorTopbar'
import { Card, Badge } from '@/components/ui'
import { D } from '@/lib/doctor-tokens'

const DAYS = ['Пн 28', 'Вт 29', 'Ср 30', 'Чт 1', 'Пт 2', 'Сб 3']
const HOURS = Array.from({ length: 10 }, (_, i) => i + 9)
const HOUR_H = 60
const COL_W = 110
const START = 9

const APPTS = [
  { day: 0, start: 9,    dur: 0.75, name: 'Казанова О.',  proc: 'Чистка'       },
  { day: 0, start: 10.5, dur: 1,    name: 'Макаров П.',   proc: 'Кариес'       },
  { day: 0, start: 13,   dur: 1.5,  name: 'Попова И.',    proc: 'Имплантация'  },
  { day: 1, start: 9,    dur: 1,    name: 'Рогов С.',     proc: 'Осмотр'       },
  { day: 1, start: 11,   dur: 2,    name: 'Сидорова Т.',  proc: 'Протез'       },
  { day: 2, start: 10,   dur: 1,    name: 'Тихонов В.',   proc: 'Снимок'       },
  { day: 2, start: 13,   dur: 0.75, name: 'Уварова Н.',   proc: 'Профчистка'   },
  { day: 3, start: 9,    dur: 0.5,  name: 'Фёдоров К.',   proc: 'Консультация' },
  { day: 3, start: 10.5, dur: 1.5,  name: 'Хорошев Д.',   proc: 'Удаление'     },
  { day: 3, start: 14,   dur: 2,    name: 'Цыганов М.',   proc: 'Имплантация'  },
  { day: 4, start: 9,    dur: 0.67, name: 'Андреев С.',   proc: 'Чистка'       },
  { day: 4, start: 9.67, dur: 0.83, name: 'Белова М.',    proc: 'Кариес'       },
  { day: 4, start: 10.5, dur: 1,    name: 'Голубев И.',   proc: 'Удаление'     },
  { day: 4, start: 11.5, dur: 0.5,  name: 'Дмитрова А.', proc: 'Осмотр'       },
  { day: 4, start: 12.5, dur: 1.5,  name: 'Ефимов П.',   proc: 'Коронка'      },
  { day: 4, start: 14,   dur: 0.75, name: 'Жукова С.',    proc: 'Импл.'        },
  { day: 5, start: 10,   dur: 1,    name: 'Зотов А.',     proc: 'Чистка'       },
]

const WEEK_COUNTS = DAYS.map((_, i) => APPTS.filter(a => a.day === i).length)
const TODAY = 4

export default function DoctorSchedulePage() {
  return (
    <>
      <DoctorTopbar title="Моё расписание" subtitle="Неделя 28 апр — 3 мая 2025" />
      <div style={{ flex: 1, overflow: 'hidden', padding: 24, display: 'flex', flexDirection: 'column' }}>
        <Card padding={0} style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>

          {/* Header */}
          <div style={{ display: 'flex', borderBottom: `1px solid ${D.gray200}`, background: D.white, flexShrink: 0 }}>
            <div style={{ width: 52, flexShrink: 0 }} />
            {DAYS.map((day, di) => (
              <div key={day} style={{
                width: COL_W, flexShrink: 0, padding: '12px 10px', textAlign: 'center',
                borderLeft: `1px solid ${D.gray200}`,
                background: di === TODAY ? D.tealPale : 'transparent',
              }}>
                <div style={{ fontSize: 13, fontWeight: di === TODAY ? 700 : 500, color: di === TODAY ? D.teal : D.gray600 }}>{day}</div>
                <div style={{ fontSize: 11.5, color: di === TODAY ? D.teal : D.gray400, marginTop: 3 }}>
                  {WEEK_COUNTS[di]} приёмов
                </div>
                {di === TODAY && (
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: D.teal, margin: '4px auto 0' }} />
                )}
              </div>
            ))}
          </div>

          {/* Grid */}
          <div style={{ flex: 1, overflowY: 'auto', display: 'flex' }}>
            {/* Time axis */}
            <div style={{ width: 52, flexShrink: 0, background: D.white, borderRight: `1px solid ${D.gray200}` }}>
              {HOURS.map(h => (
                <div key={h} style={{ height: HOUR_H, display: 'flex', alignItems: 'flex-start', padding: '6px 6px 0' }}>
                  <span style={{ fontSize: 11, color: D.gray400, fontFamily: "'DM Mono', monospace" }}>{h}:00</span>
                </div>
              ))}
            </div>

            {/* Day columns */}
            {DAYS.map((day, di) => (
              <div key={day} style={{
                width: COL_W, flexShrink: 0, position: 'relative',
                borderLeft: `1px solid ${D.gray200}`,
                background: di === TODAY ? '#f5fdfb' : di % 2 === 0 ? D.white : '#fafbfc',
              }}>
                {HOURS.map(h => (
                  <div key={h} style={{ height: HOUR_H, borderBottom: `1px solid ${D.gray100}` }} />
                ))}

                {APPTS.filter(a => a.day === di).map((a, ai) => (
                  <div key={ai} style={{
                    position: 'absolute',
                    top: (a.start - START) * HOUR_H + 2,
                    left: 4, right: 4,
                    height: a.dur * HOUR_H - 4,
                    background: D.teal + '18',
                    borderLeft: `3px solid ${D.teal}`,
                    borderRadius: '0 6px 6px 0',
                    padding: '5px 7px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                  }}>
                    <div style={{ fontSize: 11.5, fontWeight: 600, color: D.teal, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.name}</div>
                    {a.dur >= 0.75 && (
                      <div style={{ fontSize: 10.5, color: D.gray500, marginTop: 1 }}>{a.proc}</div>
                    )}
                    {a.dur >= 1 && (
                      <div style={{ fontSize: 10, color: D.gray400, marginTop: 1, fontFamily: "'DM Mono', monospace" }}>
                        {String(Math.floor(a.start)).padStart(2,'0')}:{a.start % 1 === 0 ? '00' : a.start % 1 === 0.5 ? '30' : '40'}
                      </div>
                    )}
                  </div>
                ))}

                {/* Current time (today only) */}
                {di === TODAY && (
                  <div style={{ position: 'absolute', left: 0, right: 0, top: (10.5 - START) * HOUR_H, height: 2, background: D.red, zIndex: 3 }}>
                    <div style={{ width: 7, height: 7, borderRadius: '50%', background: D.red, marginTop: -2.5, marginLeft: -3 }} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  )
}
