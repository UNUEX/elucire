'use client'

import { Topbar } from '@/components/layout/Topbar'
import { Card, Badge, Avatar } from '@/components/ui'
import { PlusIcon } from '@/components/ui/icons'
import { T } from '@/lib/tokens'
import { DOCTORS, SCHEDULE_APPOINTMENTS } from '@/lib/mock-data'

const HOURS = Array.from({ length: 10 }, (_, i) => i + 9)
const COL_W = 280
const HOUR_H = 64
const START = 9

export default function SchedulePage() {
  const actions = (
    <div style={{ display: 'flex', gap: 6 }}>
      {['День', 'Неделя', 'Месяц'].map((l, i) => (
        <button key={l} style={{
          height: 32, padding: '0 12px', borderRadius: 7,
          border: `1px solid ${i === 0 ? T.blue : T.gray200}`,
          background: i === 0 ? T.blue : T.white,
          color: i === 0 ? T.white : T.gray500,
          fontSize: 12.5, fontWeight: 500, cursor: 'pointer',
        }}>{l}</button>
      ))}
      <button style={{
        height: 32, padding: '0 12px', borderRadius: 7,
        background: T.blue, color: T.white, border: 'none',
        fontSize: 12.5, fontWeight: 500, cursor: 'pointer',
        display: 'flex', alignItems: 'center', gap: 5,
      }}>
        <PlusIcon size={12} color={T.white} /> Записать
      </button>
    </div>
  )

  return (
    <>
      <Topbar title="Расписание" subtitle="Пятница, 2 мая 2025" actions={actions} />
      <div style={{ flex: 1, overflow: 'hidden', padding: 24, display: 'flex', flexDirection: 'column' }}>
        <Card padding={0} style={{ overflow: 'hidden', flex: 1, display: 'flex', flexDirection: 'column' }}>

          {/* Header */}
          <div style={{ display: 'flex', borderBottom: `1px solid ${T.gray200}`, background: T.white, flexShrink: 0 }}>
            <div style={{ width: 56, flexShrink: 0 }} />
            {DOCTORS.map((doc, i) => (
              <div key={doc.id} style={{
                width: COL_W, flexShrink: 0, padding: '12px 16px',
                borderLeft: `1px solid ${T.gray200}`,
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <Avatar initials={doc.initials} color={doc.color} size={34} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: T.gray700 }}>{doc.name}</div>
                  <div style={{ fontSize: 11.5, color: T.gray400 }}>{doc.specialty}</div>
                </div>
                <Badge
                  label={`${SCHEDULE_APPOINTMENTS.filter(a => a.doc === i).length} приёмов`}
                  color={doc.color}
                />
              </div>
            ))}
          </div>

          {/* Grid */}
          <div style={{ flex: 1, overflowY: 'auto', position: 'relative', display: 'flex' }}>
            {/* Time axis */}
            <div style={{ width: 56, flexShrink: 0, position: 'sticky', left: 0, background: T.white, zIndex: 2, borderRight: `1px solid ${T.gray200}` }}>
              {HOURS.map(h => (
                <div key={h} style={{ height: HOUR_H, display: 'flex', alignItems: 'flex-start', padding: '8px 8px 0 8px' }}>
                  <span style={{ fontSize: 11, color: T.gray400, fontFamily: "'DM Mono', monospace" }}>{h}:00</span>
                </div>
              ))}
            </div>

            {/* Doctor columns */}
            {DOCTORS.map((doc, di) => (
              <div key={doc.id} style={{
                width: COL_W, flexShrink: 0, position: 'relative',
                borderLeft: `1px solid ${T.gray200}`,
                background: di % 2 === 0 ? T.white : '#FAFCFF',
              }}>
                {HOURS.map(h => (
                  <div key={h} style={{ height: HOUR_H, borderBottom: `1px solid ${T.gray100}` }} />
                ))}
                {SCHEDULE_APPOINTMENTS.filter(a => a.doc === di).map((a, ai) => (
                  <div key={ai} style={{
                    position: 'absolute',
                    top: (a.start - START) * HOUR_H + 2,
                    left: 6, right: 6,
                    height: a.dur * HOUR_H - 4,
                    background: doc.color + '18',
                    borderLeft: `3px solid ${doc.color}`,
                    borderRadius: '0 7px 7px 0',
                    padding: '6px 8px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                  }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: doc.color }}>{a.name}</div>
                    <div style={{ fontSize: 11, color: T.gray500 }}>{a.proc}</div>
                    <div style={{ fontSize: 10.5, color: T.gray400, fontFamily: "'DM Mono', monospace", marginTop: 2 }}>
                      {String(Math.floor(a.start)).padStart(2,'0')}:{a.start % 1 === 0 ? '00' : '30'} —{' '}
                      {String(Math.floor(a.start + a.dur)).padStart(2,'0')}:{(a.start + a.dur) % 1 === 0 ? '00' : '30'}
                    </div>
                  </div>
                ))}
                {/* Current time line (first column only) */}
                {di === 0 && (
                  <div style={{ position: 'absolute', left: 0, right: 0, top: (10.5 - START) * HOUR_H, height: 2, background: T.red, zIndex: 3 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: T.red, marginTop: -3, marginLeft: -4 }} />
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
