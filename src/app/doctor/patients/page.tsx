'use client'

import { DoctorTopbar } from '@/components/layout/DoctorTopbar'
import { Card, Badge, Avatar, ProgressBar } from '@/components/ui'
import { ChevronRight, MagIcon, PlusIcon } from '@/components/ui/icons'
import { D } from '@/lib/doctor-tokens'

const PATIENTS = [
  { name: 'Андреев Сергей Николаевич',    initials: 'АС', age: 40, lastVisit: '2 мая 2025',    nextVisit: '9 мая',    visits: 4,  tag: 'Постоянный', color: D.teal   },
  { name: 'Белова Мария Игоревна',         initials: 'БМ', age: 34, lastVisit: '2 мая 2025',    nextVisit: '16 мая',   visits: 2,  tag: 'Постоянный', color: D.teal   },
  { name: 'Голубев Игорь Сергеевич',       initials: 'ГИ', age: 38, lastVisit: 'Сегодня',       nextVisit: '30 мая',   visits: 1,  tag: 'Новый',      color: D.purple },
  { name: 'Дмитрова Анна Владимировна',    initials: 'ДА', age: 27, lastVisit: 'Сегодня',       nextVisit: 'Не назн.', visits: 0,  tag: 'Новый',      color: D.purple },
  { name: 'Ефимов Павел Андреевич',        initials: 'ЕП', age: 55, lastVisit: '1 мая 2025',    nextVisit: '15 мая',   visits: 7,  tag: 'VIP',        color: D.amber  },
  { name: 'Жукова Светлана Петровна',      initials: 'ЖС', age: 31, lastVisit: '1 мая 2025',    nextVisit: '2 июня',   visits: 5,  tag: 'Постоянный', color: D.teal   },
  { name: 'Зотов Александр Михайлович',    initials: 'ЗА', age: 44, lastVisit: '14 апр 2025',   nextVisit: 'Не назн.', visits: 3,  tag: 'Постоянный', color: D.teal   },
  { name: 'Иванова Ксения Олеговна',       initials: 'ИК', age: 29, lastVisit: '5 апр 2025',    nextVisit: '12 июня',  visits: 2,  tag: 'Постоянный', color: D.teal   },
]

const TAG_COLOR: Record<string, string> = { Постоянный: D.teal, Новый: D.purple, VIP: D.amber }

export default function DoctorPatientsPage() {
  const actions = (
    <div style={{ display: 'flex', gap: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', border: `1px solid ${D.gray200}`, borderRadius: 8, padding: '0 12px', height: 32 }}>
        <MagIcon size={14} color={D.gray400} />
        <input placeholder="Найти пациента..." style={{ border: 'none', outline: 'none', fontSize: 13, color: D.gray600, background: 'transparent', width: 170 }} />
      </div>
      <button style={{ height: 32, padding: '0 12px', borderRadius: 7, background: D.teal, color: '#fff', border: 'none', fontSize: 12.5, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}>
        <PlusIcon size={12} color="#fff" /> Новый пациент
      </button>
    </div>
  )

  return (
    <>
      <DoctorTopbar title="Мои пациенты" subtitle={`${PATIENTS.length} пациентов`} actions={actions} />
      <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>

        {/* Summary cards */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 18 }}>
          {[
            { label: 'Всего пациентов', value: '8', color: D.teal   },
            { label: 'Новых в мае',     value: '2', color: D.purple },
            { label: 'VIP',             value: '1', color: D.amber  },
            { label: 'На этой неделе',  value: '6', color: D.green  },
          ].map((s) => (
            <Card key={s.label} style={{ flex: 1 }}>
              <div style={{ fontSize: 11.5, color: D.gray400, textTransform: 'uppercase', fontWeight: 500, letterSpacing: '0.3px', marginBottom: 6 }}>{s.label}</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: s.color, letterSpacing: '-0.5px' }}>{s.value}</div>
            </Card>
          ))}
        </div>

        {/* Table */}
        <Card padding={0}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 100px 40px', padding: '10px 20px', background: D.gray50, borderBottom: `1px solid ${D.gray100}` }}>
            {['Пациент', 'Последний визит', 'Следующий визит', 'Визитов', 'Статус', ''].map(h => (
              <div key={h} style={{ fontSize: 11, fontWeight: 600, color: D.gray400, textTransform: 'uppercase', letterSpacing: '0.4px' }}>{h}</div>
            ))}
          </div>
          {PATIENTS.map((p, i) => (
            <div key={i} style={{
              display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 100px 40px',
              padding: '13px 20px', alignItems: 'center',
              borderBottom: i < PATIENTS.length - 1 ? `1px solid ${D.gray100}` : 'none',
              cursor: 'pointer',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                <Avatar initials={p.initials} color={p.color} size={34} />
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 500, color: D.gray700 }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: D.gray400 }}>{p.age} лет</div>
                </div>
              </div>
              <div style={{ fontSize: 13, color: D.gray500 }}>{p.lastVisit}</div>
              <div style={{ fontSize: 13, color: D.gray500 }}>{p.nextVisit}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: D.gray700 }}>{p.visits}</div>
              <div><Badge label={p.tag} color={TAG_COLOR[p.tag]} /></div>
              <div><ChevronRight size={14} color={D.gray300} /></div>
            </div>
          ))}
        </Card>
      </div>
    </>
  )
}
